# Live Scientific Core, Backend, and Native Console Integration Plan

_Last reviewed: 2026-08-19._

## 1. Purpose and authority

This document owns the dependency order and acceptance gates for turning the
existing scientific modules and native console into one live-capable application.
It covers three boundaries:

1. making the scientific core produce usable, revisioned products from real
   replay and live inputs;
2. making an authoritative background service own those products, time, health,
   lifecycle, and recovery;
3. cutting the native console over from an embedded deterministic fixture to
   versioned backend snapshots and deltas.

`planning/01` remains authoritative for durable architecture and process
boundaries. `planning/02` owns clocks, latency, calibration, and evidence
semantics. `planning/03` owns the general iteration map. `planning/12` owns
scientific-to-visual product meaning. `planning/14` owns native-console UX and
rendering. This document owns their current integration sequence.

For this alpha integration path, this document supersedes the older wording in
`planning/03` that treated all desktop-client work as a late activity beginning
only after ground-motion science was complete. Product contracts, fixture-driven
rendering, the backend shell, and IPC may be built earlier. Natural-event product
claims remain gated by their scientific evidence.

## 2. Current structural gap

The repository has three substantial but incompletely connected parts:

```text
acquisition / capture / metadata / replay
    strong and exercised on real provider data

scientific processing
    extensive causal DSP components, but real three-component output is blocked
    before detector-ready frames

native console
    substantial deterministic replay and analysis UI, but it owns an embedded
    fixture and replay clock rather than consuming an authoritative service
```

The immediate scientific blocker is component assembly by exact miniSEED record
boundaries. Real channels are packetized independently, so records overlap in
sample time without sharing identical starts and ends. ADR-0034 defines the
required correction: deterministic time windows populated by sample coverage,
not packet framing.

The immediate application-architecture gap is dual authority:

- `eewd` owns acquisition and capture but not scientific/event/client state;
- `eew-console` owns its bundled scenario, replay clock, and rendered projection;
- no background service publishes an authoritative snapshot and revision stream.

Further visual feature expansion cannot close this gap. The next value comes
from making real and fixture products traverse the same backend/client boundary.

## 3. Target runtime shape

The first user-testable alpha uses a modular-monolith scientific backend and an
independent native console process.

```text
input adapters
├─ bundled deterministic scenario
├─ verified archive replay
└─ bounded live capture / shadow input
          │
          ▼
scientific backend
├─ admission, normalization, component windows, DSP, health
├─ causal detections and phase picks
├─ multi-hypothesis association
├─ point-source and later source tracks
├─ arrival fields
├─ station ground-motion observations
├─ source-predicted / observed / updated shaking products
├─ experimental local decision lifecycle
├─ authoritative replay/live clock
├─ current-product store and revision journal
├─ health, stale, expiry, and cancellation authority
└─ diagnostic exporter
          │
          ▼
versioned local client protocol
├─ initial snapshot
├─ ordered idempotent deltas
├─ replay/control commands
├─ capability and schema negotiation
└─ reconnect / catch-up / resnapshot
          │
          ▼
native console
├─ map, products, stations, lineage, waveform inspection
├─ local presentation preferences and pinned selections
└─ no scientific or lifecycle authority
```

The backend may evolve from `eewd` or enter through a purpose-named application,
but there must be one authoritative implementation of scientific and lifecycle
state. Do not create a second scientific runtime merely to serve the UI.

## 4. Modes

The backend supports the same product contract in three modes.

### 4.1 Offline demo

- no network or private provider data;
- project-authored deterministic scenario;
- complete revision and fault sequence;
- golden ledger and final-state hash;
- default mode for packaging and user testing.

### 4.2 Archive replay

- verified immutable capture or admitted private archive input;
- original-time, accelerated, and step modes;
- historical-scientific evidence class unless captured receipt timing exists;
- exact source, model, configuration, and output lineage.

### 4.3 Live shadow

- bounded live provider input;
- experimental products only;
- no public distribution or protective action;
- complete data-age, latency, health, degraded, and provider-loss state;
- the same scientific code and client protocol used by archive replay.

Mode is part of every snapshot and diagnostic bundle. The console must never
infer mode from which products happen to be present.

## 5. Readiness gates

### 5.1 C0 — real detector-input readiness

C0 passes when:

- ADR-0034 is accepted and implemented;
- component windows use deterministic sample-time coverage;
- records are sliced without altering original evidence;
- alternate legal packetizations produce equivalent detector-ready frames;
- real eligible GSC and PASC three-component streams emit available frames;
- true gaps, overlaps, epoch changes, session changes, and partial coverage remain
  explicit;
- bounded memory, wait, and output latency are measured;
- no reorder-window increase is used to disguise packetization errors.

C0 is an engineering gate. It does not establish detector accuracy.

### 5.2 C1 — real scientific observation readiness

C1 passes for each admitted stream class when:

- the real detector-input path receives a per-stream DSP Gate A verdict;
- causal station health and eligibility are product-reachable;
- causal station ground-motion observations can be emitted where supported;
- input, output, clock, unit, response, validity, and reset lineage is complete;
- unsupported response or component cases remain unavailable with reasons.

Only stream classes with a C1 pass may be used for real-data detector tuning.

### 5.3 C2 — event-product readiness

C2 passes when the backend can produce a deterministic revision stream for:

```text
detection observations
P picks, and S picks where supported
hypothesis birth / update / split / merge / cancel / expiry
point-source origin and location with uncertainty
explicit magnitude state, including unavailable
P- and S-arrival fields
```

A product may be development-unqualified, but it must be typed, bounded,
revisioned, and honest about uncertainty and evidence.

### 5.4 C3 — shaking and decision readiness

C3 passes when the backend can produce and keep distinct:

- causal station observations;
- source-predicted shaking;
- direct observed-motion nowcast;
- observation-updated product;
- fused product only under an explicit named policy;
- MMI or other intensity only with method and uncertainty lineage;
- experimental local issue, update, downgrade, cancel, and expire decisions.

The renderer must not create any of these products.

### 5.5 B0 — backend contract readiness

B0 may be completed against the bundled deterministic scenario while C0/C1 are
in progress. It passes when a headless backend owns:

- replay clock and mode;
- capabilities and schema versions;
- current product state;
- ordered revision journal;
- health, stale, cancellation, and expiry state;
- initial snapshots and idempotent deltas;
- replay commands;
- redacted diagnostic export;
- deterministic final-state and ledger hashes.

B0 is the prerequisite for console cutover. An in-process adapter may assist
tests, but the alpha acceptance path requires a separate backend process and
platform-local IPC.

### 5.6 B1 — real replay backend readiness

B1 passes when the same backend contract can run a verified archive replay and
publish real station, waveform, health, and available scientific products without
special UI-side handling.

### 5.7 B2 — live-shadow backend readiness

B2 passes when bounded live input can drive the same backend while:

- feed and product data age remain visible;
- reconnect, provider loss, and stale state are explicit;
- client disconnect does not stop science;
- no public alert or automation interface is enabled.

### 5.8 U0 — console cutover readiness

U0 passes when `eew-console` no longer owns authoritative scenario time or
scientific state. It consumes a B0 snapshot/delta stream, and the bundled demo is
produced by the backend.

### 5.9 U1 — real-product console readiness

U1 passes when the console can consume B1/B2 products progressively without new
scientific logic or mode-specific rendering paths.

## 6. Backend state model

### 6.1 Product store

The backend maintains one current revision per stable product identity plus the
bounded revision history needed by the console and diagnostic export.

Product families include:

```text
service and feed health
station and channel state
waveform viewport descriptors
detection observations
phase picks
event hypotheses
source revisions
rupture progress
arrival fields
station ground-motion observations
ground-motion and intensity grids
experimental local decisions
```

The store must preserve cancellation, expiry, and supersession. Removing a
product from the current view must not erase why it disappeared.

### 6.2 Revision journal

Every delta carries at least:

```text
protocol schema version
service instance and stream epoch
monotonic sequence number
stable product ID
product kind and revision
operation: upsert / cancel / expire / finalize
created, effective, and expiry times
producer build and configuration identity
input/product lineage reference
```

Deltas are ordered and idempotent. A duplicate is harmless. A sequence gap forces
catch-up or a complete resnapshot; the client must not guess the missing state.

### 6.3 Snapshot

A snapshot is a coherent projection at one journal sequence and includes:

- backend mode and capabilities;
- replay/live clock state;
- service, feed, and scientific health;
- current non-expired products;
- active cancellations and degraded states needed to explain absence;
- schema/build/configuration identities;
- the sequence from which deltas continue.

