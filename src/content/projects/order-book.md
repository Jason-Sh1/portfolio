---
title: Order Book
tone: sky
date: 2026-10-31
order: 4
function: C++20 limit order book and matching engine, benchmarked against std::map
summary: A single-threaded limit order book and matching engine in C++20 with price-time priority. An array-based book runs 55 to 56 million mixed operations a second, 2.6 to 2.7 times a textbook std::map book on the same order stream, and is checked against a slow reference book after every operation.
status: Complete
tags: [C++20, CMake, GoogleTest, Google Benchmark]
features:
  - Limit, market, cancel and modify orders with partial fills, matched by best price and then arrival time
  - Array book with price levels indexed by price, orders in a slab pool linked into intrusive FIFO queues, an open-addressing id map, and a two-level bitmap to find the next best price
  - Differential testing against a simple reference book on random order streams, compared after every operation
  - Order-stream generator and CSV replay tool, plus per-operation latency measured with rdtsc
specs:
  - { label: Throughput, value: "55–56 M mixed ops/s, about 18 ns per op" }
  - { label: Versus std::map book, value: "2.6–2.7× on the mixed stream, 2.1× on a market-heavy one" }
  - { label: Latency, value: "p50 24–25 ns, p99 about 100–120 ns" }
  - { label: Tests, value: "92, passing in Release and under ASan/UBSan" }
  - { label: Conditions, value: "Intel Core Ultra 9 288V laptop, WSL2, g++ -O3" }
pipeline:
  - { label: Order stream, detail: "generator or CSV" }
  - { label: Validate }
  - { label: Match, detail: "price-time priority" }
  - { label: Book update, detail: "array levels, bitmap" }
  - { label: Trades out }
---

A matching engine lives or dies on two things: never getting a fill wrong, and doing the common operations in a handful of nanoseconds. This project builds both versions, the textbook one and the fast one, and measures the gap.

## Two books, one test suite

The comparison book uses `std::map` of price levels with `std::list` queues, the design most people write first. The fast book keeps price levels in an array indexed by price, keeps orders in a slab pool linked into intrusive FIFO queues, finds orders by id with an open-addressing hash map, and finds the next best price with a two-level bitmap. Both run the same typed tests, and a slow reference book replays random streams and checks the fast book after every single operation.

## Numbers, with their conditions

The mixed workload is 60% limit orders, 5% market orders, 25% cancels and 10% modifies. The figures were measured on a laptop inside WSL2, not on a pinned, frequency-locked bare-metal machine, and the results file says so. CI runs clang-format, clang-tidy, the tests in Release and under AddressSanitizer and UndefinedBehaviorSanitizer, and a smoke run of the tools and benchmarks.
