# Scientific Backend, Historical UI Alpha, and Live Detection/Alerting Integration Plan

_Last reviewed: 2026-08-20._

## 1. Purpose and authority

This document owns the current convergence sequence for the scientific core,
authoritative backend, local client protocol, native console, live detection,
and local experimental alert delivery.

The first user-testable real-data UI is **historical playback**. That is a
staging decision, not a change in the end goal. The project continues from
historical playback into system-generated historical detection, live shadow
detection, and real-time alerting.

`planning/01` remains authoritative for durable architecture and process
boundaries. `planning/02` owns clocks, latency, calibration, evidence classes,
and claim semantics. `planning/03` owns the general scientific iteration map.
`planning/08` owns detector and phase-picker evidence. `planning/12` owns the
meaning of source, arrival, shaking, intensity, uncertainty, and lifecycle
products. `planning/14` owns native-console presentation and interaction. This
document owns how those systems are connected and in what order they become
user-testable.

Historical playback must not become a permanent substitute for live detection.
Live detection must not be rushed into the UI before the same backend, product,
recovery, and evidence boundaries work in replay.

## 2. Current application state

The repository contains three substantial but incompletely connected systems:

```text
acquisition / capture / metadata / replay
    strong and exercised on real provider data

scientific processing
    extensive causal DSP components, but C0 and real DSP Gate A remain open

native console
    substantial deterministic visualization and interaction, but fixture-owned
    scenario time and state
```

The principal application gap is authority:

- `eewd` owns acquisition and capture, not current scientific/product/client
  state;
- `eew-console` owns the bundled scenario and replay clock;
- no headless service publishes one coherent snapshot and ordered revision
  stream;
- no real archive or live input reaches the console through that service.

The current C0 pull request is a large scientific branch and must not absorb the
backend or UI campaign. Backend and console integration proceed from `main` in
parallel with focused repair and review of that branch.

## 3. End-state runtime

```text
input adapters
├─ bundled deterministic scenario
├─ verified historical archive or immutable capture
└─ bounded live provider input
          │
          ▼
authoritative scientific backend
├─ admission, normalization, component windows, DSP, health
├─ detections, picks, association, source and magnitude revisions
├─ arrival, ground-motion, intensity, and decision products
├─ replay/live clock and mode
├─ current-product store and bounded revision journal
├─ stale, cancel, expire, reconnect, and fault authority
└─ redacted diagnostics
          │
          ▼
versioned local client protocol
├─ coherent snapshot
├─ ordered idempotent deltas
├─ replay, viewport, and diagnostic commands
├─ capability/schema negotiation
└─ reconnect, catch-up, and resnapshot
          │
          ▼
native console
├─ map, products, stations, lineage, and waveform inspection
├─ replay and live operational views
├─ local presentation preferences
└─ no scientific, lifecycle, or alert-decision authority
          │
          ▼
local experimental alert outputs, when A1 passes
├─ in-app alert state
├─ desktop notification
└─ bounded audio delivery
```

There is one scientific and lifecycle authority. Historical, live-shadow, and
alerting modes use the same product identities and client projection.

## 4. Explicit operating modes

Mode is part of every snapshot, delta stream, diagnostic bundle, and visible
console state.

### 4.1 Offline demo

- project-authored deterministic scenario;
- no private provider data or network dependency;
- complete update, cancellation, expiry, disconnect, and fault sequence;
- deterministic journal and final-state hashes.

### 4.2 Historical playback

- verified real waveforms and metadata;
- original-time, accelerated, step, and seek operation;
- real station/channel availability, waveform, gap, metadata, and health views;
- optional externally reviewed event/source overlay, explicitly labeled as an
  external historical reference;
- no implication that the system detected the event.

This is the first real-data user alpha.

### 4.3 Historical system-detection replay

- the project detector, picker, association, location, and later shaking chain
  run causally over historical inputs;
- system-generated products remain visually distinct from external reference
  products;
- performance is evaluated against protected labels and baselines.

### 4.4 Live shadow

- bounded live provider input drives the same scientific backend;
- detections, hypotheses, sources, shaking, and decisions are experimental;
- data age, processing latency, provider loss, degradation, and stale state are
  continuously visible;
- no user-facing protective alert is emitted.

### 4.5 Live alerting development

