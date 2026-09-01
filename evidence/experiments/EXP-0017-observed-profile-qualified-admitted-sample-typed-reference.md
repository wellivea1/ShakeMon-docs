# EXP-0017 — Observed-profile-qualified admitted-sample typed reference

- Status: registered before public implementation or private access
- Owner: project maintainer
- Date registered: 2026-09-01
- Related iteration/gates/risks: Iteration 3, scientific lane S4h, DSP Gate A,
  C1, ADR-0038, ADR-0075, ADR-0076, ADR-0077, ADR-0078, ADR-0079,
  EXP-0014, EXP-0015, EXP-0016, R3, R15, R19, SC-WN-01, SC-WN-02,
  SC-RS-01, SC-RS-09
- Evidence class if executed: registered historical scientific replay without
  a latency claim
- Frozen machine registration:
  `EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-registration.json`,
  SHA-256
  `036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2`,
  27,980 bytes

## Hypothesis

For the exact GSC strong-motion vertical and PASC broadband vertical streams in
the immutable five-day development receipt, every raw record matches one of the
six EXP-0016-qualified signatures. The production typed native-rate scalar-
sensitivity passband and an independent reference beginning at the exact
production-admitted integer-sample/time boundary then agree within the
unchanged EXP-0014 implementation-equivalence limits.

Raw decoding remains an engineering invariant rather than an assumed scientific
truth. The value-free preflight must classify all 197,683 registered record
headers under one of the six exact signatures and the frozen secondary domain.
Any unknown, ambiguous, out-of-domain, or unqualified record closes EXP-0017 as
`insufficient_evidence` before sample decode, StationXML parsing, or amplitude
access.

After that gate, production may decode each private record exactly once and
must retain every admitted integer, timestamp, signature, raw-record digest,
source index, timing basis, metadata epoch, typed unit, reset lineage, and
deterministic artifact position. The independent Python reference consumes
that admitted boundary; it does not decode private miniSEED. It independently
parses the exact StationXML, recovers scalar sensitivity, designs the frozen
SciPy SOS, runs zero-state causal filtering per uninterrupted lineage, and
computes the registered metrics before reading production scalar, filter, or
residual values.

GSC remains acceleration (`M/S**2 -> COUNTS`) and PASC remains velocity
(`M/S -> COUNTS`). Both streams, every exact signature and secondary-domain
invariant, every same-unit numerical limit, and every required review class
must pass. The experiment does not compare acceleration with velocity or claim
response removal, broadband physical accuracy, detector performance, latency,
warning capability, or operational qualification.

## Why this is a distinct experiment

EXP-0014 is terminal `insufficient_evidence`. Its one bound preflight inspected
all 197,683 headers but admitted none under its two preregistered profiles. It
stopped before planner, sample decode, StationXML, production, evaluator,
metric, diagnostic, plot, or review work; its amplitude-bearing operation count
is zero. Its private plans and artifacts remain forbidden inputs.

EXP-0015 then performed a distinct header-only census and discovered six exact
signatures without decoding samples. EXP-0016 reproduced and qualified all six
using project-authored bytes, the production inspector and decoder, official
libmseed 3.5.4, and locked ObsPy 1.5.0. All required sample/time relations,
secondary-domain cases, 13 mutations, deterministic reruns, caps, and the exact
public-tree local gate passed. That class-5 result qualified exact raw profiles
only; it did not inspect private amplitudes or evaluate Gate A/C1.

EXP-0017 therefore changes one value-free engineering prerequisite: the two
inapplicable pre-inventory profiles are replaced with every exact observed and
publicly qualified signature. It does not change the streams, days, units,
scalar convention, causal filter, tolerances, review criteria, resource caps,
or claim limits. This change was not selected from a private waveform residual
or amplitude outcome.

ADR-0079 already decides the durable compatibility question and explicitly
authorizes this distinct natural successor after EXP-0016 passes. No additional
ADR is needed. Reserved value 70 remains an opaque legacy-compatibility octet;
it is neither interpreted nor called FDSN-conformant.

## Qualified raw-profile boundary

