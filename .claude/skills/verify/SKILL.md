---
name: verify
description: Check this portfolio site before a commit or a pull request. The exact build and browser checks, and what a pass looks like.
---

# Verify the portfolio

There is no test suite. The build validates the content, and a script checks the built pages in Chrome.

## Before each commit

```
npm run build
```

Pass: `12 page(s) built` (home, 404 and one page per project) and `Complete!`. A wrong field in a project's markdown fails here. About 5 seconds.

## Before a pull request

```
npm run build
node .claude/skills/verify/check.mjs --external --shots <a folder outside the repo>
```

Pass: `OK: 12 pages, 7 widths, both themes, no problems`. About 40 seconds. It needs Chrome installed, and it serves `dist/` itself. It checks every page for:

- console errors, images that don't load, sideways scrolling (320 to 1920 px)
- WCAG 2.2 A and AA rules with axe, contrast included, at 390 and 1440 px in both themes
- internal links and `#targets`, and external links with `--external`
- animations under reduced motion, and text that needs JavaScript

Then look at the pictures in the folder: home and any page you changed, at 390 and 1440, light and dark. The script can't tell whether a page looks right.

## If the build fails with "An Application Control policy has blocked this file"

Windows app control on MemoryLn2026 blocks Astro's native compiler. Leave the policy alone and install the WebAssembly one, which changes no tracked file. Any other `npm install` removes it, so run it again after one:

```
npm i --no-save --force @astrojs/compiler-binding-wasm32-wasi@0.3.0
```
