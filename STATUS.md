# Project status — 2026-08-20

This is the canonical handoff for the current implementation lineage. The
system remains experimental, has no warning capability, and is not
operationally qualified.

## The cursor

**One next action, and everything else is queued behind it.**

This section exists because this file previously carried two. Section 0b ended
by naming the detector-to-frame wiring as next; section 8 ended by naming the
ADR-0041/EXP-0005 implementation as next. Both were written truthfully at
different times, and a reader arriving at either one had no way to tell it was
reading the older cursor. An external progress review found the contradiction
before anyone here did.

The sections below are kept as the record of how each area got where it is.
None of them names the next action any more. This does.

### Now: wire `eew-detect` to the coverage-decided frame

`eew-core` produces a detector-input frame and nothing consumes it; the detector
consumes samples and nothing produces them for it. The two halves have never
met. They can now meet through the coverage-watermark assembler, which is the
one that actually yields frames.

Then a P-pick path using the refinement that already exists.

### Done: ADR-0041 under EXP-0005 — implementation, steps 1 to 4

Public head `85139ea`, on `main`, implementing the successor section 8 specified.
Local gate: `cargo xtask ci` exit 0, **1,162 tests**, all fourteen stages.

- **The registry and the two frontiers** (`81c951d`). Expected streams are
  declared before execution, so runtime arrival order and channel suffix cannot
  create or remove a dependency — the difference between "this station has two
  components" and "the third component has not arrived yet", which a stager that
  learns its streams by watching them cannot tell apart. Each stream then holds
  `observed_through`, which advances on coverage *and* on typed barriers because
  a proven gap is knowledge, and `contiguous_coverage_through`, which advances
  only on coverage that abuts what came before. One frontier cannot answer both
  questions: stopping at a gap stalls forever, advancing through one declares
  the missing samples present.
- **The stager** (`df1e196`). Each station's one-second windows are decided
  exactly once, in event-time order, at the minimum observation watermark of its
  declared streams. Every decision retains its watermark, its release
  availability, the earliest and latest contributing record availability, the
  component availability spread, and `release_availability - window_end`.
- **The shared downstream** turned out to be one seam rather than a new chain.
  Component assembly has been coverage-based *inside* the window since ADR-0034;
  only the release rule was a deadline. So `ComponentReleasePolicy` chooses the
  rule and both paths run the same `DetectorInputPipeline`. A test drives both
  rules over the same records and compares the canonical samples, basis,
  validity, unit and timing — equal — and the window identity, which is not.
- **Twenty invariants**, named for the property rather than the method:
  no-early-release checked on every decision; packetization invariance with the
  availability difference required to stay visible; input-order and station
  permutation; causal prefix; gap, overlap, missing component, declaration
  mismatch, unregistered station, end-of-input flushed exactly once; the
  decision bound as a refusal rather than a truncation; the two rules refused in
  one pipeline; and no sample value anywhere in the output.

Two things the tests changed rather than confirmed. The pending deadline is now
optional rather than a number nothing enforces — under coverage release there is
no deadline, and a recorded one gets subtracted eventually; `Some(t)` and `t`
serialize identically, so every ADR-0040 output is byte-for-byte what it was.
And station-local scientific identity here excludes record lineage, unlike the
ADR-0040 group hash: two legal packetizations of the same samples must agree,
and lineage is exactly what legitimately differs between them.

**This makes no scientific claim.** It is synthetic engineering evidence,
evidence class 4 by construction, and no private slice has been run through it.
The ADR-0040 negative result stands unchanged: 0 available GSC frames of 2,742,
22 PASC of 1,217, at the 250 ms deadline, which is neither raised nor declared
passed.

### Queued behind the detector wiring: step 5's private half

Section 8 step 5 also calls for the four registered value-free Stage-1 private
summaries. That step reads the private SCEDC corpus and produces evidence
output, which is a different class of action from the implementation above, and
it is deliberately not taken as part of it. ObsPy remains prohibited unless both
stations first satisfy the frozen 30,000-sample floor.

### Done: the pipeline reconciliation

The fork at `cde5cce` is closed. `main` is at `95dbb1b`, a merge commit carrying
the twenty-one commits of the coverage-window migration alongside the seventeen
of protocol, backend, console, and detect.

It landed on **local evidence**, by explicit maintainer decision, because hosted
GitHub Actions has produced twelve zero-step jobs on the account spending limit
for weeks and is not expected back for roughly two more. PR #40 wrote its own
merge gate allowing exactly that substitution, provided the decision was
documented; ADR-0045 is that document, and it records what did *not* stand in —
no cross-platform run, no sanitizer, no coverage, no independent reproduction,
each unobserved rather than passed.

Three properties made the merge unusually safe to judge locally: the two sides
touched disjoint file sets so there was no conflict resolution to get wrong, no
API broke, and no pinned hash moved — so there was no opportunity to paper over
a real change by regenerating a constant.

It was a merge commit rather than a squash, deliberately. Eight commits cited by
exact SHA in the completion matrix existed only on that branch; squashing would
have left those citations unreachable from `main` and quietly broken the
evidence lineage the matrix depends on. All eight are reachable now, PR #40
closed as merged rather than abandoned, and the branch is retained.

