# EXP-0014 — Qualified admitted-sample typed-reference Gate A

- Status: terminal `complete_insufficient_evidence`; the single bound
  profile preflight admitted zero records and stopped before amplitude access
- Owner: project maintainer
- Date registered: 2026-08-31
- Related iteration/gates/risks: Iteration 3, scientific lane S4c, DSP Gate A,
  C1, ADR-0038, ADR-0075, ADR-0076, ADR-0077, EXP-0013, R3, R15, R19,
  SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Evidence class: registered historical-corpus identity and header-profile
  preflight without amplitude decode or latency claim; the prerequisite public
  profile/composition bundle remains class-5/6 evidence
- Frozen machine registration:
  `EXP-0014-qualified-admitted-sample-typed-reference-registration.json`,
  SHA-256
  `13f240c8d8a6e5046a3e3699c76643962b3350351115b2aa802f0f90ca555734`,
  27,521 bytes
- Exact execution binding:
  `EXP-0014-qualified-admitted-sample-typed-reference-execution-binding.json`,
  SHA-256
  `c7f37c08134f3897f914619c454894f9d7206fa36e01d2fa8984efd36ded399c`
- Canonical terminal report:
  `../reports/2026-08-31-exp0014-qualified-admitted-sample-evaluation.md`

## Hypothesis

For the exact GSC strong-motion vertical and PASC broadband vertical streams in
the existing five-day development receipt, the production typed native-rate
scalar-sensitivity passband and an independent reference beginning at the
production-admitted integer-sample/time boundary will agree within the frozen
implementation-equivalence limits.

Raw decoding is not silently assumed correct. Before amplitudes are accessed,
every private record must match one of two exact public profile predicates.
Those profiles already have project-authored bytes for which the production
decoder, EarthScope libmseed 3.5.4, and ObsPy 1.5.0 recover the exact integer
samples, times, and common identity fields. Any unknown, ambiguous, or
unqualified profile ends EXP-0014 as `insufficient_evidence` before full decode
or amplitude access.

After the profile gate, production may decode each private record exactly once
and must retain every admitted integer sample, timestamp, raw-record digest,
source index, timing basis, metadata epoch, typed unit, reset lineage, and
deterministic artifact position. The Python reference consumes that admitted
boundary; it does not decode the private miniSEED again. It independently
parses the exact StationXML, divides counts by the independently recovered
sensitivity, designs the frozen SciPy SOS, runs zero-state causal filtering per
uninterrupted lineage, and computes the registered metrics. Production scalar,
coefficient, filtered, residual, plot, diagnostic, and prior-result values may
not seed the reference.

GSC remains acceleration (`M/S**2 -> COUNTS`) and PASC remains velocity
(`M/S -> COUNTS`). Both streams, every profile/identity/topology/state
invariant, every same-unit numerical limit, and every required review class
must pass. A sufficient numerical miss is `fail`; missing profile, topology,
sample, energy, or review evidence is `insufficient_evidence`; a public
contract failure is an invalid engineering attempt.

This hypothesis does not claim universal miniSEED correctness, the physical
truth of a private record, acceleration/velocity equivalence, response
removal, broadband physical accuracy, detector or picker accuracy, protected
readiness, latency, warning time, warning capability, or operational
qualification.

## Why this is a new experiment

EXP-0013 is terminal `complete_fail`. Both exact typed streams cleared its
sample floor and coefficient check but failed all six frozen natural numerical
requirements. Same-lineage retry, threshold relaxation, stream narrowing, and
reuse of its plan, production artifact, evaluation, diagnostics, plots, review
aids, or outcome are prohibited.

The required public-only audit did not reproduce a specific defect in the
registered decoder, typed normalization, causal filter, production exporter,
or independent evaluator. ADR-0077 nevertheless identified a materially
different and scientifically defensible factorization: qualify raw decoding as
an exact-profile engineering invariant, then begin the natural independent
calculation at the exact digital observations admitted by production. This
removes a second private decoder from the scientific comparison without
treating production scalar/filter outputs as expected values.