- the live-shadow scientific path remains unchanged;
- qualified experimental decision products may drive opt-in local in-app,
  desktop, and audio notifications;
- every alert update, downgrade, cancellation, expiry, and stale transition is
  preserved;
- public distribution and automated protective action remain disabled.

## 5. Scientific readiness gates

### 5.1 C0 — detector-input engineering readiness

C0 requires deterministic sample-coverage windows, packetization-invariant
slicing, real available three-component frames, explicit gaps/overlaps/partial
coverage, and bounded memory and wait. It does not establish detector accuracy.

A partial channel window must fail closed **before any stateful health, filter,
response-correction, resampling, orientation, coherence, or detector history is
mutated**. The next complete window after a partial one must equal an equivalent
fresh or explicitly reset stream.

Sample slices must share immutable record storage. Copying a complete normalized
record into every covered window is not a semantic reference and does not meet
the bounded-memory requirement. Retained record, sample, window, and byte
bounds must be measured and tested.

### 5.2 C1 — real DSP readiness

C1 is issued per supported stream class after independent natural-record review
of decoded samples, timing, metadata epoch, response, filtering, resampling,
orientation, validity, reset, and lineage. Only C1-passing streams may support
real detector tuning or live scientific claims.

### 5.3 C2 — event-product readiness

C2 requires bounded, revisioned, and statistically evaluated:

```text
detections
P picks and supported S picks
hypothesis birth/update/split/merge/cancel/expiry
point-source origin and location with uncertainty
explicit magnitude state, including unavailable
P- and S-arrival fields
```

### 5.4 C3 — shaking and decision readiness

C3 requires distinct station observations, source prediction, direct observed
motion, observation updates, explicit fusion policy where used, intensity with
method/uncertainty, and experimental issue/update/downgrade/cancel/expire
decisions. The renderer creates none of these values.

## 6. Backend and console readiness gates

### 6.1 B0 — authoritative fixture backend

A separate headless process owns mode, replay clock, capabilities, product
state, revision journal, stale/cancel/expire state, snapshots, deltas, replay
commands, and redacted diagnostics. The bundled scenario traverses this path.

### 6.2 U0 — console authority cutover

`eew-console` consumes only backend snapshots, ordered deltas, command results,
and local presentation preferences. It no longer owns scientific state or
replay time. Existing golden frames and accessibility behavior remain valid.

### 6.3 B1 — historical backend

The same backend opens a verified archive/capture and publishes real station,
channel, waveform-viewport, metadata, gap, health, and any scientifically
available products. There is no archive-specific UI shortcut.

### 6.4 U1 — progressive real-product console

The console renders B1/B2 product groups without mode-specific scientific
logic. Unsupported products remain explicitly unavailable.

### 6.5 B2 — live-shadow backend

Bounded live input drives the same store and journal while provider loss, data
age, latency, reconnect, degradation, and stale state remain explicit. Client
failure does not stop scientific processing.

## 7. User-testable release packages

These packages are integration checkpoints, not new scientific evidence classes.

### 7.1 P0 — backend-driven deterministic console

Requires B0 and U0. It supports UI, protocol, reconnect, lifecycle, accessibility,
and packaging tests without claiming real-data science.

### 7.2 H1 — real historical playback alpha

Requires B0, U0, B1, and the relevant ingestion/admission gates. It does **not**
require C2.

A user can:

1. launch backend and console with one command;
2. open a verified historical session;
3. play, pause, step, seek, reset, and change rate;
4. inspect real waveforms with units and metadata epochs;
5. see gaps, overlaps, component availability, health, data quality, and
   processing availability;
6. select stations from map, table, or waveform view with synchronized focus;
7. use an externally reviewed event/source overlay when supplied, visibly
   labeled `external historical reference` and `system detection unavailable`;
8. disconnect/reconnect or restart the UI without corrupting backend state;
9. export a redacted diagnostic bundle;
10. encounter typed unavailable states instead of fabricated detections,
    magnitude, intensity, or alerts.

Raw/admitted waveform playback may enter H1 before C0/C1. Each processed
representation appears only where its own gate permits it.

### 7.3 H2 — historical system-detection alpha

Requires supported C1 and C2 products through B1/U1. The UI displays the
project's detections, picks, hypotheses, source revisions, arrivals, and later
shaking alongside—not in place of—external reference truth.

