# `/goal` — Repair the merged detector-input path, establish real DSP suitability, and deliver system detections through the existing application

You are the principal implementation agent for this experimental earthquake
early-warning repository.

Do not trust chat history, remembered paths, test counts, or this prompt over the
actual repositories. Inspect first and preserve newer validated work.

A bounded milestone is a reviewable implementation unit, not a stopping rule.
After one validated merge, continue immediately to the next unblocked dependency.

## 1. Orient before changing code

Inspect both repositories separately:

```text
git status --short --branch
git branch --show-current
git rev-parse HEAD
git log --oneline --decorate -20
git remote -v
git fetch --all --prune
cargo xtask completion-status --json
```

Expected state when this prompt was written:

```text
Public repository:   wellivea1/seismic-code
Public main:         95dbb1b722629188bd31073ff0af6baea08eb156
Internal repository: wellivea1/seismic-code-internal
```

Read the minimum execution set:

1. public `README.md`;
2. public `AGENTS.md`;
3. internal `STATUS.md`;
4. internal `planning/00-planning-map.md`;
5. internal `planning/10-independent-streaming-dsp-review-plan.md`;
6. internal `planning/15-live-scientific-backend-console-integration-plan.md`;
7. ADR-0034, ADR-0036, ADR-0040, ADR-0041, ADR-0044, and ADR-0045;
8. EXP-0005 before implementing or executing the coverage-watermark successor;
9. the current source and tests for component assembly, detector input,
   waveform health, response correction, resampling, archive replay,
   `eew-detect`, `eew-backend`, and the console product projection.

Use the planning map for any additional task-specific reading. Do not reread the
entire historical record library.

Reconcile source, tests, current product reachability, `STATUS.md`, and the
completion matrix before claiming a capability. Do not rewrite frozen historical
reports to make old results look current.

## 2. Current application state

Do not rebuild foundations that already exist.

The merged public tree contains:

- bounded acquisition, immutable capture, real miniSEED and StationXML admission;
- coverage-based component assembly and extensive causal DSP components;
- authoritative backend, local protocol, product store, journal, snapshot/delta
  reducer, and platform-local IPC;
- backend-owned deterministic and verified historical replay;
- a native console consuming backend products rather than owning science;
- B0, U0, B1, and H1 historical-playback behavior;
- bounded detection/pick records, two interpretable candidate detectors, AIC
  refinement, and an S-assessment path with unselected thresholds;
- live-state and local-notification presentation seams that remain inert.

The remaining imbalance is scientific:

```text
historical UI/backend: product-reachable and user-testable
scientific frame suitability: not established
real detector selection/tuning: not authorized
event association/location/shaking/decision production: absent
live stream profile and alerting: absent
```

The unchanged 250 ms complete-record historical archive execution remains:

```text
CI.GSC:  0 available frames of 2,742 emitted
CI.PASC: 22 available frames of 1,217 emitted
```

That is an archive-recordization result, not live SeedLink latency evidence.
Landing the coverage branch made no C0, C1, warning-time, or detector claim.

## 3. Mission and dependency order

Advance through this sequence:

```text
0A. shared immutable record ownership and honest contributor API
0B. station-local incomplete-window barrier and fresh-state proof
1.  ADR-0041 coverage-watermark historical scientific replay under EXP-0005
2.  per-stream independent DSP comparison and C1 verdicts
3.  DetectorInputFrame → eew-detect adapter and P-pick path
4.  continuous historical detector evaluation and baseline selection
5.  association and point-source location
6.  historical system-generated event products through backend and console
7.  measured live stream profile and live shadow
8.  scientifically qualified local experimental decision and alert delivery
```

Historical playback remains available for user testing throughout. It is the
first UI mode, not the final product.

Do not skip packages 0A and 0B merely because their state is bounded or current
tests pass. ADR-0041 retains records longer and reuses the downstream stateful
chain; it would amplify both defects.

## 4. Package 0A — shared immutable record ownership

### 4.1 Confirm the current defect

The current implementation clones a full `NormalizedWaveformRecord` into each
`ComponentSampleSlice`, separately retains records on pending windows, clones
slices during channel grouping, and clones representative records again.

`NormalizedWaveformRecord` contains owned decoded and physical sample buffers.
Configured caps bound the total, but the representation is not the semantic
reference required by ADR-0034.

### 4.2 Required representation

Use one deep immutable record allocation per admitted record, normally:

```rust
Arc<NormalizedWaveformRecord>
```

or an equivalently narrow arena handle.

Requirements:

- a slice retains shared record identity, source index range, window index range,
  timing/grid evidence, and verdicts;