Public PR #157 completed the mandatory composition before this registration.
The preregistration audit then caught that its INT16 fixture framing was 1,024
bytes while the cited official case was 512 bytes. Public PR #158 corrected
that mismatch, added record length to the strict profile contract, and added a
fail-closed mutation before registration or private access. The corrected
deterministic bundle runs authored miniSEED and StationXML through the actual
Rust production path and the independent Python reader/metric. Both typed
streams pass identity controls, perturbation controls fail, and every
cross-boundary mutation fails closed. The merged public state is commit
`98c3e2dfbc75485779182611e527796be187650d`, tree
`ff5da1c0393bf584101c410014557d879c08920e`; corrected fixture manifest
SHA-256 is
`5863a577bdccb7a3f2ea05fa37b702c254451333525bf616b26aa568d9e43aa8`.

EXP-0014 retains EXP-0013's strict numerical limits unchanged. They were not
relaxed or selected from its private residuals. The new scientific variable is
the independent-reference boundary alone.

## Causal and information budget

Registration used accepted plans and ADRs, the terminal predecessor verdict,
the public-only audit, the project-authored composed fixture, public source,
and preexisting canonical corpus/unit identities. It did not open or reuse a
private EXP-0012/0013 plan, production artifact, result, diagnostic, plot,
review aid, or outcome.

Before a separate additive execution binding merges, EXP-0014 authorizes no
private path, header, object hash, decode, amplitude, or StationXML access.
After that binding, the one value-free preflight may inspect only immutable
identities and the bounded header fields needed to classify records. It may
not decode sample amplitudes. If all records qualify, production output at time
`t` may use only:

- the exact admitted integer count and decoded source timestamp at `t`;
- the qualified raw-profile identity and record/source ownership;
- the exact active stream identity and StationXML metadata epoch;
- the stream's registered acceleration or velocity unit;
- the exact sensitivity value, frequency, and `COUNTS` output unit;
- bounded same-stream, same-unit, same-epoch causal passband state through
  `t`; and
- visible continuity, health, reset, and warmup state.

No future sample, other station/unit state, integration, differentiation,
implicit conversion, interpolation, resampling, fitted lag, timestamp
relabeling, hidden delay, value-selected exclusion, catalog outcome, detector
outcome, or finalized reference may influence production.

## Baselines and rollback

- Simple baseline: exact admitted integer counts/timestamps with record,
  profile, typed-unit, metadata, and reset provenance, before scalar conversion
  or filtering.
- Terminal predecessor: EXP-0013, retained only as a terminal verdict and not
  as an input, correction target, artifact, or numerical baseline.
- Candidate production representation: distinct
  `eew.exp0014-qualified-admitted-sample-typed-production/1` artifact emitted by
  `eew-core/exp0014-qualified-admitted-sample-typed-production-export/1`.
- Independent reference:
  `qualified-decoder-admitted-sample-typed-reference/1`.
- Rollback: retain all components as engineering-only, leave C1 closed, and do
  not tune a natural-data detector if EXP-0014 fails or is insufficient.

## Qualified raw profiles

Profile classification is a frozen header predicate, not a post-outcome
choice. Both profiles require miniSEED 2 data-quality `D`, big-endian fields,
100 Hz as sample-rate factor 100 and multiplier 1, zero fixed-header timing
correction with the correction-applied flag clear, locked-clock indication,
zero data-quality flags, Blockette 1000 followed by Blockette 1001, zero
microsecond correction, 1 ms timing quantum, and a declared sample count from
1 through 200. Blockette 1001 timing quality must be present and within 0–100;
its exact per-record value remains provenance.

1. `v2_steim2_big_512_b1000_b1001`: Steim-2 encoding code 11, 512-byte
   records, Blockette 1000 record-length exponent 9, 64-byte data offset, and
   public multi-frame coverage. Its official differential case is
   `v2-steim2-big-multiframe`, SHA-256
   `0c76f2c02f6d4e14e80ad89545bbeb43df63199dc5dd9f6a65c8f2d180b9537a`.
