# Benchmark report — bounded causal full-response correction

## Identity

- Date: 2026-08-20
- Gate IDs: ADR-0038; EXP-0001; DSP Gate A; C0; SC-WN-01;
  SC-WN-02; SC-RS-01; SC-RS-09
- Code commit/build provenance:
  `e2f062815b7392f7f45d637e310b3ee9ae28f025` on public-code branch
  `c0-coverage-windows-wip`
- Candidate lineage:
  `eew-core/causal-sensitivity-anchored-pz-correction/3` and
  `eew-core/bounded-rational-fir-full-response-correction/1`
- Model/preprocessing/calibration versions: fourth-order digital Butterworth
  high-pass plus fourth-order digital Butterworth low-pass target; stable
  bilinear rational initializer; registered real causal FIR residual; no learned
  model or regional calibration
- Configuration/coefficient/schema hashes: all six exact coefficient hashes and
  all revised public schemas are in the paired machine report
- Corpus and split version: private SCEDC CI smoke corpus, 2017 days 010–011;
  exact target observation Unix nanoseconds `1484006400008300000`; all six
  profiles are open development, with no protected holdout
- Evidence class: class 4 historical scientific replay without a latency claim
  for exact target metadata; class 5 registered synthetic/fault injection and
  class 6 component/analytical tests for implementation behavior
- Reference-data version: exact metadata and waveform hashes from
  `2026-08-20-epoch-bound-digital-chain-measurement.json`; project-authored
  `eew.scipy-bounded-full-response-reference/2`

## Workload and hardware

- Region/provider/station inventory: Southern California `CI.GSC` HN and
  `CI.PASC` HH, three components each
- Channel/sample-rate profile: six 100 Hz response targets; 0.5–20 Hz band;
  1 Hz sensitivity anchor
- CPU/GPU/RAM/OS: local x64 Windows `10.0.26200`; AMD64 family 25 model 68,
  12 logical processors; CPU path only; RAM quantity was not collected
- Inference provider and precision: no inference or learned model; Rust `f64`
  production design and pinned NumPy/SciPy `float64` offline reference
- Queue/batch/reorder settings: correction construction and filtering are
  synchronous; zero lookahead; configured tracked-stream and sample caps apply
- Clock synchronization and uncertainty: exact historical event time selects a
  StationXML half-open epoch; no live receipt, synchronization, or latency claim

## Registered commands

```text
cargo test -p eew-core --lib
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo xtask ci

C:\Python314\python.exe \
  tests/fixtures/scipy-response-correction/v2/generate_reference.py --check
ruff check tests/fixtures/scipy-response-correction/v2/generate_reference.py
ruff format --check tests/fixtures/scipy-response-correction/v2/generate_reference.py

cargo run --quiet -p eew-core \
  --example bounded_response_design_report -- \
  <stationxml-path> <canonical-source> \
  1484006400008300000 100 0.5 20
```

The report command was executed separately for all six canonical targets using
the two exact private StationXML snapshots. The command made no network request.
Provider payloads and coefficient arrays are absent from this report; only
identities, hashes, and derived metrics are retained.

## Primary results

All six exact profiles selected the first passing candidate in the frozen
registry. Every conservative metric includes the applicable observed nested-grid
delta. These are deterministic sampled estimates, so a statistical 95% interval
does not apply.

| Metric | Frozen threshold | Worst estimate | 95% interval | Sample/exposure | Verdict |
|---|---:|---:|---|---:|---|
| Maximum magnitude error plus resolution | ≤1.0% | 0.048904% | not applicable | 6 profiles × 16,385 points | pass |
| RMS magnitude error plus resolution | ≤0.5% | 0.006397% | not applicable | 6 profiles × 16,385 points | pass |
| Mean delay error plus resolution | ≤0.5 ms | 0.000865 ms | not applicable | 6 profiles × 16,385 points | pass |
| Delay spread plus resolution | ≤0.25 ms | 0.103394 ms | not applicable | 6 profiles × 16,385 points | pass |
| Residual-FIR sampled maximum gain | ≤4 | 1.000940 | not applicable | 6 profiles | pass |
| Residual-FIR L1 norm | ≤8 | 2.375274 | not applicable | 6 profiles | pass |
| Impulse tail mass after startup | ≤1e-6 | 1.6923e-11 | not applicable | 6 × 262,144 samples | pass |
| Final guard-block impulse mass | ≤1e-10 | 1.1845e-25 among non-subnormal maxima | not applicable | 6 × 4,096 samples | pass |

The common equalization delay is 70 ms. The exact StationXML correction is
41.407 ms, so every target retains a signed known residual of
`+28.593000000000007 ms`. The minimum startup is 3,000 samples, or 30 seconds.
No output sample is marked valid before that boundary after a new stream or
visible reset.

## Registered slices