Every profile is miniSEED 2, 512-byte, big-endian Steim-2 at 100 Hz with
Blockettes 1000 and 1001, fixed/data offsets 48/64, quality indicator `D`, I/O
clock flag `0x20`, and otherwise zero registered flags.

| Signature ID | B1001 correction | B1001 reserved | Represented records | Class |
|---|---:|---:|---:|---|
| `21da2bd1c5f0b65d535c707574d4c147d82b62bb1c205c499eac29d051736b0d` | 96 | 70 | 3 | opaque legacy compatibility |
| `6b9114cf486cc9a9c0fd4e52ab9f7be976b081a001e8ac47e8ded40fa0545766` | 93 | 70 | 166,834 | opaque legacy compatibility |
| `85bb6162de57353422cddbb37556351eb98adab5b08546f763146c3f8c43b75f` | 0 | 0 | 20 | reserved-zero baseline |
| `8e934d763f98c005315ef14e3270262241721b65ab9d87e36672a7ed5d736b3b` | 91 | 70 | 10,898 | opaque legacy compatibility |
| `96224b7d74bfb6f2908d65452ad674a3045f4b3701c29b0c7865d69d6b4bea35` | 89 | 70 | 6 | opaque legacy compatibility |
| `ebb13074bd98ef7e00f832ed74870d087c000929f1207dd30a16d5bf2e27ed13` | 94 | 70 | 19,922 | opaque legacy compatibility |

The frozen secondary domain has declared sample counts 4 through 692; timing
quality exactly 80, 90, or 100; populated frame count exactly 1, 2, 3, 5, 6,
or 7; correction exactly 0, 89, 91, 93, 94, or 96; reserved octet exactly 0
or 70; activity/data-quality/v3 flags zero; and I/O clock flag `0x20`.

The public qualification baseline is public main
`5fa67baa50722556def8cb7d8d2dda2d04eb9119`, tree
`d0df4b775de148658107ea0e1f688b3e71cd0fdb`. Its qualification artifact is
`tests/fixtures/miniseed-differential/v2/exp0016-qualification.json`, SHA-256
`09c566191a9a4ba1c43f86031c217f5214b6112d4de14691ca2d3acb14a29609`.

## Data and split

- Corpus: exact immutable EXP-0008 development receipt, SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`;
  receipt binding SHA-256
  `d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`;
  run configuration SHA-256
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`.
- Scope: 33 immutable objects totaling 325,935,849 bytes. They may be
  reverified only after a separate execution binding merges. Listing,
  downloading, substituting, or expanding is prohibited.
- Development split: exact `CI.GSC.--.HNZ` acceleration and
  `CI.PASC.00.HHZ` velocity streams on 2017-010, 2017-011, 2017-041,
  2017-046, and 2017-073.
- Protected split: none. This is influenced private development evidence, not
  an untouched holdout.
- Leakage controls: both streams, both unit classes, all five days, all six
  signatures, and every observed secondary-domain value are required. Nothing
  may be selected from waveform values or disagreement.
- Non-reuse: no private EXP-0012/0013/0014 plan, production artifact, result,
  diagnostic, plot, review aid, partial output, or amplitude-bearing outcome
  may be opened or reused.

## Frozen production and reference convention

For each exact stream, qualified signature, metadata epoch, typed unit, and
uninterrupted reset lineage:

1. preflight only immutable identity and header fields, stopping before
   amplitudes on any nonmatch;
2. order objects by the receipt and records by object byte order and ordinal;
3. let production decode each private record once and retain its complete
   admitted-integer/time/profile/ownership lineage;
4. split or refuse on gaps, overlaps, duplicates, rate/epoch/unit/profile
   changes, malformed records, or ambiguous ownership;
5. independently parse StationXML and require the exact stream, epoch, input
   unit, `COUNTS` output unit, sensitivity value/frequency, and supported state;
6. convert each admitted integer to float64 and divide by the independently
   recovered scalar sensitivity while retaining acceleration or velocity type;
7. independently design a second-order 0.5 Hz Butterworth high-pass followed
   by a second-order 20 Hz Butterworth low-pass at 100 Hz;
