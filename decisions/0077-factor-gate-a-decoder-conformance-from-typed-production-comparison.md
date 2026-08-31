# ADR-0077 — Factor Gate-A decoder conformance from typed production comparison

- Status: accepted
- Date: 2026-08-31
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, Lane S4, DSP Gate A, C1,
  ADR-0035, ADR-0047, ADR-0048, ADR-0050, ADR-0075, ADR-0076, EXP-0013,
  R3, R15, R19, SC-AD-01, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: ADR-0076 only for the independent-reference composition of a
  future successor. ADR-0076's typed production representation and the
  terminal EXP-0013 result remain unchanged.

## Context

EXP-0013 completed under its immutable whole-path independent-reference
contract. Both exact streams retained their registered native physical units,
exceeded the sample floor, chose best lag zero, and passed the SOS coefficient
tolerance. Both nevertheless failed all six frozen numerical requirements.
EXP-0013, DSP Gate A, and C1 therefore closed at `fail`. Its private plan,
production artifact, result, diagnostics, plots, thresholds, and outcome may
not be reused, corrected, narrowed, or retried.

ADR-0050 and the current goal required a public, value-independent audit before
another scientific lineage. Public PR #156 and the canonical audit report
completed that work without opening any private value or artifact. The audit
reproduced no defect in the registered public miniSEED profiles, typed scalar
normalization, causal 0.5–20 Hz passband, production exporter, or independent
metric boundaries:

- the 23-case miniSEED differential gate passes its registered relations;
- a new 200-sample, multi-frame, big-endian miniSEED 2 Steim-2 case decodes to
  the exact project-authored samples in production, official EarthScope
  libmseed 3.5.4, and locked ObsPy 1.5.0;
- Rust and SciPy agree on the dual-unit scalar and causal-filter fixture;
- the actual synthetic exporter preserves units, topology, warmup, partial
  edges, and true-gap reset; and
- the Python evaluator returns `pass` for identity and `fail` for an authored
  perturbation.

These are adjacent factorized contracts. No single committed fixture starts
with authored miniSEED and StationXML, emits the exact deterministic Rust
production artifact, and requires the independent Python reader and metric to
consume that artifact. The public audit therefore cannot establish complete
composition and cannot attribute the private EXP-0013 result to a decoder,
metadata, scalar, filter, exporter, or evaluator defect.

Repeating the same whole-path comparison with another fresh parent would ask
the same scientific question after a sufficient failure. A durable new
reference boundary is required before any genuinely new C1 successor.

Planning document 10 expressly uses more than one reference because no single
implementation is authoritative for the full chain. It requires miniSEED
values and timing to be compared with libmseed and project fixtures, filters to
be compared with SciPy and analytical signals, and representative natural
records to be inspected. It does not require one independent library to own
every boundary in one natural-data invocation. This permits a compositional
gate if the boundary, evidence class, and resulting claim limit remain explicit.

## Decision drivers

- Scientific effect: test the typed detector-input transformations actually at
  issue without allowing a second decoder's recordization conventions to
  silently redefine the downstream comparison.
- Critical-path latency: change only offline evidence and public test fixtures;
  add no runtime decoder, sidecar, wait, lookahead, interpolation, or signal
  delay.
- Reliability/failure containment: admit only exact prequalified miniSEED
  profiles, preserve record/sample ownership and timing, and stop before values
  on an unknown or unqualified profile.
- Determinism/replay: freeze the complete profile, admitted-sample, time-grid,
  metadata-epoch, unit, sensitivity, reset, and artifact identities before
  amplitudes can affect topology or inclusion.
- Licensing/data/patent/FTO: use only project-authored public fixture bytes for
  the public gate and offline external comparators under their own terms; add no
  production dependency or professional patent/FTO conclusion.
- Security/privacy: keep provider/private bytes, samples, paths, and
  reconstructive artifacts outside Git; publish only project-authored fixtures
  and nonreconstructive aggregate evidence.
- Operational cost and staffing: extend the existing differential, exporter,
  and locked Python test seams narrowly instead of creating another DSP
  framework or production waveform path.
- Migration/compatibility: retain every EXP-0008–0013 reader, registration,
  artifact, and verdict unchanged; use distinct future experiment identities.

## Options considered

### Option A — Stop the scientific lane at EXP-0013

Retain C1 as failed and perform no successor. This is the rollback state and is
scientifically honest. It leaves a bounded, publicly testable composition gap
unresolved, so it is not selected while the missing contract can be built
without private access.

### Option B — Retry or reinterpret EXP-0013

Run the same whole-path reference with a fresh directory, weaken a tolerance,
narrow to one stream, or use the private residual to choose a correction. This
would be a same-lineage retry or outcome-selected change after sufficient
failure. Rejected.

### Option C — Substitute another whole-path decoder

Replace ObsPy with libmseed, a third decoder, or a newly wrapped tool for the
natural comparison while leaving all other boundaries unchanged. Public
profile agreement supplies no value-independent evidence that such a
substitution would answer a different scientific question on the private
corpus. It would repeat the same coupled hypothesis with a new library and
invite decoder-by-outcome selection. Rejected.

