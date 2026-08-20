# Benchmark report — epoch-bound digital-chain measurement

## Identity

- Date: 2026-08-20
- Gate IDs: ADR-0037; ADR-0035; C0; SC-RA-08; SC-WN-01; SC-RS-01;
  SC-RS-09
- Code commit/build provenance:
  `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8` on public-code branch
  `c0-coverage-windows-wip`
- Candidate lineage: `eew.digital-chain-passband-equivalence/2`,
  `eew.epoch-bound-digital-chain-assessment/1`, and
  `eew.digital-chain-report-envelope/1`
- Model/preprocessing/calibration versions: no detector, picker, learned model,
  regional calibration, ground-motion coefficient, or correction family changed
- Configuration/coefficient/schema hashes: exact target and chain hashes are in
  the paired machine report
- Corpus and split version: private SCEDC CI smoke corpus, 2017 days 010–011;
  the evaluated waveform targets begin at Unix nanoseconds
  `1484006400008300000`
- Evidence class: class 4 historical scientific replay without a latency claim
  for the exact targets; class 5 registered faults and class 6 analytical and
  component tests for the implementation contract
- Reference-data version: private acquisition receipt
  `eew.scedc-corpus-plan.acquisition-receipt/1`; no payload is reproduced here

## Workload and hardware

- Region/provider/station inventory: Southern California `CI.GSC` HN and
  `CI.PASC` HH, three components each
- Channel/sample-rate profile: six 100 Hz targets; 0.5–20 Hz detector band;
  1 Hz complete-sensitivity anchor
- CPU/GPU/RAM/OS: local x64 Windows CPU path; no GPU
- Inference provider and precision: no inference or learned model; Rust `f64`
  deterministic response evaluation
- Queue/batch/reorder settings: not applicable to this offline response profile
- Clock synchronization and uncertainty: exact historical waveform event time
  selects a StationXML half-open epoch; no live receipt or latency claim

## Registered commands

```text
cargo test -p eew-core digital_chain
cargo test -p eew-core --all-targets --no-fail-fast
cargo xtask ci

cargo run -p eew-core --example digital_chain_report -- \
  <stationxml> <provider> <endpoint> <transport-session> \
  <metadata-retrieved-unix-nanos> <metadata-source-url> \
  <canonical-source> 1484006400008300000 100 0.5 20
```

The report command was executed separately for all six canonical sources. Each
scientific refusal exits nonzero after emitting a structured JSON assessment;
that exit is the registered verdict, not a tool crash. No network request was
made during the measurement.

## Primary results

All six exact targets select one covering epoch and the same 65-tap stage-4
FIR coefficient sequence. GSC and PASC retain different complete post-sensor
stage-lineage hashes because their other stages differ. Component-specific
epoch and response hashes are retained in the machine report.

| Metric | ADR-0035 threshold | Fine-grid estimate | Resolution delta added to gate | Verdict |
|---|---:|---:|---:|---|
| Maximum magnitude deviation | ≤2.0% | 1.5570650% | 0.0000000368 percentage points | pass |
| RMS magnitude deviation | ≤1.0% | 0.9104065% | 0.0000000344 percentage points | pass |
| Group-delay spread | ≤0.5 ms | **7.0278700 ms** | 0 ms | **fail** |
| Residual after declared correction | ≤1.0 ms | −0.7658957 ms | 0.0000000654 ms | pass |
| Stage-4 derived minus declared delay | absolute ≤0.5 ms | **−0.9658957 ms** | 0.0000000654 ms | **fail** |

The dense evaluation uses 16,385 endpoint-inclusive points with a
0.001190185546875 Hz step. Its nested 4,097-point check uses a
0.0047607421875 Hz step. All four registered coarse/fine differences are far
inside the `1e-6` amplitude-fraction or `1e-6` second convergence limits. These
are sampled estimates; this report does not claim exact continuous extrema.

The exact target verdict is therefore **rejected** for all six components with
both `group_delay_variation_exceeded` and `declared_delay_disagrees`. The
per-stage failure is new evidence that the old cumulative-only comparison could
not expose. The frozen tolerances were not changed after observing the result.

## Registered slices

