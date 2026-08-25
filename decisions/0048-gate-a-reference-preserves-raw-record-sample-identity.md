# ADR-0048 — Gate-A reference preserves raw-record sample identity across decoder coalescing

- Status: accepted
- Date: 2026-08-25
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, ADR-0036,
  ADR-0038, ADR-0039, ADR-0041, ADR-0047, EXP-0008, EXP-0009,
  SC-RA-07, SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: ADR-0047 only for a future successor reference lineage. EXP-0009
  and its completed result remain immutable; no production timing, DSP, or
  capture decision is superseded.

## Context

EXP-0009 completed under its frozen semantic-window reference convention. All
six response grids passed, but all 346,800 candidate targets had the same
`reference - production` residual of -93,000 ns against a 2,001 ns allowance.
No natural comparison or required physical-review class was admissible, so
EXP-0009 and C1 closed at `insufficient_evidence`. That result is valid and no
same-lineage retry is authorized.

The exact residual motivated a value-free public investigation. The project
fixture
`tests/fixtures/miniseed-differential/v1/records/v2-int32-little-corrected.mseed`
is already independently checked against EarthScope libmseed 3.5.4. From that
fixture, an in-memory two-record case was constructed before any new private
access:

| Field | Record A | Record B |
| --- | ---: | ---: |
| raw-record SHA-256 | `446dccf6d4808e9459b863971508a511313d28c047d50c8c78c0cba5871d7c8f` | `79b07ea78e6c48f290b15053e552c878b500cb0c71a342ee56318f8563a3cb15` |
| independently decoded start, Unix ns | 1786669323400000000 | 1786669323460093000 |
| samples / rate | 6 / 100 Hz | 6 / 100 Hz |
| timing basis / quantum | fixed header / 100,000 ns | Blockette 1001 / 1,000 ns |
| residual from A's expected next sample | — | +93,000 ns |

The 93,000 ns boundary is inside the unchanged 101,001 ns allowance for those
two precision classes. ObsPy 1.5.0 with its default `details=False` reads either
the header-only or fully decoded concatenation as one
12-sample trace beginning at record A's time. The record-B boundary time is no
longer represented by that trace header. This is deterministic library
coalescing, not an amplitude-dependent result. ObsPy's miniSEED source likewise
permits adjacent same-ID traces to merge unless the positive separation exceeds
0.1 sample. The miniSEED definition states that Blockette 1001's microsecond
offset is included in record start time; one-record ObsPy and project decodes
both apply it. `details=True` splits this particular fixed-header/Blockette-1001
quality transition, but that option does not supply a durable raw-record/sample
identity and cannot cover equal-quality coalescing generally.

The EXP-0009 evaluator walked whole objects through `obspy.read` and treated
each returned trace start as the timestamp origin for every sample in that
coalesced segment. Removing the later value-dependent `Stream.merge` cleanup
was necessary, but it could not restore record-boundary metadata already folded
into the low-level trace. The evaluator therefore compared a production sample
owned by one raw record with a time extrapolated from a different record's
trace anchor.

Production already retains the stronger immutable identity needed to avoid
that loss:

- a verified archive record's `capture_record_id` is the SHA-256 of its exact
  raw miniSEED bytes;
- every `ComponentSliceTimingObservation` retains that ID, its first source
  sample index, its first semantic-window sample index, count, decoded timing,
  precision, residual, and alignment; and
- a target native sample has exactly one source-record/sample owner or is
  already typed unavailable.

A new reference decision is required before another private scientific attempt.

## Decision drivers

- Scientific effect: compare the independently decoded value of the exact raw
  observation production consumed, without using a coalesced trace header as a
  substitute record identity.
- Critical-path latency: change only the offline reference/export evidence
  contract; add no production wait, lookahead, interpolation, or delay.
- Reliability/failure containment: missing, duplicated, malformed,
  discontinuous, overlapping, or owner-disagreeing records remain typed and
  cannot shrink a denominator silently.
- Determinism/replay: build the entire identity and topology plan from immutable
  bytes and headers before decoded amplitudes are made available.
- Licensing/data/patent/FTO: reuse only the exact already authorized
  development objects after a new binding; add no data source, runtime
  dependency, model, coefficient, redistribution permission, or patent claim.
- Security/privacy: raw provider bytes, paths, values, and reconstructive
  derivatives remain outside Git; only project-authored public fixtures and
  non-reconstructive aggregate evidence may be committed.
