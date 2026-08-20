# EXP-0001 — Bounded causal full-response correction

- Status: completed — bounded component promoted; DSP Gate A remains open
- Owner: project maintainer
- Date registered: 2026-08-20
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0035,
  ADR-0037, ADR-0038, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Evidence class: historical scientific replay without a latency claim for the
  exact target metadata; registered synthetic/fault injection and component
  tests for implementation behavior

## Hypothesis

For each exact epoch-bound GSC `0/4`, PASC `2/4`, and PASC `4/6` development
response, the ADR-0038 rational-base plus real-FIR candidate search selects a
stable causal correction whose directly evaluated complete response matches the
declared fourth-order Butterworth high-pass/fourth-order Butterworth low-pass
target plus seven samples of delay inside 0.5–20 Hz, while satisfying the frozen
guard, gain, transient, determinism, and resource criteria.

This is a component hypothesis. It does not assert plausible natural-event
waveforms, detector accuracy, live latency, or operational qualification.

## Causal information budget

At output sample `n`, production may use:

- admitted samples through `n` and retained state from earlier samples on the
  exact same stream segment;
- the exact covering StationXML epoch, response stages, sensitivity, units,
  sample rate, and their acquisition/content lineage;
- the caller's already-versioned causal passband/resource configuration; and
- one immutable design derived only from that metadata and configuration.

It may not use future samples, neighboring channel values, event/catalog labels,
protected outcomes, network retrieval during correction, Python at runtime, or
a provider-specific coefficient table. Output is invalid through the registered
startup interval and after every continuity reset until warmup completes.

## Baselines

- Simple baseline: scalar sensitivity followed by the existing causal passband;
  this explicitly does not remove instrument response.
- Current candidate/production baseline: the version-2 narrow correction for
  two origin zeros / two stable poles. It refuses all exact target families.
- Exact-target pass-through comparison: ADR-0037 leaves the shared digital chain
  in place and fails the unchanged phase-dispersion and stage-delay limits.
- Rejected comparator: unstable exact inversion of the nonminimum-phase FIR.

## Data and splits

- Corpus/version: the six exact target identities, epochs, waveform hashes,
  StationXML snapshot hashes, response hashes, and coefficient-lineage hashes in
  `evidence/reports/2026-08-20-epoch-bound-digital-chain-measurement.json`.
- Development split: all six exact target metadata profiles. Waveform values are
  not used to fit correction coefficients.
- Protected holdout: none accessed or defined for this experiment.
- Leakage checks: the exact development profiles were inspected during design
  exploration before this registration. Their later results are confirmation of
  implementation fidelity only, not protected model-selection evidence.
- Reference-label limitations: StationXML is a versioned provider declaration,
  not infallible truth. Exact response and epoch matching does not establish
  sensor health, timing accuracy, or natural-waveform correctness.

## Metrics and slices

### Primary

Measured on the directly evaluated complete analog-plus-digital response divided
by the declared target response:

- sampled maximum magnitude error plus resolution delta `<= 0.01`;
- trapezoidal RMS magnitude error plus resolution delta `<= 0.005`;
- sampled residual group-delay spread plus resolution delta `<= 0.00025 s`;
- absolute mean group-delay error around `7 / sample_rate` plus resolution delta
  `<= 0.0005 s`;
- residual-FIR sampled maximum gain `<= 4` and tap L1 norm `<= 8`; and
- all unchanged ADR-0035 limits also pass.

The design grid has 4,097 endpoint-inclusive points. Validation has 16,385
endpoint-inclusive points and a nested 4,097-point comparison. Maximum allowed
fine/coarse delta is `1e-6` amplitude fraction and `1e-6 s` for delay.

Candidate order is frozen as tap counts `[9, 17, 33, 65]`, then ridge values
`[2^-14, 2^-16, 2^-18, 2^-20, 2^-22, 2^-24, 2^-26]`, strongest first. Target
delay is seven input samples. No additional candidate is permitted in this run.

### Secondary

- exact candidate tap count, ridge, SOS count, hashes, sampled errors, gain,
  L1, resolution deltas, startup, equalization delay, declared correction, and
  signed known residual delay;
- coefficient, impulse, output, state, and frequency-response deltas against
  project-authored SciPy 1.18 fixtures;
- design construction time and retained-state size, reported without a frozen
  performance claim; and
- original representations remain byte/value unchanged.

### Protected slices

None. Report every development slice separately:

- GSC HNE, HNN, HNZ (`0/4`, acceleration);
- PASC HHE and HHZ (`4/6`, velocity); and
- PASC HHN (`2/4`, velocity).

Also report synthetic `0/4`, `2/4`, and `4/6` families, conjugacy/root faults,
nonminimum-phase FIR, gain/L1 excess, no-candidate, numerical/convergence,
Nyquist/rate/unit/anchor faults, capacity, reset, station interleaving,
packetization, and prefix cases.

## Resource and latency budget

- Hardware/profile: local Windows development host; record CPU/RAM/toolchain in
  the result. No cross-platform performance claim.
- Maximum queue/batch wait: zero; correction is synchronous and causal.
- Memory/CPU/GPU budget: at most 4/6 analog roots, existing ADR-0037 digital
  caps, five SOS, 65 residual taps, 4,097 design points, 16,385 validation
  points, a 65-by-65 real system, 262,144 transient samples, and configured
  tracked-stream/sample capacities. CPU only; no GPU.
- Required fallback: typed unavailable output with original counts and existing
  physical/passband representations preserved. No alternate correction.

