# ADR-0078 — Separate observed miniSEED profile inventory from C1 comparison

- Status: accepted
- Date: 2026-08-31
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, scientific lane S4f, DSP Gate A,
  C1, ADR-0038, ADR-0075, ADR-0076, ADR-0077, EXP-0014, R3, R15, R19,
  SC-AD-01, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: none. It refines ADR-0077's profile-discovery sequence after the
  terminal EXP-0014 result; ADR-0077's admitted-integer reference boundary and
  EXP-0014's verdict remain unchanged.

## Context

EXP-0014 preregistered two exact 512-byte miniSEED 2 profiles before private
access: big-endian Steim-2 multi-frame and big-endian INT16, both with
Blockettes 1000 and 1001 plus frozen rate, timing, flag, and count predicates.
Project-authored records for those profiles pass the production decoder,
EarthScope libmseed 3.5.4, locked ObsPy 1.5.0, the actual Rust production
artifact, and the independent Python typed reference.

The complete public implementation and separate exact binding merged before
one private access. The bound header-only preflight then inspected every one
of the 197,683 selected waveform records and matched zero to either frozen
profile. Every record reported `unqualified_profile_fields`. The registered
stop rule closed EXP-0014, DSP Gate A, and C1 at `insufficient_evidence`
before planner, full sample decode, StationXML parse, production, evaluator,
metric, plot, or human review.

This result invalidates the planning assumption that the two public profiles
describe the existing development receipt. It does not establish which field
differs, which observed profile should be supported, that any private record
is malformed, or that an alternate profile is physically or scientifically
valid. EXP-0014 deliberately retained only a bounded generic failure reason;
its profiles cannot be added, substituted, or relaxed after access.

A further private header read therefore needs its own purpose, registration,
implementation, binding, cap, and claim boundary. Guessing from object sizes,
provider convention, or an arbitrary record would evade the registered census
and could outcome-select a convenient profile. Acquiring replacement data
that matches the old profiles would substitute the corpus after a result.

## Decision drivers

- Scientific effect: separate value-free format discovery from any amplitude,
  DSP, detector, threshold, or C1 result.
- Critical-path latency: remain an offline evidence operation with no runtime
  decoder, sidecar, wait, lookahead, or signal-path change.
- Reliability/failure containment: census every selected record, retain exact
  normalized header predicates, and fail closed on malformed, ambiguous,
  excessive, or incomplete input.
- Determinism/replay: bind the unchanged receipt/configuration and hash every
  record identity plus normalized profile assignment in stable order.
- Licensing/data/patent/FTO: use only already retained, legally admitted
  development objects; add no listing, download, provider, dependency, or
  redistribution claim.
- Security/privacy: never emit sample amplitudes, raw record bytes, private
  paths, or reconstructive derivatives to Git; retain only bounded normalized
  header aggregates and nonreconstructive hashes in canonical evidence.
- Operational cost and staffing: extend the existing strict header inspector
  narrowly rather than creating another decoder or DSP framework.
- Migration/compatibility: preserve every released EXP-0008–0014 reader,
  artifact, report, and verdict; use distinct EXP-0015 identities.

## Options considered

### Option A — Stop the scientific lane at EXP-0014

Retain C1 as `insufficient_evidence` and perform no further profile work. This
is the rollback state and remains scientifically honest. It leaves a bounded,
value-free format question unresolved even though the existing strict header
inspector can answer it without amplitude access.

### Option B — Add observed-looking profiles to EXP-0014 and retry

Relax Blockette, flag, count, timing, or encoding predicates and rerun the
same experiment. This violates the explicit post-access profile rule and
would turn a terminal registered result into implementation tuning. Rejected.

### Option C — Infer or spot-check one likely profile

Infer framing from object sizes or inspect one convenient raw record and
generalize its header to the corpus. This is not a complete census, can miss
stream/day/profile variation, and would make inclusion depend on an
unregistered private observation. Rejected.