### Option D — Treat production-decoded values as authoritative

Begin the reference at production's admitted digital samples and omit an
independent raw-decode gate. This would make a decoder defect invisible and
conflict with document 10's miniSEED differential requirement. Rejected.

### Option E — Factor profile-qualified decoding from typed downstream comparison

Qualify the exact raw-decoding profiles independently using project-authored
bytes, official libmseed, and a locked secondary decoder. For natural review,
begin the independent scalar/filter calculation at the exact production-
admitted integer sample and time-grid boundary, while independently parsing
the exact StationXML unit and sensitivity. Compose both boundaries in one
public fixture bundle through the actual Rust production artifact and Python
evaluator. Selected.

### Option F — Put libmseed or ObsPy in the production path

Use an external decoder as a runtime fallback or sidecar so production and
reference share one implementation. This would reduce independence, add a
critical-path dependency and failure boundary, and violate the modular Rust
production direction without measured need. Rejected.

## Decision

Select Option E for a future, materially distinct C1 successor. The new
reference identity is
`qualified-decoder-admitted-sample-typed-reference/1`.

### 1. Raw decoder qualification remains an engineering invariant

1. A future registration enumerates every admitted raw profile by miniSEED
   version, encoding, byte order where applicable, record framing, sample-rate
   representation, timing-correction fields, and required quality extensions.
2. Each enumerated profile has project-authored public bytes with exact sample
   values and times. The production decoder, official EarthScope libmseed at an
   exact version/commit, and locked ObsPy or another separately accepted second
   decoder must agree under a frozen relation.
3. Accepted relations may distinguish exact common-field/sample agreement,
   mutual rejection, and deliberately project-stricter rejection. A reference
   crash is never an acceptance oracle.
4. The public gate includes malformed, resource-limit, timing, concatenation,
   packetization, and multi-frame cases relevant to the registered profiles.
5. A value-free private preflight may read only the headers and immutable
   identities necessary to classify exact records. Any unknown, ambiguous, or
   unqualified profile stops before full decode or amplitude access and yields
   `insufficient_evidence`; it cannot be substituted or added after outcomes.
6. Profile conformance is not universal miniSEED correctness and does not prove
   the exact private record's physical truth. That limitation remains visible
   in every report.

### 2. The downstream independent reference begins at admitted digital samples

7. The production artifact retains, for every admitted integer sample used by
   the comparison, its exact stream, interval, raw-record digest, source-sample
   index, decoded timestamp, timing basis/precision, metadata epoch, reset
   lineage, and deterministic position in the artifact.
8. Production may decode the private natural record exactly once. The Python
   scientific reference consumes the exported admitted integer samples and
   times; it does not decode the same private miniSEED again and does not treat
   production scalar or filtered values as expected output.
9. The reference independently parses the exact StationXML bytes and requires
   exact stream/epoch identity, input unit, `COUNTS` output unit, instrument-
   sensitivity value, frequency, and support state to match production
   provenance before calculation.
10. From the admitted integers it independently divides by the StationXML
    sensitivity, designs the frozen SciPy SOS from the declared band/rate,
    applies zero-state causal streaming per uninterrupted reset lineage, and
    recomputes all registered metrics.
11. Production coefficients, scalar values, filtered values, residuals, plots,
    or prior results cannot seed the independent calculation. They are read
    only after the reference values and topology are complete and hashed.
12. No integration, differentiation, unit coercion, cross-unit amplitude
    pooling, resampling, interpolation, fitted lag, timestamp relabeling,
    hidden delay, value-selected exclusion, or private-outcome correction is
    permitted.

### 3. One public composed fixture bundle is mandatory

13. Before successor registration or private access, a project-authored public
    fixture bundle must exercise the actual production Rust path and actual
    independent Python reader/metric in sequence.
14. The bundle includes at least one `M/S**2 → COUNTS` strong-motion-like
    vertical and one `M/S → COUNTS` broadband-like vertical, actual miniSEED and
    StationXML bytes, more than one record per stream, nonzero warmup,
    continuous packet boundaries, a true gap/reset, and a partial edge.
15. At least one stream uses the public 200-sample multi-frame big-endian
    miniSEED 2 Steim-2 profile. Another fixture may use a different registered
    version/encoding so the bundle cannot pass by special-casing one decoder.
16. Rust deterministically emits the exact test production artifact. Python
    validates its schema and hashes, independently parses the authored
    StationXML, recomputes scalar/filter outputs and final state, and obtains
    the frozen identity verdict.
17. Mutations must cover raw bytes, record/sample ownership, timestamps,
    profile identity, metadata epoch, units, sensitivity, state/reset lineage,
    artifact hashes/fields, coefficients, scalar/filter values, and metric
    pass/fail behavior. Every malformed or mismatched boundary fails closed.