8. run direct-form-II-transposed sections from zero state with zero lookahead
   and a 150-sample warmup per uninterrupted typed lineage;
9. hash the independent reference topology and values before reading
   production scalar, coefficient, filter, or residual fields; and
10. compare exact source-owned same-unit samples while preserving every
    identity, time, signature, metadata, state, health, and eligibility field.

Mean removal, taper, full inverse response, water level, integration,
differentiation, unit coercion, resampling, interpolation, orientation
rotation, fitted time shift, and hidden delay remain prohibited.

## Metrics and slices

Both exact streams require at least 30,000 valid comparison samples. Native
rate is exactly 100 Hz; source/output timestamps, identity, ownership,
signature, metadata, unit, reset, and validity topology agree exactly.

- scalar maximum absolute error: `1e-15`;
- scalar maximum relative error: `1e-12`;
- SOS coefficient maximum absolute error: `5e-15`;
- public frequency-response magnitude and phase maximum error: `5e-13`;
- every natural sample: `abs_error <= 5e-13 + 5e-12 * abs(reference)`;
- reference RMS: at least `1e-20`;
- normalized RMSE: at most `1e-9`;
- RMS and absolute-peak ratios: each in
  `[0.999999999, 1.000000001]`;
- zero-lag Pearson: at least `0.999999999999`; and
- best lag among `[-2, -1, 0, 1, 2]`: exactly zero.

No aggregate may hide a stream failure or compare across unit types.

The unchanged real-record review criteria are
`EXP-0008-early-epoch-event-rich-gate-a-stage-2-criteria.json`, SHA-256
`3bf06360566b723ab6a5c6c57451b25338c02c68b4c7887cdac7ad7708908a59`.
They retain the value-independent quiet/noisy windows, all three predeclared
event contexts at both stations, at least one observed impulsive and one
emergent local arrival or `insufficient_evidence`, both instrument classes,
every profile/stop class, every reset and first post-warmup recovery, and a
reviewer blind to candidate name. Review cannot override a sufficient
numerical failure.

## Fresh identities and implementation boundary

EXP-0017 uses new profile-preflight, value-free-plan, production-manifest,
admitted-integer, candidate-value, independent-reference, evaluation,
diagnostic, and review-aid schema and producer identities. Its command family
is rooted at `event-rich-exp0017-*`. Predecessor schemas and artifacts are not
accepted as EXP-0017 inputs.

Implementation should factor the already validated EXP-0014 production and
locked-reference seams, preserving all released readers. It may not create a
new decoder/exporter/evaluation framework, runtime dependency, fallback, or
sidecar. The complete exact-tree local `cargo xtask ci` gate must pass before
public merge.

## Resource and execution boundary

- Local Windows CPU; Python 3.14.7, NumPy 2.5.2, SciPy 1.18.0, ObsPy 1.5.0,
  and EarthScope libmseed 3.5.4.
- Network disabled during preflight, planning, export, evaluation, and review
  generation.
- Preflight plus value-free plan at most 16 MiB; all private outputs combined
  at most 128 MiB.
- Outputs absolute, outside every Git worktree, fresh, atomic, synced, bounded,
  and no-clobber. Partial output inspection is prohibited.
- Per exact binding: one preflight, one planner, one production exporter, and
  one independent evaluator invocation.
- Production decodes each private record at most once. The scientific
  reference never decodes private miniSEED.
- Zero production lookahead and no captured/modelled latency claim.

## Required order

1. Merge this exact registration before implementation or private access.
2. Implement and test only the fresh EXP-0017 identities, preserving all old
   readers and rejecting predecessor artifacts.
3. Pass and merge the exact public local gate.
4. Merge one additive execution binding fixing every public tree, input,
   artifact, source/runtime, schema, command, cap, invocation, and nonreuse
   identity.
5. Reverify the immutable receipt without provider listing, download,
   substitution, or expansion.
6. Run the one header-only preflight and stop before amplitudes on any nonmatch.
7. Only after complete profile admission, create one fresh value-free plan,
   reserve one fresh outside-Git parent, and run production once offline.
8. Run the independent evaluator once offline, hash its reference before
   candidate-value reads, complete the frozen review, and retain every slice.