- cloning a slice clones only the shared handle and small metadata;
- remove the redundant pending deep-record vector;
- avoid clone-based slice regrouping where references or moved ownership suffice;
- preserve immutable original evidence;
- deterministic contributor order remains stable;
- serialized public summaries remain unchanged unless an additive schema
  correction is genuinely necessary;
- numerical output, timing, hashes, reset semantics, and product identities stay
  exact.

### 4.3 Correct the public record API

The current `AssembledComponentWindow::records()` documentation promises every
contributing record, while the assembled value retains only representatives.

Prefer:

```text
records() → every unique contributing shared record in deterministic order
```

If a representative-only view is needed, expose it under an honest separate
name. Do not leave a method whose documentation and behavior disagree.

### 4.4 Tests and measurements

Add tests proving:

- one input record spanning many windows has one backing allocation;
- several records covering one window have one backing allocation each;
- flat slices, channel slices, and contributor views share those allocations;
- all unique contributors are returned exactly once and in deterministic order;
- the backing record is released when the final dependent window and handle are
  dropped;
- maximum legal fan-out does not multiply decoded or physical sample buffers;
- retained unique-record, reference, sample, window, and estimated-byte counts
  remain within explicit caps;
- old scientific outputs and hashes are unchanged.

This is routine engineering. Do not create an ADR or experiment registration.

Land it as one focused public PR.

## 5. Package 0B — incomplete-window state barrier

### 5.1 Correct semantic target

Do not use the incorrect rule "an incomplete window causes no state mutation."
A missing interval must not be silently bridged by filter, health, resampling, or
detector history.

The required invariant is:

> Partial samples do not train or advance hidden history that influences a later
> detector-ready frame. An incomplete station window produces explicit
> unavailability and a station-local barrier/reset. The next usable output equals
> an equivalent fresh or explicitly reset stream.

A reset is an intentional state mutation. Partial-sample learning is prohibited.

### 5.2 Write the composed test first

Test:

```text
complete window A
→ incomplete window B
→ complete window C
```

Compare C with a fresh pipeline beginning at C or a pipeline receiving the same
explicit reset. Include an uninterrupted A→C control whose C differs from fresh
where state carryover is nontrivial, preventing a vacuous pass.

Cover the full product-owned path:

- component continuity and eligibility;
- waveform-health history;
- response correction and passband state;
- resampling;
- orientation and coherence;
- detector-input frame values, grid, units, delay, and validity;
- counters and reset reasons;
- no pipeline poison;
- unrelated-station output remains unchanged.

Test component loss, partial component span, within-window gap, incompatible
metadata/rate/response barrier, and component return.

### 5.3 Implement only what the test requires

If current behavior fails, add a station-group-local barrier/reset API shared by
all stateful stages. Do not globally reset unrelated stations and do not create a
second simplified DSP path.

Package 0B must merge before ADR-0041 feeds coverage-decided windows through the
shared downstream chain.

Do not add this scope to frozen EXP-0005. It is a correctness prerequisite.

## 6. Package 1 — ADR-0041 under frozen EXP-0005

Implement the class-4 historical scientific-replay successor exactly as
registered.

### 6.1 Required state

- bounded expected-stream registry supplied before execution;
- per-stream `observed_through` frontier;
- per-stream `contiguous_coverage_through` frontier;
- station decision watermark as the minimum `observed_through` among expected
  streams;
- explicit coverage, gap, overlap, metadata/response/rate/grid barrier, missing
  component, duplicate conflict, and EOF states;
- every one-second station-local window decided exactly once in event-time order;
- complete compatible coverage or typed unavailability;
- no runtime-arrival or suffix inference of required streams.

### 6.2 Availability and latency evidence

Retain separately:

```text
window end
first contributing complete-record availability
last contributing complete-record availability
component availability spread
release availability
recordization wait = release availability - window end
```

Do not relabel recordization wait as processing time, live latency, or warning
time.

No record may become visible before its complete ADR-0040 end-exclusive
availability. No future sample may influence an earlier released window.

### 6.3 Shared downstream implementation

Refactor only as needed so deadline-finalized and coverage-watermark-decided
component windows feed one authoritative downstream implementation:

```text
health
→ response correction/passband
→ resampling
→ orientation
→ coherence
→ DetectorInputFrame
```

Requirements:

- old deadline path remains exact;
- lineage identifies deadline versus coverage-watermark assembly;
- barrier semantics from Package 0B apply identically;
- no Python or simplified offline production path;
- no payload or reconstructive sample output in public evidence;
- bounded finite-plan state and deterministic EOF flush.

### 6.4 Required properties

Prove:

- no early release;
- expected-stream dependency is explicit;
- input permutation and station permutation invariance;
- legal sample-packetization scientific invariance while availability differences
  remain visible;
- prefix causality;
- gap, reset, missing, overlap, late, duplicate-conflict, and EOF behavior;
- station isolation;
- resource bounds and rollback;
- shared-downstream equivalence;
- compatibility with old readers and identities;
- no private payload or local-path leakage.

### 6.5 Execution gate

Run the complete local gate, then execute only the four registered value-free
Stage-1 private summaries.

Run ObsPy/evalresp only when both registered stations meet the frozen minimum:

```text
30,000 matched valid 50 Hz samples per station
```

Below the floor means `insufficient evidence`. Do not increase the frozen 250 ms
deadline, reduce the sample floor, fit archive packetization as live latency, or
inspect prohibited Stage-2 results.

ADR-0041 can support C1 historical scientific suitability. It cannot establish
live C0, provider packetization, warning time, or operational latency.

## 7. Package 2 — C1 independent DSP comparison

When the exposure floor is met, compare the exact detector-consumed product path
against independent references for each supported stream class:

- decoded counts and sample times;
- StationXML epoch and response;
- physical units;
- response correction and passband;
- resampled values, grid, and group delay;
- orientation;
- validity and reset behavior;
- complete detector-input frame semantics;
- observation accumulation and processing time.

Use registered tolerances. Do not relax them after seeing results.

Issue per-stream verdicts:

```text
pass
fail
insufficient_evidence
excluded_with_reason
```

Do not issue one blanket Gate A result.

If exposure remains insufficient, expand the development corpus within ADR-0031
rather than claiming live readiness or changing the registered floor.

Only C1-passing stream classes may support real detector tuning or scientific
performance claims.

## 8. Package 3 — connect detector frames to `eew-detect`

### 8.1 Dependency boundary

`eew-detect` should remain a narrow scientific component rather than depending
on the entire waveform stack.

Implement the adapter in a layer allowed to depend on both systems, normally
`eew-core` or the scientific backend:

```text
DetectorInputFrame
→ per-stream detector samples and reset/eligibility control
→ candidate detector
→ AIC refinement
→ preliminary/refined P pick
→ backend product envelope
→ existing console product ledger
```

### 8.2 Preserve lineage

Carry:

- provider/station/location/channel and metadata epoch;
- frame and source-record lineage;
- units and sample grid;
- response/filter/resampling/orientation identities;
- eligibility, health, clipping, warmup, and reset reasons;
- first evidence, latest required evidence, observation accumulation, compute
  duration, and product commit time;
- detector, threshold, and refiner versions;
- `ThresholdBasis::Unselected` until a registered comparison selects otherwise;
- experimental and no-warning-capability flags.

### 8.3 Evidence boundary

Before C1, permit only:

- adapter compilation;
- bounded state-machine and synthetic engineering tests;
- packetization/reset/station-isolation properties;
- deterministic fixture delivery into the backend and console ledger.

Before C1, prohibit:

- running candidates on real development waveforms;
- threshold tuning;
- comparing methods;
- reporting detection or pick rates;
- selecting a baseline.

After C1, run the registered continuous-development comparison from planning 08.
Do not tune on protected evidence.

Connect the stable P path first. Connect the S path through the same frame and
barrier contract afterward.

## 9. Scientific continuation after detection

Continue in dependency order:

```text
continuous historical detector/picker evaluation
→ baseline selection and calibration
→ bounded multi-hypothesis association
→ point-source origin/location and explicit magnitude state
→ P/S arrival fields
→ historical system-detection replay through backend and console
→ station ground-motion observations
→ source prediction and direct observed-motion nowcast
→ observation update and explicit fusion comparison
→ intensity and experimental decision products
```

Keep predicted, directly observed, observation-updated, fused, and finalized
products distinct. The renderer creates none of them.

Do not adopt synthetic reference coefficients as calibrated California models.

## 10. Historical user testing proceeds in parallel

B0, U0, B1, and H1 are already delivered. Do not pause user testing while C1 is
open.

Run the existing H1 physical-user script and collect actionable engineering/UX
findings about:

- session opening and refusal messages;
- map/table/waveform selection;
- units, metadata, and provenance comprehension;
- gaps and unavailable spans;
- replay, seek, and rate controls;
- disconnect, restart, and stale-state behavior;
- diagnostics and accessibility.

Do not turn user preference or comprehension observations into scientific
validation.

Fix high-impact H1 defects in small UI/backend PRs. Do not add broad fixture-only
features or duplicate scientific logic in the console.

Close issue #38 after verifying its delivered B0/U0 acceptance items. Keep B2,
live science, and alerting under separate work.

