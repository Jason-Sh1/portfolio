---
title: Chest Route
tone: blue
date: 2026-12-05
period: November to December 2026
order: 1
function: Plans Fortnite chest routes for a party of four that never share a chest
summary: A free, unofficial web tool that planned Fortnite chest routes for this fall’s token hunt. Pick a party of one to four and it draws that many routes that share no chests. I built it in a month as the sole owner, by directing AI coding agents. The hunt is over, and the site stays up as an archive.
status: Shipped
tags: [TypeScript, React, Leaflet, three.js, C#, Playwright, Cloudflare Pages]
demo: https://chestroute.com
features:
  - Route search as a team orienteering problem, with a route grown from every chest, improved by local search, then by a seeded iterated local search to escape dead ends
  - Squad plans whose routes share no chests, chosen for the time the whole party has together in a match
  - Chest positions, water bodies and place names read from the installed game’s files by C# tools; the map tiles are rendered from the same files
  - Travel time that counts swim-deep water at the game’s swim speed and adds an estimated cost for each metre of height
  - A daily GitHub Action that archives the site’s visit figures, so every traffic number has a record behind it
specs:
  - { label: Visits, value: "32,076 from more than 140 countries (7 Nov to 5 Dec 2026)" }
  - { label: Busiest day, value: "6,057 visits (5 Dec 2026, the last day of the hunt)" }
  - { label: Tests, value: "1,381 unit tests, 56 browser tests in 4 profiles (v4.28)" }
  - { label: Routable chests, value: "931 (patch 43.10)" }
  - { label: Patch 43.10 rebuild, value: "Live about 4.5 hours after the game update" }
  - { label: Hosting, value: "Static site on Cloudflare Pages, no accounts, no cookies" }
pipeline:
  - { label: Game files, detail: "C# extractor" }
  - { label: Chests + terrain, detail: "water, height, places" }
  - { label: Route search, detail: "orienteering heuristic" }
  - { label: Party plans, detail: "1 to 4, no shared chests" }
  - { label: Map, detail: "React, Leaflet" }
---

The token hunt rewarded opening as many chests as possible in a match. Chest Route turned that into a routing problem: given every chest on the island and the time a party has before the storm closes in, which routes open the most chests, and how do four friends split the map so nobody opens the same chest twice?

## How the routes are found

The planner treats it as a team orienteering problem and solves it with a heuristic, so the routes are the highest-scoring ones it found, not provably the best. It grows a route from every chest, tightens it with local search (reorder, add, swap, drop), then runs a seeded search that knocks a route apart and rebuilds it. Each further party route is searched only among chests that stay clear of the routes before it.

## Data from the game itself

C# tools read the installed game’s files for chest positions, water and the map’s own place names, and three.js in headless Chromium renders the map tiles from the same data. When a patch landed at 4:44 AM Eastern on 12 November, the rebuilt site was live at 9:09 AM.

## How it was built

I owned the product and directed AI coding agents (Claude Code) to write it. The rule was that every substantial change goes to a fresh agent that reviews only the brief and the code before it ships, and that a release passes both type checks, the unit suite and the browser suite; the project log records the exceptions: three releases that shipped before or without a review, and four without one clean full browser run. Every public number is kept in a sourced fact sheet. The hunt ended on 5 December 2026. Its island has left the game, so the routes no longer match it, and the site says so.

Visits are browsing sessions that Cloudflare Web Analytics estimates from a sample, without cookies. They are not unique people and include my own visits.

Portions of the map are trademarks or copyrighted works of Epic Games, Inc. Chest Route is not official and is not endorsed by Epic.