### Option D — Substitute a different corpus

Download or select records that match the two already qualified profiles.
This changes the frozen evidence after a terminal result, adds provider and
rights work, and says nothing about the existing development exposure.
Rejected.

### Option E — Preregister one bounded header-only profile census

Use the unchanged receipt and all ten exact selected waveform objects. Run the
existing strict no-amplitude inspector over every complete record, aggregate
every normalized structural/timing/flag field into deterministic signatures,
and retain exact counts and domain hashes. Use the result only to author public
records for independent profile qualification. Selected.

### Option F — Decode samples now and classify profiles later

Run the production decoder because it already handled earlier experiments,
then decide which header variants to bless. This reverses ADR-0077's fail-
before-amplitudes order and lets value access precede the engineering
invariant. Rejected.

## Decision

Select Option E as EXP-0015, a distinct registered private-access inventory.
EXP-0015 is not a C1 comparison and cannot pass DSP Gate A.

### 1. Freeze the exact value-free scope before implementation

1. Merge an EXP-0015 machine registration before public implementation or any
   further private path, header, hash, StationXML, or payload access.
2. Reuse only the immutable receipt/configuration identity already registered
   for the same two streams, five intervals, and ten waveform objects. Do not
   list, download, substitute, expand, or narrow the corpus.
3. The command may read raw record bytes only to establish framing, content
   identity, and the strict header fields already exposed by
   `inspect_miniseed_profile`. It may not call the sample decoder or interpret
   payload words as amplitudes.
4. StationXML, catalogs, prior private plans, production artifacts, results,
   diagnostics, plots, review aids, and amplitude-bearing outcomes are outside
   the input set.

### 2. Produce one complete deterministic profile inventory

5. Walk every record in the ten selected objects with bounded framing and the
   production strict header preflight. A malformed, truncated, ambiguous, or
   resource-exceeding record is a typed inventory failure, never a skipped
   record.
6. Normalize profile signatures from version, quality indicator, encoding,
   byte order, record length, fixed/data/first-blockette offsets, Blockette
   count and ordered types, wire rate factor/multiplier, effective rate,
   timing-correction field and semantic applied state, Blockette 1000 fields,
   Blockette 1001 presence and fields, activity/I/O/data-quality flags, and
   any version-specific publication or extra-header state.
7. Sequence number, source identity, record time, raw-record digest, and
   declared sample count remain record-level provenance, not profile-selection
   values. The output retains only deterministic domain hashes and bounded
   aggregate distributions for those fields; it emits no raw record bytes.
8. For each normalized signature, retain exact counts by stream and interval,
   sample-count minimum/maximum and bounded histogram, timing-quality presence
   and range, frame-count presence and range, microsecond-correction bounded
   set/range, and exact raw-flag frequency tables. Sort every map and list by a
   specified canonical rule.
9. Bind all record identities and signature assignments in one domain-
   separated deterministic row hash. Retain object-level counts/hashes and a
   final summary hash so omission, duplication, reordering, or reassignment
   fails closed without publishing provider bytes.
10. Write exactly one atomic no-clobber JSON artifact in a fresh outside-Git
    parent. Cap it at 16 MiB and cap normalized signatures at 4,096. Exceeding
    either limit yields a complete `insufficient_evidence` result rather than
    partial inspection or silent truncation.

### 3. Keep result use narrower than scientific selection

11. The inventory may select only which exact header profiles require public
    authored-byte qualification. It cannot select or exclude a stream, day,
    segment, sample, unit, threshold, tolerance, reset, filter, detector, or
    scientific outcome.
12. After inventory evidence merges, create project-authored bytes for every
    profile needed to cover all records. Require exact production-decoder,
    official-libmseed, and locked-ObsPy relations plus malformed, framing,
    timing, warning, packetization, and resource mutations. Provider bytes do
    not enter fixtures.
