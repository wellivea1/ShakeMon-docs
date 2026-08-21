# Scientific Backend, Historical UI Alpha, and Live Detection/Alerting Integration Plan

_Last reviewed: 2026-08-21._

## 1. Purpose and authority

This document owns the current convergence sequence among:

- detector-input and waveform-science readiness;
- the authoritative background backend;
- the local versioned client protocol;
- the native console;
- historical system-detection replay;
- live-shadow detection;
- opt-in local experimental alert delivery.

The first real-data user interface is historical playback. That is a staging
choice, not the project endpoint.

The product sequence remains:

```text
historical waveform playback
→ historical system-generated detections and source revisions
→ measured live shadow
→ qualified opt-in local experimental alerts
```

`planning/01` owns durable architecture and process boundaries.
`planning/02` owns clocks, latency, evidence classes, calibration, and claim
semantics. `planning/03` owns the general scientific iteration map.
`planning/08` owns detector/picker evaluation and selection. `planning/10` owns
independent DSP assurance. `planning/12` owns source, arrival, shaking,
intensity, uncertainty, and visual-product meaning. `planning/14` owns native-
console presentation and interaction. This document owns their integration
order and user-testable gates.

## 2. Current integrated state

Public `main` at the time of this review is:

```text
95dbb1b722629188bd31073ff0af6baea08eb156
```

It contains both development lines that previously diverged.

### 2.1 Delivered application boundary

The following are implemented and recorded as passing after a corrective audit:

```text
B0 — authoritative backend and local protocol
U0 — native console authority cutover
B1 — verified historical-session backend
H1 — user-testable historical playback alpha
```

The application already supports:

- a headless backend with product store, journal, snapshots, deltas, commands,
  replay clock, stream epochs, and redacted diagnostics;
- a console that consumes backend products rather than owning scientific state;
- deterministic bundled replay;
- verified historical sessions and bounded waveform viewports;
- real channel identities, counts, metadata, gaps, and unavailable states;
- reconnect, catch-up, replay, seek, one-command launch, and user-testing script;
- feed-health and local-notification presentation seams that remain inert.

H1 user testing may proceed while science advances.

### 2.2 Current scientific boundary

ADR-0034 coverage-based component assembly is merged. The frozen 250 ms
complete-record historical archive execution still yielded:

```text
CI.GSC:  0 available frames of 2,742 emitted
CI.PASC: 22 available frames of 1,217 emitted
```

This is a negative result for historical archive recordization under that
frozen deadline. It is not live provider packetization or warning-latency
evidence.

Therefore:

- live detector-input readiness remains open;
- C1/DSP Gate A remains open;
- real detector tuning and method selection remain prohibited;
- ADR-0041 is the registered class-4 historical scientific-replay successor.

`eew-detect` already contains bounded records, two interpretable candidate
detectors, AIC refinement, and an S-assessment path. Its thresholds remain
unselected and it is not yet connected to the product frame in a real scientific
runtime.

## 3. Target runtime

```text
input adapters
├─ project-authored deterministic scenario
├─ verified historical archive or immutable capture
└─ bounded live provider input
          │
          ▼
authoritative scientific backend
├─ admission, component assembly, DSP, health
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
local experimental alert outputs, only when A1 passes
├─ in-app state
├─ desktop notification
└─ bounded accessible audio delivery
```

There is one scientific and lifecycle authority. Historical, live-shadow, and
alerting modes use the same product identities and client projection.

## 4. Operating modes

Mode is explicit in every snapshot, delta stream, diagnostic bundle, and visible
console state.

### 4.1 Offline demo

- project-authored deterministic scenario;
- no private provider data or network dependency;
- complete update, cancellation, expiry, disconnect, and fault sequence;
- deterministic journal and final-state hashes.

### 4.2 Historical playback

- verified real waveforms and metadata;
- original-time, accelerated, step, and seek operation;
- real station/channel identity, waveform, gap, metadata, and health views;
- optional external reviewed source, explicitly labeled as external reference;
- no implication that the project detected the event.

