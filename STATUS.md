# Project status — 2026-08-20

This is the canonical handoff for the current implementation lineage. The
system remains experimental, has no warning capability, and is not
operationally qualified.

## 1. Repository and claim state

- Public repository: private `wellivea1/seismic-code`.
- Public development branch: `c0-coverage-windows-wip`, draft PR #40.
- Current public and remote branch head:
  `d8fa9c8804fea0728016de34ebb9475e71ed796b` (`Test station-local
  orientation grid identity`), published to the existing draft PR #40 after
  the complete local gate passed.
- Internal record repository: private `wellivea1/seismic-code-internal`, branch
  `main`; published phase-preserving result head
  `e3a20a60f8da897ce6360577be89736491312829` is the parent of the current
  ADR-0040/EXP-0004 registration.
- Latest complete local gate on Rust 1.97.0: `cargo xtask ci` exit 0,
  **876/876 tests passed, 0 skipped**. Formatting, all-target/all-feature check,
  warning-denied Clippy, fuzz-crate checks, doctests, Rust documentation, the
  22-case official-libmseed differential verifier, both dependency-policy
  graphs, 23,417 deterministic fuzz-smoke executions, spelling, Actions lint,
  and TOML formatting passed.
- Hosted GitHub Actions run `32370659126` for the exact current head did not
  start any of its 12 jobs. Every job was
  rejected by GitHub because recent account payments failed or the Actions
  spending limit must be increased. This is not test evidence and is not a code
  failure. PR #40 remains draft and unmerged because hosted evidence is
  insufficient.
- `cargo xtask completion-status --json` remains nonzero: 96 required rows,
  20 implemented, 20 partial, 56 not implemented, 0 externally blocked, and 1
  superseded. Software completion and operational qualification are false.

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

Most recently completed production milestone:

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

ADR-0039 and EXP-0003 are complete. ADR-0040 and EXP-0004 are now registered
before implementation or private successor output. The current bounded
milestone is their causal archive-availability runner: complete-record-end
ordering, exact monotonic end offsets, unchanged 250 ms deadline, bounded
value-free summaries, and one explicit final flush. ObsPy/natural-waveform
results remain unopened.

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
causal archive clock and recordization/deadline contract remain a separate open
Gate A issue.

After ADR-0039, the same explicitly noncausal five-second diagnostic emits
2,735 GSC frames with 1,819 available and 1,211 PASC frames with 1,156
available. Both runs have zero hard failures and no poisoned pipeline. No frame
is refused solely for Unix-zero alignment. Remaining typed unavailability
includes incomplete component sets, correction-basis resets, and partial window
spans. This confirms station-local phase reachability only; the clock and flush
defects still prohibit completion-rate or latency interpretation.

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
| Local repository engineering gate | pass | exact head `d8fa9c8804fea0728016de34ebb9475e71ed796b`; `cargo xtask ci`, 876/876; local Windows only |
| ADR-0034 decision-11 resource bounds | pass | 2026-08-20 resource-invariants report; class 5/6 only |
| Multi-window admission atomicity | pass for registered faults | later-full-window and total-capacity tests |
| Unique pending-record accounting | pass for registered case | two windows with different deadlines; in-process only |
| ADR-0036 timing and processing-basis contract | pass for registered cases | 2026-08-20 timing-and-processing-basis report; class 5/6 only |
| Downstream basis rejection | pass for registered case | typed unavailable frame; 0 hard failures; pipeline not poisoned |
| ADR-0037 exact epoch/family/numerical contract | pass for registered cases | six exact targets plus class-5/6 join, family, rate, delay, resource, and numerical faults |
| ADR-0038 bounded full-response correction | pass for registered cases | six exact open-development targets, synthetic 0/4–4/6 families, independent SciPy oracle, and typed numerical/state faults |
| EXP-0001 component promotion | pass | bounded correction component only; no Gate A, detector, latency, or operational claim |
| EXP-0002 attempt 1 | invalidated | record-start clock exposed future samples and final flush was absent; retained only as defect evidence |
| ADR-0039 / EXP-0003 phase-preserving resampling | pass for registered component scope | v2 SciPy/phase/jitter/reset/fault cases plus exact private reachability; no latency, natural-waveform, or cross-station alignment claim |
| ADR-0040 / EXP-0004 causal archive execution | registered; insufficient evidence | criteria frozen before implementation/private successor output; exact record-end availability, end-offset clock, 250 ms deadline, and final flush pending |
| Hosted cross-platform CI | insufficient evidence | jobs never started because of GitHub billing/spend limit |
| C0 real detector-input readiness | insufficient evidence | causal replay/deadline evidence, corrected natural records, and DSP Gate A remain open |
| ADR-0035 exact target digital chain | fail | group-delay spread 7.027870 ms exceeds 0.5 ms; stage-4 delay disagreement is 0.965896 ms against 0.5 ms |
| DSP Gate A | insufficient evidence | attempt 1 invalidated; causal recordization/deadline execution, representative records, and ObsPy/evalresp remain open |
| Natural-event scientific performance | insufficient evidence | no registered paired natural-data benchmark |
| Prospective or public-candidate qualification | insufficient evidence | no frozen prospective exposure or independent review |