2. `v2_int16_big_512_b1000_b1001`: INT16 encoding code 1, 512-byte records,
   Blockette 1000 record-length exponent 9, and 64-byte data offset.
   Its official differential case is `v2-int16-big`, SHA-256
   `6109c2b40da711c1c07b0be1cc2dc29babb64e099fd803ed3c25d17286186124`.

The composed fixture uses timing quality 95 for both profiles and contains
eight records of each. The profile predicates do not claim conformance for a
different version, encoding, byte order, record length, blockette topology,
rate representation, timing-correction topology, or required quality state.
Such a record stops this experiment; it cannot be substituted or added after
private access.

## Data and splits

- Corpus/version: exact immutable EXP-0008 development receipt, SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`;
  receipt-binding SHA-256
  `d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`;
  run-configuration SHA-256
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`.
- Scope: 33 immutable objects totaling 325,935,849 bytes. They may be
  reverified only after the additive binding merges; listing, downloading,
  substituting, or expanding is prohibited.
- Development split: exact `CI.GSC.--.HNZ` acceleration and
  `CI.PASC.00.HHZ` velocity on 2017-010, 2017-011, 2017-041, 2017-046, and
  2017-073.
- Protected holdout: none. These raw objects are development evidence already
  influenced by prior work, never an untouched holdout.
- Leakage controls: both preselected streams, unit/instrument classes, and all
  five days are required. No profile, station, day, segment, threshold,
  tolerance, reset, or exclusion may be chosen from private values or
  disagreement.
- Non-reuse: no EXP-0012/0013 plan, production artifact, result, diagnostic,
  plot, review aid, partial output, or outcome may be opened, copied, or reused.
- Catalog contexts are not phase truth, detectability truth, or morphology
  truth.

## Frozen production and independent convention

For each exact stream, qualified profile, metadata epoch, typed unit, and
uninterrupted reset lineage:

1. preflight only immutable identity and header fields; stop before amplitudes
   if any record fails exact profile classification;
2. order objects by the existing receipt and records by object byte order and
   record ordinal;
3. let production decode each private record once and retain each admitted
   integer, timestamp, profile, raw-record digest, source index, timing basis,
   metadata epoch, reset lineage, and deterministic artifact position;
4. split or refuse on gaps, overlaps, duplicates, rate/epoch/unit/profile
   changes, malformed records, or ambiguous ownership;
5. independently parse StationXML and require exact stream/epoch identity,
   GSC `M/S**2 -> COUNTS` or PASC `M/S -> COUNTS`, sensitivity value and
   frequency, and supported state;
6. convert each admitted integer to float64 and divide by the independent
   sensitivity, retaining acceleration or velocity type;
7. independently design second-order 0.5 Hz high-pass then second-order 20 Hz
   low-pass Butterworth SOS sections with SciPy 1.18.0 at 100 Hz;
8. run each uninterrupted typed lineage from zero state with no lookahead and
   expose a 150-sample warmup;
9. hash the reference topology and values before reading production scalar,
   coefficient, filter, or residual fields; and
10. compare only exact source-owned same-unit samples while preserving every
    identity, time, profile, metadata, state, health, and eligibility field.

There is no second private miniSEED decode by the Python reference and no
cross-unit numerical comparison or state.

## Metrics and slices

### Public profile and composition prerequisite

The prerequisite remains the exact PR #157 bundle and complete local gate.
Production, libmseed 3.5.4, and ObsPy 1.5.0 must agree for the registered
profiles. Authored raw/metadata must traverse the actual Rust artifact and
independent Python evaluator. Identity must pass, a frozen perturbation must
fail, and mutations of raw bytes, ownership, timestamps, profile identity,
metadata epoch, units, sensitivity, reset lineage, hashes, fields,
coefficients, scalar/filter values, and warning behavior must fail closed.

### Identity, topology, time, profile, unit, and state