13. Public qualification does not retroactively pass EXP-0014. Only after the
    complete public gate merges may a genuinely new C1 experiment freeze the
    qualified profiles, unchanged scientific limits, fresh identities, and a
    new execution binding before amplitude access.
14. A profile that cannot be reproduced and independently qualified leaves
    the new C1 path `insufficient_evidence`; it cannot be dropped from the
    frozen corpus to make the remaining profiles pass.

### 4. Preserve invocation and claim boundaries

15. EXP-0015 authorizes one inventory invocation after its distinct public
    implementation passes the complete local gate and a separate exact
    internal binding merges. A code change or invalid attempt requires a new
    public merge, additive binding, and fresh parent.
16. The inventory report must state record/profile counts, every typed failure,
    completeness, caps, and the zero sample-decoder/StationXML/amplitude counts.
17. EXP-0015 cannot establish miniSEED physical truth, universal decoder
    correctness, natural-waveform suitability, DSP equivalence, detector or
    picker selection, latency, warning capability, operational qualification,
    or official-system equivalence.

## Consequences

### Positive

- The exact format mismatch is measured across all registered records without
  opening amplitudes or mutating EXP-0014.
- Public profile qualification can target observed metadata rather than a
  provider convention or a convenient record.
- Every stream/day remains represented, and failure to qualify one profile
  remains visible rather than becoming outcome-selected exclusion.
- The production sample decoder and scientific metric path remain untouched.

### Negative

- A new registration, implementation, binding, and one private header census
  are required before another C1 registration.
- Public authored fixtures may need multiple structural and flag variants.
- Header conformance remains compositional evidence and does not prove private
  sample values or physical calibration.

### Unknown/residual risk

- The number and exact composition of observed signatures are unknown until
  the registered inventory runs.
- Some signatures may be malformed, rare, warning-producing, or impossible to
  reproduce with available public tooling.
- Even complete profile qualification may lead a later natural typed
  comparison to fail or remain insufficient.
- The development receipt is not a protected holdout and cannot support
  generalization or public-candidate claims.

## Validation and rollback

- Registered benchmark/gate: EXP-0015 exact observed-header-profile inventory;
  it is a prerequisite audit, not C1.
- Success criterion: public project-authored multi-profile fixtures and
  mutations prove deterministic aggregation, complete record accounting,
  stable canonical hashes, no sample decode, atomic/no-clobber output, and
  caps; focused tests and `cargo xtask ci` pass before one bound private run.
- Failure/rollback trigger: any sample decode, amplitude interpretation,
  StationXML/catalog access, incomplete census, silent profile merge,
  record omission, unbounded output, provider/private Git content, corpus
  substitution, or scientific selection rejects the inventory. Roll back to
  terminal EXP-0014 with C1 `insufficient_evidence`.
- Compatibility plan: add a distinct offline example subcommand and schema.
  Preserve all released capture, message, model, configuration, EXP-0008–0014
  readers, and terminal evidence. No production runtime format changes.

## Provenance

- `planning/10-independent-streaming-dsp-review-plan.md`;
- ADR-0077;
- EXP-0014 registration and exact execution binding;
- terminal report
  `evidence/reports/2026-08-31-exp0014-qualified-admitted-sample-evaluation.md`
  and machine companion, JSON SHA-256
  `db478c91480c9117e9f6119c6455016b0a5ea6a599c146dec42d3d0eff419e57`;
- `inspect_miniseed_profile` on final public main
  `97b09c30ebde972d751a861bbfdafd6f0d7f48f2`, tree
  `05182d8b14560d2e006f8b397512bf972b950727`;
- EarthScope libmseed 3.5.4 and locked ObsPy 1.5.0 remain future public
  qualification comparators, not production dependencies;
- public project code remains `GPL-3.0-only`; external tools and data retain
  their own terms. No professional patent/FTO conclusion is claimed.