9. Merge terminal machine and human evidence before detector selection.

## Verdict and kill rules

- Public contract failure: `invalid_engineering_attempt`, repairable only
  before bound private execution without changing registered science.
- Unknown, ambiguous, out-of-domain, or unqualified private profile:
  terminal `insufficient_evidence` before amplitudes.
- Missing identity, topology, timing, metadata, unit, sample floor, energy, or
  required review class: `insufficient_evidence`.
- Sufficient comparison with any same-unit numerical miss: `fail`.
- Pass requires every public profile invariant, natural topology/sample floor,
  independent metadata/scalar/filter/state/timing comparison, numerical limit,
  and review class for both streams.

Private access before registration, public implementation, and execution-
binding merge kills the attempt. So do predecessor private-artifact reuse,
profile relaxation, semantic treatment of reserved 70, amplitude decode before
profile pass, a second private raw decode, candidate-value seeding of the
reference, value-selected narrowing, future samples, hidden transforms/delay,
provider-object change, protected access, private derivatives in Git, partial
overwrite, cap violation, or reuse of an invalid attempt parent.

## Claim limits

Registration is not evidence that the natural corpus is suitable. Even a pass
would establish only this exact development-corpus, exact-profile, typed-scalar
causal-passband equivalence boundary. It would not establish universal
miniSEED equivalence, FDSN conformance for reserved 70, private-record physical
truth, response removal, regional transfer, detector/picker performance,
association, source or magnitude quality, ground motion, impact, decision
policy, protected performance, captured/modelled latency, warning capability,
public-candidate status, operational qualification, or equivalence to an
official alerting system.

## Results

Attempt 1 ran only after the exact public implementation and execution binding
merged. The immutable 33-object, 325,935,849-byte receipt reverified offline
with zero provider requests or mismatches. The header-only preflight qualified
all 197,683 records with zero failures. The 24,064-byte combined preflight and
compact plan committed 2,134 interval-relevant record rows and 815,715
candidate-valid samples across the two separately typed streams. Production
completed atomically at 76,618,941 bytes after its one permitted full decode.

The independent evaluator then validated admitted lineage, reconstructed and
froze the StationXML/scalar/filter reference, and opened the manifest-bound
candidate sidecar. It stopped at `EXP-0017 candidate artifact summary hash
disagrees`, before metrics, a numerical verdict, diagnostics, result output, or
human review. Its private miniSEED decode count remained zero. Attempt 1 is
therefore an invalid engineering attempt, not a C1 pass, fail, or insufficient-
evidence result. No attempt-1 parent, artifact, in-memory state, invocation, or
outcome may be reused. Machine evidence is
`../reports/2026-09-01-exp0017-attempt-1-serialized-summary-contract-failure.json`,
SHA-256
`94bd15be90d2e2715a102cea22172afc7dbe8a30a4e40329405882d1bb742441`.

Public-only diagnosis showed that Python JSON reserialization is not byte-
equivalent to Rust `serde_json` for arbitrary finite scientific-notation
values. PR #169 repairs only that redundant integrity boundary: it verifies the
Rust flattened-core hash from exact manifest-hash-bound serialized bytes and
fails on changed exponent spelling. No profile, input, value, topology, scalar,
filter, metric, threshold, review, cap, schema, identity, or claim changed.
Public main is `04cfd2f523a6e741bd6ffa98218056a5a21979ce`, tree
`b009e00da67b922658b3df0fec762d9e91750b2b`; exact-tree local
`cargo xtask ci` passes 1,763 Rust and 300 selected locked Python tests plus
every configured gate.