- every admitted vertical record and sample is accounted for exactly once;
- preflight and full-decode topology agree;
- both streams have at least 30,000 valid comparison samples;
- native rate is exactly 100 Hz and source/output timestamps agree exactly;
- record profiles, source ownership, timing basis, metadata epoch, unit, and
  sensitivity mapping agree exactly;
- packet boundaries do not reset signal state; true gaps or identity changes
  split, reset, refuse, or yield insufficient evidence without silent bridge;
- warmup is exactly 150 samples, lookahead is zero, and state never crosses a
  stream, epoch, unit, or reset lineage.

### Metadata, scalar, and filter agreement

- exact sensitivity value, frequency, input unit, and `COUNTS` output unit;
- scalar maximum absolute error `1e-15` and relative error `1e-12`;
- SOS maximum absolute error `5e-15`;
- existing public frequency magnitude and phase checks within `5e-13`;
- exact validity/reset/unit/profile topology and finite values.

### Natural same-unit output comparison

For each exact stream separately:

- every sample satisfies `abs_error <= 5e-13 + 5e-12 * abs(reference)`;
- reference RMS is at least `1e-20`;
- normalized RMSE is at most `1e-9`;
- RMS and absolute-peak ratios are each in
  `[0.999999999, 1.000000001]`;
- zero-lag Pearson is at least `0.999999999999`; and
- among lags `[-2, -1, 0, 1, 2]`, best lag is exactly zero.

Both streams must pass every limit; no aggregate may hide a stream failure.

### Frozen real-record review

The unchanged criteria file is
`EXP-0008-early-epoch-event-rich-gate-a-stage-2-criteria.json`, SHA-256
`3bf06360566b723ab6a5c6c57451b25338c02c68b4c7887cdac7ad7708908a59`.
Value-independent selection retains:

- lowest/highest 5%-trimmed same-unit reference-RMS complete 60-second window
  per station outside all catalog contexts;
- all three predeclared event contexts at both stations;
- at least one observed impulsive and one emergent local arrival, otherwise
  `insufficient_evidence`;
- both acceleration and velocity instrument classes;
- every observed qualified profile and any profile-stop reason; and
- every reset plus its first post-warmup recovery interval.

Blinded full-resolution aids show admitted counts/ownership, profile and timing
provenance, sensitivity/unit lineage, typed scalar values,
same-unit filtered/reference/residual traces, warmup/reset, health,
eligibility, and limited catalog context. Review cannot override a sufficient
numerical failure.

### Protected slices

None. EXP-0014 authorizes no protected access.

## Resource and process boundary

- Local Windows CPU; Python 3.14.7, NumPy 2.5.2, SciPy 1.18.0, ObsPy 1.5.0,
  and EarthScope libmseed 3.5.4.
- Network disabled during preflight, planning, export, and evaluation.
- Per exact binding: one header-only preflight, one planner, one exporter, and
  one evaluator invocation.
- Preflight plus value-free plan at most 16 MiB; all private outputs combined
  at most 128 MiB.
- Outputs are absolute, outside every Git worktree, atomic, and no-clobber.
  Partial outputs may not be inspected.
- Production decodes each private record no more than once. The scientific
  reference does not decode private miniSEED.
- Zero production lookahead and no captured/modelled latency claim.

## Private-access sequence

1. Merge this registration before EXP-0014 implementation or any new private
   path, header, hash, decode, value, or metadata access.
2. Implement distinct EXP-0014 plan, profile-preflight, production,
   evaluation, diagnostic, and review identities; preserve all released
   EXP-0008–0013 readers and reject predecessor artifacts as EXP-0014 input.
3. Pass and merge the complete public local gate on one exact tree.
4. Merge one additive internal execution binding fixing every registration,
   ADR, predecessor report, source tree, fixture/profile, lock, runtime,
   schema, command, cap, and invocation limit.
5. Reverify all 33 immutable objects without listing, downloading,
   substituting, or expanding the corpus.
6. Run one header/identity-only profile preflight. Stop at
   `insufficient_evidence` if any record is unknown, ambiguous, or
   unqualified.