### 7.4 L1 — live-shadow detection alpha

Requires B2, U1, and C0/C1/C2 for the specific live stream profile. The console
shows real-time detections and revisions, but no protective notification is
issued.

### 7.5 A1 — local real-time alerting alpha

Requires L1, the applicable C3 decision profile, and a tested notification
router. It adds opt-in local in-app, desktop, and audio delivery. It does not
establish operational qualification or official warning status.

## 8. Historical playback is the initial UI path, not the terminal path

Historical playback is selected first because it supports meaningful user tests
without inventing detector performance:

- genuine waveform density, station geometry, gaps, metadata, and data volume;
- deterministic replay and reproducible bug reports;
- event-centered navigation through externally reviewed references;
- backend/client synchronization and recovery;
- realistic waveform viewport and rendering load.

After H1, the same UI is progressively populated by system-generated historical
products, then live-shadow products, then alert decisions. No replacement UI is
built for live operation.

## 9. Backend state and protocol

The backend owns one current revision per stable product ID and bounded history
for catch-up and diagnostics. Product removal preserves whether it was cancelled,
expired, finalized, superseded, or made unavailable.

Every mutation carries:

```text
protocol and payload schema versions
service instance and stream epoch
sequence and previous sequence
stable product ID, kind, and revision
upsert / finalize / cancel / expire operation
created, effective, and expiry times
producer build/configuration identity
lineage and optional canonical hash
```

A coherent snapshot is tied to one journal sequence. Exact duplicates are
idempotent; conflicting duplicates, gaps, out-of-order deltas, unknown schemas,
and stream-epoch mismatches trigger typed recovery. The client never guesses.

Waveform data is requested through bounded, decimated, pixel-aware viewport
commands. Full-rate continuous waveform broadcast is prohibited.

## 10. Console implementation sequence

### 10.1 Establish the client projection

Introduce `ConsoleClientState` or equivalent. Its authoritative inputs are:

- server hello/capabilities;
- coherent snapshot;
- ordered deltas;
- command results;
- local presentation preferences.

The fixture becomes a backend producer. It is not retained as a second console
authority.

### 10.2 Complete P0

- move replay controls behind backend commands;
- preserve map, products, stations, lineage, inspector, layers, legends,
  accessibility, keyboard use, and deterministic rendering;
- implement connecting, compatible, catching-up, resnapshotting, disconnected,
  incompatible, and backend-failed states;
- freeze the last coherent state on loss and mark it stale.

### 10.3 Complete H1

- add session selection/opening and archive validation UX;
- add synchronized station map/table/waveform selection;
- add bounded waveform viewports with loading, unavailable, clipped, gapped,
  and stale states;
- show raw/admitted/physical/corrected representations only when available and
  never silently substitute one for another;
- show external reviewed event/source provenance and keep it visually distinct
  from system products;
- support deterministic playback at original and accelerated rates plus step and
  seek;
- add redacted diagnostics and a user-test feedback identifier.

### 10.4 Complete H2 and L1

Progressively add detections, picks, hypotheses, sources, arrivals, station
motion, shaking, intensity, and decision products through the same reducer and
scene path. Add no direct scientific-core calls.

Live UX must expose:

```text
provider connection and reconnect
waveform/data age
processing and product age
current latency decomposition
scientific eligibility/degradation
last coherent revision and stream epoch
stale, cancelled, expired, and superseded state
```

### 10.5 Complete A1

The notification router consumes backend decision products. The UI may manage
local notification preferences, acknowledgement, and mute state; it may not
issue or cancel a scientific decision.

Test:

- initial issue, update, downgrade, cancellation, and expiry;
- duplicate/reordered delivery;
- backend and UI restart;
- stale feed while an alert is active;
- audio start latency and cancellation latency;
- desktop notification replacement rather than uncontrolled stacking;
- accessibility and a non-audio equivalent;
- persistent experimental-source labeling.

## 11. Scientific execution sequence

Scientific work continues in parallel with P0/H1:

```text
C0 detector-input repair and review
→ C1 real DSP verdicts
→ detector and P picker
→ continuous historical exposure and statistical evaluation
→ association and point-source location
→ C2 historical system-detection products
→ source/shaking/intensity/decision work
→ C3
→ measured live packetization and timing
→ B2/L1 live shadow
→ A1 local alerting
```