**Landing made no scientific claim.** The negative result stands unchanged: on
the exact private development slice at the 250 ms component deadline, GSC
produced 0 available frames of 2,742 and PASC 22 of 1,217. What changed is that
the detector path and the assembler that feeds it are now in the same tree.

Local gate on merged `main`: `cargo xtask ci` exit 0, **1122 tests**, all
fourteen stages.

### What is not queued, and why

- Any threshold moved on the basis of real data, before DSP Gate A.
- The baseline selection among interpretable methods, which needs Gate A and the
  primary development corpus (ADR-0044).
- Any detection count, pick, rate, or relative result reported as an outcome.
- Live input, which needs B2 and the live scientific profile.
- Local protective alerting, which needs L1 and the applicable C3 profile.

## Standing limits on every claim below

- Hosted CI has not executed for weeks. Every green gate in this file is **one
  Windows machine**, on `x86_64-pc-windows-msvc`, at Rust 1.97.0. There is no
  cross-platform run, no sanitizer-in-CI, and no second-environment
  confirmation. That is infrastructure state rather than test evidence, and it
  is recorded as unobserved rather than as a pass.
- `cargo xtask completion-status` remains nonzero: 97 total rows, 96 required,
  **20 implemented, 21 partial, 55 not implemented**, 0 externally blocked, 1
  superseded, 0 invalid or stale. The coverage-watermark implementation changed
  no row state, deliberately: it is registered evidence under existing rows, not
  a new capability claim.
- Scientific processing is **1 of 19 rows even partial**. Association, location,
  magnitude, ground motion, intensity, event lifecycle, and alert policy are all
  `not implemented`. Nothing downstream of detection has inputs, so the program
  is pre-warning in every sense of the word.


## 0. UI/backend campaign — current position

The B0/U0/H1 campaign runs from public `main`, not from PR #40. PR #40 is a
separate scientific review surface and was not touched.

- Public `main`: `2dbf4ab`.
- Internal `main`: this commit.
- Merged, in order: #41 protocol/store/journal/reducer, #42 headless backend and
  local IPC, #43 console cutover, #44 session boundary and viewport service,
  #45 open-and-draw wiring, #46 waveform surface, #47 the four remaining
  acceptance items, #48 layout and caption fixes plus a session generator,
  #49 the implementation audit and its corrections, #51 the product ledger,
  #52 the input-link product, #53 the local alert seam, #54 the performance
  and boundedness measurement.
- Latest complete local gate: `cargo xtask ci` exit 0, **1069/1069 tests passed**.
  Hosted CI has not executed for this lineage; that is account billing state,
  not test evidence, and is recorded as unobserved rather than as a pass.

### An earlier verdict here was wrong

This section previously recorded **B1/H1 passed** on the strength of the suite
and a set of runtime checks. A line-by-line audit of the merged implementation
found defects that invalidated three of the ten section 8.7 criteria as they had
been verified, and one B0 claim that was not true. Both are corrected now, but
the earlier verdict should not have been recorded.

Full findings and disposition:
`evidence/reports/2026-08-20-b0-u0-h1-implementation-audit.md`. The short form:

- **The published schema was not the contract the implementation spoke.** Six
  disagreements between `schemas/local-client/v1/` and what `eew-protocol`
  serializes. The vectors were written against the schema, so nothing compared
  the schema with Rust. A second implementation written from the published
  contract would not have interoperated.
- **Play did not play.** It published no clock update, so the console was never
  told to animate. Once told, it advanced exactly one frame, because `step`
  paused and the console's animation is a step.
- **The tester-facing generator wrote sessions that could not be opened**, and
  reported success.
- **The external-reference distinction was demonstrated against a fabricated
  catalogue value** — magnitude 5.4 Mw at Ridgecrest coordinates under a
  "synthetic" authority — in an artifact handed to users. That is prohibited
  without qualification. The fixture is withdrawn.
- **Provenance surfaces described the bundled demo while real records were
  loaded**, including the Lineage panel, whose only purpose is to say where
  numbers came from.

### Position now

**B0 passes.** The contract is enforced rather than asserted: every published
vector must agree with the JSON Schema and the Rust validator, every command
shape Rust can build must serialize inside the schema, and every logical message
must validate against the tagged union. ADR-0043 records transport and clock
drive; ADR-0042 records the stream-epoch and schema-enforcement decisions.

**U0 passes.** The console owns no scientific state. `scenario.rs` is deleted
rather than kept behind a compatibility path.

**B1/H1 passes** against section 8.7, three criteria for the first time:

| Criterion | Evidence |
|---|---|
| A real archive opens through the backend | **real SCEDC material**: `scedc.ci.gsc.2017010`, CI.GSC HNZ/HNN/HNE, 120 s, 55 records admitted, 0 refused, evidence class `historical_scientific_replay` |
| Station/channel products and viewports reach the console | viewports and channel identities do; no station-state product exists because nothing computes one, and the console says so |
| Original-time, accelerated, step, seek deterministic | verified by running: `T+00.00` → `T+20.00`, pausing at the session's own end; `step` no longer pauses |
| Map/table/waveform selection synchronized | one `selected_channel`, set from any surface |
| External-reference distinction unmistakable | `an_external_reviewed_source_is_told_apart_by_its_geometry`; the geometry variant carries it, not a naming convention |
| Unsupported science explicitly unavailable | every unimplemented stage reads "not implemented"; unsupported representations now fail rather than being served as counts |
| UI close/reopen and reconnect work | bounded reconnect loop; the daemon outlives the console |
| Diagnostics redacted | redaction by construction; digests, identifiers, endpoints, and refusal text removed |
| One-command launch | `cargo xtask alpha`, verified end to end |
| Physical user testing can begin | script at `evidence/reports/2026-08-20-h1-user-testing-script.md`; `demo_session` gives a tester something to open, and the suite opens what it writes |

