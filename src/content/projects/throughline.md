---
title: Throughline
tone: pink
date: 2026-10-25
period: Since October 2026
order: 3
function: Clusters news coverage across outlets into source-cited daily editions
summary: An AI news-understanding app. Throughline groups coverage of each news event across more than 100 outlets, writes each story a short briefing in which every sentence must cite its sources, and assembles them into finite daily editions. The pipeline, the fact check and the reader are built; it is not deployed yet.
status: In progress
tags: [Python, Claude API, Next.js, TypeScript, Supabase, pgvector, HDBSCAN]
github: https://github.com/Jason-Sh1/Throughline
features:
  - Ingests 281 curated RSS feeds plus the GDELT and Guardian APIs, with conditional GET, per-host rate limits, and robots.txt respected
  - Near-duplicate detection with URL canonicalization, title hashing, and SimHash, so republished wire stories count once
  - Online clustering on local sentence embeddings, plus a nightly HDBSCAN pass that merges and splits clusters
  - Story cards written by Claude Haiku through the Batch API with prompt caching; any sentence without a valid source citation is dropped
  - Outlets tagged with AllSides media-bias ratings so each story's coverage spread is visible
specs:
  - { label: Feeds, value: "281, spectrum-balanced" }
  - { label: Embeddings, value: "all-MiniLM-L6-v2, 384-dim, local" }
  - { label: Vector index, value: "pgvector HNSW on Supabase Postgres" }
  - { label: Cluster threshold, value: "0.66 cosine, tuned by a 12-config sweep" }
  - { label: Synthesis, value: "Claude Haiku 5.5, Batch API, prompt caching" }
  - { label: First live edition, value: "10 stories for $0.008 in model cost" }
  - { label: Retention, value: "14-day raw-text purge job" }
pipeline:
  - { label: Fetch, detail: "RSS, GDELT, Guardian" }
  - { label: Dedupe, detail: "canonical URL, SimHash" }
  - { label: Embed, detail: "MiniLM, pgvector" }
  - { label: Cluster, detail: "online + nightly HDBSCAN" }
  - { label: Briefing, detail: "cited synthesis, Claude" }
---

A single news event shows up as dozens of near-identical articles from outlets across the spectrum. Throughline's job is to treat that as one story, and to make the summary of it accountable to its sources.

## What's built

The pipeline runs end to end on the main branch: fetchers for RSS, GDELT, and the Guardian; deduplication that tracks how many outlets republished a story; local embeddings stored in pgvector; clustering tuned against a live 72-hour window (threshold raised from 0.62 to 0.66 after a 12-configuration sweep); and LLM extraction and synthesis that turn each cluster into a story card. A citation filter drops any sentence without valid source IDs and strips invented ones, and an edition builder ranks the clusters into a finite daily edition. CI runs lint, tests, migrations, and row-level security tests on every push.

## Checked, read, not yet launched

A verification pass checks each sentence against the articles it cites and drops the ones they don't support, an evaluation suite gates CI, and the reader shows the sources behind any sentence you tap and works offline. Still to do: a hand-labeled gold set for the evals, accounts and personalization, and a public launch.
