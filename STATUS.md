# Project status — 2026-08-21

This is the canonical current-state cursor. Git history, ADRs, experiment
registrations, and reports preserve milestone history; this file does not repeat
it.

The system remains experimental, has no warning capability, and is not
operationally qualified.

## 1. Repository and evidence state

```text
Public repository:  wellivea1/seismic-code
Public main:        95dbb1b722629188bd31073ff0af6baea08eb156
Internal repository: wellivea1/seismic-code-internal
```

Public `main` now contains both development lines that previously diverged:

- coverage-based component assembly, causal waveform processing, and archive
  scientific replay infrastructure;
- the authoritative backend, local protocol, historical playback console, live-
  state presentation, inert notification seam, and bounded detector records.

The merged tree was reported locally green on x64 Windows with Rust 1.97.0:

```text
cargo xtask ci
1122/1122 tests
all 14 local stages
```

That result was not independently reproduced in this environment. Hosted GitHub
Actions remains unavailable because of account billing/spending state. ADR-0045
records the explicit maintainer decision that allowed the reconciliation merge
on local evidence and the evidence that remains unobserved:

- hosted Linux, macOS, and additional Windows runs;
- hosted sanitizers and coverage;
- an independent second-environment reproduction.

Landing the branch made no scientific claim.

## 2. Product-reachable application state

### Backend and user interface

The following gates are implemented and recorded as passing after a corrective
implementation audit:

```text
B0 — authoritative backend and protocol
U0 — console authority cutover
B1 — verified historical-session backend
H1 — user-testable historical playback alpha
```

Current user-testable behavior includes:

- backend-owned replay time and product state;
- versioned snapshot/delta protocol and local IPC;
- deterministic bundled demo;
- verified historical-session opening;
- bounded real waveform viewports;
- real station/channel identity, counts, metadata, gaps, and unavailable states;
- replay, step, seek, reconnect, redacted diagnostics, and one-command launch;
- live-provider and local-notification presentation states that remain inert.

Physical H1 user testing may proceed now. It is user-interface and engineering
evidence, not detector or warning validation.

Issue #38 is implementation-complete and should be closed with a concise note;
B2 live science remains a separate successor.

### Scientific processing

ADR-0034 is implemented and merged: component membership follows sample-time
coverage rather than exact miniSEED record boundaries.

The unchanged 250 ms complete-record archive execution remains a negative result:

```text
CI.GSC:  0 available frames of 2,742 emitted
CI.PASC: 22 available frames of 1,217 emitted
```

Those counts describe historical archive recordization under the frozen
complete-record deadline. They are not measurements of live SeedLink
packetization or live warning latency.

Consequently:

```text
live detector-input readiness: open
C1 / DSP Gate A:              open
real-data detector tuning:    prohibited
```

ADR-0041 defines a class-4 historical coverage-watermark successor that can
produce scientifically complete common-coverage windows and support C1 evidence.
It cannot establish live C0, a 250 ms SLO, warning time, or provider latency.

### Detection and picking

`eew-detect` contains product contracts, two interpretable bounded candidate
detectors, AIC onset refinement, and an S-assessment path. Threshold provenance
remains `Unselected`.

The crate has not yet been connected to `DetectorInputFrame` in a product
runtime, and no real-data method comparison or tuning is authorized before C1.

Association, location, magnitude, shaking, intensity, scientific decision
production, and live alerting remain not implemented.

## 3. Confirmed correctness debt before ADR-0041

### 3.1 Shared immutable record ownership

`ComponentSampleSlice` currently owns a complete `NormalizedWaveformRecord` by
value. Ingestion clones the record into every covered window and also retains a
separate window record vector. Assembly then clones slices and representative
records again.

The state is bounded by configured caps, but the sample-buffer amplification
violates ADR-0034's intended semantic-reference contract and would be amplified
by the longer-lived ADR-0041 stager.

Required repair:

- one deep record allocation per admitted record;
- shared immutable ownership, normally `Arc<NormalizedWaveformRecord>` or an
  equivalently narrow arena handle;
- slices retain shared identity plus index range and timing verdict;
- remove redundant deep record vectors and avoid clone-based regrouping;
- measure retained unique records, references, samples, windows, and bytes;
- preserve numerical output, hashes, schemas, and deterministic ordering unless
  a genuine contract correction requires an additive version.

### 3.2 Honest contributing-record API

`AssembledComponentWindow::records()` is documented as returning every record
contributing to the window, but the current assembled value retains only one
representative record per channel.

Choose one honest contract:

1. return every unique contributing shared record in deterministic order; or
2. rename the method to `representative_records()` and provide a distinct
   contributor view.

Returning all unique contributors is preferred because evidence lineage and
resource accounting already describe complete contributing evidence.

### 3.3 Incomplete-window state barrier

The required invariant is not "do nothing at all when a window is incomplete."
Silently carrying filter and health history across a missing interval would
bridge a real gap.

The correct invariant is:

> Partial samples must not train or advance hidden state that influences a later
> detector-ready frame. The incomplete station window must create an explicit,
> station-local barrier/reset, and the next usable output must equal an
> equivalent fresh or explicitly reset stream.

Required composed test:

```text
complete window A
→ incomplete window B
→ complete window C
```

Compare C with a fresh/reset pipeline beginning at C. Include an uninterrupted
A→C control that differs where state carryover is nontrivial, so the test cannot
pass vacuously.

Cover:

- component continuity;
- waveform-health history;
- response correction and passband state;
- resampling;
- orientation and coherence;
- detector-input output;
- counters and reset reasons;
- unrelated-station isolation;
- no hidden pipeline poisoning.

If the test fails, implement a station-group-local barrier. Do not reset
unrelated stations globally.

These are focused engineering repairs. They require code and tests, not new
experiment registrations or changes to frozen EXP-0005 criteria.

## 4. Current execution cursor

### Done — correctness prerequisites 0A and 0B

Public head `21b8931`. `cargo xtask ci` exit 0, **1,217 tests**, all fourteen
stages, on the same one Windows machine as everything else in this file.

**0A, shared immutable record ownership** (`36977c9`). A component slice is now
a reference to an immutable record rather than a copy of one — which is what
ADR-0034 always said it was. The parallel per-window record vector is gone. The
public API was separately wrong: `records()` promised every contributor and
returned one representative per channel, so a channel reached through two
records reported one; it now returns every unique contributor once, and
`representative_records()` answers the other question under its own name. The
three downstream stages that iterate it key their rollback by
provider/endpoint/canonical-source, and every contributor to a channel shares
that key, so the behaviour is unchanged rather than merely tested to be.
Retained unique records, slice references, samples and estimated sample bytes
are now reported; the gap between the first two is the amplification.

**0B, incomplete-window barrier** (`7965091`). The composed test was written
first and **two of its five cases failed**, so the defect is confirmed rather
than assumed. A channel supplying sixty of a window's hundred samples has no
discontinuity any existing rule can see, and its samples reached every stateful
stage regardless. The barrier fires on missing *coverage* rather than on
unusability — a window whose geometry is oblique has all its samples and its
history is intact — after the incomplete window's stages have run and before
the next window's do, so the diagnostic frame survives and the state does not.
Station-local: a neighbour's output is byte-identical across a fault. Proven on
the coverage-watermark path too (`189b5bb`), because "it uses the same pipeline"
is a reason to expect the barrier, not evidence that it happens.

### Also done, ahead of its place in this order — the detector seam

**The P path** (`e4e1373`) mirrors the S path with the answers inverted where
the physics inverts, plus one requirement the S path has no analogue for: a P is
the first arrival since the last reset, and a later one is declined because this
evidence cannot separate a second event from a converted or later phase. The
test that mattered is the one neither path could carry alone — a sweep over the
whole horizontality and growth-ratio plane asserting **no arrival is ever
declared both P and S**, with a companion test reaching both declarations so the
sweep cannot pass vacuously.