**Not established, and not claimed anywhere:** detector accuracy, live latency,
warning time, alert reliability, or equivalence to an official system. The
waveform path draws raw counts labelled as counts. Response-corrected
representations remain gated behind the DSP work ADR-0035 measured and refused.

**Caveat carried forward:** the bundled fixture no longer exercises the
external-reference card, because the reference it used should not have been
fabricated. A tester sees that card only by opening a descriptor naming a real
reviewed source.

### Package 5 — live-ready UI states and the alert-delivery seam

Delivered in three parts, all fixture-tested and none of it live input.

**9.1 — the client accepts the whole product set.** The projection dropped what
it could not draw: kinds with no typed view fell through a catch-all, and
withdrawn products were skipped before they were looked at. From a reader's
side those are one failure — a product that exists, is not on the screen, and
has nothing said about it — and the first real detection would have arrived to
silence. Every envelope is now recorded with its kind, revision, lifecycle,
producer, payload schema, and status reason, and marked drawn or not. No payload
is retained for a kind the console cannot interpret. Disagreement between two
producers is shown, never resolved.

**9.2 — the input link is a product.** The backend publishes feed health: link
state, data age, product age, clock quality, latency decomposition, and channel
census. What it says today is that nothing is attached — the bundled fixture
reports `no live provider`, not `connected`. Every latency component is absent
under a `not measured` basis, because telemetry latency is one of the values
this project must never fabricate and a zero would read as "no latency". Ages
are computed against the backend's clock, never the host's.

**9.3 — the alert seam.** A local notification router consuming decision
products. It owns presentation — notification, sound, volume, mute, snooze,
acknowledgement — and nothing about whether an alert exists. Delivery is inert
behind a gate the code checks, closed until L1 and the applicable C3 decision
profile pass, and the panel states that before anything else. Sixteen fixture
tests cover issue, update, downgrade, cancel, expire, duplicate and reordered
delivery, stale feed during an active alert, backend and console restart,
notification replacement, bounded audio, the non-audio equivalent, and
persistent experimental-source labelling.

Merged as #51, #52, #53. Local gate: `cargo xtask ci` exit 0, **1001 tests**.

Two defects were again found by running the application rather than testing it.
The feed-health product was applied only in `reset_stream`, which the
constructor does not call, so a fresh daemon published no feed at all — caught
because the pinned determinism hashes did not change when they should have. And
a replay cursor starts before all of its material, so the newest sample is
routinely ahead of the clock: the panel read `-125.4 s`, an age arithmetically
right and semantically wrong.

**Nothing in Package 5 produces a scientific product.** No live input is
enabled, no protective action is activated, and the gate that would permit one
is closed with no configuration that opens it. Product population remains gated
by C1–C3; attaching a provider remains gated by B2 and the live scientific
profile.

### Section 11 — performance and boundedness

Measured, not claimed: `cargo xtask perf` for the backend and
`eew-console --frame-report N` for the renderer, both reporting p50/p95/max.
Full result: `evidence/reports/2026-08-20-ui-backend-performance-and-boundedness.md`.

Every document 14 budget is met, most by two orders of magnitude — frame time
1.25 ms against 8 ms, cold start 383 ms against 1.5 s, RSS 301 MB against
400 MB, new revision on-screen 0.2 ms against 250 ms — except one, which was
not.

**Paused repaint burned 3.9 % of one core doing nothing**, against a budget of
"no idle burn". The console repainted every frame while merely connected, and
the connection worker polled its request channel on a 10 ms timer. Both ran
forever, paused, with nothing arriving. Every test passed and the console drew
correctly; the cost was a laptop battery. Both halves are event-driven now, and
the measurement after the fix is 0.00 %.

**Acknowledgements were unbounded** — retained per alert and cleared only on a
backend restart. Pruned to the presented set, which also fixed a second-order
bug where a re-issued decision identity would have stayed silent.

Not measured, and stated rather than estimated: field texture upload frequency,
frame time at sizes other than 1280×800, delta throughput at a realistic product
rate (nothing produces products at a rate), and anything on other hardware or
under a live provider.

Merged as #54. Local gate: `cargo xtask ci` exit 0, **1004 tests**.

## 0b. Detection — first movement on scientific processing

The UI campaign is closed. The next phase is the science it was waiting for,
taken in the build plan's own dependency order rather than by preference.

`Scientific processing` had been 0 of 19 implemented for the whole project.
SC-SP-01 is now **partial**, for the part its own destination note permits in
parallel with DSP Gate A: record contracts, bounded state, and synthetic
invariants.

`crates/eew-detect` carries the `DetectionCandidate` and `PhasePick` contracts
from planning 08 sections 3.1 and 3.2, and one interpretable method — recursive
STA/LTA — with the six properties section 5.1 requires of a candidate detector.

