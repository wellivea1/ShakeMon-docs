# Benchmark report — EXP-0005 Stage-1 invalid attempts and successor registration

## Identity

- Date: 2026-08-22
- Gate IDs: Iteration 3 DSP Gate A / C1; EXP-0005 Stage 1
- Code commit/build provenance:
  - attempt 1: public `798175030e6b15124cc678f122c23cd14f881fbc`;
  - attempt 2: public `c99f2e936933cfec88e9a8ddf9bc51ffaeb04f89`;
  - registered successor, not yet executed:
    `9efeed1ab640112e382328aee6d02cfe7911691e`.
- Candidate lineage: ADR-0041 coverage-watermark replay, with versioned
  harness/EOF corrections retained rather than rewriting either attempt.
- Model/preprocessing/calibration versions: shared Rust production detector-input
  chain; no learned model, threshold selection, calibration, ObsPy, or Stage 2.
- Configuration/coefficient/schema hashes: exact receipt and manifest below;
  attempt and successor schemas are enumerated in the paired JSON ledger.
- Corpus and split version: first 400 admitted records for each of the six exact
  EXP-0005 streams; acquisition receipt
  `ca47ee5bd161d55163a2fb92400b2b43f9aeff6b86dc77657583a43ac5c5cdc0`,
  manifest
  `0d6cabdd2bae8144139a6958ba66be8a563c7e00595c428575940303786b8cc1`,
  plan `ci-gate-a-smoke-2017-010-011-v1`.
- Evidence class: historical scientific replay without a latency claim.
- Reference-data version: no independent waveform-value reference was run.

## Workload and hardware

- Region/provider/station inventory: exact registered GSC and PASC development
  stations only; three exact components per station.
- Channel/sample-rate profile: six 100 Hz input streams, causal 50 Hz canonical
  output, one-second station-local windows.
- CPU/GPU/RAM/OS: AMD Ryzen 5 6600U, 12 logical processors, 21,243,588,608
  bytes RAM, Windows `10.0.26200.0`, x86-64; no GPU inference.
- Rust: `rustc 1.97.0 (2d8144b78 2026-07-07)`.
- Inference provider and precision: local Rust CPU; no model inference.
- Queue/batch/reorder settings: frozen production defaults and EXP-0005 finite
  limits; no deadline increase.
- Clock synchronization and uncertainty: historical complete-record-end
  availability only; wall execution duration is diagnostic and supplies no
  transport or receipt-latency claim.

## Registered command

The private invocations use placeholders here so no local path or private object
name enters Git:

```text
EEW_GATE_A_RESULT_PATH=<new absolute no-clobber path outside Git>
cargo run -p eew-core --example gate_a_coverage -- \
  <private-corpus-root> \
  <GSC-StationXML> 8393000 <GSC-Z> <GSC-N> <GSC-E> \
  <PASC-StationXML> 8393000 <PASC-Z> <PASC-N> <PASC-E>
```

The isolated cases contain one five-field station group. The combined cases use
both station argument orders. The successor phase is frozen here before its
first execution. It comes from the accepted phase evidence in ADR-0034 and
ADR-0039, not from optimizing any EXP-0005 outcome.

## Primary results

| Metric | Threshold | Attempt 1 | Attempt 2 | Verdict |
|---|---:|---:|---:|---|
| Atomic output on failure | no partial file | no file written | four complete files | attempt 1 pass |
| Early release/revision/hard failure/poison | exact zero | not reached | zero hard failures; not poisoned | necessary but not sufficient |
| Combined station-order deterministic hash | exact equality | not reached | equal | pass within invalid attempt |
| Phase registry provenance | predeclared, not arrival-inferred | not reached | inferred from first record | **invalid** |
| Phase-mismatch observations | reported | not reached | 1,197 per station | retained counterexample |
| Station-local EOF denominator | isolated/combined equality | not reached | PASC 1,216 versus 2,741 decided windows | **invalid** |
| Candidate-valid sample floor | at least 30,000 per station | not reached | reported zero, but invalid harness | no verdict |
| Stage-2 authorization | both stations meet valid floor | false | false | prohibited |

Attempt 1 failed before serialization because the wrapper formatted an empty
FDSN location differently from the canonical group summary. The output
directory remained empty. Commit `c99f2e9` corrected only that value-free label
and passed the complete local gate before attempt 2.