**The adapter** (`3c28330`), as `crates/eew-station`. `eew-core` produced a
frame nothing consumed; `eew-detect` consumed samples nothing produced. They
meet in a crate permitted to depend on both, so neither acquires the other.
Source, epoch, unit, the rate the detector actually ran at, reset lineage and
the decomposed latency all cross the seam; what the adapter did not measure is
`None` rather than a plausible default.

Two defects the end-to-end test found rather than confirmed. A candidate's
first-sample time is the origin of the detector's *state*, usually many frames
before the frame a crossing lands in; deriving it from the current frame put the
crossing outside the range the record claimed, and the contract's own
`validate()` caught it. And the detector must be built per station at the rate
that station's frames actually arrive at, because a rate fixed in advance runs
windows of the wrong length the moment a stream resamples.

**The S path on the same contract** (`912eb41`) completes the package. The two
paths are not alternatives tried until one says yes: the P path declines a later
arrival because a P is the first arrival, and a later arrival is exactly where
an S can be, so the S path is asked precisely when the P path declined for that
one reason and never as a second opinion. An arrival neither can name produces
no pick. The test asserts the *routing*, not the classification — whether a
synthetic second arrival looks like an S is a property of the fixture.

**Section 8.2 and 8.3 gaps, closed** (`a86d621`). A re-read of the goal prompt
against what had been built found four fields the adapter was not carrying and
two properties it was not proving. Clipping and saturation now come from the
health stage's own assessments rather than being left `false`; every stage
identity travels, not just the composed pipeline's; and the adapter measures its
own compute on the clock the waveform chain already used, so the frame's
preprocessing time and this compute time are comparable. Queue time stays absent
because nothing queues frames on the way in. Packetization invariance and
station isolation are now proven **at the seam** — the chain proves the frames
are invariant, these prove the adapter's own sample counter, refinement ring and
polarization covariance are driven by the frames rather than by how many records
built them.

Both properties needed harness repairs first, and both were the harness being
wrong: advancing the clock by a half-window record's duration expires the 250 ms
deadline before the window's second half arrives, and two packetizations of one
signal are different payloads at the same capture ordinal.

It is synthetic throughout, and establishes engineering behaviour only.

**The product envelope** (`3f283a6`). A candidate becomes a
`DetectionObservation` and a pick a `PhasePick`, through the same envelope,
store and delta path every other product uses. Both kinds were already in the
protocol and nothing produced them. Built in `eew-station` rather than the
backend, so the backend does not learn the shape of a detection record — the
protocol already calls the payload "the scientific product, opaque here".

Product identity comes from the record's own identity rather than a counter, so
the same crossing observed twice is one product at two revisions; a counter
would leave the console drawing the same detection several times. A pick names
its candidate in *lineage*, not only inside its payload, so the product graph
can be walked without opening an opaque payload. Lifecycle is always `Active`:
nothing here can retire a detection, and a lifecycle set from nowhere would
imply an event lifecycle that does not exist.

The tests corrected one thing: I had invented an envelope schema constant the
protocol already owns, and the protocol's own `validate()` refused it.

**The backend publishes them** (`21b8931`). The session's own StationXML is
admitted, its records normalized against it, the ADR-0040 archive runner
produces frames, and the station processor turns those into candidates and
picks. Each is scheduled at its own instant, so seeking through a replay
releases a detection where it happened rather than all of them at open.

Four decisions in that wiring:

- **Normalization does not re-capture.** A provider record has no provenance and
  capturing it creates some; a session record verified against a declared hash
  before a byte was read already has provenance, and it *is* the verification.
  The receipt names the record's own payload hash and leaves chunk and manifest
  empty, because neither exists.
- **The descriptor declares its metadata source URL.** Not synthesized from the
  file path: a path is where a copy sits on one machine, not where the document
  came from. A session that does not declare it gets viewports and no
  detections, with the reason stated.