Snapshot construction must not block the critical scientific path on an
unbounded copy. Use bounded immutable or copy-on-write projections as measured.

### 6.4 Time ownership

The backend owns:

- replay virtual time;
- effective product time;
- receipt and processing monotonic durations;
- live UTC/data-age state;
- expiry and cancellation time.

The console may animate a fixed arrival field against the backend clock for
presentation. It must not advance the scientific clock or create a revision.

## 7. Local protocol and commands

The local protocol remains language-neutral and versioned even when both ends
are Rust. This prevents Rust object layout from becoming the compatibility
contract and supports future diagnostic or alternate clients.

The transport implementation must be bounded, local-only by default, and selected
through a narrow implementation decision. Required behavior is independent of
whether the first transport is a named pipe, Unix-domain socket, or measured
cross-platform equivalent.

### 7.1 Commands

The console may request:

```text
load bundled scenario
open verified replay
play / pause / step / seek / reset / change rate
request waveform viewport at bounded resolution
select saved or demo site
export redacted diagnostics
request resnapshot
shutdown UI connection
```

Scientific products, event identity, source revisions, intensity, decisions,
expiry, and cancellation are not commands the UI may author.

### 7.2 Flow control

- snapshots and deltas have explicit maximum sizes;
- waveform viewport data is requested, decimated, and pixel-bounded;
- slow clients cannot backpressure the scientific critical path indefinitely;
- nonessential waveform/display updates may be coalesced;
- lifecycle, cancellation, expiry, health, and current-event revisions are never
  silently dropped;
- the client is told when coalescing or resnapshot occurred.

## 8. Console integration sequence

### 8.1 Freeze fixture-owned feature expansion

Until B0, console work should be limited to:

- correctness and accessibility fixes;
- backend-client abstraction;
- snapshot/delta projection tests;
- removal of duplicate scientific assumptions;
- rendering and UX behavior required by existing product contracts.

Do not continue broad fixture-only feature expansion while the application
boundary remains unimplemented.

### 8.2 Introduce a client projection

Create a `ConsoleClientState` or equivalent that is updated only by:

- a coherent snapshot;
- ordered deltas;
- local presentation preferences.

The existing scenario-to-view translation should become a backend fixture
producer, not a second client authority.

### 8.3 Cut over the bundled scenario

First cutover:

```text
bundled scenario
→ backend product store and revision journal
→ local protocol
→ console client projection
→ existing eew-viz scene and panels
```

Golden frames and accessibility expectations must remain equivalent unless an
intentional versioned UX change is reviewed.

### 8.4 Add product groups progressively

1. backend/service/feed health and replay clock;
2. real stations, waveform viewports, continuity, and health;
3. detections and picks;
4. hypotheses and source revisions;
5. arrival fields;
6. station ground motion;
7. source prediction, direct nowcast, and observation update;
8. local decision lifecycle.

Each group must enter through the same snapshot/delta contract. Do not add a
direct crate call from the console as an interim shortcut.

### 8.5 Disconnect and stale behavior

On IPC loss the console:

- freezes the last coherent state;
- marks the service disconnected and products stale;
- stops autonomous scientific animation after the allowed clock uncertainty;
- preserves cancellation/expiry already received;
- reconnects and requests catch-up or a new snapshot;
- never displays “healthy” merely because the last frame was healthy.

## 9. Scientific execution order

### Phase 1 — real detector frames

1. finalize ADR-0034 implementation choices;
2. implement fixed deterministic sample-time windows and record slicing;
3. migrate synthetic tests from synchronized packet boundaries to coverage
   properties;
4. rerun real GSC/PASC archive input;
5. close C0.

### Phase 2 — real DSP readiness

1. run independent comparisons on available real frames;
2. fix representation, response, filter, resampling, orientation, and timing
   defects;
3. issue per-stream Gate A verdicts;
4. close C1 for supported streams.

### Phase 3 — station science and event products

1. implement transparent causal detection and phase-pick records;
2. run continuous development exposure;
3. implement bounded multi-hypothesis association;
4. implement point-source location and uncertainty;
5. publish source and arrival-field revisions;
6. close C2 for the development profile.

### Phase 4 — shaking and decision products