- Operational cost and staffing: extend the existing Rust exporter and pinned
  ObsPy/SciPy offline comparator instead of adding a production sidecar or
  second scientific path.
- Migration/compatibility: assign new unreleased schemas and identities and
  retain every EXP-0008/0009 reader, artifact, report, and verdict unchanged.

## Options considered

### Option A — Stop at EXP-0009

Retain C1 as `insufficient_evidence`. This is the rollback state and remains
honest, but the public counterexample shows a bounded value-independent way to
test the exact raw observations. Not selected while that engineering path is
available.

### Option B — Widen the EXP-0009 allowance or subtract 93 microseconds

Changing 2,001 ns after observing -93,000 ns, or applying a constant correction,
would be outcome-selected threshold weakening or timestamp relabeling. It would
also leave the coalesced trace unable to say which raw record supplied a sample.
Rejected.

### Option C — Decode and process every transport record independently

This preserves record headers but resets response/filter/resampling state at
every packet boundary. Equivalent packetization would change the scientific
result, contradicting Gate A's packetization invariant. Rejected.

### Option D — Preserve record identity while processing explicit continuous segments

Walk exact raw records, hash and header-decode each record independently, build
value-free continuous-segment topology from record order, counts, rates,
precision-bounded boundary residuals, gaps, overlaps, and duplicates, then
decode amplitudes and process each admitted segment once. Pair a production
target only with its exact raw-record SHA-256 and source sample index. Selected.

### Option E — Change production timestamps or add a common-grid interpolator

The public counterexample identifies reference metadata loss, not a production
timestamp defect. Relabeling production or adding fractional interpolation
would change the consumed representation, signal, delay, and edge contract.
Rejected for this lineage.

## Decision

Select Option D for a new EXP-0010 development-only lineage.

### 1. Exact target and reference identity

1. The reference-alignment identity is
   `raw-record-content-sample-projection/1`.
2. For output index `j`, the only native semantic index is `2*j` in the same
   FDSN stream, registered interval, and one-second production window.
3. The production timing slices must identify exactly one owner. Its immutable
   key is `(interval_id, fdsn, capture_record_id, source_sample_index)`, where
   `source_sample_index = source_first_index + native_index -
   window_first_index`.
4. The independent reference walks the exact object record by record before
   amplitude access, computes SHA-256 over every complete record, and decodes
   each header separately. A candidate exists only when the same interval,
   FDSN, raw-record hash, and source index occur exactly once.
5. Zero candidates are unavailable; multiple candidates or reuse by more than
   one target are ambiguous. Timestamp distance and waveform agreement never
   choose between them.

### 2. Record timing and topology

6. The reference independently validates record length, FDSN identity, rate,
   sample count, corrected start time, expected next time, and whether
   miniSEED 2 Blockette 1001 supplies the one-microsecond precision class.
7. It recomputes the selected source sample's timestamp from that exact record
   start and source index. The timestamp and precision must reproduce the
   exported owner observation and its ADR-0036 arithmetic exactly.
8. The signed `independent record sample - production output` residual remains
   explicit and must equal the owner residual, stay within selected quantum
   plus observed quantum plus one nanosecond, and remain strictly below half a
   native sample period.
9. A whole-object or coalesced-trace start time is never a source-sample
   identity or residual origin.
10. Consecutive records enter one reference processing segment only when exact
    FDSN/rate/encoding policy permits it and their boundary residual is within
    the two declared timestamp quanta plus one nanosecond and below half a
    period. Larger gaps, overlaps, duplicate identities, rate changes, or
    malformed chains split or refuse the affected topology explicitly.
11. The identity-to-segment-index table is complete and hashed before any full
    record decode or amplitude array is exposed. Full decode must reproduce the
    header-only topology byte for byte.

### 3. Signal behavior

12. Each admitted uninterrupted reference segment is processed once through
    the unchanged ObsPy response removal, SciPy high/low causal filters,
    production-declared residual-delay correction, 65-tap anti-alias filter,
    exact 2:1 semantic decimation, orientation, and frozen edge rule.
13. Transport record boundaries do not reset the reference signal state.
14. No fitted lag, nearest timestamp, interpolation, fractional grid shift,
    timestamp relabeling, hidden residual, value-selected exclusion, or added
    signal delay is permitted.
15. Production waveform admission, component assembly, response correction,
    filtering, resampling, orientation, validity, thresholds, corpus, intervals,
    floors, review classes, and claim limits remain unchanged.