Attempt 2 wrote four bounded value-free results. Their exact sizes, whole-file
hashes, deterministic hashes, wall durations, counters, and station-local
scientific hashes are in
`2026-08-22-coverage-watermark-stage-1-attempts.json`. No private path, payload,
sample array, StationXML body, or waveform value was found in those results.

Attempt 2 is not an EXP-0005 Stage-1 verdict. The wrapper used the first record's
8,300,000 ns phase as the declaration even though ADR-0034/ADR-0039 require the
station phase to be declared independently of runtime arrival. It also applied
one global EOF instant, which extended the shorter station's unavailable
denominator when the longer station was present. Treating the resulting zero
candidate count as scientific insufficiency would convert harness faults into a
false negative.

## Registered slices

| Slice | Attempt evidence | Disposition |
|---|---|---|
| GSC isolated | complete value-free attempt-2 file | invalid harness |
| PASC isolated | complete value-free attempt-2 file | invalid harness |
| GSC+PASC, GSC first | complete value-free attempt-2 file | invalid harness |
| GSC+PASC, PASC first | complete value-free attempt-2 file | invalid harness |
| forward/reverse/fixed shuffle | synthetic property tests | pass, class 5/6 |
| equivalent packetization | synthetic property tests | pass, class 5/6 |
| partial EOF beside longer station | new synthetic regression | pass at successor commit |
| natural response comparison | not run | prohibited pending valid Stage 1 |

## Latency decomposition

The results retain complete-record-end availability, recordization wait,
component-availability spread, and wall execution duration. They contain no
captured server receipt, modeled transport clock, arrival-to-output latency,
warning time, or operational SLO. No 250 ms Gate-A baseline verdict follows.

## Calibration and sharpness

Not applicable. Stage 1 is value-free and emits no probability. No threshold,
detector, picker, response metric, or calibration value was selected.

## Failures and counterexamples

1. Attempt 1: empty-location presentation mismatch; atomic failure, no output.
2. Attempt 2: first-record phase inference contradicted the frozen explicit
   registry boundary and produced 1,197 typed phase barriers per station.
3. Attempt 2: global EOF made PASC's decided-window denominator depend on the
   unrelated longer GSC slice.

The raw private JSON files remain outside every Git worktree. This report keeps
only authorized aggregate counts and hashes.

## Comparison with baselines and prior candidate

No performance comparison is valid from either attempt. The earlier ADR-0040
250 ms result remains the historical complete-record baseline and is not rerun,
weakened, or relabeled. Attempt-2 station scientific hashes were equal between
isolated and combined runs, and combined argument orders had equal deterministic
hashes, but those partial invariants cannot promote an invalid harness.

## Reference limitations

- No reviewed pick truth or protected holdout exists.
- No waveform values or ObsPy output were inspected.
- The retained slice may remain insufficient for Gate A even if the corrected
  Stage 1 later meets the numeric exposure floor.
- One local Windows environment is not independent review.

## Resource regressions

All attempt-2 result files were below the 16 MiB cap. The successor complete
local gate at `9efeed1` passed 1,231 tests with zero skipped, the 22-case
EarthScope differential verifier, rustdoc, root/fuzz dependency policy, 23,417
deterministic fuzz-smoke cases, and repository lints.

## License/provenance/security changes

No provider, corpus, license, dependency, model, coefficient, patent/FTO,
privacy, signing, or redistribution boundary changed. Public PR #62 contains
only code and local synthetic/gate evidence. Private attempt metrics remain in
the internal evidence boundary, and raw or derived waveform values remain
outside Git.

## Verdict and next bounded action

Both attempts are **invalid harness**, not pass, fail, or insufficient evidence
for EXP-0005 Stage 1. The successor is frozen at public commit `9efeed1`, runner
identity `/2`, replay summary `/4`, result schema `/2`, explicit 8,393,000 ns
station-local phase for each exact registered station, and station-local EOF.

Next bounded action: publish this pre-execution ledger, then execute the same
four value-free slices once into new no-clobber files. Run no Stage 2 or ObsPy
unless both corrected station summaries retain at least 30,000 candidate-valid
50 Hz samples after the unchanged edge rule.