**The baseline is not selected**, and ADR-0044 exists so that gap does not close
itself quietly. Section 5.1 requires the choice to come from a narrow
development-only comparison among interpretable methods, which needs Gate A and
a corpus that does not exist. The shipped thresholds carry
`ThresholdBasis::Unselected`, no test measures detection performance, and a
comparison needs a second implementation.

Two rules live on the records rather than only in the producer, because a record
outlives the run that made it: a candidate claiming an event or a warning
capability does not validate, and an S pick asserting only a horizontal peak
does not validate. `PhaseFamily::Indeterminate` is a complete answer rather than
a failure, because section 3.2 requires the contract to allow one.

Writing the invariants found an ordering bug: learning was decided before the
phase transition, so the sample that opened a trigger taught the background it
was about to be measured against.

Merged as #55. Local gate: `cargo xtask ci` exit 0, **1032 tests**, 28 of them
new and every signal in them synthetic. Nothing reads a waveform: lane C item 3
forbids tuning on real development data before Gate A, and measuring against
recorded ground motion would be tuning whether or not anything were adjusted.

**The second method is in.** `baer-kradolfer-recursive`, behind a shared
`CandidateDetector` trait introduced now with two implementors rather than
retrofitted later with four. The trait is deliberately narrow — no configuration
type, no tuning surface, and nothing that could be read as a score, because a
trait with `score()` on it would invite the comparison this project may not run
yet. It carries the threshold basis so a driver cannot look past whether a
method's thresholds came from data.

It differs from the first in both halves of the problem: its characteristic
function combines the signal with its derivative rather than comparing recent
with background energy, and its threshold is standardized against the stream's
own running noise statistics rather than being a fixed ratio. Two energy-ratio
methods would have been near-duplicates, and a comparison between near-duplicates
answers nothing.

It is not the published algorithm — Baer and Kradolfer estimate variance from a
preset-length buffer, which is unbounded state in the sense property 4 cares
about, so the statistics here are recursive. The detector name says so, and its
results are not comparable with published ones.

Every behavioural property now runs against every method. A property that held
only for the implementation it was written beside was never a property of the
interface. A liveness guard was added at the same time, because several
properties are trivially satisfied by a detector that never decides anything.

**The comparison has still not been run.** Nothing asserts either method is
better, earlier, or more sensitive. Both ship `ThresholdBasis::Unselected`.

Merged as #56. Local gate: `cargo xtask ci` exit 0, **1036 tests**.

**Onset refinement and the S path are in.** Refinement is bounded AIC over a
fixed window, with post-onset samples reported as observation wait. The S path
combines all four kinds of evidence section 5.1 names and requires two
independent statements to agree before declaring S — the motion points
horizontally *and* the horizontals grew preferentially — because either alone
has an innocent explanation.

Two things were learned by testing rather than assumed.

Unconstrained AIC found an onset in stationary noise with a variance ratio of
nearly nine hundred: its minimum landed wherever two adjacent samples happened
to be close together. A variance estimated from two samples is not a variance,
so splits leaving either side shorter than a margin are no longer scored.

Planar motion has an analytic rectilinearity of exactly one half, not something
near zero — the two in-plane eigenvalues are equal and the third is zero. The
eigensolver was right and the expectation was wrong. That fact is now
load-bearing: the rectilinearity threshold is validated to exceed one half,
which is what makes "a horizontal-energy peak alone is insufficient" a checked
rule rather than an intention.

Merged as #57. Local gate: `cargo xtask ci` exit 0, **1069 tests**.

This section is the record of how detection got here. It no longer names the
next action; see **The cursor** at the top of this file. The detector-to-frame
wiring named here is queued behind the pipeline reconciliation, because until
that lands the frame it would wire to is produced by the assembler that yields
no available frames.

Everything else stays gated where it was: C1–C3 for product population, B2 and
the live scientific profile for a provider, L1 and C3 for alert delivery, and
DSP Gate A for response-corrected representations.

## 1. Repository and claim state

- Public repository: private `wellivea1/seismic-code`.
- Public development branch: `main`. The fork is closed; there is no separate
  scientific branch any more.
