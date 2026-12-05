---
title: Chest Route
code: CR-1
date: 2026-11-05
order: 1
function: Live route planner for a Fortnite token hunt, with non-overlapping squad routes
summary: A free, unofficial web tool that plans Fortnite chest routes for the Treasure Hunters token hunt. Pick a party of one to four and it draws that many routes that share no chests, ranked by expected chests per hour. Built in a month as the sole owner, by directing AI coding agents.
status: Shipped
tags: [TypeScript, React, Leaflet, three.js, C#, Playwright, Cloudflare Pages]
demo: https://chestroute.com
features:
  - Route search as a team orienteering problem, with a route grown from every chest, improved by local search, then by a seeded iterated local search to escape dead ends
  - Squad plans whose routes share no chests, chosen for the time the whole party has together in a match
  - Chest positions, water bodies and place names read from the installed game's files by a C# extractor; the map is rendered from the same files
  - Travel time that counts swim-deep water at the game's swim speed and adds an estimated cost for each metre of height
  - A daily GitHub Action that archives the site's visit figures, so every traffic number has a record behind it
specs:
  - { label: Visits, value: "23,653 from 136 countries (7 Nov to 3 Dec 2026)" }
  - { label: Busiest day, value: "2,373 visits (15 Nov 2026)" }
  - { label: Unit tests, value: "1,381, plus a browser suite in 4 profiles" }
  - { label: Routable chests, value: "931 (patch 43.10)" }
  - { label: Patch rebuild, value: "About 4.5 hours from game update to live" }
  - { label: Hosting, value: "Static site on Cloudflare Pages, no accounts, no cookies" }
pipeline:
  - { label: Game files, detail: "C# extractor" }
  - { label: Chests + terrain, detail: "water, height, places" }
  - { label: Route search, detail: "orienteering heuristic" }
  - { label: Party plans, detail: "1 to 4, no shared chests" }
  - { label: Map, detail: "React, Leaflet" }
---

The token hunt rewarded opening as many chests as possible in a match. Chest Route turns that into a routing problem: given every chest on the island and the time a party has before the storm closes in, which routes open the most chests, and how do four friends split the map so nobody opens the same chest twice?

## How the routes are found

The planner treats it as a team orienteering problem and solves it with a heuristic, so the routes are the highest-scoring ones it found, not provably the best. It grows a route from every chest, tightens it with local search (reorder, add, swap, drop), then runs a seeded search that knocks a route apart and rebuilds it. Each further party route is searched only among chests that stay clear of the routes before it.

## Data from the game itself

A C# tool reads the installed game's files for chest positions, water and the map's own place names, and three.js in headless Chromium renders the map tiles from the same data. When a patch landed at 4:44 AM on 12 November, the rebuilt site was live at 9:09 AM.

## How it was built

I owned the product and directed AI coding agents (Claude Code) to write it, with one rule: every substantial change went to a fresh agent that reviewed only the brief and the code before it shipped. Releases had to pass both type checks, the unit suite and the browser suite, and every public number was kept in a sourced fact sheet. The hunt ended on 5 December 2026, and the site stays up as an archive.

Visits are browsing sessions counted by Cloudflare Web Analytics without cookies, not unique people.