The result must retain the seven-sample equalization delay and the signed known
residual after declared StationXML timestamp correction. It must not claim that
the target Butterworth response has constant group delay.

## Calibration and uncertainty test

This component has no probabilistic calibration. Numerical uncertainty is
represented by fine/coarse deltas, independent coefficient/output tolerances,
and sampled-extrema wording. Representative natural-record uncertainty and
scientific suitability remain DSP Gate A work.

## Failure-mode tests

- malformed, non-finite, unsupported-cardinality, right-half-plane,
  imaginary-axis, nonconjugate, or unstable roots;
- incomplete/unsupported digital stages, noncomposing rates, invalid units,
  sensitivity/anchor/Nyquist errors, and exact lineage changes;
- nonpositive/tiny Cholesky pivots, non-finite matrices/taps/sections/results,
  unresolved grid, no candidate, gain/L1/transient excess;
- gap, overlap, metadata/response/rate/session/encoding/config reset and recovery;
- bounded cache/state/sample/transient exhaustion with atomic rollback;
- impulse, step, constant, tones, split versus contiguous, arbitrary chunks,
  prefix invariance, repeated deterministic serialization, and unrelated-stream
  permutation; and
- downstream delay-lineage agreement and typed unavailability without pipeline
  poisoning.

## Promote criteria

Promote the bounded correction component only if:

1. every primary development and synthetic slice selects a registered candidate
   and passes every frozen metric without changing the registry;
2. independent analytical/SciPy reference vectors pass their frozen tolerances;
3. every registered failure refuses deterministically and atomically;
4. state, reset, cache, packetization, prefix, and downstream delay-lineage tests
   pass; and
5. `cargo xtask ci` passes with zero skipped tests.

Promotion does not close DSP Gate A or C0.

## Continue criteria

Continue only through a new registered experiment and, where the production
contract changes, a superseding ADR if the selected method is stable and bounded
but one development family misses a guard limit, transient validity is too long,
or independent references reveal a convention mismatch. Preserve this result.

## Kill criteria

Kill this candidate and retain target families as unavailable if it requires an
unstable pole, future samples, provider-specific embedded coefficients, a tap or
gain/resource bound outside the registry, a weaker ADR-0035 threshold, silent
unit/timing conversion, nondeterministic selection, or any protected-result
tuning.

## Provenance and rights

- Code/model/weights: production Rust implementation to follow ADR-0038;
  project-authored offline SciPy 1.18 fixture generator; no learned model or
  weights.
- Data/provider terms: exact private SCEDC acquisition receipts and StationXML
  snapshots remain outside public source under recorded access/redistribution
  limits. Only identities, hashes, and derived metrics enter internal evidence.
- License expression: public code remains `GPL-3.0-only`; offline SciPy/NumPy and
  ObsPy/evalresp references do not enter the production runtime.
- Patent/FTO notes: standard bilinear, Butterworth, SOS, ridge least-squares, and
  FIR methods are used. No new patent search or legal clearance is claimed.

## Results

Public commit `e2f062815b7392f7f45d637e310b3ee9ae28f025` implements the
registered production design, exact-key reuse, streaming/reset/timing semantics,
typed refusal paths, schema migration, the caller-supplied metadata report tool,
and the project-authored NumPy 2.5.2/SciPy 1.18.0 oracle.

All six exact open-development profiles selected a 33-tap residual. GSC HNE,
HNN, and HNZ selected ridge `2^-24` with four SOS. PASC HHE and HHZ selected
`2^-22` with five SOS; PASC HHN selected `2^-22` with four. Across all six, the
worst sampled maximum magnitude error was `0.0004890380641912051`, worst RMS
error was `0.00006397127179605347`, worst mean-delay error was
`8.654099054872244e-7 s`, and worst delay spread plus observed resolution delta
was `0.00010339379703767916 s`. Worst residual-FIR gain was
`1.0009399742506973`, worst L1 norm was `2.3752742229404387`, and worst impulse
tail fraction after startup was `1.6922731015173848e-11`. Every frozen primary
limit passed without changing the registry.

The project-authored synthetic `0/4`, `2/4`, and `4/6` families pass finite
step/constant/tone and prefix-causality checks. The independent `4/6` SciPy
fixture selects the same 17-tap, `2^-22` candidate and agrees within the frozen
tap, transfer, dense-metric, and split-streaming tolerances. Registered invalid
roots, singular/tiny pivots, unresolved grids, transient horizon/tail faults,
and a non-equalizable pure-delay chain fail with typed reasons and no fallback.
Gap/reset state, deterministic serialization, exact design reuse, and downstream
residual-delay agreement pass their registered cases.

The final local gate passed 873/873 tests with zero skipped. Construction time,
throughput, and measured memory were not instrumented; only structural resource
bounds are reported. Exact results, hashes, test coverage, and claim limits are
in:

- `evidence/reports/2026-08-20-bounded-full-response-correction.md`; and
- `evidence/reports/2026-08-20-bounded-full-response-correction.json`.

## Decision

Promote the bounded full-response correction component under the exact
component-only claim boundary. This does not close DSP Gate A or C0. The next
run must replay the exact private GSC/PASC waveform corpus through the corrected
detector-input path, account for the 30-second startup and every unavailable
interval, and compare complete response plus representative records against an
independently configured ObsPy/evalresp reference. Natural-event accuracy,
latency, warning time, reliability, and operational qualification remain
insufficient evidence.