7. If all profiles qualify, create one wholly new value-free plan. Do not open
   or reuse any predecessor plan or derived artifact.
8. Reserve one fresh empty output parent and run the bound exporter exactly
   once offline.
9. Run the independent evaluator exactly once offline; hash its independent
   topology and values before reading production scalar/filter values.
10. Inspect only complete atomic outputs, complete frozen review, and retain
    every profile/unit slice, failure, unavailable class, and verdict.

## Failure-mode tests required before binding

Public tests must cover:

- registration, source-tree, fixture-manifest, profile, and artifact hashes;
- both exact profile predicates, profile mismatch, unknown profile, malformed
  headers, resource limits, concatenation, packetization, timing, and
  multi-frame Steim-2;
- exact record/sample ownership, ordering, timestamps, source indices, and
  one-to-one admitted-sample mapping;
- StationXML stream/epoch/unit/sensitivity mismatch and unsupported state;
- gap, overlap, duplicate, rate, epoch, unit, profile, reset, partial-edge, and
  no-clobber behavior;
- coefficient, scalar, filter, state, metric, and warning/repair mutations;
- reference-before-production-value ordering and rejection of any second
  private raw decode or predecessor schema/artifact;
- output caps, atomic failure, and partial-output refusal; and
- preservation of every legacy reader and terminal predecessor evidence.

## Verdict and stop rules

- Public profile/composition/identity/unit/topology/invariant failure:
  `invalid_engineering_attempt`, not a scientific result.
- Unknown, ambiguous, or unqualified private profile before amplitude access:
  `insufficient_evidence`.
- Missing identity, topology, timing, metadata, unit, sample floor, energy, or
  required review class: `insufficient_evidence`.
- Sufficient mapping with any registered same-unit numerical miss: `fail`.
- A pass requires the exact public profile gate, composed fixture, natural
  topology/sample floor, independent metadata/scalar/filter/state/timing
  comparison, every numerical limit, and every physical-review class for both
  exact streams.

A profile cannot be added, substituted, or relaxed after private access. No
stream, day, segment, unit, threshold, tolerance, reset, or exclusion may be
selected from values or disagreement. Any private amplitude access before the
profile gate, second private reference decode, predecessor artifact/outcome
reuse, production-value seeding, future sample, hidden transform/delay,
provider-object change, protected access, private derivative in Git, partial
overwrite, or cap violation kills the attempt. A public code change requires a
new merge and additive binding; any invalid attempt requires a fresh parent.

## Terminal result

The exact public implementation and separate execution binding merged before
private access. One fresh outside-Git parent was verified empty, and the frozen
header-only preflight ran exactly once offline. It reverified the immutable
receipt and ten selected waveform objects, inspected 197,683 record headers,
and matched zero records to either exact preregistered profile. Every record
reported `unqualified_profile_fields`.

The registered stop rule therefore closes EXP-0014, DSP Gate A, and C1 at
`insufficient_evidence`. The planner, production exporter, evaluator, full
sample decoder, StationXML parser, natural metrics, diagnostics, plots, and
human review did not run. The complete private artifact is 15,727 bytes and no
private payload, path, record hash, plot, or reconstructive derivative enters
Git. There is no same-lineage retry or post-access profile expansion.

The next scientific action requires a new ADR and a distinct preregistered
header-only observed-profile inventory. Any observed profile must then receive
project-authored bytes plus exact project/libmseed/locked-ObsPy qualification
before a new C1 experiment may be registered.

## Claim limits

Registration is not evidence that the natural corpus is suitable. Even a C1
pass would establish only this exact development-corpus, exact-profile,
typed-scalar causal-passband equivalence boundary. It would not establish
universal miniSEED correctness, record physical truth, response removal,
regional transfer, detector or picker performance, threshold selection,
association, source estimation, ground motion, impact, alert policy, protected
performance, captured/modelled latency, warning time, warning capability,
operational qualification, or equivalence to an official alerting system.
