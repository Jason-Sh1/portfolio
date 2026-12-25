---
title: Job Queue
tone: mint
date: 2026-10-31
order: 5
function: PostgreSQL-backed job queue in Go, tested under injected failures
summary: A job queue in Go on PostgreSQL that keeps working under load and under failure. Workers claim jobs with SKIP LOCKED, leases and a reaper recover jobs from crashed workers, and scripted chaos runs (killed workers, added latency, flaky jobs, a dropped database) finished with zero lost jobs.
status: Complete
tags: [Go, PostgreSQL, Docker Compose, Prometheus, Grafana, k6]
features:
  - Job claims with SELECT … FOR UPDATE SKIP LOCKED, so two workers never claim the same job at the same moment
  - At-least-once delivery with idempotency keys, leases renewed by heartbeat, and a reaper that re-queues expired jobs
  - Retries with exponential backoff and full jitter, a dead-letter queue, and backpressure (HTTP 429 with Retry-After)
  - Runtime switches that crash a worker, add latency, fail jobs, or drop the database, with Prometheus metrics and a Grafana dashboard
  - A polite web crawler as the demo workload, against a bundled local test site
specs:
  - { label: Throughput, value: "2,308–2,397 jobs/s with 1 worker process, 3,592–3,768 with 8 (8 concurrent jobs each)" }
  - { label: Lost jobs, value: "0 in every scaling and failure run" }
  - { label: Worker crash, value: "Orphaned jobs re-queued within 10.31 s (10 s lease)" }
  - { label: Producer load test, value: "981 req/s for 30 s, 0 server errors" }
  - { label: Tests, value: "go test -race against Postgres in CI" }
  - { label: Conditions, value: "One laptop, Docker on WSL2, Postgres data on tmpfs" }
pipeline:
  - { label: Producer, detail: "HTTP API, 429 backpressure" }
  - { label: Postgres queue, detail: "idempotency keys" }
  - { label: Workers, detail: "SKIP LOCKED, leases" }
  - { label: Reaper + retries, detail: "backoff, dead letters" }
  - { label: Metrics, detail: "Prometheus, Grafana" }
---

Most queue demos only show the happy path. This one is measured on the unhappy ones: a worker killed mid-job, every job slowed to 300 ms, 30% of job attempts failing at random, and every database connection cut and the database paused for eight seconds.

## What the failure runs showed

When a worker was killed mid-job, its 7 orphaned jobs were re-queued within 10.31 seconds and re-run within 14.80. During the database outage, the longest gap between two completed jobs was 8.35 seconds, the length of the pause, and the completion rate recovered fully afterward. Over the flaky-job run, 17,849 retries across 13,786 jobs produced no unexpected dead letters. A graceful shutdown exited in 2 seconds with no job left running. No run lost a job. Eleven pages were fetched twice across the failure runs, which at-least-once delivery allows.

## Honest about the setup

Everything shared one laptop, each container had CPU and memory caps, and Postgres kept its data on tmpfs, so there was no disk fsync cost. Throughput stops scaling between 4 and 8 workers, and the cause has not been measured yet. Every figure comes from a script in the repository, with its raw output committed.
