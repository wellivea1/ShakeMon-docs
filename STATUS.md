# Project Status

Last updated: 2026-08-19

Terminal status: **Checkpoint — continuation required**

## 1. Repository and claim state

- Public code repository: private `wellivea1/seismic-code`.
- Public `main`: `cde5cce` (`Add the deterministic sample grid ADR-0034 windows
  are defined on`). C0 in progress; draft PR #40 carries the assembler
  switchover, deliberately unmerged while red.
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Latest reported local gate on Rust 1.97.0: `cargo xtask ci` exit 0,
  **829 tests passed, 0 skipped**.
- Hosted GitHub Actions remains blocked by the account billing/spending
  condition. Hosted results are **unobserved**, not code failures.
- Release stage: R0 experimental/offline research.
- License: GPL-3.0-only.
- Software complete: **false**.
- Operationally qualified: **false**.
- Warning capability: **absent**.

The completion matrix predates much of the recent real-data, product-contract,
reference-model, acquisition-hardening, and native-console work. Reconcile it by
product reachability during the next implementation packages; do not use its old
row counts as a current progress percentage.

## 2. Current capability by plane

### Data plane — substantial

Product-reachable and real-data-evidenced work includes:

- bounded SeedLink and HTTPS acquisition;
- immutable capture and deterministic replay;
- manifest-derived SCEDC acquisition;
- receipt-bound trusted resume;
- opaque listing/GET entity-tag comparison;
- typed provider/transport stop conditions;
- miniSEED 2/3 admission;
- representation-precision continuity;
- exact-source StationXML admission after the narrow vendored model repair;
- structured exclusion of underspecified channels;
- private corpus integrity and rights boundaries.

### Scientific processing plane — built but blocked before usable real frames

Real archive input reaches normalization and the composed DSP pipeline with no
hard pipeline failure, but every real frame is unavailable because
`ComponentAssembler` groups records only when their exact start and end
boundaries match.

Real Steim2 components are packetized independently. On the measured 1,200-record
GSC slice, exact `(start, end)` pairs were shared by:

| Components sharing a pair | Count |
|---|---:|
| 1 | 1,104 |
| 2 | 48 |
| 3 | **0** |

The pipeline reproduces that distribution exactly. The reorder deadline is not
the cause and must not be increased to mask it.

ADR-0034 is **accepted** and its twelve bounded implementation decisions are
settled. Implementation is under way:

- the deterministic sample grid is **merged** (public PR #39). It is anchored to
  the instrument's own sample phase rather than to UTC midnight, because real
  records measured 8.300/8.391/8.393/8.394 ms past the second against a 10 ms
  sample period and a UTC-anchored grid would have rejected every one of them;
- the assembler switchover to grid windows and sample slices is preserved
  **unmerged** in draft public PR #40, where 21 tests fail by design.

Two kinds of work remain, both consequences of the design rather than incidental
breakage:

1. **Fixtures below window scale.** Most assembler tests use four-sample records
   that cover 4 of a window's 100 samples. Partial coverage is not coverage
   (decision 7), so those windows are correctly no longer eligible and the
   fixtures must become window-sized.
2. **Five downstream modules still process a whole record per window.**
   `causal_filter`, `response_correction`, `causal_resampling`,
   `orientation_transform` and `component_coherence` each iterate `records()`,
   so a record spanning seven windows would be processed seven times. They must
   iterate `slices()` and read the named sample range.

`assemble_window` must also compute eligibility from coverage completeness
rather than from record count. Then the campaign §8 invariant tests, then the §9
real-data proof on `CI.GSC..HN[ZNE]` and `CI.PASC.00.HH[ZNE]`.

Until that lands:

- real detector-ready Z/N/E frames do not exist;
- the independent whole-chain DSP comparison cannot finish;
- DSP Gate A cannot close;
- real detector tuning is blocked.

### Product-contract and reference plane — substantial

The repository has:

- versioned Rust source, rupture, arrival, ground-motion, intensity, and grid
  contracts;
- cross-language deterministic vectors;
- offline DSP, fault, arrival, intensity, and fault-injection references;
- explicit separation of predicted, observed, updated, fused, and finalized
  products.

These are contracts and references, not production estimators.

### Presentation plane — substantial but fixture-owned

The Rust-native console and `eew-viz` provide:

- deterministic map and software-rasterizer paths;
- replay controls;
- Map, Products, Stations, and Lineage views;
- layer control, generated legends, inspection, graticule, scale, and provenance;
- finite-fault rupture and noncircular P/S front rendering;
- uncertainty, missing, stale, extrapolated, and clipped states;
- golden frames;
- bundled fonts and explicit graphics backends;
- keyboard and AccessKit coverage;
- verification on a physical 1920×1080 display.

The console still owns `scenario::Bundled`, replay time, and its current product
projection. It is a high-quality deterministic scientific replay application,
not yet the client of an authoritative backend.

### Backend and application integration — absent

`eewd` owns acquisition/capture only. There is no headless authority for:

- scientific product revisions;
- event identity and lifecycle;
- replay/live clock shared with clients;
- current-product store and revision journal;
- local snapshot/delta protocol;
- reconnect and catch-up;
- decision cancellation/expiry;
- redacted diagnostic export;
- console state recovery.

## 3. Current program direction

The current normative integration plan is:

```text
planning/15-live-scientific-backend-console-integration-plan.md
```

The project will not continue choosing between “finish every scientific stage
before client work” and “keep polishing a fixture console.” The sequence is:

```text
fix real detector-input assembly
+ build the authoritative backend contract against the bundled scenario
→ close real DSP readiness
→ cut the console over to backend snapshots and deltas
→ add detector/picker/association/source products
→ add ground-motion/intensity/decision products
→ run archive replay and live shadow through the same client path
```

Broad fixture-only console feature expansion is paused. Console work remains
appropriate for correctness, accessibility, backend-client abstraction,
snapshot/delta projection, and integration behavior.

## 4. Readiness gates

### C0 — real detector-input readiness

- ADR-0034 implemented;
- deterministic sample-time windows;
- record slicing and complete coverage semantics;
- packetization invariance;
- available real GSC and PASC three-component frames;
- true gaps, overlaps, resets, and partial coverage retained;
- bounded memory and latency.

### C1 — real scientific observation readiness

- per-stream DSP Gate A verdicts;
- real station health and eligibility;
- real detector-ready frames with complete timing, units, response, validity,
  and reset lineage;
- causal station ground-motion observations where supported.

### C2 — event-product readiness

- detections and picks;
- bounded multi-hypothesis lifecycle;
- point-source origin/location and uncertainty;
- explicit magnitude state;
- P/S arrival-field revisions.

### C3 — shaking and decision readiness

- station observations;
- source prediction;
- direct observed nowcast;
- observation update;
- explicit fusion only under a named policy;
- intensity with method and uncertainty;
- local experimental issue/update/cancel/expire lifecycle.

### B0 — backend contract readiness

- headless backend owns fixture clock, product store, revision journal, health,
  snapshots, deltas, commands, cancellation, expiry, and diagnostics;
- deterministic final state;
- test adapter plus separate-process local IPC acceptance path.

### B1/B2 — archive and live readiness

- B1: verified archive replay through the same backend contract;
- B2: bounded live shadow with visible data age, reconnect, provider loss, and
  no public alerts.

### U0/U1 — console cutover

- U0: console consumes backend fixture snapshots/deltas and no longer owns the
  authoritative scenario clock or scientific state;
- U1: real station and scientific product groups enter through the same contract
  without mode-specific or UI-scientific shortcuts.

## 5. Immediate implementation packages

### Package A — implement ADR-0034

1. resolve the fixed window grid and sample-slicing contract;
2. make coverage, not record framing, determine component membership;
3. migrate synchronized-packet tests to coverage properties;
4. preserve true gap/overlap/reset behavior;
5. rerun GSC and PASC real archive input;
6. close C0.

### Package B — backend B0 in parallel

1. define versioned capability, snapshot, delta, command, and error schemas;
2. implement the current-product store and bounded revision journal;
3. run the bundled scenario through that authority;
4. implement a headless backend executable;
5. implement deterministic snapshot/delta and reconnect tests;
6. add local IPC and redacted diagnostics;
7. close B0.

### Package C — real DSP and science

1. run the independent whole-chain comparison on available real frames;
2. issue per-stream Gate A verdicts and close C1 where supported;
3. implement transparent causal detection and P picking;
4. run continuous development exposure;
5. implement multi-hypothesis association and point-source location;
6. publish source and arrival revisions; close C2.

### Package D — console cutover

1. introduce a console client projection updated only by snapshots and deltas;
2. move the bundled scenario and replay clock behind the backend;
3. preserve golden frames and accessibility expectations;
4. add disconnected, catching-up, stale, and incompatible-service states;
5. verify UI close/reopen catch-up; close U0.

### Package E — shaking, decisions, and live shadow

1. publish causal station ground-motion observations;
2. select a development source-prediction baseline through evidence;
3. implement direct nowcast and observation update separately;
4. publish intensity without renderer-side conversion;
5. implement local experimental decision lifecycle; close C3;
6. attach archive replay and live shadow; close B1/B2 and U1;
7. add packaging and user-test flows.

## 6. Architecture constraints

- One authoritative scientific/event/lifecycle implementation.
- The backend remains runnable without the console.
- The console remains presentation-only after U0.
- No direct console-to-scientific-crate live shortcut.
- No renderer-side source, MMI, arrival, fusion, or decision computation.
- Bounded queues, protocol messages, waveform viewport requests, and revision
  history.
- Slow or disconnected clients cannot stall the scientific critical path.
- Sequence gaps force catch-up or resnapshot; they are never ignored.
- Event lifecycle and local decision actions remain separate.
- Direct observed motion remains independent of source association.
- Public warning and protective action remain disabled.

## 7. Integration and failure tests

Required before the integrated alpha:

- snapshot plus deltas equals a fresh final snapshot;
- duplicate deltas are harmless;
- missing or out-of-order deltas trigger recovery;
- UI restart obtains coherent current state;
- backend restart has explicit stream-epoch behavior;
- client slowness and queue saturation do not block science;
- stale, disconnected, catching-up, and incompatible states are visible;
- golden frames are reproduced from backend-delivered fixture products;
- replay original-time, accelerated, and step modes converge to equivalent
  final state;
- no private waveform, metadata, token, username, or local path enters diagnostic
  export or packages.

## 8. Current risks

- ADR-0034 is still proposed rather than implemented.
- Record slicing changes the inputs seen by every downstream DSP stage and needs
  careful continuity/reset tests.
- Detector, picker, association, location, magnitude, real arrival, ground-motion,
  intensity, and decision producers are absent.
- A fixture-backed backend can become another demo shell if it is not connected
  promptly to archive replay and real scientific products.
- The native console is sophisticated enough that additional polish has lower
  value than integration.
- The completion matrix is stale.
- Hosted cross-platform CI remains unobserved.

None of these is an external blocker to the next software work.

## 9. Exact next action

Begin two work packages from current `main`:

```text
A. implement ADR-0034 coverage-based component windows and real-frame proof
B. implement backend B0 schemas, product store, revision journal, and bundled-
   scenario headless service
```

Merge each only on current local gates. Then close real DSP readiness and cut the
console over through U0.

Persistent user-facing boundary:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```