Historical replay validates algorithms and UI behavior. Captured live receipt
timing is still required for live latency and warning-time claims.

## 12. Testing requirements

### 12.1 State and protocol

- snapshot plus deltas equals a fresh final snapshot;
- exact duplicate idempotency and conflicting duplicate rejection;
- gap/out-of-order recovery;
- restart and stream-epoch behavior;
- cancellation/expiry persistence;
- bounded queues, snapshots, journals, commands, and viewport responses;
- slow/disconnected UI cannot block science.

### 12.2 Historical UI

- deterministic original-time, accelerated, step, and seek results;
- real waveform viewport correctness against admitted samples;
- gap and metadata-epoch placement;
- external-reference versus system-product separation;
- synchronized map/table/waveform selection;
- golden frames, AccessKit, keyboard, scaling, and physical-display review;
- clean install and one-command launch on Windows.

### 12.3 Live and alerting

Report separately:

```text
provider receipt → admitted record
admitted record → detector-ready frame
frame → detection/pick
required picks → hypothesis/source revision
source/observation → shaking/decision
product commit → protocol availability
protocol receipt → rendered frame
alert decision commit → desktop/audio start
cancel commit → notification/audio stop
```

Test provider loss, stale clocks, reconnect, clock jumps, queue saturation,
client restart, duplicate revisions, and alert cancellation under load.

## 13. Churn and review controls

### 13.1 Pull-request scope

- one implementation concern per PR;
- target at most about 2,500 changed non-generated source lines;
- a larger PR must be split or carry an explicit subsystem review plan with
  independent sign-off for each section;
- generated numerical fixtures are separate files/commits, hash-verified, and
  excluded from the human source-line count;
- do not append backend or UI work to the current C0 branch.

### 13.2 Record proportionality

- routine engineering uses code, tests, and one commit series;
- one ADR only for a material durable alternative/consequence decision;
- one registration and one consolidated report per gate-changing scientific
  comparison;
- no status-only commit after every code commit;
- `STATUS.md` remains a concise current cursor, not a milestone history.

### 13.3 Module concentration

Before adding another major feature to a module already above roughly 1,500
lines, extract stable responsibilities without behavior change. In particular,
component assembly, response design, runtime correction, and their tests should
not continue growing as single review surfaces.

Refactoring must preserve product hashes and tests and must not become a new
framework campaign.

## 14. Current PR #40 disposition

PR #40 is frozen for focused review. It is not merge-ready merely because local
gates passed.

Before merge, require:

1. partial or incomplete sample coverage is rejected before any stateful DSP
   history is updated, with a next-window equivalence/reset test;
2. sample slices share immutable record storage instead of cloning full waveform
   and physical vectors per covered window, with measured retained-byte bounds;
3. `AssembledComponentWindow::records()` either returns every contributing
   record as documented or is renamed/recontracted as representative records;
4. component-window, digital-chain/equalizer, resampling, and archive-runner
   sections receive focused review;
5. the exact reviewed head remains locally green;
6. hosted CI executes, or the maintainer records an explicit temporary policy
   for the external runner outage after independent review.

C0 and DSP Gate A remain open after merge unless their separate evidence passes.

## 15. Immediate execution cursor

```text
A. stop expansion of PR #40; correct the review blockers and obtain focused review
B. begin B0 from public main against the bundled deterministic scenario
C. cut the console over through U0 and complete P0
D. add B1 historical archive playback and complete H1 user testing
E. continue C0/C1, then detector/picker/association/source work through C2
F. feed system-generated historical products through B1/U1 and complete H2
G. attach measured live input through B2/U1 and complete L1
H. finish C3 decision products and the local notification router, then complete A1
I. pursue operational qualification and any public distribution only under their
   separate contracts
```

B0/U0/H1 do not wait for C2. Live detection and alerting remain explicit planned
successors, not optional future ideas.

## 16. Claim limits

Until separately passed:

```text
software_complete = false
operationally_qualified = false
warning_capability = absent
```

The console remains experimental research software and not an official warning
source. Historical playback, live shadow, and local experimental alerting do not
by themselves establish public warning capability or justify protective action.
