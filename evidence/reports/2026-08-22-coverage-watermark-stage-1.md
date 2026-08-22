# Benchmark report — EXP-0005 coverage-watermark Stage 1

## Identity

- Date: 2026-08-22
- Gate IDs: Iteration 3 DSP Gate A / C1; EXP-0005 Stage 1
- Code commit/build provenance:
  `9efeed1ab640112e382328aee6d02cfe7911691e`, public PR #62.
- Candidate lineage: accepted ADR-0041 coverage-watermark replay; result schema
  `eew.gate-a-coverage-stage-1/2`, runner identity
  `eew-core/causal-coverage-watermark-detector-input-replay/2`, replay summary
  `eew.causal-coverage-watermark-replay.summary/4`.
- Model/preprocessing/calibration versions: shared Rust production detector-input
  chain; no learned model, selected threshold, calibration, ObsPy, evalresp, or
  Stage-2 response comparison.
- Configuration/coefficient/schema hashes: exact receipt, manifest, result,
  decision, schedule, and scientific-output hashes are retained in the paired
  JSON report.
- Corpus and split version: the first 400 admitted records for each of six exact
  registered development streams; acquisition receipt
  `ca47ee5bd161d55163a2fb92400b2b43f9aeff6b86dc77657583a43ac5c5cdc0`,
  manifest
  `0d6cabdd2bae8144139a6958ba66be8a563c7e00595c428575940303786b8cc1`,
  plan `ci-gate-a-smoke-2017-010-011-v1`.
- Evidence class: historical scientific replay without a latency claim, plus
  registered synthetic/fault-injection and component-test evidence for the
  engineering invariants.
- Reference-data version: no independent waveform-value reference was run
  because the frozen Stage-1 authorization condition was not met.

## Workload and hardware

- Region/provider/station inventory: the exact registered GSC and PASC
  development stations, three exact components per station.
- Channel/sample-rate profile: six 100 Hz input streams, causal 50 Hz canonical
  output, one-second station-local windows.
- CPU/GPU/RAM/OS: AMD Ryzen 5 6600U, 12 logical processors, 21,243,588,608
  bytes RAM, Windows `10.0.26200.0`, x86-64; no GPU inference.
- Rust: `rustc 1.97.0 (2d8144b78 2026-07-07)`.
- Inference provider and precision: local Rust CPU; no model inference.
- Queue/batch/reorder settings: frozen production defaults and EXP-0005 finite
  limits; no deadline, floor, edge rule, or capacity increase.
- Clock synchronization and uncertainty: historical complete-record-end
  availability only. Wall execution duration is diagnostic and supplies no
  receipt, transport, live-latency, warning-time, or operational claim.

## Registered command

The four private invocations used placeholders here so no local path or private
object name enters Git:

```text
EEW_GATE_A_RESULT_PATH=<new absolute no-clobber path outside Git>
cargo run -p eew-core --example gate_a_coverage -- \
  <private-corpus-root> \
  <station-xml> 8393000 <vertical> <north-horizontal> <east-horizontal> \
  [<station-xml> 8393000 <vertical> <north-horizontal> <east-horizontal>]
```

The isolated slices contained one five-field station group. The combined slices
contained both groups in both argument orders. All four ran once into new files
after the invalid-attempt ledger and the explicit 8,393,000 ns station-local
phase were committed and published.

## Primary results

| Metric | Frozen threshold | GSC | PASC | Verdict |
|---|---:|---:|---:|---|
| candidate-valid 50 Hz samples | at least 30,000 per station | 83,700 | 14,300 | GSC pass; PASC insufficient evidence |
| valid-sample upper bound | report | 135,018 | 56,268 | sentinel |
| edge-excluded samples | report | 51,318 | 41,968 | sentinel |
| comparison segments | report | 42 | 135 | sentinel |
| isolated decided windows | report | 2,740 | 1,216 | reported |
| isolated complete windows | report | 2,731 | 1,156 | reported |
| isolated unavailable windows | report | 9 | 60 | reported |
| partial EOF frames excluded from science | report, never decided | 1 | 1 | pass |
| isolated/combined station summary | exact equality | equal | equal | pass |
| isolated/combined replay-group summary | exact equality | equal | equal | pass |
| Stage-2 authorization | both stations at or above 30,000 | not authorized | not authorized | prohibited |
| C1 response comparison | Stage 2 authorized and all metrics pass | not run | not run | insufficient evidence |

The combined slices each decided 3,956 windows: 3,887 coverage-ready and 69
typed unavailable. Each retained two partial EOF frames outside the scientific
denominator. Reversing the station arguments preserved the exact schedule,
decision, deterministic-summary, per-station scientific-output, station-summary,
and replay-group hashes.

All four results used the frozen schema and identities, declared 8,393,000 ns
phase on every stream, stayed below 16 MiB, parsed successfully, and reported:

- zero unregistered records and unexpected-stream observations;
- zero hard failures, poison, overload rejection, or pending record/window/slice
  state at exit;
- warning capability false and Stage-2 authorization false; and
- zero forbidden private content markers or payload/path keys.

The public candidate's registered synthetic suite supplies the no-early-release,
no-revision, causal prefix, finite-bound, barrier, station-isolation,
packetization, permutation, and shared-downstream proofs. The exact public head
passed the complete local gate before this execution.

