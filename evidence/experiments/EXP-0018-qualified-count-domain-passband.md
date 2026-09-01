# EXP-0018 — Qualified count-domain native passband

- Status: registered before public implementation or private access
- Owner: project maintainer
- Date registered: 2026-09-01
- Related iteration/gates/risks: Iteration 3, scientific lane S1/S2, DSP Gate
  A, C1, ADR-0044, ADR-0080, R3, R15, R19, SC-WN-01, SC-WN-02,
  SC-SP-01, SC-RS-01, SC-RS-09
- Evidence class if executed: registered historical scientific replay without a
  latency claim
- Machine registration:
  `EXP-0018-qualified-count-domain-passband-registration.json`, SHA-256
  `ba15e7a1306cdc84acd135bdfa719c0b33eb527b2c0d1ad2086f75eb0f3df664`

## Hypothesis

For every exact GSC HNZ and PASC HHZ development record admitted by one of the
six EXP-0016-qualified raw profiles, a product-reachable Rust path that casts
the exact integer samples to `float64` digital counts and applies the frozen
causal native-rate 0.5–20 Hz passband will agree with an independent
NumPy/SciPy reference on identity, time, metadata/gain/reset topology,
coefficients, valid samples, and filtered count values within the registered
limits. The fixed real-record review classes and an actual blinded human review
will fit beneath the public worst-case artifact contract.

This is falsifiable. Any sufficient per-stream numerical miss is `fail`.
Missing identity, sample floor, energy, review class, review, or resource is
`insufficient_evidence`. Both streams and all six profiles are required.

## Material distinction

EXP-0012–0017 attempted to qualify scalar-sensitivity-normalized typed physical
values. EXP-0018 removes sensitivity division from the sample-value path. It
retains exact StationXML unit, sensitivity, response, epoch, and gain lineage
and resets at every change, but the numeric output remains digital counts.

This is the smallest representation the existing station-local, scale-
invariant recursive STA/LTA candidate can consume. Its threshold basis remains
`Unselected`. EXP-0018 neither tunes nor selects a detector and makes no
physical-amplitude claim.

ADR-0080 owns the decision. Its SHA-256 is
`b2b9c60d9b2b553369bc54ea38c7f6f9aea057727e4cffe42aeb2d5a8f91b754`.

## Causal information budget

At output time `t`, production may use only:

- the exact admitted integer sample and source time at or before `t`;
- exact qualified profile, raw-record hash, source index, and timing basis;
- exact active stream and StationXML metadata epoch;
- declared units, sensitivity value/frequency, and response identity as
  provenance and reset inputs only;
- bounded same-stream/same-epoch causal passband state through `t`; and
- visible continuity, health, warmup, eligibility, and reset state.

It may not use a future sample, physical/scalar-normalized value, another
station or stream, catalog or detector outcome, independent reference,
candidate residual, predecessor artifact, fitted shift, hidden delay, or
outcome-selected exclusion. Lookahead is zero.

## Candidate representation

Both exact native-100 Hz vertical streams remain required:

```text
CI.GSC.--.HNZ  strong-motion vertical  declared M/S**2 → COUNTS
CI.PASC.00.HHZ broadband vertical      declared M/S    → COUNTS
```

Per exact profile, metadata epoch, and uninterrupted segment:

```text
exact admitted integer
→ float64 digital counts, with no sensitivity division
→ second-order 0.5 Hz causal Butterworth high-pass
→ second-order 20 Hz causal Butterworth low-pass
→ 150-sample same-lineage warmup
→ qualified native-rate vertical count-domain detector input
```

Every gap, overlap, ambiguous ownership, rate, profile, epoch, unit,
sensitivity, response, interval, or explicit-reset change resets state. Outputs
carry `digital_counts`, `sensitivity_applied = false`,
`response_removed = false`, and the complete source/metadata/filter/reset
lineage.

## Baselines

- Simple implementation baseline: exact integer-to-`float64` conversion plus
  independently designed SciPy SOS filtering on project-authored signals.
