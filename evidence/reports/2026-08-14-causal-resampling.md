# Benchmark report - stable causal integer resampling v1

## Identity

- Date: 2026-08-14
- Gate IDs: SC-RA-03, SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01,
  SC-QG-03; no R, S, or C gate
- Code commit/build provenance:
  `02058bac2c52173b7f1946801bd906fe0613b33c` on public-code `main`,
  pushed to `origin/main`
- Candidate lineage: retained StationXML response model -> typed physical
  samples -> registered causal response correction -> separate stable causal
  integer-downsampled representation
- Resampling identity:
  `eew-core/causal-hamming-integer-decimator/1`
- Independent reference identity:
  `scipy.signal.firwin+lfilter+freqz/1.18.0`
- Schemas: `eew.causal-resampling.design/1`,
  `eew.causal-resampling-channel.summary/1`,
  `eew.causal-resampling-component-window.summary/1`,
  `eew.causal-resampling.statistics/1`, and
  `eewctl.waveform.assemble/5`
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component evidence
- Learned models/training/calibration: none

## Registered resampling contract

The first boundary accepts only the separately typed corrected representation
when both its summary and retained basis say response removal and passband
limiting succeeded. Input and target rates must be finite positive exact
integer Hz, have whole-nanosecond periods, and form an exact integer ratio.
Upsampling and fractional ratios are unavailable. The default runtime profile
permits factors through 16; the compiled hard maximum is 64.

Identity-rate output is a bit-exact copy with zero delay. Decimation uses a
zero-state, zero-lookahead, odd-length symmetric Hamming-window low-pass FIR.
Its tap count is `2 * 16 * factor + 1`, cutoff is 80 percent of target Nyquist,
DC gain is normalized to one, and reported linear-phase group delay is 16
target samples. Output selection is anchored to Unix-epoch UTC nanoseconds
zero. Output timestamps identify causal computation-grid times and are not
shifted backward to conceal filter delay.

History crosses only exact corrected-basis, design, and input-grid continuity.
Upstream correction resets, grid discontinuities, unavailable correction,
unsupported rates or grids, and explicit analyzer reset clear history
visibly. Original counts, scalar-sensitivity values, passband-only values, and
corrected values remain unchanged. No unavailable case falls back to another
representation while claiming a resampled product.

## Workload and hardware

- Corpus: one project-authored 257-sample three-tone, impulse, and step input
- Rates: 100 Hz input to 50 Hz target; exact factor 2
- FIR: 65 taps, symmetric Hamming window, 20 Hz cutoff, unity DC scaling
- Streaming split: sample 103; zero initial state
- Validity fixture: corrected input valid from sample 23; 65 consecutive valid
  samples required; first valid output index 44
- Output: 129 epoch-anchored samples; nine response frequencies from 0 through
  49 Hz
- Reference: offline NumPy 2.5.2 and SciPy 1.18.0 in the existing local
  environment; never imported or invoked by production code
- CPU/GPU/RAM/OS: Windows x86_64 MSVC host; CPU, RSS, throughput, and
  allocation peaks were not measured; no GPU
- Clock synchronization and uncertainty: no clock or latency measurement
- Provider/station exposure: none; no provider-derived waveform or metadata

## Registered commands

```text
.venv\Scripts\python.exe tests\fixtures\scipy-causal-resampling\v1\generate_reference.py --check
cargo test -p eew-core causal_resampling --no-fail-fast
cargo test -p eewctl --no-fail-fast
cargo clippy -p eew-core --all-targets --all-features -- -D warnings
cargo clippy -p eewctl --all-targets --all-features -- -D warnings
cargo xtask ci
cargo xtask completion-status --json
```

## Primary results

| Metric | Registered threshold | Estimate | 95% interval | Sample/exposure | Verdict |
|---|---:|---:|---:|---:|---|
| FIR coefficient maximum absolute error | <= 5.0e-14 | assertion passed; exact maximum not separately serialized | not applicable | 65 taps | pass |
| Filtered input-rate output maximum absolute error | <= 2.0e-12 | assertion passed; exact maximum not separately serialized | not applicable | 257 samples | pass |
| Selected resampled output maximum absolute error | <= 2.0e-12 | assertion passed; exact maximum not separately serialized | not applicable | 129 samples | pass |
| Frequency-response magnitude maximum absolute error | <= 3.0e-12 | assertion passed; exact maximum not separately serialized | not applicable | nine frequencies | pass |
| Frequency-response phase maximum absolute error, radians | <= 5.0e-11 | assertion passed; exact maximum not separately serialized | not applicable | nine frequencies | pass |
| SciPy split-versus-one-shot maximum absolute error | <= 2.0e-14 | 2.220446049250313e-16 | not applicable | split at 103 | pass |
| Byte-identical fixture regeneration | exact | exact | not applicable | one fixture | pass |
| Focused causal-resampling cases | all | 10/10 | not applicable | synthetic/component cases | pass |
| Reference CLI cases | all | 8/8 | not applicable | synthetic/local cases | pass |
| Full local repository gate | all | 393/393, zero skipped | not applicable | exact public tree | pass |

Confidence intervals are not meaningful for these deterministic engineering
invariants. Exact maximum errors not emitted by the test harness are reported
only as passing their registered bounds. No natural waveform population or
scientific output was sampled.

## Registered slices

