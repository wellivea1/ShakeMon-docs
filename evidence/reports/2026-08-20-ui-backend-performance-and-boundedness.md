# UI and backend performance and boundedness

- Date: 2026-08-20
- Evidence class: 6 (component measurement on one machine)
- Scope: campaign section 11, against the budgets in planning document 14
  section 11
- Reproduce: `cargo xtask perf` and
  `eew-console --frame-report <frames>` on a release build

## 1. What this is and is not

Campaign section 11 says "measure rather than claim". These are measurements
taken on one developer machine — `x86_64-pc-windows-msvc`, integrated graphics,
release build for anything involving the renderer. They are not a benchmark
result for the project, they are not comparative, and one machine is not a
population. What they establish is whether this implementation is anywhere near
the budgets document 14 already owns, and whether anything is unbounded.

Timings are p50/p95/max over repeated runs, never means. A mean hides the tail
and the tail is what a user notices.

## 2. Against the document 14 budgets

| Budget | Value | Measured | Verdict |
|---|---|---|---|
| Frame time | ≤ 8 ms at 1280×800 | p50 **1.25 ms**, p95 1.76 ms, max 2.32 ms | pass |
| Input → photon | < 50 ms | framed command p95 0.20 ms + frame p95 1.76 ms ≈ **2 ms** | pass |
| Paused repaint | on input only, no idle burn | **0.00 %** of one core, console and daemon | pass, after a fix |
| New revision → on-screen | ≤ 250 ms | framed round trip p95 **0.20 ms** + one frame | pass |
| Cold start → first frame | < 1.5 s | **383 ms** | pass |
| RSS with bundled scenario | < 400 MB | console **301 MB**, daemon **11 MB** | pass |
| Field texture upload | on revision change only | **not measured** | unestablished |

The margins are large enough that the interesting result is not "pass" but the
one that failed and was fixed, below.

## 3. Backend measurements

`cargo xtask perf`, 200 runs each, in process against the real service, store,
and framing.

| Measurement | p50 | p95 | max |
|---|---|---|---|
| Command round trip, in process | 4 µs | 16 µs | 1366 µs |
| Command round trip, framed | 137 µs | 198 µs | 5860 µs |
| Snapshot construction | 740 µs | 842 µs | 1253 µs |
| Viewport request | 474 µs | 535 µs | 722 µs |
| Delta construction | 611 µs | 754 µs | 754 µs |
| Catch-up from journal | 1571 µs | 2085 µs | 2657 µs |
| Reconnect to first snapshot | 22.2 ms | 24.3 ms | 29.1 ms |

Sizes:

- Snapshot: 15 products, **216,838 bytes** serialized.
- Bundled scenario: 4 deltas, 208,539 bytes total.
- Historical session retention: 3 channels, 60 records, 6,000 samples,
  **24,000 bytes** of admitted samples. The verified file bytes are consumed on
  read and not retained.

Two things worth naming rather than leaving in a table.

**Reconnect is two orders of magnitude slower than every other backend
operation** — 22 ms against microseconds. It is the 217 KB snapshot being
serialized, framed, written, and decoded. Nothing in document 14 budgets a
reconnect, so this is not a failure; it is the number to watch if the snapshot
grows, because it scales with it and it is what a user waits through after a
backend restart.

**The delta figures rest on four samples.** The bundled scenario publishes four
deltas across its whole duration, so its p95 is a p95 of four numbers and means
very little. Throughput under a real product rate is unmeasured, and will stay
so until something produces products at a rate.

## 4. The budget that failed

**Paused repaint burned 3.9 % of one core doing nothing.**

Document 14 budgets "paused repaint: on input only (reactive; no idle burn)".
The console requested a repaint on every frame for as long as it was connected,
and the connection worker polled its request channel on a 10 ms timer, waking a
hundred times a second whether or not anything had happened. Both ran forever,
paused or not, with no products arriving and no input.

The suite could not see this. Every test passed; the console drew correctly; the
frame time was well inside budget. What it cost was a laptop battery.

Fixed by making both halves event-driven. The connection worker holds a handle
to the egui context and asks for exactly one frame when it has applied something
the console would draw; the console requests frames only while the clock is
actually running. The worker's request channel became a `tokio` channel so its
loop awaits both sides instead of polling one on a timer.

Measured after: **0.00 %** of one core, console and daemon, over 15 seconds
paused and connected. Under continuous frame production — the accelerated-replay
worst case — the console uses 2 % of one core.

## 5. Boundedness

Section 11 permits no unbounded queue, journal, waveform response, cache, map
layer, or notification backlog.

| Thing | Bound |
|---|---|
| Journal entries | 100,000 |
| Snapshot products | 10,000 |
| Delta changes | 1,024 |
| Waveform viewport samples | 262,144 |
| Waveform viewport points | 8,192 |
| Message bytes | 16,777,216 |
| Archive records per object | 200,000 |
| Session referenced files | 256 |
| Session referenced bytes | 536,870,912 |
| Session channels | 1,024 |
| Identifier bytes | 160 |
| Completed commands retained | 4,096 |
| Console request queue | 64 |
| Console incoming frames | 8 |
| Notification acknowledgements | the presented set |

Two of these are new.

**A burst of 300 superseded viewport requests leaves exactly one viewport
product.** A user dragging a window edge produces one request per frame; the
measurement confirms they revise one product rather than accumulate.

**Acknowledgements were unbounded.** The alert router retained every
acknowledged decision identity and cleared them only on a backend restart, so a
console running for a day accumulated one per alert for ever. They are now
pruned to the presented set: an acknowledgement means "I have seen this alert",
and once the alert is gone there is nothing left to have seen. It also fixed a
second-order bug — a decision identity re-issued later would have stayed silent
because a previous instance of it had been acknowledged.

## 6. Not measured

Stated rather than estimated:

- Field texture upload frequency.
- Frame time at display sizes other than 1280×800.
- Delta throughput at a realistic product rate — nothing produces products at a
  rate yet.
- Anything on hardware other than this machine.
- Anything under a live provider, which does not exist.

## 7. Claim limits

These are engineering measurements of a program that produces no scientific
result. They say nothing about detector accuracy, warning time, or latency to a
user in an earthquake, and a fast console is not evidence of any of those. The
system remains experimental, has no warning capability, and is not operationally
qualified.