- Current public head: `95dbb1b`, the merge commit that reunited the
  coverage-window migration with the protocol, backend, console, and detect
  work (PR #58, ADR-0045). PR #40 closed as merged, and
  `c0-coverage-windows-wip` is retained at
  `6aece2df7fb7d18bfc162f05f785b5862ae98483` because eight commits cited by
  exact SHA in the completion matrix live on it.
- Internal record repository: private `wellivea1/seismic-code-internal`, branch
  `main`; published causal archive result head
  `0c66a0163b4475a3b5ab2c7d7bfcdf26c8d9b554` is the parent of the current
  ADR-0041/EXP-0005 registration.
- Latest complete local gate on Rust 1.97.0: `cargo xtask ci` exit 0,
  **882/882 tests passed, 0 skipped**. Formatting, all-target/all-feature check,
  warning-denied Clippy, fuzz-crate checks, doctests, Rust documentation, the
  22-case official-libmseed differential verifier, both dependency-policy
  graphs, 23,417 deterministic fuzz-smoke executions, spelling, Actions lint,
  and TOML formatting passed.
- Hosted GitHub Actions run `32376997570` for the exact current head did not
  start any of its 12 jobs; all 12 job records contain zero steps. Every job was
  rejected by GitHub because recent account payments failed or the Actions
  spending limit must be increased. This is not test evidence and is not a code
  failure. PR #40 remains draft and unmerged because hosted evidence is
  insufficient.
- `cargo xtask completion-status --json` remains nonzero: 97 total rows, 96
  required rows,
  20 implemented, 21 partial, 55 not implemented, 0 externally blocked, and 1
  superseded, with 0 invalid or stale rows. Software completion and operational
  qualification are false.

Do not publish `internal/`, private waveform bytes, StationXML snapshots, or
provider-derived products through the public source repository.

## 2. Current iteration and bounded milestone

Current iteration: **Iteration 3 — causal calibration, components, and station
health**.

Current readiness package: **C0 — real detector-input readiness** under
ADR-0034 and the independent streaming-DSP review plan.

Previously completed production milestone:

- public commit `e2f062815b7392f7f45d637e310b3ee9ae28f025`
  implements ADR-0038 for the registered `0/4`, `2/4`, and `4/6`
  Laplace-radians families without changing native acceleration/velocity units;
- the stable rational initializer plus registered 9/17/33/65-tap real-FIR
  search is derived only from exact admitted metadata, directly fitted and
  validated against the complete analog-plus-digital response, and never embeds
  provider coefficients in source;
- deterministic root pairing/cancellation, SOS/FIR/resource caps, Cholesky
  pivot checks, nested 4,097/16,385-point convergence, gain/L1 guards, a
  262,144-sample transient horizon, and typed no-candidate behavior fail closed;
- runtime filtering has zero lookahead, at least 30 seconds of visible startup
  invalidity, exact immutable-design reuse across sample-state resets, and
  downstream propagation of the seven-sample equalization delay, declared
  timestamp correction, and signed known residual;
- all six exact 2017 GSC HN/PASC HH metadata targets select 33 taps and pass the
  frozen component metrics; worst maximum magnitude error is 0.048904%, worst
  RMS error is 0.006397%, and worst delay spread plus resolution is 0.103394 ms;
- project-authored synthetic `0/4`, `2/4`, and `4/6` cases, a pinned independent
  NumPy 2.5.2/SciPy 1.18.0 oracle, invalid-root/numerical/transient/no-candidate
  faults, state/reset/cache determinism, and downstream delay agreement pass;
- evidence:
  `evidence/reports/2026-08-20-bounded-full-response-correction.md` and `.json`,
  ADR-0038, and completed EXP-0001;
- verdict: **pass for the registered bounded correction component, evidence
  classes 4–6**. No exact continuous-extremum, generic evalresp, natural-event,
  latency, throughput, reliability, or scientific-improvement claim is made.

Previous production milestone:

- public commit `38aa05b157ed3aba6c61e3644aa9cf70d0b0a570`
  implements ADR-0039 and promotes
  `eew-core/causal-hamming-integer-decimator/2` under frozen EXP-0003;
- validation commit `d8fa9c8804fea0728016de34ebb9475e71ed796b`
  proves orientation treats phase and timing-precision mismatches as distinct
  typed grid-identity faults;
- exact integer downsampling selects semantic component-window indices while
  preserving the admitted station-local phase, window index, timing precision
  and quantum, timing-basis identity, existing zero lookahead, and unchanged
  16-target-sample signal group delay;
- phase zero remains value-bit compatible with the immutable v1 SciPy fixture;
  phases 8.300, 8.391, 8.393, and 8.394 ms change only timestamps/basis fields,
  and a registered Blockette 1001 +1 microsecond phase change retains state;
- skipped/repeated windows, wrong spans, upstream unavailability/gaps,
  unsupported ratios, and overload remain typed, isolated, and atomic;
- the explicitly noncausal five-second private diagnostic now reaches 1,819
  available GSC frames and 1,156 available PASC frames, with zero hard failures
  and no poison, versus zero under v1; this is reachability only, not latency or
  completion-rate evidence;
- evidence:
  `evidence/reports/2026-08-20-phase-preserving-integer-resampling.md` and
  `.json`, ADR-0039, and completed EXP-0003;
- verdict: **pass for the registered station-local resampling component,
  evidence classes 4–6**. Cross-station sample alignment, causal archive
  availability, natural-waveform suitability, and scientific performance are
  not claimed.

Most recently completed production milestone:

- public implementation commit
  `a6ca449f30fcde636e640973aa93d9c4ab3b8ebd` adds the ADR-0040 bounded
  complete-record archive schedule and product-owned detector-input runner;
- validation/hardening commit
  `6aece2df7fb7d18bfc162f05f785b5862ae98483` rejects repeated immutable
  record identities and proves a nontrivial fixed-shuffle permutation;
- the runner accepts historical scientific replay only, schedules no record
  before decoded end-exclusive time, maps exact end offsets to a fresh
  monotonic clock, retains the unchanged 250 ms component deadline, and
  performs one final flush without advancing the clock;
- value-free schedule, global-output, and station-local scientific hashes plus
  bounded counts/statistics are stable across isolated/combined station runs
  and reversed station arguments;
- exact private execution produced 0/2,742 available GSC frames and 22/1,217
  available PASC frames, with zero hard failures, no poison, and one final
  flush per run; these are archive-packetization counts, not live completion or
  latency estimates;
- evidence:
  `evidence/reports/2026-08-20-causal-archive-availability.md` and `.json`,
  ADR-0040, completed EXP-0004, and EXP-0002 attempt 2;
- verdict: **pass for the registered causal archive execution boundary,
  evidence classes 4–6**. EXP-0002, DSP Gate A, C0, latency, natural-waveform,
  detector, warning, and operational claims remain insufficient or unevaluated.

This milestone does **not** close C0.

EXP-0001 is now completed and promotes only this bounded component. DSP Gate A
still requires corrected representative natural records plus an independently
configured ObsPy/evalresp comparison. C0 remains open.

EXP-0002 froze the exact private record ordinals, input hashes, production
configuration, ObsPy time-correction convention, edge exclusions, comparison
metrics, and Gate A claim boundary before corrected private output. Its first
attempt was invalidated because the legacy harness exposed a whole record at
record-start time and omitted the required final flush. The retained complete
windows nevertheless exposed a separate deterministic contradiction: the
version-1 integer resampler rejects the admitted instrument phase by requiring
a Unix-zero grid.

ADR-0039/EXP-0003 and ADR-0040/EXP-0004 are complete for their bounded
component scopes. EXP-0002 attempt 2 is causally valid but cannot reach its
frozen minimum of 30,000 matched valid 50 Hz samples per station: the
pre-exclusion upper bounds are zero for GSC and 1,100 for PASC. ObsPy was not
run because it cannot repair missing exposure. ADR-0041/EXP-0005 are now
registered before implementation or private successor output. The current
bounded milestone is their class-4 coverage-watermark stager and shared-
downstream path; the ADR-0040 250 ms baseline remains unchanged and unpassed.

## 3. Current C0 evidence

### 3.1 Coverage-window migration

The draft PR has migrated component assembly from exact transport-record bounds
to deterministic one-second sample-grid windows and sample slices. A window now
selects its timing basis from the complete pending evidence rather than first
arrival, and finalization compares the semantic ordinal rather than the selected
phase. Downstream filter, response-correction, resampling, orientation,
coherence, and detector-input stages consume window-local values. The
registered local suite is green.

Observed SCEDC first-sample phases include 8.300, 8.391, 8.393, and 8.394 ms
past the UTC second at 100 Hz. The approximately 1 microsecond differences are
within the records' representational timing precision, not evidence of a
physical grid reset. Raw residuals must remain visible; they cannot be silently
rounded away. The class-5/6 implementation accepts those reconstructed values
under their encoded precision, rejects over-precision or half-period-ambiguous
residuals, and retains the exact verdict for every slice. This is not a fresh
natural-data replay or a clock-accuracy result.

Every boundary inside a channel window is also explicit. Metadata epoch,
snapshot, response, sample-rate, session, or encoding transitions prevent the
records from being flattened into one DSP run. Health and correction report
typed unavailability and reset prior state; the registered full-pipeline case
emits one unavailable frame with zero hard failures and does not poison later
processing.

### 3.2 Historical archive reachability

The completed ADR-0040/EXP-0004 execution now supplies the valid causal archive
result at the unchanged 250 ms deadline:

| Slice | Records | Emitted | Available | Unavailable | Late | Final-flush frames | Hard failures |
|---|---:|---:|---:|---:|---:|---:|---:|
| GSC isolated | 1,200 | 2,742 | 0 | 2,742 | 21 | 1 | 0 |
| PASC isolated | 1,200 | 1,217 | 22 | 1,195 | 190 | 3 | 0 |
| Combined, either station argument order | 2,400 | 3,959 | 22 | 3,937 | 211 | 1 | 0 |

No run poisoned the pipeline. Reversing combined station arguments preserves
the exact schedule, global-output, pipeline-statistics, and station-local
scientific hashes; each station hash also equals its isolated result. These are
class-4 historical archive-packetization counts, not captured/modeled latency,
live completion probability, or warning-time evidence. The 30,000 matched-valid
sample floor for EXP-0002 cannot be met, so no ObsPy comparison was run.

The retained pre-ADR-0038 private continuous SCEDC archive replay reached
component assembly without a hard pipeline failure:

| Slice | Emitted windows | Available detector frames | Hard failures |
|---|---:|---:|---:|
| `CI.GSC..HN[ZNE]`, 400 records/component | 2,791 | 0 | 0 |
| `CI.PASC.00.HH[ZNE]`, 400 records/component | 1,332 | 0 | 0 |

At that older lineage, GSC had 1,903 windows incomplete at one component, 886 at
two components, and 2 reaching response correction before root-cardinality
refusal. PASC had 1,043, 250, and 39 respectively. Those refusal counts are not
a result for the new bounded correction; the exact corpus must be rerun and its
30-second startup/unavailable exposure accounted explicitly.

These runs use record event time as the example processing clock. They are
**historical scientific replay only** and do not measure live arrival latency,
deadline completion, or warning time. The high incomplete-window counts must
not be presented as a live completion rate.

The first post-ADR-0038 EXP-0002 attempt at the frozen 250 ms deadline emitted
2,741 GSC and 1,214 PASC frames, again with zero available and zero hard
failures. It is not a valid causal/exposure result: the old diagnostic ordered
and clocked complete records at record start and did not flush. A five-second
diagnostic separated assembly wait from downstream reachability: 2,605 GSC and
1,160 PASC windows were complete, but all detector-ready outputs remained
unavailable. One complete window per station carried an explicit correction
basis reset; every other complete window reached the resampler and was refused
because its exact 8.300–8.394 ms phase is not divisible by the synthetic-only
Unix-zero input/target grid. ADR-0039/EXP-0003 own that bounded repair. The
causal clock and final-flush defects were subsequently resolved by
ADR-0040/EXP-0004; the recordization/deadline suitability question remains an
open Gate A issue because the valid execution exposes too few complete triads.

After ADR-0039, the same explicitly noncausal five-second diagnostic emits
2,735 GSC frames with 1,819 available and 1,211 PASC frames with 1,156
available. Both runs have zero hard failures and no poisoned pipeline. No frame
is refused solely for Unix-zero alignment. Remaining typed unavailability
includes incomplete component sets, correction-basis resets, and partial window
spans. This confirms station-local phase reachability only and is superseded for
causal availability by the 250 ms result above; it still cannot support a
completion-rate or latency interpretation.

### 3.3 Exact target response metadata

The exact 2017 GSC HN and PASC HH waveform targets all bind to one explicit
covering epoch and contain the same 65-tap digital FIR stage. The version-2
measurement over the registered passband gives:

| Metric | ADR-0035 tolerance | Exact target estimate | Verdict |
|---|---:|---:|---|
| maximum magnitude deviation | 2% | 1.557065% | pass |
| RMS magnitude deviation | 1% | 0.910406% | pass |
| group-delay spread | 0.5 ms | 7.027870 ms | fail |
| residual after declared correction | 1 ms | -0.765896 ms | pass |
| stage-4 derived minus declared delay | absolute 0.5 ms | -0.965896 ms | fail |

The 2026-08-19 source/rate-first digital-chain report is retained but explicitly
superseded for exact-target use. The 2026-08-20 machine report holds all six
waveform, snapshot, epoch, response, stage, and coefficient hashes and the
nested-grid deltas.

The exact target FIR has 64 roots: 57 inside and 7 outside the unit circle, with
none on it. An exact causal stable inverse remains unavailable and prohibited.
ADR-0038 therefore uses a bounded approximate equalizer and directly validates
the resulting complete response:

| Corrected metric | EXP-0001 limit | Worst exact-target result | Verdict |
|---|---:|---:|---|
| maximum magnitude error plus resolution | 1% | 0.048904% | pass |
| RMS magnitude error plus resolution | 0.5% | 0.006397% | pass |
| mean delay error plus resolution | 0.5 ms | 0.000865 ms | pass |
| delay spread plus resolution | 0.25 ms | 0.103394 ms | pass |
| residual FIR gain / L1 | 4 / 8 | 1.000940 / 2.375274 | pass |
| transient tail after 30 seconds | 1e-6 | 1.6923e-11 | pass |

All exact targets retain `+28.593 ms` known residual delay at 100 Hz. These are
metadata-derived open-development component results, not corrected waveform or
natural-event performance.

## 4. Exact gate verdicts

| Gate or invariant | Verdict | Evidence and claim limit |
|---|---|---|
| Local repository engineering gate | pass | exact head `6aece2df7fb7d18bfc162f05f785b5862ae98483`; `cargo xtask ci`, 882/882; local Windows only |
| ADR-0034 decision-11 resource bounds | pass | 2026-08-20 resource-invariants report; class 5/6 only |
| Multi-window admission atomicity | pass for registered faults | later-full-window and total-capacity tests |
| Unique pending-record accounting | pass for registered case | two windows with different deadlines; in-process only |
| ADR-0036 timing and processing-basis contract | pass for registered cases | 2026-08-20 timing-and-processing-basis report; class 5/6 only |
| Downstream basis rejection | pass for registered case | typed unavailable frame; 0 hard failures; pipeline not poisoned |
| ADR-0037 exact epoch/family/numerical contract | pass for registered cases | six exact targets plus class-5/6 join, family, rate, delay, resource, and numerical faults |
| ADR-0038 bounded full-response correction | pass for registered cases | six exact open-development targets, synthetic 0/4–4/6 families, independent SciPy oracle, and typed numerical/state faults |
| EXP-0001 component promotion | pass | bounded correction component only; no Gate A, detector, latency, or operational claim |
| EXP-0002 attempt 1 | invalidated | record-start clock exposed future samples and final flush was absent; retained only as defect evidence |
| EXP-0002 attempt 2 | insufficient evidence | causal 250 ms execution is valid, but GSC/PASC pre-exclusion upper bounds of 0/1,100 samples cannot satisfy 30,000 matched valid samples per station; ObsPy not run |
| ADR-0039 / EXP-0003 phase-preserving resampling | pass for registered component scope | v2 SciPy/phase/jitter/reset/fault cases plus exact private reachability; no latency, natural-waveform, or cross-station alignment claim |
| ADR-0040 / EXP-0004 causal archive execution | pass for registered boundary | complete-record-end availability, exact end-offset clock, unchanged 250 ms deadline, final flush, permutations, isolation, bounds, and private value-free runs pass; no latency or Gate A promotion |
| ADR-0041 / EXP-0005 coverage-watermark scientific replay | registered; no result | class-4 successor freezes explicit expected streams, dual frontiers, coverage decisions, recordization-wait reporting, shared downstream, sample floor, and conditional ObsPy gate before implementation/private output |
| Hosted cross-platform CI | insufficient evidence | jobs never started because of GitHub billing/spend limit |
| C0 real detector-input readiness | insufficient evidence | archive execution is causal, but representative corrected exposure, the recordization successor, independent comparison, and DSP Gate A remain open |
| ADR-0035 exact target digital chain | fail | group-delay spread 7.027870 ms exceeds 0.5 ms; stage-4 delay disagreement is 0.965896 ms against 0.5 ms |
| DSP Gate A | insufficient evidence | attempt 2 has insufficient complete-triad exposure; representative records and a future eligible ObsPy/evalresp comparison remain open |
| Natural-event scientific performance | insufficient evidence | no registered paired natural-data benchmark |
| Prospective or public-candidate qualification | insufficient evidence | no frozen prospective exposure or independent review |

No R or S result is presented as a C qualification.

## 5. Open C0 correctness blockers

1. **Causal recordization/reorder implementation remains unresolved.** ADR-0040
   fixes the archive clock and final flush, but complete records have observed
   median durations near 3–7 seconds and cannot supply sufficient three-
   component exposure at 250 ms. ADR-0041/EXP-0005 now isolate a class-4
   coverage-watermark scientific path; its implementation and evidence are
   pending. Live stalls, partial records, capture, modeled latency, and any
   different deadline remain separate unregistered boundaries.
2. **Corrected representative waveform evidence remains insufficient.** The
   exact causal run produced zero available GSC frames and only 22 PASC frames.
   That cannot establish the 30-second startup, valid-value, reset-exposure, or
   onset-morphology evidence required by DSP Gate A.
3. **Independent scientific response comparison remains absent.** The pinned
   SciPy fixture verifies implementation numerics on a project-authored response.
   The current corpus cannot satisfy EXP-0002's 30,000-sample-per-station floor,
   so running ObsPy now would produce an ineligible result rather than evidence.

## 6. Standing-lane health

- Raw transport capture: no live provider request or capture was performed in
  this milestone. Existing private corpus bytes remain outside both repositories.
- Integrity/replay tooling: healthy locally; complete registered gate passes
  with 882/882 tests.
- CI: local gate healthy; hosted cross-platform observation blocked by GitHub
  account billing/spending state.
- Security/dependencies: no dependency, credential, signing, privacy, network,
  provider-terms, license, patent/FTO, model, or coefficient boundary changed.
- Documentation/evidence: ADR-0037 and its epoch-bound report retain the failed
  pass-through baseline. ADR-0038, completed EXP-0001, and the paired bounded
  full-response reports record the promoted component and exact claim limits.
  EXP-0002 attempt 1 is explicitly invalidated while retaining the phase-grid
  finding. ADR-0039, completed EXP-0003, and the paired phase-preserving reports
  record the bounded repair. ADR-0040, completed EXP-0004, EXP-0002 attempt 2,
  and the paired causal archive reports record the valid execution boundary and
  negative exposure result. ADR-0041/EXP-0005 freeze the separate class-4
  coverage-watermark successor before code or private output. The 2026-08-19
  report remains historical.
  Resource-invariant and timing-basis reports remain current for their own
  contracts.

## 7. Current risks and claim limits

- A green synthetic/component suite cannot establish natural-event accuracy,
  live warning latency, calibration, reliability, or operational readiness.
- No detector, P/S picker, association, location, magnitude, ground-motion,
  intensity, or signed decision producer is complete.
- Automated protective action remains disabled by default and unsupported.
- Official native earthquake alerts remain primary.
- The existing console does not authorize further UI work. Under the goal prompt
  and ADR-0029, scientific implementation continues through detection, picking,
  association, source products, ground motion, and intensity before client work.
- Private SCEDC data and metadata may be used only within their recorded rights
  and redistribution limits.

## 8. The registered ADR-0041/EXP-0005 work

This section is the specification of that work, not the cursor. Steps 1 to 4 are
implemented at public head `85139ea`; see **The cursor** at the top for what the
implementation established and what it did not. Step 5's private half is
deliberately not taken.

The accepted ADR-0041 and frozen EXP-0005 registration are the deliberate
external-review checkpoint. No successor implementation, new private output,
or ObsPy inspection has begun. After review, implement ADR-0041 under EXP-0005:

1. add an explicit bounded expected-stream registry plus per-stream
   `observed_through` and `contiguous_coverage_through` frontiers;
2. decide one-second station windows exactly once at the minimum expected-stream
   observation watermark, retaining complete coverage, barriers, EOF,
   contribution availability, component spread, and recordization wait;
3. refactor the Rust detector-input path so deadline-finalized and coverage-
   decided windows share the same health/correction/resampling/orientation/
   coherence implementation and old outputs remain exact;
4. prove no-early-release, packetization/input/station permutation, prefix,
   gap/reset/missing/overlap/late/EOF, bounds, rollback, compatibility, and no-
   payload-output invariants; and
5. pass the complete local gate, commit and publish the implementation, then run
   only the four registered value-free Stage-1 private summaries. ObsPy remains
   prohibited unless both stations first satisfy the frozen 30,000-sample floor.

Detector or picker tuning remains blocked behind DSP Gate A. New provider
capture, a live stall deadline, partial-record transport, degraded detector
representation, or latency modeling requires its own legal, provenance, and
evidence-class registration.