This is H1 and the initial physical-user-testing mode.

### 4.3 Historical system-detection replay

- the project detector, picker, association, and source path run causally over
  historical inputs;
- system products remain distinct from external reviewed reference products;
- continuous exposure and protected evaluation follow planning 08–11.

### 4.4 Live shadow

- bounded live provider input drives the same backend and product store;
- data age, receipt time, recordization, processing, product age, provider loss,
  degradation, and stale state remain visible;
- client failure cannot stop scientific processing;
- no protective user notification is emitted.

### 4.5 Live alerting development

- the live-shadow scientific path remains unchanged;
- qualified experimental decision products may drive opt-in local in-app,
  desktop, and audio delivery;
- issue, update, downgrade, cancellation, expiry, stale-feed, and restart
  semantics remain explicit;
- public distribution and automated protective action remain absent.

## 5. Readiness gates

### 5.1 C0 — live detector-input readiness

C0 is a supported live-stream-profile gate. It requires:

- deterministic sample-coverage windows;
- packetization-invariant scientific samples;
- available real three-component frames;
- explicit gaps, overlaps, barriers, partial coverage, reconnects, and stale
  streams;
- bounded state, wait, and work;
- measured captured receipt and recordization timing for the exact live profile;
- a registered idle/stall policy.

ADR-0041 does **not** pass C0. It is class-4 historical scientific replay and
cannot establish live provider timing or a 250 ms SLO.

### 5.2 C1 — real DSP suitability

C1 is issued per supported stream class after independent natural-record review
of the exact representation consumed by the detector or picker:

- decoded samples and time grid;
- metadata epoch and response;
- units;
- response correction and passband;
- resampling and group delay;
- orientation;
- validity and reset behavior;
- complete frame lineage;
- observation accumulation and processing timing.

Allowed verdicts:

```text
pass
fail
insufficient_evidence
excluded_with_reason
```

Only C1-passing stream classes may support real detector tuning or scientific
performance claims.

### 5.3 C2 — event-product readiness

C2 requires bounded, revisioned, and statistically evaluated:

```text
detections
P picks and supported S picks
hypothesis birth/update/split/merge/cancel/expiry
point-source origin/location and uncertainty
explicit magnitude state, including unavailable
P- and S-arrival fields
```

### 5.4 C3 — shaking and decision readiness

C3 requires distinct:

- station ground-motion observations;
- source prediction;
- direct observed-motion nowcast;
- observation update;
- explicit fusion, if selected;
- intensity with method and uncertainty;
- experimental issue/update/downgrade/cancel/expire decisions.

The renderer creates none of these values.

### 5.5 Application gates

```text
B0 — authoritative backend: passed
U0 — console cutover:        passed
B1 — historical backend:    passed
H1 — historical UI alpha:   passed
U1 — real scientific products through the same reducer: progressive
B2 — live-shadow backend:   open
H2 — historical system detection: open
L1 — live-shadow detection: open
A1 — local experimental alert delivery: open
```

Issue #38 can close after a concise verification comment; B2/L1/A1 remain
separate successors.

## 6. Correctness prerequisites before ADR-0041

### 6.1 Shared immutable record ownership

The current component representation deeply clones `NormalizedWaveformRecord`
and its owned sample buffers across slices and windows. The state is capped but
its memory amplification violates the intended semantic-reference design and
would be amplified by ADR-0041's longer retention.

Required behavior:

- one deep immutable backing record per admitted input;
- slices hold a shared handle plus sample index range and timing verdict;
- no redundant deep record vector per pending window;
- no clone-based channel regrouping that duplicates sample buffers;
- explicit unique-record, reference, sample, window, and byte bounds;
- deterministic contributor ordering;
- unchanged scientific values, time grids, hashes, and public schemas unless an
  additive contract correction is required.

Use code and tests, not a new ADR or experiment registration.

### 6.2 Honest contributing-record contract

`AssembledComponentWindow::records()` must either:

1. return every unique contributing shared record in deterministic order; or
2. be renamed as a representative-only view and accompanied by a complete
   contributor API.

Returning all unique contributors is preferred.

### 6.3 Station-local incomplete-window barrier

The required invariant is not that an incomplete window causes no state change.
Carrying filter and health history across a missing interval would silently
bridge a gap.

The required invariant is:

> Partial samples do not train or advance hidden history that influences a later
> detector-ready frame. The incomplete window emits typed unavailability and a
> station-local barrier/reset. The next usable output equals an equivalent fresh
> or explicitly reset stream.

Required composed proof:

```text
complete A
→ incomplete B
→ complete C
```

Compare C with a fresh/reset stream beginning at C. Include an uninterrupted
A→C control that differs where state carryover is nontrivial.

Cover component continuity, health, response/filter state, resampling,
orientation, coherence, detector-input values and timing, counters, reset
reasons, station isolation, and no hidden poison.

These two correctness packages merge before ADR-0041.

## 7. Historical scientific-replay sequence

### 7.1 ADR-0041 / EXP-0005

Implement the frozen successor:

- bounded expected-stream registry;
- per-stream `observed_through` and `contiguous_coverage_through` frontiers;
- station watermark as the minimum expected-stream observation frontier;
- each one-second station window decided exactly once;
- complete compatible coverage or typed unavailability;
- explicit gap, overlap, barrier, missing stream, duplicate conflict, component
  spread, recordization wait, and EOF;
- no runtime-arrival inference of dependencies;
- no record visible before complete ADR-0040 availability;
- no later revision of an emitted window;
- bounded finite-plan state and deterministic EOF flush.

Both deadline-finalized and coverage-watermark-decided windows feed one shared
product-owned downstream implementation. The old deadline path remains exact.
Lineage identifies the assembly method.

After the local gate, execute only the four registered value-free Stage-1
private summaries. Run ObsPy/evalresp only if both registered stations meet the
frozen 30,000-valid-50-Hz-sample floor.

Below the floor is `insufficient evidence`; it is not permission to change the
250 ms deadline or exposure floor.

### 7.2 C1 comparison

When the exposure floor is met, issue per-stream independent DSP verdicts under
registered tolerances. Fix defects without weakening the comparison.

If exposure is insufficient, expand development exposure or stations within
ADR-0031. Do not fit archive recordization and call it live evidence.

## 8. Detection and historical event integration

### 8.1 Frame adapter

Connect the existing product frame to `eew-detect` in a layer allowed to depend
on both systems:

```text
DetectorInputFrame
→ candidate detector
→ AIC refinement
→ preliminary/refined P pick
→ backend product envelope
→ console product ledger and view
```

Do not make the narrow detector crate depend on the complete waveform stack.

Carry exact source, epoch, eligibility, units, sample grid, response/filter/
resampling/orientation identities, reset lineage, accumulation wait, compute
latency, detector/refiner version, threshold basis, and claim flags.

Synthetic wiring tests may precede C1. Real-data execution, method comparison,
threshold tuning, baseline selection, and performance reporting wait for C1.

Connect the stable P path first; connect the S path through the same frame and
barrier contract.

### 8.2 H2 historical system detection

After C1 and detector evaluation:

- publish detections and picks through the existing backend protocol;
- implement bounded multi-hypothesis association;
- implement point-source origin/location and explicit magnitude state;
- publish P/S arrival fields;
- keep system products distinct from external reviewed reference products;
- run continuous historical exposure and protected evaluation;
- preserve cancellation, expiry, supersession, and disagreement.

No replacement UI or mode-specific reducer is built.

## 9. Live progression

After historical scientific suitability and H2:

1. capture exact live provider receipts and transport/session timing;
2. measure real packetization, component availability spread, reconnect, and
   idle/stall behavior;
3. register supported live stream profiles and limits;
4. run the same scientific backend in live shadow;
5. expose receipt, recordization, processing, product, delivery, and render
   latency separately;