Additive execution binding 2 is
`EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-2.json`,
SHA-256
`953ed7c233771f89cd24ea967eedadebce5214ca7fbd059b78a7d675ebb5d026`.
It merged through internal PR #166 before attempt 2. That wholly fresh attempt
again reverified all 33 objects, passed the 197,683-record preflight and compact
plan, and completed one atomic 76,618,941-byte production export. The
independent evaluator passed the repaired serialized-summary boundary, froze
its StationXML/scalar/filter reference, opened the candidate artifact, and then
stopped at `EXP-0017 comparison failed: production passband basis changed`.
It produced no metric, scientific verdict, diagnostic, result, or review and
decoded no private miniSEED. Attempt 2 is also invalid engineering evidence,
not a C1 result. Its canonical machine report is
`../reports/2026-09-01-exp0017-attempt-2-epoch-response-selection-contract-failure.json`,
SHA-256
`2410bd8df02bdb6a20f015e45589162c51f0f4c2e73f0b770ff9bd94d2456cf8`.

Public-only diagnosis found that the independent epoch builder enumerated the
exact matching StationXML channel but then discarded its attached response and
performed a global FDSN/time lookup. Touching epochs can both match at their
boundary and ObsPy may return the prior response, unlike production's exact
start-inclusive/end-exclusive epoch selection. PR #170 validates the response
already attached to the selected channel and adds a two-touching-epoch public
regression that forbids global lookup. It changes no epoch semantics, profile,
input, scalar convention, filter, topology, metric, threshold, review, cap,
schema, identity, or claim. Public main is
`f7b15913a674905d06f6706557ba930fc0d7672a`, tree
`3fa3f1bb0cd048bc9478801c9ac4ad46cc7a3413`; exact-tree local
`cargo xtask ci` passes 1,763 Rust and 301 selected locked Python tests plus
every configured gate.

Additive execution binding 3 is
`EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-3.json`,
SHA-256
`0968e868be47a87e2724b68cabdcfcf05cac2a2b032feeaf5989ccd416c45ccc`.
It authorizes one wholly fresh four-command attempt only after it reaches
internal main and forbids both prior parents, artifacts, invocations, states,
and outcomes.

Binding 3 merged through internal PR #167 before attempt 3. The receipt again
reverified 33/33 objects and 325,935,849 bytes with zero provider requests or
failures. A corrected wrapper created one wholly new empty outside-Git parent;
one earlier directory wrapper and one shell parse failed before any parent,
artifact, Cargo process, or registered invocation existed. The actual
preflight, planner, production exporter, and evaluator then each ran exactly
once offline.

Preflight again qualified all 197,683 records. The 24,064-byte preflight and
plan committed 2,134 record rows and 815,715 planned candidate-valid samples.
Production completed atomically at 76,618,941 bytes with manifest SHA-256
`475a21dd07a2a925db671f18d6be7d4fdc0383cb295d6f0364c4e4ce047c8725`.
The independent evaluator validated both serialized sidecars, froze its exact
StationXML/scalar/filter reference before candidate access, passed the repaired
exact-epoch basis boundary, and reached both stream metrics and an in-memory
numerical verdict.

Before either value could be emitted, required diagnostic generation exceeded
the 57,574,723 bytes remaining beneath the immutable 134,217,728-byte total
artifact cap. The writer atomically removed its temporary directory and the
evaluator stopped at `EXP-0017 diagnostics exceed their artifact budget`.
There is no diagnostic directory, aggregate result, human review, emitted
metric, or observable numerical verdict. No partial output was inspected.

The cap and cleanup invariants worked as registered, so this is not another
repairable implementation defect. The cap-violation stop rule kills the
attempt, and the missing complete metric/review evidence makes EXP-0017, DSP
Gate A, and C1 terminal `insufficient_evidence`. The canonical report is
`../reports/2026-09-01-exp0017-observed-profile-qualified-admitted-sample-evaluation.{md,json}`;
the JSON SHA-256 is
`cfc4435fda389a7814ab5d9fe53f6027e3de2f1936ac506abd5cf07b71d02b64`.

## Decision

Keep attempts 1 and 2 as invalid engineering evidence without scientific
verdicts. Close attempt 3 and EXP-0017 at registered `insufficient_evidence`.
Do not retry the lineage, enlarge its cap, alter its review selection or plot
encoding after this private outcome, or use its unobserved in-memory values.
No EXP-0017 parent, artifact, metric, state, or outcome may be reused. Reconcile
the canonical plan and preregister a genuinely distinct scientific C1 strategy
before any new private access; detector selection remains unauthorized.