## 11. Live detection and alerting remain explicit goals

Historical replay is not the terminal architecture.

After C1 and historical system-detection evidence:

1. acquire captured live provider receipts and exact packetization/timing evidence;
2. register the supported live stream profile and idle/stall deadlines;
3. run the same scientific backend in live shadow;
4. expose data age, clock quality, latency decomposition, provider loss,
   degradation, stale state, and product revisions through the existing protocol;
5. produce no protective notification during L1 live shadow;
6. activate opt-in local experimental notification delivery only after an
   applicable C3 decision profile passes;
7. preserve issue, update, downgrade, cancel, expiry, feed-stale, and restart
   semantics;
8. keep public distribution and automated protective action absent.

The existing notification router is a presentation seam, not a decision producer.

## 12. Churn and record discipline

Use the smallest durable artifact that supports the claim:

- routine engineering: code, tests, and one focused PR;
- durable architecture decision: one ADR only when alternatives and consequences
  are material;
- scientific comparison: one frozen registration and one consolidated report;
- current state: one concise status update per material package.

Do not create a new ADR or evidence report for Packages 0A and 0B.

Do not append unrelated work to an in-review PR. Default review packages:

```text
PR 1 — shared record ownership and contributor API
PR 2 — incomplete-window station-local barrier
PR 3 — ADR-0041 implementation
PR 4 — C1 comparison fixes, if needed
PR 5 — detector-frame adapter and P path
```

Keep generated fixtures separate and hash-verified. Avoid further growth of
mega-modules; split stable responsibilities when touching already concentrated
files, but do not turn the repair into a framework refactor.

`STATUS.md` remains a current cursor, not a changelog.

## 13. Quality gates

Run focused tests while iterating.

Before each public merge candidate, normally run:

```text
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo nextest run --workspace --all-features
```

Before closing a material package:

```text
cargo xtask ci
cargo xtask completion-status --json
```

Also run applicable:

- property and replay-equivalence tests;
- differential reference comparisons;
- fuzzing and sanitizers;
- real private-corpus checks;
- protocol, backend, golden-frame, AccessKit, performance, packaging, or physical-
  display tests when those boundaries change.

Do not report a command as passing unless it ran.

Hosted GitHub Actions is currently unobserved. When account access returns, run
the full matrix on current `main`, preserve failures, and restore hosted checks
as a requirement for the next large scientific merge. GitHub CLI is optional;
ordinary Git/Cargo and the connected API or web interface are sufficient.

## 14. Architecture and claim limits

- Rust production scientific core; `GPL-3.0-only`.
- Modular monolith on the scientific critical path.
- One authoritative background service and one client projection.
- No direct console-to-scientific shortcut.
- Python remains independent research/offline reference work.
- No LLM in scientific or decision production.
- Bounded queues, histories, windows, messages, retries, and memory.
- No silent unit, identity, timing, response, state, or stale-feed fallback.
- Raw capture remains separate from semantic products.
- Direct observed motion remains independent of source association.
- Event lifecycle remains separate from local presentation/notification actions.
- Public alerts and protective automation remain absent.

Every user-visible surface retains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

Current claims remain:

```text
Software complete:       false
Operationally qualified: false
Warning capability:      absent
```

## 15. Continuous execution and terminal conditions

Repeat:

```text
inspect actual state
select highest-priority unblocked dependency
implement one reviewable product-reachable slice
add failure and resource tests
run applicable gates
fix findings
merge coherent work
update only current records that changed
continue immediately
```

Do not stop because a PR merged, a result failed, evidence was insufficient, the
worktree is clean, GitHub CLI is absent, or operational qualification requires
elapsed time.

A final response may begin with only:

```text
Software-complete — operational qualification pending
Externally blocked — not complete
Checkpoint — continuation required
```

Use `Software-complete` only when the executable completion contract passes and
every required capability is product-reachable and packaged. Operational
qualification remains separate.

Use `Externally blocked` only after all independent work is complete and the
exact unavailable permission, credential, hardware, legal decision, provider
access, independent review, or prospective evidence is recorded.

Use `Checkpoint` only for a hard execution/context limit. Leave coherent tested
work and an exact next action.

## 16. Begin now

Start with Package 0A: replace deep per-slice/per-window record clones with
shared immutable ownership and correct the contributing-record API without
changing scientific output.

Develop the Package 0B composed test in parallel. Merge both correctness repairs
before implementing ADR-0041.

Continue through ADR-0041, C1, and the detector-frame P path. Keep H1 user testing
active and preserve live detection and opt-in local experimental alerting as the
explicit successors.