6. keep live local notifications disabled during L1;
7. qualify an experimental C3 decision profile;
8. activate opt-in local presentation through the existing inert notification
   router only for A1;
9. keep public distribution and protective automation absent.

Archive packetization never substitutes for captured live timing.

## 10. H1 user testing in parallel

Proceed now with physical user testing of:

- session opening and refusal UX;
- map/table/waveform synchronization;
- component, unit, metadata, and provenance comprehension;
- gaps, unavailable spans, and unsupported representations;
- replay, seek, rate, reconnect, and stale-state behavior;
- diagnostics and accessibility.

User observations are engineering and UX evidence, not scientific validation.

Fix material H1 defects in small backend/UI packages. Do not add a second
scientific state model or broad fixture-only polish while C1 is open.

## 11. Protocol and console invariants

The backend remains authoritative for:

- mode and scientific clock;
- feed/session state;
- product identity and revision;
- lifecycle, cancellation, expiry, and stale state;
- current product store and journal;
- diagnostics.

The console owns only presentation preferences, viewport, focus, and local
notification preferences.

A snapshot is coherent at one journal sequence. Exact duplicates are idempotent;
conflicting duplicates, gaps, out-of-order deltas, schema mismatch, service
restart, or stream-epoch mismatch trigger typed recovery. The client never
guesses.

Waveforms use bounded pixel-aware viewport commands. Full-rate continuous
waveform broadcast through the journal remains prohibited.

On disconnect, the console freezes the last coherent state, marks it stale or
disconnected, stops scientific animation after clock uncertainty is exceeded,
and catches up or resnapshots.

## 12. Testing and latency accounting

### 12.1 Scientific correctness

- shared-record allocation and release;
- contributor API completeness;
- complete/incomplete/complete fresh-state equivalence;
- station-local barrier isolation;
- packetization and input-order invariance;
- gaps, overlaps, barriers, EOF, rollback, and capacity;
- old deadline-path exact regression;
- independent natural-record comparison.

### 12.2 Application behavior

- snapshot plus deltas equals a fresh final snapshot;
- duplicate safety and sequence-gap recovery;
- backend/UI restart and reconnect;
- cancellation/expiry persistence;
- slow clients cannot stall science;
- deterministic viewports and historical replay;
- golden frames, AccessKit, keyboard, scaling, and physical-display review;
- redacted diagnostics and one-command launch.

### 12.3 Latency decomposition

Report separately:

```text
provider receipt → admitted record
record availability → coverage decision
coverage decision → detector-ready frame
frame → detection/pick
required picks → hypothesis/source revision
source/observation → shaking/decision
product commit → protocol availability
protocol receipt → rendered frame
alert decision commit → desktop/audio start
cancel commit → notification/audio stop
```

Do not hide accumulation or recordization inside compute time.

## 13. Churn and review controls

Default package order:

```text
PR 1 — shared immutable record ownership and contributor API
PR 2 — station-local incomplete-window barrier
PR 3 — ADR-0041 implementation
PR 4 — C1 comparison corrections, if needed
PR 5 — detector-frame adapter and P path
```

Rules:

- one principal failure domain per PR;
- target roughly 2,500 changed non-generated source lines or provide explicit
  subsystem review sections;
- do not append successors to a PR already under review;
- routine engineering uses code and tests, not paired ADR/report/status records;
- one registration and consolidated report per gate-changing scientific
  comparison;
- generated fixtures are separate and hash-verified;
- `STATUS.md` remains one current cursor;
- avoid further growth of concentrated modules when a narrow responsibility can
  be extracted without changing behavior.

## 14. Completion and claim boundary

The project remains:

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

Every user-facing surface retains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

Historical playback is not the terminal path. The current convergence is:

```text
H1 user testing in parallel
+
shared storage and barrier correctness
→ ADR-0041 historical scientific suitability
→ C1
→ H2 historical system detections
→ measured live stream profile
→ B2/L1 live shadow
→ C3/A1 opt-in local experimental alerting
```