1. publish causal station observations;
2. select a development source-prediction baseline through registered evidence;
3. implement direct observed-motion and observation-update tracks separately;
4. implement intensity conversion with method and uncertainty lineage;
5. implement experimental local decision lifecycle;
6. close C3 for the development profile.

Finite-fault inference and calibrated fusion remain later tracks. The backend and
console must support their contracts before their production estimators exist.

## 10. Backend implementation order

Backend work begins in parallel with Phase 1 but does not permit UI cutover until
B0 passes.

1. define service capabilities, product envelopes, snapshot, delta, and command
   schemas;
2. implement the product store and bounded revision journal;
3. run the bundled scenario through the store and journal;
4. implement a headless backend executable and deterministic tests;
5. implement platform-local IPC and reconnect/catch-up;
6. add archive replay as a second input adapter and close B1;
7. attach scientific products as C1–C3 become available;
8. attach bounded live capture and close B2.

The backend must remain runnable and testable without the console.

## 11. Testing matrix

### 11.1 Determinism and state

- fixture replay produces the expected journal and final snapshot hash;
- original-time, accelerated, and step replay end in equivalent state;
- snapshot plus subsequent deltas equals a fresh final snapshot;
- duplicate deltas are harmless;
- out-of-order or missing deltas are rejected and trigger recovery;
- cancelled and expired products do not reappear after reconnect;
- service restart preserves or explicitly resets its stream epoch.

### 11.2 Failure and load

- backend queue saturation and client slowness;
- client disconnect during event revision;
- UI crash and restart;
- backend crash and restart;
- malformed, oversized, and unsupported protocol messages;
- schema-version mismatch;
- replay seek during active products;
- live provider reconnect and stale feed;
- disk or diagnostic-export failure;
- large waveform viewport requests;
- no scientific-core stall caused by rendering or IPC.

### 11.3 UI integration

- current golden frames reproduced from backend-delivered fixture products;
- accessibility tree preserved after cutover;
- all existing replay controls become backend commands;
- disconnected, catching-up, stale, and incompatible-service states are visible;
- UI close/reopen catches up to the same authoritative state;
- no UI path computes MMI, source, arrival, event, or lifecycle state.

### 11.4 Latency

Report separately:

```text
sample evidence → detector-ready frame
frame → detection / pick
newest required pick → hypothesis
hypothesis → source revision
source/observation → shaking product
product commit → local protocol availability
protocol receipt → visual frame
decision commit → audio start, when implemented
```

A fast renderer cannot compensate for stale science, and fast science cannot
compensate for a blocked client projection.

## 12. User-testable alpha acceptance

The integrated alpha is reached when:

- C0, C1, C2, B0, B1, and U0 pass;
- the bundled scenario traverses the real backend/client boundary;
- at least one real archive replay produces station and scientific products;
- the console can display real health, detections, picks, hypotheses, source,
  and arrival fields where produced;
- unavailable magnitude, shaking, or intensity remains explicit;
- UI restart and catch-up work;
- diagnostic export is redacted;
- one-command launch and Windows packaging pass;
- the persistent experimental disclaimer remains;
- software completion, warning capability, and operational qualification remain
  false unless their separate contracts actually pass.

A richer alpha additionally closes C3 and displays real development shaking and
local decision lifecycle. That is the preferred campaign endpoint before broad
user testing.

## 13. Prohibited shortcuts

Do not:

- increase the reorder deadline to compensate for record-boundary grouping;
- let the console call scientific crates directly as a temporary live path;
- let the console own replay time after U0;
- let the renderer calculate MMI, wavefronts, source products, or decisions;
- maintain separate backend and UI event identities;
- send raw full-rate waveforms continuously when a bounded viewport suffices;
- hide sequence gaps by applying later deltas;
- treat fixture rendering as backend integration;
- claim live readiness because the UI can animate synthetic products;
- enable public alerts or protective action.

## 14. Immediate execution cursor

The immediate sequence is:

```text
finalize and implement ADR-0034
→ emit usable real three-component detector frames
→ complete per-stream real DSP review
→ build B0 backend state/journal/protocol against the bundled scenario
→ cut the console over through U0
→ implement detector/picker/association/point source
→ attach real scientific revisions through B1/U1
→ implement ground-motion/intensity/decision products
→ run live shadow through B2
→ package and user-test
```

B0 engineering may proceed in parallel with ADR-0034 and Gate A work. The
console cutover itself waits until B0 is coherent and tested.