| Slice | Family / native quantity | SOS / selected residual | Worst sampled max / RMS | Delay spread plus resolution | Verdict |
|---|---|---|---:|---:|---|
| GSC HNE | 0/4 acceleration | 4 / 33 taps, 2^-24 | 0.048904% / 0.006397% | 0.103394 ms | pass |
| GSC HNN | 0/4 acceleration | 4 / 33 taps, 2^-24 | 0.048904% / 0.006397% | 0.103394 ms | pass |
| GSC HNZ | 0/4 acceleration | 4 / 33 taps, 2^-24 | 0.048904% / 0.006397% | 0.103394 ms | pass |
| PASC HHE | 4/6 velocity | 5 / 33 taps, 2^-22 | 0.026127% / 0.003360% | 0.061246 ms | pass |
| PASC HHN | 2/4 velocity | 4 / 33 taps, 2^-22 | 0.026477% / 0.003517% | 0.081722 ms | pass |
| PASC HHZ | 4/6 velocity | 5 / 33 taps, 2^-22 | 0.025909% / 0.003416% | 0.070431 ms | pass |
| Project synthetic 0/4, 2/4, and 4/6 | registered native input | first registered candidate | finite step/constant/tones | exact prefix causality | pass |
| Project synthetic 4/6 SciPy oracle | velocity-shaped fixture | 17 taps, 2^-22 | Rust/SciPy dense metric delta within 2e-8 | split streaming within 2e-8 | pass |
| Right-half-plane/nonconjugate roots | typed refusal | no output | not applicable | not applicable | pass |
| Singular/tiny Cholesky pivot | typed refusal | no output | not applicable | not applicable | pass |
| Unresolved nested grid | typed refusal | no output | not applicable | not applicable | pass |
| Horizon/slow transient | typed refusal | no output | not applicable | not applicable | pass |
| Non-equalizable pure-delay digital chain | `no_registered_candidate` | no fallback | not applicable | not applicable | pass |
| Existing packetization/reset/interleaving/overload regressions | common production analyzer | prior representations retained | atomic rollback | explicit reasons | pass |

The SciPy reference independently builds its ZPK/SOS transfer, normal system,
candidate search, dense metrics, transient simulation, and split SOS-plus-FIR
streaming output. It does not import or call Rust and is not a runtime fallback.
The committed generator is byte-stable under NumPy 2.5.2 and SciPy 1.18.0.

## Latency decomposition

Not measured. Design construction is synchronous and cached under exact response
lineage, rate, and configuration, but this run did not instrument construction
time, per-sample compute, queue delay, arrival-to-output delay, publication, or
warning time. Seven samples is signal equalization delay, not compute latency.

## Calibration and sharpness

Not applicable. This component emits no probability, detector decision, pick,
source hypothesis, or calibration curve. Nested-grid deltas and independent
numeric tolerances represent numerical uncertainty only.

## Failures and counterexamples

- Right-half-plane zeros/poles and nonconjugate roots reach typed bounded-full
  rejection reasons rather than a legacy or scalar fallback.
- Zero and tiny Cholesky pivots, a deliberately unresolved grid delta, an
  undersized transient horizon, and a slow-tail stable section fail closed.
- A project-authored 32-sample pure-delay digital chain cannot meet the seven-
  sample target inside the registered tap/gain/L1 registry. It returns
  `no_registered_candidate` and emits no corrected representation.
- A visible gap discards sample state, restarts the 30-second invalid interval,
  and reuses only the byte-identical immutable design. Repeated derivation and
  serialization are exact.
- Detector-input residual delay is emitted only when every contributing
  component agrees; disagreement or missing design yields no single value.

## Comparison with baselines and prior candidate

The scalar-sensitivity plus passband baseline does not remove response. The
version-2 narrow corrector refuses every exact target by analog cardinality. The
ADR-0037 pass-through comparison measures the shared FIR at 7.027870 ms sampled
group-delay spread and fails its unchanged 0.5 ms limit. The new bounded
candidate directly includes that chain and passes its pre-registered complete-
response error limits for all six open-development profiles.

This is an implementation and component-admission result, not a registered
paired natural-waveform accuracy improvement. No detector output exists to
compare, and no protected outcomes were accessed.

## Reference limitations

- Six components at two stations and one digital FIR family do not establish
  regional transfer or natural-event suitability.
- Dense sampled grids and impulse horizons do not certify continuous-domain
  extrema or infinite-time behavior.
- StationXML is versioned provider-derived metadata, not infallible truth.
- The SciPy oracle is an independent implementation reference, not an external
  scientific review or ObsPy/evalresp equivalence result.
- No prospective exposure, cross-platform hosted result, or public-candidate
  gate is satisfied.

## Resource regressions

The final complete local gate passes with 873/873 tests and zero skipped, the
22-case official-libmseed differential verifier, both dependency-policy graphs,
and 23,417 deterministic fuzz-smoke executions over 95 files. The corrector is
bounded by five SOS, 65 residual taps, a 65-by-65 real system, fixed design and
validation grids, a 262,144-sample transient horizon, and existing per-stream
caps. Construction time, throughput, and measured memory were not instrumented,
so no resource-improvement claim is made.

## License/provenance/security changes

No production dependency, network, provider, credential, signing, privacy, or
model boundary changed. Public source adds only Rust production code and a
project-authored synthetic SciPy fixture. Exact coefficients are derived from
caller-supplied StationXML and are not embedded in source. Private waveform and
StationXML payloads remain outside both source archives. This work uses standard
Butterworth, bilinear, SOS, ridge least-squares, and FIR methods; no patent/FTO
clearance is claimed.

## Verdict and next bounded action

- ADR-0038 bounded full-response engineering contract: **pass for the registered
  class-4/5/6 cases**.
- EXP-0001 bounded correction component: **promote** under its component-only
  claim boundary.
- DSP Gate A: **insufficient evidence**.
- C0 real detector-input readiness: **insufficient evidence**.
- Natural-event, latency, warning-time, reliability, and operational claims:
  **not evaluated**.

The next bounded action is to run the exact private GSC/PASC waveform corpus
through the new correction and detector-input path, retain valid/unavailable
exposure after the 30-second startup, and compare the complete corrected transfer
and selected representative records against an independently configured
ObsPy/evalresp reference. That result may advance DSP Gate A, but it cannot be
inferred from this component pass.
