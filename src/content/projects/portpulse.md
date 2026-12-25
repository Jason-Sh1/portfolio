---
title: PortPulse
tone: sky
date: 2026-04-12
order: 7
function: Supply-chain risk dashboard on live ship-traffic data
summary: A full-stack supply-chain early-warning dashboard that streams live ship-position data, scores port congestion, forecasts commodity prices, and turns anomalies into plain-English alerts. Built by a team of four in 36 hours at Bitcamp 2026; I led the backend.
status: Hackathon build
award: 4th Place, Bitcamp (Advanced Data Science track)
team: Team of 4, backend lead
tags: [Python, FastAPI, XGBoost, pandas, WebSockets, React, Plotly, Ollama]
github: https://github.com/Jason-Sh1/Bitcamp-2026
features:
  - Streams live AIS vessel messages over WebSocket and filters them to major port regions
  - Computes per-port congestion metrics in a pandas pipeline
  - XGBoost price forecasting and Isolation Forest anomaly detection behind FastAPI routes
  - A local LLM (llama3 via Ollama) writes anomalies up as alerts a logistics manager can act on
specs:
  - { label: Data source, value: "AIS stream (aisstream.io)" }
  - { label: Models, value: "XGBoost, Isolation Forest" }
  - { label: LLM, value: "llama3 via Ollama, local" }
  - { label: Build time, value: "36 hours" }
pipeline:
  - { label: AIS stream, detail: "WebSocket" }
  - { label: Congestion, detail: "pandas" }
  - { label: Forecast + anomalies, detail: "XGBoost, Isolation Forest" }
  - { label: Alerts, detail: "Ollama llama3" }
  - { label: Dashboard, detail: "FastAPI, React, Plotly" }
---

Our bet was that port congestion shows up later in commodity prices, but the signal is buried in raw ship-position data that updates every few seconds. PortPulse was our 36-hour attempt at an early warning.

## What was live and what was synthetic

The ship map runs on the live AIS stream, which reconnects when it drops and falls back to mock data without a key. Three ports showed computed congestion; the other 15 on the globe showed placeholder numbers. There was no congestion history to train on, so the anomaly model learned from a synthetic one, and the price model paired it with two years of real prices. They show the pipeline working, not a proven forecast.