- Current candidate baseline: the new narrow Rust qualified-count frame through
  its station adapter to recursive STA/LTA with `ThresholdBasis::Unselected`.
- Negative scientific baselines: terminal EXP-0013 `fail` and terminal
  EXP-0017 `insufficient_evidence`. Their private values and derived artifacts
  are forbidden inputs.

## Data and splits

- Corpus/version: unchanged 33-object, 325,935,849-byte development receipt,
  SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`.
- Development split: the same two streams and five registered days only.
- Raw profiles: all six exact EXP-0016-qualified signatures and the complete
  observed secondary domain.
- Protected holdout: none; protected access is not authorized.
- Leakage checks: no predecessor parent, plan, preflight, production, result,
  diagnostic, plot, metric, state, or outcome may be opened or reused.
- Reference limitations: this is influenced development evidence, not a
  regional, protected, prospective, or public-candidate population.

Registration itself authorizes no private access. Public implementation, full
local gate, public merge, and a separate exact internal execution binding must
all merge first.

## Metrics and slices

### Primary

- exact source/output timestamps and sample rate;
- exact profile, metadata, sensitivity, response, ownership, reset, validity,
  and eligibility topology;
- coefficient maximum absolute error at most `5e-15`;
- every valid sample:
  `abs_error <= 5e-9 + 5e-12 * abs(reference)`;
- reference RMS at least `1e-12` counts;
- normalized RMSE at most `1e-9`;
- RMS and absolute-peak ratios each in
  `[0.999999999, 1.000000001]`;
- zero-lag Pearson at least `0.999999999999`; and
- best lag among `[-2, -1, 0, 1, 2]` exactly zero.

### Secondary

- packetization, station-order, prefix, restart, replay, gap, epoch, gain, and
  failure-atomicity invariants;
- count-domain linear scale and sign behavior;
- recursive STA/LTA decision equivalence under nonzero scale and sign changes,
  while its threshold basis stays `Unselected`;
- product-frame, station-adapter, provenance, schema, deterministic-artifact,
  and cap invariants.

### Registered slices

- GSC acceleration-instrument counts and PASC velocity-instrument counts scored
  separately;
- all six raw profile signatures;
- all five days and both instrument families;
- quiet/noisy, all three predeclared event contexts, impulsive/emergent or
  explicit insufficiency, every observed reset class, and first recovery;
- no cross-stream amplitude aggregate may hide a failure.

The exact review criteria are
`EXP-0018-qualified-count-domain-passband-review-criteria.json`, SHA-256
`4e19722cc35819528d8bbb3b75d6a1514eda0a7bf19ed261d79c4c42012258a9`.

## Resource and latency budget

- Hardware/profile: local Windows x86-64 CPU, Rust 1.97.0, Python 3.14.7,
  NumPy 2.5.2, SciPy 1.18.0, ObsPy 1.5.0, Matplotlib 3.11.1, Pillow 12.3.0,
  and EarthScope libmseed 3.5.4.
- Network: disabled during preflight, planning, production, evaluation, and
  review generation.
- Preflight plus plan: at most 8,388,608 bytes.
- Production directory: at most 83,886,080 bytes.
- Diagnostics: at most 32 indexed 960-by-720 PNGs, 1,048,576 bytes each and
  33,554,432 bytes total.
- Aggregate result: at most 1,048,576 bytes.
- All private outputs: at most 134,217,728 bytes; individual maxima sum to
  126,877,696 bytes and leave 7,340,032 bytes unallocated.
- Production private raw decode: at most one. Evaluator raw decode: zero.
- Queue/batch wait: not measured; this is not a latency run.
- Fallback: none. Unsupported input is explicit unavailability.

## Human review

Review selection uses only the independent reference and predeclared context,
never candidate disagreement. Machine topology retains every reset occurrence.
Plots cover quiet/noisy, all event contexts, both instruments, all profiles,
required morphology, and one representative plus first recovery per observed
reset class under the 32-artifact bound.

An actual candidate-name-blinded human reviewer is required. An automated or
model-generated judgment does not satisfy that gate. A missing class or absent
review is `insufficient_evidence`; review cannot reverse a sufficient numerical
failure.

## Failure-mode tests before binding

- all six raw profiles and complete observed secondary domain;
- adjacent StationXML epochs and sensitivity/unit/response changes;
- proof that sensitivity mutation changes lineage/reset but not count values;
- exact integer cast and SciPy/Rust impulse, step, constant, multitone, scale,
  sign, split-state, warmup, and post-reset agreement;
- actual product frame through station adapter to unselected recursive STA/LTA;
- gaps, overlaps, duplicates, ambiguous ownership, rate/profile/epoch/unit/
  gain/response changes, partial edges, no-clobber, capacity, numeric failure,
  rollback, and recovery;
- reference frozen before candidate-value access;
- high-entropy 32-artifact PNG dimension/palette/per-file/total-byte bound and
  worst-case aggregate arithmetic;
- deterministic rerun and preservation of all predecessor readers/evidence;
- focused Rust/Python tests, Ruff, strict mypy, and complete `cargo xtask ci`.

## Promote criteria

Pass only if every public invariant, exact private profile/topology/sample floor,
independent count-domain filter comparison, numerical limit, artifact cap, and
required blinded human-review class passes for both streams. A pass qualifies
only this exact development-corpus detector input and still does not select a
detector.

## Continue criteria

Before private access, an independently reproduced public implementation defect
may be corrected without changing representation, band, state, metrics,
streams, profiles, review, caps, result use, or claims. Any changed public
source requires a fresh exact binding.

After a terminal result, only a materially distinct preregistered scientific
strategy may continue. A same-lineage retry or threshold/cap/selection
relaxation is prohibited.

## Kill criteria

Kill or mark insufficient/fail exactly as the machine registration specifies on
any unqualified profile/metadata state, missing identity/topology/sample floor/
energy/review, sufficient numerical miss, forbidden transform, hidden
sensitivity scaling, value-selected exclusion, cap breach, partial output,
private access before binding, or predecessor derived-artifact reuse.

## Provenance and rights

- Code: future public Rust/Python implementation remains GPL-3.0-only; no new
  runtime dependency or sidecar is authorized.
- Data: SCEDC DOI `10.7909/C3WD3xH1`, CI DOI `10.7914/SN/CI`, and the retained
  development-only provider grant; no redistribution authorization is inferred.
- External references: EarthScope libmseed, ObsPy, NumPy, SciPy, Matplotlib,
  and Pillow under their own licenses and pinned versions.
- Patent/FTO: count-domain causal filtering and recursive STA/LTA are standard
  research methods; no professional FTO conclusion is claimed.
- Repository boundary: no private path, payload, sample, metric, plot, or
  reconstructive derivative enters Git.

## Results

The first bounded public implementation slice passed its engineering invariants
and merged through public PR #171 as main
`51c3aa878aa29942c2a49e878f09b29d4565876b`, tree
`d2efac7525c7e68965c280f1558c96804c7b73ac`. It supplies the exact normalized
profile identity, product-reachable qualified-count frame, and narrow station
adapter to unselected recursive STA/LTA candidates. The complete exact-tree
local gate passed 1,772 Rust and 301 selected locked Python tests. Canonical
engineering evidence is
`evidence/reports/2026-09-01-exp0018-qualified-count-product-reachability.{md,json}`.

This is not an EXP-0018 scientific invocation or result. The public cross-
language fixture, plan, production exporter, independent evaluator,
diagnostic/review path, and worst-case cap proof remain absent. No private
parent, private access, execution binding, metric, diagnostic, human review, or
scientific outcome exists. DSP Gate A and C1 remain unevaluated.

## Decision

ADR-0080, the exact review criteria, machine registration, and the first public
product-reachability slice have merged in the required order. Next implement
and locally gate the remaining public cross-language fixture, value-free plan,
offline exporter/evaluator, and fixed bounded review contract without private
access or framework churn. Only after the complete public implementation and
exact-tree local gate merge may a separate exact execution binding be created
and merged before the sole private sequence. Detector tuning and selection
remain blocked unless EXP-0018 later passes C1.