- **Metadata that will not admit is counted, not fatal.** The first version
  refused the session, which turns "no detections" into "no session" — a much
  larger claim, and the wrong one.
- **The run summary reports frames emitted and frames available.** On a real
  slice those are frequently 2,742 and zero, and a console showing nothing
  without saying that looks like a detector that found nothing.

### Not done

The **console does not draw them**. The products are in the store and reach a
client through snapshots and deltas; no panel renders `DetectionObservation` or
`PhasePick` yet.

The archive path still uses the **ADR-0040 deadline runner**, which is the one
that produced zero available frames on the real development slice. Switching to
ADR-0041's coverage-watermark runner needs the descriptor to declare each
stream's component role: deriving it from the channel suffix is what decision 3
forbids. That is a descriptor change, and it is the change that would make the
detector path produce anything on real data.

### Next — the ADR-0041 properties, re-proven against the repaired chain

The registered contract is unchanged. The twenty invariants still pass at this
head, so nothing regressed; what has not been done is re-reading them *as
evidence* against the repaired storage and barrier semantics rather than
treating a green suite as that reading.

### Already implemented, out of order — ADR-0041 steps 1 to 4

Public head `85139ea1cf0f68d8c978d7fcc1c2ea529d59d69a`, commits
`81c951d` and `df1e196`. `cargo xtask ci` exit 0, **1,162 tests**, all fourteen
stages, on the same one Windows machine as everything else in this file.

It was implemented **before** packages 0A and 0B, because the cursor it was
started from named it as the next action and this cursor had not yet been
written. That ordering is a fact worth stating rather than smoothing over: the
successor now exists on top of two known defects it amplifies, so 0A and 0B are
not merely still required — they are required *against a larger surface* than
when they were written.

What exists:

- the bounded expected-stream registry, declared before execution, with a
  record disagreeing with its declaration raising a typed barrier rather than
  adopting the record's basis, and an undeclared stream gaining no frontier;
- both frontiers, with `observed_through` advancing on coverage and on typed
  barriers, `contiguous_coverage_through` only on coverage that abuts;
- the per-station watermark, each one-second window decided exactly once in
  event-time order, and typed unavailability naming the missing component's
  role;
- window end, first and last contributing availability, component availability
  spread, release availability, and recordization wait on every decision;
- one shared downstream, by construction rather than by arrangement:
  `ComponentReleasePolicy` chooses the release rule and both paths run the same
  `DetectorInputPipeline`;
- twenty invariants, including no-early-release, packetization/input/station
  permutation, causal prefix, gap/overlap/missing/EOF, bounds as refusals, and
  no sample value in any output.

What does not exist: the Stage-1 private summaries. No private slice has been
run. Every property above is synthetic engineering evidence.

Two contract details are worth carrying forward. The pending and emitted
deadline is now `Option`, so a coverage-decided window reports no deadline
rather than one nothing enforced; `Some(t)` and `t` serialize identically, so
ADR-0040 output is byte-for-byte unchanged. And station-local scientific
identity here excludes record lineage, unlike the ADR-0040 group hash, because
two legal packetizations of the same samples must agree and lineage is exactly
what legitimately differs between them.

### Next — the ADR-0041 contract, restated for verification after 0A and 0B

The registered contract is unchanged by the above. After 0A and 0B land, the
successor must still satisfy it, and the properties must be re-proven against
the repaired storage and barrier semantics rather than assumed to survive:

- bounded expected-stream registry;
- per-stream `observed_through` and `contiguous_coverage_through` frontiers;
- station watermark as the minimum expected-stream observation frontier;
- each one-second station window decided exactly once;
- complete compatible coverage or typed unavailability;
- explicit gaps, overlaps, barriers, EOF, missing streams, component spread,
  recordization wait, and limits;
- one shared downstream health/correction/resampling/orientation/coherence path
  for deadline and coverage-decided windows;