| Slice | Required behavior | Result |
|---|---|---|
| Exact GSC HNE/HNN/HNZ targets | one 2015–2017 covering epoch each; distinct epoch/response lineage | pass |
| Exact PASC HHE/HHN/HHZ targets | one 2015–2023 covering epoch each; distinct epoch/response lineage | pass |
| Repeated exact target | byte-identical serialized assessment | pass |
| Exact adjacent-epoch boundary | choose new epoch under `[start,end)` | pass |
| Missing/noncovering/ambiguous source | typed refusal, never first-match selection | pass |
| Waveform/metadata rate mismatch | typed refusal | pass |
| Analog coefficient family | never evaluate as a digital z-transform | pass |
| FIR `ODD`/`EVEN` symmetry | expand before evaluation and enforce bounds | pass |
| Nonfinite/bad passband, anchor, gain, or tolerance | typed refusal | pass |
| `i64::MAX` nanosecond tolerance | exact `Duration` conversion; no 2.147 s saturation | pass |
| Opposite delay declaration errors | both stages reject despite near-zero sum | pass |
| Existing workspace regressions | 863/863 nextest tests | pass |

## Latency decomposition

Not measured. This is historical offline response evaluation. There is no live
arrival, observation wait, compute deadline, publish, receive, render, or
warning-time result.

## Calibration and sharpness

Not applicable. No probabilistic output, detector, picker, or calibration model
was evaluated.

## Failures and counterexamples

The target chain is close to amplitude-transparent but not phase-transparent.
Its 7.028 ms sampled passband dispersion is about fourteen times the frozen
0.5 ms limit. A constant timestamp correction cannot remove frequency-dependent
dispersion. Stage 4 also disagrees with its own `Delay` declaration beyond the
same tolerance, even though the cumulative residual after `Correction` remains
inside 1 ms.

The exact FIR has 64 roots: 57 inside and 7 outside the unit circle, with none
on it. An exact causal stable inverse is unavailable. This milestone deliberately
does not select a regularized or approximate equalizer.

## Comparison with baselines and prior candidate

The 2026-08-19 report used a 257-point source/rate-first selection. It measured
different historical GSC/PASC channel epochs and is not authoritative for these
exact records. It remains retained as historical diagnostic evidence and is
now explicitly superseded for exact-target use.

The version-2 evaluator does not claim improved scientific performance. It
repairs target selection, family dispatch, delay checks, resource/numeric
bounds, and the honesty of the reported numerical resolution.

## Reference limitations

- Six components at two stations do not establish regional or natural-event
  performance.
- Nested grids show observed convergence but do not certify a continuous
  extremum between samples.
- Response metadata is a versioned provider-derived reference, not infallible
  truth.
- No independent DSP review, prospective exposure, or public-candidate gate is
  satisfied by this report.

## Resource regressions

The complete local gate passes with 863/863 tests, zero skipped, the 22-case
official-libmseed differential verifier, both dependency-policy graphs, and
23,417 deterministic fuzz-smoke executions over 95 files. This milestone did
not benchmark latency, throughput, memory, or long-run reliability, so no
resource improvement is claimed.

## License/provenance/security changes

No dependency, network, provider, license, patent/FTO, privacy, credential, or
signing boundary changed. The evaluator caps response-derived stages and
coefficients. Private waveform bytes and StationXML payloads remain outside
both source archives; the internal machine report contains only identities,
hashes, provenance, and derived measurements and is not authorized for provider
data redistribution.

## Verdict and next bounded action

- ADR-0037 exact-target/evaluation engineering contract: **pass for registered
  class-5/6 cases**.
- ADR-0035 exact target chain: **fail** on phase dispersion and per-stage delay
  agreement.
- C0 real detector-input readiness: **insufficient evidence**.

The next bounded action is a separate response-correction ADR. It must cover
the exact GSC 0-zero/4-pole and PASC 4-zero/6-pole analog families and decide a
bounded causal treatment for the nonminimum-phase FIR before any implementation
can admit these records to detector input.

### Erratum — 2026-08-20 analog-family shorthand

The preceding `PASC 4-zero/6-pole` phrase compressed three component-specific
responses too far. The exact covering epochs contain PASC HHE and HHZ `4/6`
families, while PASC HHN is `2/4`; all three remain native velocity responses.
GSC HNE/HNN/HNZ are each `0/4` native acceleration responses. This correction
changes no target join, digital-chain coefficient, metric, or verdict in this
report.
