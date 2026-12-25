# jasonshi.vercel.app

Personal portfolio. Built with [Astro](https://astro.build), deployed on Vercel. The look is one ink on coloured paper, with numbers drawn as dots you can count: [DESIGN.md](DESIGN.md).

## Add a project in 3 steps

1. Copy any file in `src/content/projects/` and rename it (the filename becomes the URL slug).
2. Fill in the frontmatter and write the body in plain markdown:

   ```markdown
   ---
   title: Project Name
   tone: mint                  # page colour: sky | pink | mint | blue; differ from the projects before and after
   date: 2026-08-01
   order: 7                    # position on the home page
   function: One line for the home page   # max 90 chars
   summary: Two or three sentences for the project page. # max 340 chars
   status: Shipped             # Shipped | Complete | In progress | Hackathon build
   award: 1st Place, Some Hackathon   # optional
   tags: [Python, FastAPI]
   github: https://github.com/Jason-Sh1/repo   # optional
   features:
     - What it does, specifically
     - Another concrete feature
   specs:
     - { label: Database, value: "PostgreSQL" }
   pipeline:                   # the "How it works" line, in order
     - { label: Ingest, detail: "RSS" }
     - { label: Serve, detail: "FastAPI" }
   ---

   The write-up.
   ```

3. Commit and push to `main`. Vercel rebuilds and deploys automatically.

The frontmatter is validated at build time (`src/content.config.ts`) — a typo fails the build instead of shipping.

## Everything else you might edit

| What | Where |
| --- | --- |
| Name, links, Leidos numbers, experience, awards, about, private builds | `src/data/profile.ts` |
| Colors, fonts, type sizes | `src/styles/global.css` (rules in `DESIGN.md`) |
| Daily visits behind the hero | `src/data/visits.ts` |
| Screenshots | `src/assets/shots/`, placed in `src/pages/index.astro` and `src/pages/projects/[slug].astro` |
| Header, footer, meta tags | `src/layouts/Base.astro` |

## Commands

| Command | Action |
| --- | --- |
| `npm install` | Install dependencies |
| `npm run dev` | Dev server at `localhost:4321` |
| `npm run build` | Production build to `./dist/` |
| `npm run preview` | Preview the production build locally |
| `node .claude/skills/verify/check.mjs` | Check the build in Chrome: links, contrast, widths, themes, no JavaScript |