### 4. Public cross-language entry gate

16. Before any private access, one project-authored public end-to-end fixture
    must run the actual Rust exporter and the actual Python evaluator. It must
    cover at least two stations, two intervals, three components per station,
    different station/interval phases, nonzero warm-up, interval-boundary
    overlap, the exact +93,000 ns coalescing counterexample, and explicit
    gap/duplicate/owner faults.
17. The fixture retains exact Rust JSON, expected record/sample owners,
    header-only/full-decode topology equality, complete Python aggregate output,
    deterministic hashes, packetization/permutation behavior, and amplitude-
    mutation plan invariance. It contains no provider data.
18. Focused Rust/Python tests, Ruff, strict mypy, and the complete local
    repository gate must pass at one exact public tree. The implementation then
    merges before an additive internal source/lock/package/command binding.

### 5. Scientific execution and verdict

19. A bound attempt uses a wholly fresh verified-empty no-clobber parent, one
    exporter invocation, one evaluator invocation, disabled network, bounded
    outputs, and no partial inspection. No EXP-0008/0009 sealed artifact is
    reused or reopened.
20. Every candidate target must map exactly once. A contract violation makes
    the attempt invalid; missing/ambiguous/owner/timing/topology/review evidence
    is `insufficient_evidence`; sufficient mapped numerical failure is `fail`.
21. C1 can pass only when all public invariants, all six fresh response grids,
    all channel/canonical natural limits, and every frozen physical-review
    class pass. A C1 pass still does not select a detector or establish warning,
    live-latency, or operational capability.

## Consequences

### Positive

- The comparator tests the exact raw observation production consumed.
- Library trace coalescing can no longer erase the identity or timing quantum
  used for a sample-level comparison.
- Signal processing remains continuous across transport packet boundaries.
- Mapping remains value-independent, deterministic, and auditable.

### Negative

- The offline reference gains a bounded miniSEED 2 record walker and explicit
  identity-to-segment topology.
- The public entry fixture is larger and slower than isolated unit tests.
- This exact stream-class decision does not by itself generalize to miniSEED 3,
  another rate, or another provider recordization profile.

### Unknown/residual risk

- The new mapping has not yet been executed on the private development corpus.
- Independently reconstructed segment topology may expose a real owner,
  overlap, gap, or precision disagreement and correctly remain insufficient.
- Passing values would cover only the exact GSC strong-motion and PASC
  broadband development classes, not detector performance, a protected set,
  physical clock truth, or live packetization.

## Validation and rollback

- Registered benchmark/gate:
  `evidence/experiments/EXP-0010-raw-record-sample-reference.md` and its machine
  registration.
- Success criterion: the complete public cross-language fixture and all local
  gates pass before an exact binding; the later scientific verdict follows only
  the frozen EXP-0010 rules.
- Failure/rollback trigger: coalesced trace time used as sample identity,
  per-record signal reset, owner/hash/source-index disagreement, hidden gap or
  residual, value-dependent topology, changed production science/thresholds,
  old-artifact reuse, unbounded output, or private-data publication.
- Compatibility plan: add new schemas/readers only. Preserve all EXP-0008/0009
  artifacts, registrations, reports, and code identities in history; retain C1
  as `insufficient_evidence` if EXP-0010 cannot proceed.

## Provenance

- FDSN miniSEED Blockette 1001 definition:
  <https://docs.fdsn.org/projects/miniseed3/en/latest/appendix.html#blockette-1001-data-extension>;
- ObsPy miniSEED source and merge predicate:
  <https://github.com/obspy/obspy/blob/1.5.0/obspy/io/mseed/core.py>;
- EarthScope libmseed: <https://github.com/EarthScope/libmseed>;
- public base fixture SHA-256
  `79a1d6f7d6ce26e682f135009f6a48663923c0c232bd35f65057cf188a1621b9`;
- `evidence/reports/2026-08-25-public-miniseed-record-coalescing-counterexample.{md,json}`;
- public main `cf37a1df5f55a22473aa1a5d52aec181ed0141c0`, tree
  `65dbe28d650d688647d6a69a2c720951fab55ea4`;
- ObsPy 1.5.0, NumPy 2.5.2, and SciPy 1.18.0 from the locked reference
  environment;
- ADR-0036, ADR-0038, ADR-0039, ADR-0041, and ADR-0047;
- `evidence/reports/2026-08-25-exp0009-stage-2-evaluation.{md,json}`.