18. Equivalent record packetization and station ordering produce the same
    scientific content and deterministic artifact under the frozen ordering
    rule. No provider bytes or private derivative enter the bundle.

### 4. A successor remains a new experiment, not an EXP-0013 correction

19. The public fixture implementation merges and passes the complete local gate
    before a new experiment is registered. The registration then freezes exact
    profiles, public hashes, natural corpus/stream roles, unit/band/state rules,
    metrics/tolerances, review classes, evidence caps, process counts, and
    nonreuse rules before any private access.
20. The successor uses distinct plan, production, evaluation, diagnostic, and
    review identities. It cannot open or reuse an EXP-0012/0013 plan,
    production artifact, result, diagnostic, plot, or outcome.
21. Reuse of an immutable raw development object, if later authorized, is not
    reuse of a derived experiment artifact. It must be expressly bound by exact
    object identity, rights, purpose, and a wholly fresh no-clobber execution;
    it remains development evidence already influenced by prior work, never an
    untouched protected holdout.
22. A public profile, composition, identity, unit, topology, or invariant
    failure kills or invalidates the attempt. An unqualified profile or missing
    natural/review evidence is `insufficient_evidence`. A sufficient
    preregistered numerical miss is `fail`.
23. C1 may pass only if the profile gate, public composed fixture, exact natural
    topology and sample floor, independent same-unit downstream comparison,
    and all frozen physical-review classes pass. It still does not select a
    detector or establish response removal, regional transfer, latency,
    warning, or operational capability.

## Consequences

### Positive

- Raw decoding remains independently challenged without allowing an unrelated
  decoder convention to own every downstream natural comparison.
- The scientific comparison isolates the typed scalar/filter representation
  using the exact digital observations production admitted.
- A single public fixture now has to prove the previously missing Rust-artifact
  to Python-evaluator composition.
- Unknown private encodings fail before amplitudes and cannot be added after a
  result is seen.
- No production architecture, timing, latency, or detector policy changes.

### Negative

- The natural-data reference no longer independently decodes every private raw
  sample; that assurance is compositional and limited to the exact public
  encoding profiles.
- The public bundle is larger than the current factorized fixtures and needs a
  deterministic cross-runtime artifact plus mutation coverage.
- The result can qualify only the exact typed units, streams, rates, metadata
  support, and encoding profiles registered by the successor.
- A profile addition requires public bytes and independent qualification before
  another private attempt.

### Unknown/residual risk

- It is unobserved which profiles a future value-free private preflight will
  encounter; an unknown profile may end the attempt before values.
- Independent StationXML parsing or the composed artifact reader may expose a
  new public contract defect before registration.
- Passing implementation equivalence does not establish that the selected
  passband or typed representation detects real arrivals well.
- The first development receipt is not protected evidence and cannot support a
  generalization or public-candidate claim.

## Validation and rollback

- Registered benchmark/gate: no new scientific experiment is authorized by
  this ADR alone. First implement and merge the public composed fixture bundle;
  then create one distinct preregistration and additive binding.
- Success criterion: exact profile differential cases, deterministic Rust
  production artifact, independent Python recomputation, all cross-boundary
  mutations, focused Rust/Python tests, Ruff, strict mypy, and
  `cargo xtask ci` pass on one exact public tree before registration.
- Failure/rollback trigger: an unchecked decoder profile, production scalar or
  filter output used as its own reference, missing independent StationXML
  parse, amplitude-dependent topology, hidden reset/time/unit conversion,
  reused private derived artifact, post-outcome profile/threshold/exclusion, or
  provider/private publication rejects the strategy. Roll back to terminal
  EXP-0013 with C1 failed.
- Compatibility plan: add only a test-fixture contract and future distinct
  experiment identities. Preserve every prior reader, report, artifact, and
  verdict. No released raw-capture, message, model, coefficient, or
  configuration format changes.

## Provenance

- `planning/08-detection-and-phase-picking-evidence-plan.md`;
- `planning/09-validation-datasets-and-corpus-plan.md`;
- `planning/10-independent-streaming-dsp-review-plan.md`;
- `planning/11-regional-statistical-power-and-latency-budget.md`;
- ADR-0035, ADR-0047, ADR-0048, ADR-0050, ADR-0075, and ADR-0076;
- terminal report
  `evidence/reports/2026-08-31-exp0013-typed-native-passband-evaluation.md`;
- public audit
  `evidence/reports/2026-08-31-exp0013-public-contract-audit.md` and machine
  companion;
- public audit commit `fff200d62ff61eaafacfdbed77165cddbcb85f6c`,
  merged through PR #156 at `820c3b857db166ffb13a079bbcf041dc2272e061`,
  tree `1b8defaf4c52ff2fa1ed9ddf3fff535fac72f51a`;
- EarthScope libmseed 3.5.4 at
  `d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8`, ObsPy 1.5.0, NumPy
  2.5.2, and SciPy 1.18.0;
- public project code remains `GPL-3.0-only`; external tools and data retain
  their own terms. No professional patent/FTO conclusion is claimed.