| Slice | Expected behavior | Result |
|---|---|---|
| Identity rate | bit-exact output, zero delay, no anti-alias FIR | pass |
| Exact integer downsampling | admitted on a whole-nanosecond UTC grid | pass |
| Upsampling | typed unavailable | pass |
| Fractional rate ratio | typed unavailable | pass |
| Non-integer or non-finite input rate | typed unavailable | pass |
| Non-whole-nanosecond input/target period | rejected or typed unavailable | pass |
| Factor or FIR bound exceeded | typed unavailable | pass |
| Impulse, constant, and ramp | exact impulse coefficients; settled unity DC and linear-phase ramp delay | pass |
| Streaming record split | same retained FIR state and output as the pinned reference | pass |
| Output timestamps/count/span | exact epoch-anchored target grid and exclusive end | pass |
| Correction validity | no valid output until 65 consecutive valid inputs | pass |
| Explicit analyzer reset | missing resampler state is visible and history restarts | pass |
| Upstream gap/reset | correction reason and input-grid discontinuity both retained | pass |
| Correction unavailable | state cleared; no fallback product | pass |
| Off-grid input record | typed unavailable with no tracked state | pass |
| Input capacity overload | atomic error, state/counters rolled back except rejection count | pass |
| Repeatability | fresh analyzers produce equal outputs, summaries, hashes, and statistics | pass |
| Product path | `eewctl waveform assemble --resample-hz` reaches three corrected components | pass |
| Serialized product | value-free summaries; no raw, corrected, or resampled arrays | pass |

## Resource and failure behavior

The default analyzer bounds are 3,072 tracked streams, factor 16, and 262,144
input/output samples per record. Compiled hard bounds are 300,000 streams,
factor 64, 16,777,216 samples per record, and 2,049 FIR taps. A window failure
restores every touched stream and all counters; capacity failure never evicts a
tracked stream. Non-finite inputs or outputs, time or counter overflow, summary
disagreement, invalid response queries, and impossible configuration are typed
hard failures. Unsupported correction, rate, ratio, or grid is a typed
unavailable product rather than a process failure or fallback claim.

## Comparison with baseline and prior candidate

The prior scientific candidate
`5faf60669584d40b37f36527d18ce6fd6ebf9f5c` produced a separately typed
causal corrected representation but no stable resampling. The immediate parent
`e0a78560f09b0312f6e9d7c69e13973a2af5e7f7` changed only public-CI checkout
independence. The new candidate adds identity and bounded exact-integer
downsampling without changing any earlier representation. This is a capability
delta, not a paired physical-accuracy, warning-time, latency, resource,
reliability, or scientific improvement claim.

## Reference limitations and protected outcomes

- Evidence is synthetic/component-only on one Windows target, one factor, one
  input/target rate pair, and one engineering FIR design.
- No legally reusable representative natural record was available.
  Representative-record equivalence is therefore **insufficient evidence**,
  and no scientific threshold or gate changed.
- Arbitrary rational resampling, upsampling, interpolation, clock-drift
  estimation, delay compensation, noncausal finalized processing, and regional
  or instrument-specific passband calibration remain unsupported.
- The 80-percent target-Nyquist cutoff and 16-target-sample half length are
  engineering choices, not scientifically calibrated regional policy.
- No hosted cross-platform numeric evidence, processing latency, throughput,
  memory, natural-data accuracy, or downstream scientific behavior was
  measured. GitHub jobs were prevented from starting by the account billing or
  spending-limit state.
- `eewctl` remains an offline reference path; `eewd` has no live metadata,
  correction, resampling, or station-health pipeline.

## Resource regressions

No resource benchmark was registered or run, so resource regression is
**insufficient evidence**. Bounded state, deterministic output, and atomic
failure tests are engineering invariants only. No resource improvement is
claimed.

## License, provenance, and security changes

- The fixture input, generator, exact requirements, expected values, Rust
  implementation, and tests are project-authored.
- NumPy 2.5.2 and SciPy 1.18.0 remain offline references only. They are not
  linked, vendored, imported, or available as production fallbacks.
- Canonical-LF fixture SHA-256 values are `bfd4ed9734f847c3b33081beda39c12c327f9ea888e2f4f9c7b2f3a78ae855e4`
  for `reference.json`, `4b923f17089ce92a11c245a1549febeebe923b3431aff4397ab4fe30c779b738`
  for the generator, and `cf4d1dc9a101f290fca565d8a6fb4f3ca3f1ada0912c93a81bf37f3fcdf20973`
  for the requirements.
- No Cargo dependency, FFI, provider data, network call, credential, model,
  redistribution right, provider term, patent/FTO, privacy, signing, or
  deployment boundary changed.
- Three maintained Python reference generators now have pinned runtime
  requirements and exact byte checks but no automated Python lint/type gate;
  SC-QG-03 remains partial.
- Both Cargo dependency-policy graphs pass with existing non-failing duplicate
  and unmatched-exception warnings only.

## Technical references

- SciPy FIR design:
  `https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.firwin.html`
- SciPy causal linear filtering:
  `https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.lfilter.html`
- SciPy frequency response:
  `https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.freqz.html`

## Verdict and next bounded action

The stable causal integer-resampling engineering boundary passes for the
registered class-5/6 cases. SC-RA-03 remains implemented; SC-RA-08, SC-WN-01,
SC-WN-02, SC-RS-01, and SC-QG-03 remain partial. No R, S, or C gate changed.

Continue Phase E with metadata-derived orientation transformation over the
separately retained corrected/resampled representations, then component
coherence and station/provider aggregation. Preserve exact epoch, unit,
response, grid, delay, uncertainty, reset, and value lineage. Do not begin
detection or picking until the applicable normalization/station-health
boundary is complete.