- old deadline-path output remains exact;
- no payload or reconstructive sample output in public evidence;
- input, station, and legal packetization invariance;
- failure atomicity, rollback, and bounded resource tests.

After a complete local gate, execute only the four registered value-free Stage-1
private summaries. ObsPy remains prohibited unless both registered stations meet
the frozen 30,000-valid-50-Hz-sample floor.

A result below the floor is `insufficient evidence`; it is not permission to
increase the deadline or lower the floor.

### Then — C1 per-stream DSP comparison

If the exposure floor is met:

- run the independent ObsPy/evalresp comparison;
- issue per-stream `pass`, `fail`, `insufficient_evidence`, or
  `excluded_with_reason` verdicts;
- preserve registered tolerances;
- promote only the exact supported stream classes.

If the floor is not met, expand development exposure or stations within
ADR-0031 rather than fitting archive recordization and calling it live evidence.

### Then — detector-frame adapter and P path

Connect the scientific frame to `eew-detect` at a layer that may depend on both
systems, rather than making `eew-detect` depend on the complete waveform stack:

```text
DetectorInputFrame
→ candidate detector
→ AIC refinement
→ preliminary/refined P pick
→ backend product envelope
→ existing console product ledger
```

Carry exact source, metadata epoch, eligibility, units, sample grid, reset
lineage, observation accumulation, compute time, and processing identities.

Synthetic adapter and state-machine tests may precede C1. Real-data execution,
method selection, threshold tuning, and performance reporting wait for C1.

The S path follows the stable P integration and uses the same frame/reset
contract.

## 5. Parallel standing lanes

### H1 user testing

Proceed now with the existing user-testing script. Evaluate:

- opening historical sessions;
- map/table/waveform synchronization;
- component and unit comprehension;
- gaps and unavailable spans;
- replay controls;
- reconnect and stale-state behavior;
- provenance comprehension;
- diagnostics and accessibility.

Do not interpret user impressions as scientific validation.

### Repository hygiene

During the next consolidated internal update:

- close public issue #38 with links to the delivered B0/U0/H1 work;
- update issue #4 with the reconciliation and the distinction between
  historical scientific suitability and live readiness;
- remove remaining stale point-in-time subsections from this status lineage;
- keep one current cursor rather than another milestone narrative.

### Hosted CI recovery

When the account restriction clears:

- run the complete hosted matrix on current `main`;
- run hosted sanitizers and coverage;
- record failures rather than retroactively treating the outage as a pass;
- restore hosted execution as a merge requirement for the next large scientific
  package.

GitHub CLI availability is irrelevant to these engineering dependencies. Use
ordinary Git/Cargo locally and the connected API or web interface for GitHub
operations.

## 6. Current risks

- record ownership currently multiplies large sample buffers across windows;
- incomplete windows may alter downstream state without a complete fresh-state
  equivalence proof;
- ADR-0041 may still fail the frozen exposure floor;
- archive packetization is not evidence of live provider packetization;
- no real detector method is selected or tuned;
- the integrated tree has only one observed Windows environment;
- H1 user testing is not yet summarized into actionable UX findings;
- `components.rs` and several DSP modules remain large review surfaces.

## 7. Claim and completion boundary

The executable completion matrix remains nonzero. The last recorded summary is:

```text
97 total rows
96 required
20 implemented
21 partial
55 not implemented
1 superseded
0 externally blocked
```

Current claims remain:

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

Historical playback is the initial user-testing path. It is not the terminal
product. The dependency path remains:

```text
H1 historical playback
+ storage/barrier correctness
→ ADR-0041 historical scientific suitability
→ C1
→ historical system detection
→ measured live stream profile
→ live shadow detection
→ qualified opt-in local experimental alerting
```

## 8. Exact next action

Implement the shared immutable record-ownership repair and correct the
contributing-record API in one focused public PR, preserving all scientific
outputs and schemas. In parallel, write the incomplete-window composed
fresh-state test; merge the barrier repair before ADR-0041 begins.
