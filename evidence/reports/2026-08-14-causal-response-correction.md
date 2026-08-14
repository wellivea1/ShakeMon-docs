# Benchmark report - bounded causal response correction v1

## Identity

- Date: 2026-08-14
- Gate IDs: SC-RA-03, SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01,
  SC-QG-03; no R, S, or C gate
- Code commit/build provenance:
  `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` on public-code `main`,
  pushed to `origin/main`
- Candidate lineage: retained StationXML response model -> exact typed
  scalar-sensitivity series -> registered response availability -> separate
  causal passband-limited corrected representation
- Correction identity:
  `eew-core/causal-sensitivity-anchored-pz-correction/1`
- Independent reference identity:
  `scipy.signal.butter+bilinear_zpk+zpk2sos+sosfilt+sosfreqz/1.18.0`
- Schemas: `eew.causal-response-correction-channel.summary/1`,
  `eew.causal-response-correction-component-window.summary/1`,
  `eew.causal-response-correction.statistics/1`, and
  `eewctl.waveform.assemble/4`
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component evidence
- Learned models/training/calibration: none

## Registered correction contract

The first supported subset requires a complete scalar-sensitivity calibration
and physical series, a finite positive overall sensitivity and reference
frequency below Nyquist, and no more than 16 retained response stages. Every
stage must have an explicit finite positive gain and a contiguous unit chain.
Exactly one stage may shape the response. It must be continuous-time
`LAPLACE (RADIANS/SECOND)` poles/zeros with two exact origin zeros and either
two stable real poles or one stable conjugate pair. Additional stages may be
gain-only or empty poles/zeros and no stage may contain decimation.

The scalar sensitivity anchors absolute amplitude. The two origin zeros are
cancelled only inside the configured second-order causal high-pass. The sensor
poles become numerator zeros under a Tustin transform, and the numerator is
scaled to match the ordinary high-pass magnitude at the StationXML sensitivity
frequency. The existing second-order causal low-pass follows it. Both sections
use direct-form II transposed state, zero state after every visible reset,
zero lookahead, frequency-dependent phase, and caller-owned post-reset warmup.
No constant group delay is claimed.

Digital poles/zeros, coefficients, FIR, multiple shaped stages, decimation,
missing or invalid gains, missing stages, unsupported transfer conventions,
wrong root cardinality, non-origin zeros, unstable or non-conjugate poles,
invalid normalization, invalid sensitivity frequency, Nyquist conflicts, and
non-finite or unstable derived coefficients are typed unavailable outcomes.
They never fall back to scalar sensitivity while claiming response removal.

## Workload and hardware

- Corpus: one project-authored 128-sample three-tone, impulse, and step input
- Sample rate and passband: 100 Hz; 0.5 Hz high-pass and 20 Hz low-pass
- Response: two origin zeros; poles `-8.884 +/- 8.887i`; normalization and
  sensitivity reference frequencies both 10 Hz
- Streaming split: sample 61; zero initial state; eight response frequencies
  from 0.1 Hz through 49 Hz
- Reference: offline NumPy 2.5.2 and SciPy 1.18.0 in a local isolated
  environment; never imported or invoked by production code
- CPU/GPU/RAM/OS: Windows x86_64 MSVC host; CPU, RSS, throughput, and
  allocation peaks were not measured; no GPU
- Clock synchronization and uncertainty: no clock or latency measurement
- Provider/station exposure: none; no provider-derived waveform or metadata

## Registered commands

```text
.venv\Scripts\python.exe tests\fixtures\scipy-response-correction\v1\generate_reference.py --check
cargo test -p eew-core response_correction --no-fail-fast
cargo test -p eewctl --no-fail-fast
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo xtask ci
cargo xtask completion-status --json
```

## Primary results

| Metric | Registered threshold | Estimate | 95% interval | Sample/exposure | Verdict |
|---|---:|---:|---:|---:|---|
| SOS coefficient maximum absolute error | <= 8.0e-13 | 8.881784197001252e-16 | not applicable | two sections | pass |
| Corrected output maximum absolute error | <= 3.0e-12 | 7.882583474838611e-14 | not applicable | 128 samples | pass |
| Split-stream final-state maximum absolute error | <= 2.0e-12 | 7.716050021144838e-14 | not applicable | two sections after split 61 | pass |
| Frequency-response magnitude maximum absolute error | <= 2.0e-12 | 1.6484591469634324e-12 | not applicable | eight frequencies | pass |
| Frequency-response phase maximum absolute error, radians | <= 2.0e-12 | 3.0475622025960547e-14 | not applicable | eight frequencies | pass |
| Byte-identical fixture regeneration | exact | exact | not applicable | one fixture | pass |
| Focused response-correction cases | all | 8/8 | not applicable | synthetic/component cases | pass |
| Reference CLI cases | all | 7/7 | not applicable | synthetic/local cases | pass |
| Full local repository gate | all | 381/381, zero skipped | not applicable | exact public tree | pass |

Confidence intervals are not meaningful for these deterministic engineering
invariants. No natural waveform population or scientific output was sampled.

## Registered slices

