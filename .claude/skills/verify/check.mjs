// Checks the built site in dist/ with the installed Chrome. Run `npm run build` first.
//   node .claude/skills/verify/check.mjs [--external] [--shots <folder>]
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFile, readdir, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import path from 'node:path';

const args = process.argv.slice(2);
const shots = args.includes('--shots') ? args[args.indexOf('--shots') + 1] : null;
const dist = path.resolve('dist');
const types = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'text/xml', '.txt': 'text/plain' };

const files = (await readdir(dist, { recursive: true })).map((f) => f.replaceAll('\\', '/'));
const fileFor = (url) => {
  const p = decodeURIComponent(url).replace(/^\//, '');
  return [p, `${p.replace(/\/$/, '')}/index.html`.replace(/^\//, '')].find((f) => /\.\w+$/.test(f) && files.includes(f));
};
const server = createServer(async (req, res) => {
  const f = fileFor(new URL(req.url, 'http://x').pathname);
  res.writeHead(f ? 200 : 404, { 'content-type': types[path.extname(f ?? '.html')] ?? 'application/octet-stream' });
  res.end(f ? await readFile(path.join(dist, f)) : 'missing');
}).listen(0);
const base = `http://localhost:${server.address().port}`;
const pages = files.filter((f) => f.endsWith('.html')).map((f) => '/' + f.replace(/index\.html$/, ''));

const problems = [];
const bad = (where, what) => problems.push(`${where}: ${what}`);
const browser = await chromium.launch({ channel: 'chrome' });
const axe = createRequire(import.meta.url).resolve('axe-core');
const external = new Set();
if (shots) await mkdir(shots, { recursive: true });

async function settle(page) {
  await page.evaluate(async () => {
    const imgs = [...document.images];
    imgs.forEach((i) => (i.loading = 'eager'));
    await document.fonts.ready;
    await Promise.all(imgs.map((i) => i.decode().catch(() => {})));
    await Promise.all(document.getAnimations().map((a) => a.finished.catch(() => {})));
  });
}

async function checkPage(url) {
  for (const theme of ['light', 'dark']) {
    const ctx = await browser.newContext({ colorScheme: theme, viewport: { width: 1440, height: 900 } });
    const page = await ctx.newPage();
    const at = (w) => `${url} ${theme} ${w}px`;
    page.on('console', (m) => m.type() === 'error' && bad(at(''), `console: ${m.text()}`));
    page.on('pageerror', (e) => bad(at(''), `script: ${e.message}`));
    await page.goto(base + url);
    await page.addScriptTag({ path: axe });
    for (const width of [1920, 1440, 1024, 768, 390, 360, 320]) {
      await page.setViewportSize({ width, height: width < 700 ? 844 : 900 });
      await settle(page);
      const r = await page.evaluate(() => ({
        wide: document.documentElement.scrollWidth - innerWidth,
        blank: [...document.images].filter((i) => !i.naturalWidth).map((i) => i.src),
      }));
      if (r.wide > 0) bad(at(width), `scrolls sideways by ${r.wide}px`);
      r.blank.forEach((s) => bad(at(width), `image did not load: ${s}`));
      if (width === 1440 || width === 390) {
        const found = await page.evaluate(() =>
          axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'] }).then((a) =>
            a.violations.map((v) => `${v.id}: ${v.nodes.slice(0, 3).map((n) => n.target + ' ' + (n.any[0]?.message ?? '')).join(' | ')}`)),
        );
        found.forEach((v) => bad(at(width), v));
      }
      if (shots) await page.screenshot({ path: `${shots}/${url.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'home'}-${theme}-${width}.png`, fullPage: true });
    }
    if (theme === 'light') {
      const links = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map((a) => a.href));
      for (const l of links) {
        const u = new URL(l);
        if (u.origin !== base) { if (u.protocol.startsWith('http')) external.add(l); continue; }
        const f = fileFor(u.pathname);
        if (!f) bad(url, `broken link ${u.pathname}`);
        else if (u.hash && !(await readFile(path.join(dist, f), 'utf8')).includes(`id="${u.hash.slice(1)}"`)) bad(url, `no target for ${u.pathname}${u.hash}`);
      }
      for (const l of await page.evaluate(() => [...document.querySelectorAll('link[href], meta[property="og:image"]')].map((e) => e.href ?? e.content))) {
        const p = new URL(l).pathname;
        if (!fileFor(p)) bad(url, `missing head file ${p}`);
      }
    }
    await ctx.close();
  }

  const still = await browser.newContext({ reducedMotion: 'reduce' });
  const p1 = await still.newPage();
  await p1.goto(base + url);
  const moving = await p1.evaluate(() => document.getAnimations().filter((a) => a.effect.getComputedTiming().duration > 1).length);
  if (moving) bad(url, `${moving} animations run under reduced motion`);
  const withJs = await p1.evaluate(() => document.querySelector('main').innerText);
  await still.close();

  const noJs = await browser.newContext({ javaScriptEnabled: false });
  const p2 = await noJs.newPage();
  await p2.goto(base + url);
  if ((await p2.locator('main').innerText()) !== withJs) bad(url, 'main text differs without JavaScript');
  await noJs.close();
}

const queue = [...pages];
await Promise.all(Array.from({ length: 4 }, async () => { while (queue.length) await checkPage(queue.shift()); }));

if (args.includes('--external')) {
  await Promise.all([...external].map(async (l) => {
    const status = await fetch(l, { signal: AbortSignal.timeout(15000) }).then((r) => r.status, (e) => e.message);
    console.log(`  ${status}  ${l}`);
    if (status === 404 || status === 410 || typeof status === 'string') bad('external', `${status} ${l}`);
  }));
}
await browser.close();
server.close();
console.log(problems.length ? [...new Set(problems)].join('\n') + `\n${problems.length} problems` : `OK: ${pages.length} pages, 7 widths, both themes, no problems`);
process.exit(problems.length ? 1 : 0);