No R or S result is presented as a C qualification.

## 5. Open C0 correctness blockers

1. **Causal archive availability and component deadline remain unresolved.**
   The old harness exposed complete records at their start time, while a valid
   replay must order/clock them no earlier than record end. The frozen 250 ms
   component wait and the observed multi-second recordization must be evaluated
   without substituting the five-second diagnostic.
2. **Corrected representative waveform evidence remains absent.** The
   phase-preserving path is reachable, but the invalid replay clock cannot
   establish the 30-second startup, valid-value, reset-exposure, or onset
   morphology evidence.
3. **Independent scientific response comparison remains absent.** The pinned
   SciPy fixture verifies implementation numerics on a project-authored response;
   an independently configured ObsPy/evalresp comparison of the exact complete
   responses and representative records is still required by DSP Gate A.

## 6. Standing-lane health

- Raw transport capture: no live provider request or capture was performed in
  this milestone. Existing private corpus bytes remain outside both repositories.
- Integrity/replay tooling: healthy locally; complete registered gate passes
  with 876/876 tests.
- CI: local gate healthy; hosted cross-platform observation blocked by GitHub
  account billing/spending state.
- Security/dependencies: no dependency, credential, signing, privacy, network,
  provider-terms, license, patent/FTO, model, or coefficient boundary changed.
- Documentation/evidence: ADR-0037 and its epoch-bound report retain the failed
  pass-through baseline. ADR-0038, completed EXP-0001, and the paired bounded
  full-response reports record the promoted component and exact claim limits.
  EXP-0002 attempt 1 is explicitly invalidated while retaining the phase-grid
  finding. ADR-0039, completed EXP-0003, and the paired phase-preserving reports
  record the bounded repair. The 2026-08-19 report remains historical.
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

## 8. Next bounded action

Implement ADR-0040 under frozen EXP-0004 without changing the production DSP
candidate or viewing ObsPy/natural-waveform results:

1. add a bounded public Rust plan/runner that validates historical archive
   semantics, sorts by complete-record end and immutable identity, maps exact
   end offsets to a fresh monotonic clock, and owns a fresh detector pipeline;
2. retain the frozen 250 ms component deadline, deliver no record early, call
   `finish` once at the last availability instant, and emit versioned value-free
   schedule/output hashes and pipeline statistics;
3. prove permutations/equal times, 240 ms versus exact-250 ms expiry, prefix
   invariance, incomplete tail, flush, invalid provenance/time, bounds,
   overload, discard-on-failure, and no payload leakage;
4. migrate `gate_a_spike` to the runner and support isolated/combined station
   permutations without a simplified waveform path; and
5. run focused and complete local gates, commit/publicly publish the bounded
   implementation, then execute the four exact private summaries and record an
   honest pass/fail/insufficient-evidence verdict. Detector tuning, protected
   outcomes, and deadline changes remain prohibited.