## Registered slices

| Slice | Evidence | Disposition |
|---|---|---|
| GSC isolated | complete value-free schema-2 result | valid; sample floor pass |
| PASC isolated | complete value-free schema-2 result | valid; insufficient exposure |
| GSC+PASC, GSC first | complete value-free schema-2 result | valid; Stage 2 not authorized |
| GSC+PASC, PASC first | complete value-free schema-2 result | valid; exact order determinism |
| forward/reverse/fixed shuffle | registered synthetic properties | pass, class 5/6 |
| equivalent packetization | registered synthetic properties | pass, class 5/6 |
| partial EOF beside longer station | registered synthetic regression plus private denominator equality | pass |
| natural response comparison | not run | prohibited by frozen Stage-1 rule |

No protected or holdout slice was opened.

## Latency decomposition

Historical recordization wait and component-availability spread remain sentinel
measurements, not latency qualifications:

| Station | recordization wait min / median / p95 / max | component spread min / median / p95 / max |
|---|---|---|
| GSC | 0.840 / 5.300 / 6.730001 / 6.870001 s | 0 / 3.790 / 7.070 / 7.770 s |
| PASC | 0.240 / 2.350001 / 3.340 / 56.660001 s | 0 / 2.880 / 3.629999 / 4.350001 s |

The PASC maximum wait is retained rather than clipped or hidden. These clocks
are decoded complete-record availability, not captured provider receipt or
network arrival. No 250 ms, live completion, warning-time, throughput, or SLO
verdict follows.

## Calibration and sharpness

Not applicable. Stage 1 emits no probability. No detector threshold, picker
parameter, calibration value, or exclusion was selected from these results.

## Failures and counterexamples

The version-2 harness had no hard failure. It retained typed exposure rather
than hiding it:

- each station reported three end-of-input, three phase-mismatch, and three
  proven-gap barrier reasons in isolation;
- GSC retained 42 comparison segments and 51,318 edge-excluded samples;
- PASC retained 135 shorter comparison segments and 41,968 edge-excluded
  samples, leaving only 14,300 candidate-valid samples.

That PASC denominator is the registered reason Stage 2 is not authorized. It is
`insufficient evidence`, not permission to reduce the 30,000-sample floor,
change the edge convention, replace the corpus after inspection, or relabel the
invalid earlier attempts.

The two invalid predecessor attempts remain unchanged in
`2026-08-22-coverage-watermark-stage-1-attempts.{md,json}`.

## Comparison with baselines and prior candidate

No response, detector, picker, accuracy, or warning comparison ran. The ADR-0040
250 ms complete-record result remains the historical baseline and was neither
rerun nor weakened. Exact station-local equality proves isolation and
determinism for this candidate; it is not an accuracy or latency improvement.

The ADR-0041 staging/shared-downstream engineering promotion criteria pass at
the candidate head. C1 does not pass: neither station class receives a response-
comparison verdict because the paired authorization rule stopped Stage 2.

## Reference limitations

- PASC does not meet the frozen natural-comparison exposure floor.
- No waveform values, ObsPy/evalresp output, reviewed phase truth, protected
  holdout, or independent reproduction was inspected.
- One local Windows environment cannot establish cross-platform behavior.
- Archive recordization may differ materially from live SeedLink framing.
- This result cannot select a detector baseline or support a performance claim.

## Resource regressions

The isolated result files were 704,606 and 711,190 bytes; each combined result
was 1,409,266 bytes. Diagnostic wall execution durations were approximately
96.0, 340.0, 438.1, and 435.9 seconds. All stayed within the registered 16 MiB
result cap and finite record/window limits. Runtime is not a throughput SLO.

At exact public commit `9efeed1`, one uninterrupted local `cargo xtask ci` run
passed 1,231 tests with zero skipped, the 22-case EarthScope libmseed verifier,
root and fuzz dependency policies, 23,417 deterministic fuzz-smoke cases,
rustdoc, and repository lints. Hosted and independent execution remains
unobserved under ADR-0045.

## License/provenance/security changes

No provider, corpus, license, dependency, model, coefficient, patent/FTO,
privacy, signing, or redistribution boundary changed. The four raw value-free
JSON files remain outside every Git worktree. This internal report retains only
authorized aggregate counters and hashes; it contains no local path, private
object name, StationXML body, payload, sample array, or waveform value.

## Verdict and next bounded action

The version-2 Stage-1 harness is **valid**, and the ADR-0041 coverage-watermark
staging/shared-downstream engineering invariants **pass** at the candidate head.
The scientific C1 verdict is **insufficient evidence**: GSC exceeds the frozen
30,000-sample floor, PASC retains 14,300 candidate-valid samples, and the paired
authorization condition is false. Stage 2, ObsPy/evalresp, real detector
comparison, threshold tuning, and baseline selection remain prohibited.

Publish this report and the current-status updates as a stacked internal review
unit. The next unblocked product milestone is to render the existing backend
`DetectionObservation` and `PhasePick` envelopes in the console while retaining
their station-observation scope, unselected thresholds, no-event-association
state, and no-warning-capability labels. Any new scientific corpus or exposure
expansion requires a separately registered lineage before inspection.