| Slice | Expected behavior | Result |
|---|---|---|
| Stable real and conjugate poles | admitted and mapped inside the unit circle | pass |
| Unstable or unpaired poles | typed unavailable | pass |
| Origin-zero cardinality | exactly two required | pass |
| Non-origin zero | typed unavailable | pass |
| Gain-only and empty-poles/zeros stages | allowed only when shape neutral and explicitly gained | pass |
| Digital poles/zeros, coefficients, and FIR | typed unavailable | pass |
| Multiple shaped stages | typed unavailable | pass |
| Missing/invalid stage gain or response stage | typed unavailable | pass |
| Decimation and sensitivity-at/above-Nyquist | typed unavailable | pass |
| Sensitivity-only calibration | correction unavailable, scalar series retained, state reset | pass |
| Streaming record split | matches one-shot reference within tolerance | pass |
| Warmup boundary | only strictly post-warmup samples are valid | pass |
| Gap, overlap, metadata, rate, and session changes | state reset is visible | pass |
| Product summary mismatch | error with complete analyzer rollback | pass |
| Sample/tracked-stream overload | bounded failure without silent eviction | pass |
| Provenance/value lineage | exact basis, coefficients, hashes, reset, and validity retained | pass |
| Serialized product | fixed-size summaries; no sample or response arrays | pass |

## Resource and failure behavior

The default analyzer limit remains 3,072 tracked streams and 262,144 samples
per record; the compiled sample hard maximum is 16,777,216. The correction
contract inspects at most 16 response stages. Existing component records and
all original, scalar-sensitivity, and passband-only series remain unchanged.

A window failure restores all touched stream state and counters. A capacity
failure never evicts a tracked stream. Non-finite inputs or intermediate
values, arithmetic overflow, invalid frequency queries, summary disagreement,
and counter overflow are hard typed failures. Unsupported response metadata is
a typed unavailable product, not a process failure and not a response-removal
claim.

## Comparison with baseline and prior candidate

The prior exact candidate
`ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` retained every bounded response
stage but performed no correction. The new candidate makes one deliberately
narrow analog two-zero/two-pole subset product-reachable, preserves all prior
representations, and emits explicit unavailability for every other retained
chain. This is a capability delta, not a paired physical-accuracy, warning-
time, latency, resource, reliability, or scientific improvement claim.

## Reference limitations and protected outcomes

- Evidence is synthetic/component-only on one Windows target and one response
  shape. It does not sample provider conventions or natural ground motion.
- No legally reusable representative natural record was available in this
  milestone. Representative-record equivalence is therefore
  **insufficient evidence**, and no scientific threshold or gate changed.
- The supported subset is not complete StationXML response processing,
  evalresp equivalence, or noncausal FFT deconvolution.
- Digital responses, FIR and coefficient stages, decimation, more general
  analog stage chains, and live metadata refresh remain unsupported.
- The 0.5-20 Hz configuration and warmup are test inputs, not regional,
  station, instrument, or downstream-feature calibration.
- No cross-platform numeric equivalence, processing latency, throughput,
  memory, natural-data physical accuracy, or downstream scientific behavior
  was measured.
- `eewctl` is an offline reference product path; `eewd` has no live metadata,
  correction, resampling, or station-health pipeline.

## Resource regressions

No resource benchmark was registered or run, so resource regression is
**insufficient evidence**. The new state and input bounds and atomic failure
tests are engineering invariants only. No resource improvement is claimed.

## License, provenance, and security changes

- The fixture input, generator, exact requirements, expected values, Rust
  implementation, and tests are project-authored.
- NumPy 2.5.2 and SciPy 1.18.0 are offline references only. They are not
  linked, vendored, imported, or available as runtime fallbacks.
- No Cargo dependency, FFI, external executable in production, provider data,
  network call, credential, model, redistribution right, provider term,
  patent/FTO, privacy, signing, or deployment boundary changed.
- The two maintained Python fixture generators are now recorded honestly in
  the completion matrix. They pin runtime versions and self-check exact bytes,
  but no automated Python lint/type gate exists; SC-QG-03 is therefore partial.
- Both Cargo dependency-policy graphs pass with the existing non-failing
  duplicate and unmatched-exception warnings only.

## Technical references

- FDSN StationXML response semantics:
  `https://docs.fdsn.org/projects/stationxml/en/latest/response.html`
- SciPy bilinear zero-pole-gain transform:
  `https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.bilinear_zpk.html`
- SciPy zero-pole-gain to SOS conversion:
  `https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.zpk2sos.html`
- SciPy causal SOS filtering:
  `https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.sosfilt.html`
- ObsPy FFT response-removal interface, used only to delimit the different
  noncausal workflow:
  `https://docs.obspy.org/packages/autogen/obspy.core.trace.Trace.remove_response.html`

## Verdict and next bounded action

The causal response-correction engineering boundary passes for the registered
class-5/6 cases. SC-RA-08, SC-WN-01, SC-WN-02, and SC-RS-01 remain partial;
SC-RA-03 remains implemented; SC-QG-03 becomes partial because maintained
offline Python now exists without an automated lint/type gate. No R, S, or C
gate changed.

Continue Phase E with a separately typed stable causal resampling boundary,
then orientation transformation and component-coherence diagnostics. Preserve
the original and every existing derived representation, register rate-ratio,
clock/phase, reset, alias, resource, and failure semantics, and do not begin
detection or picking. Representative legally usable natural records remain
required before changing a scientific gate.
