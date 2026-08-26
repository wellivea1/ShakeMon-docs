# ADR-0054 — Version station processing timing without inventing delivery latency

- Status: accepted
- Date: 2026-08-25
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3 bounded engineering; SC-RA-07,
  SC-SP-01, planning 02 section 3, planning 03 lane C, planning 08 sections 3.1,
  8, and 11, planning 11 section 4; R5, R8, R12, R15
- Supersedes: none

## Context

The existing detector-input frame already retains separate UTC and process-
monotonic boundaries. Its versioned
`eew-core/detector-input-timing-breakdown/1` validator proves that:

```text
first component observation
→ preprocessing start
→ preprocessing completion
```

is monotonic, that the preprocessing duration agrees with its endpoints, and
that the disjoint preprocessing wait plus compute duration recomposes the
released arrival-to-frame duration.

The station product path currently discards that structure. Detection-candidate
schema 2 carries four optional `u64` fields. Its `observation_wait_nanos` is the
legacy arrival-to-frame duration, which already includes the interval copied to
`preprocessing_nanos`; summing them double-counts preprocessing. It leaves queue
time absent, measures adapter compute only after the candidate object is built,
and stamps candidate creation with frame-preprocessing completion rather than
completion of detector and refinement work. Phase-pick schema 2 carries only a
sample-grid-derived refinement wait and no processing timeline.

The downstream boundary is different. The local protocol's `generated_utc` is
the deterministic replay clock in the current backend. It is not an observed
host publication instant. The console retains a client-local `Instant` for
staleness/animation, but there is no backend publication boundary, monitored
cross-process clock relation, signed external message, or external delivery
path. Subtracting the existing fields would fabricate the `L_publish` or
`L_delivery` terms defined by planning document 02.

SC-RA-07 remains partial specifically because complete observation-wait,
compute, publication, and delivery boundary types do not exist. The next
bounded engineering slice must fix the type and compatibility boundary without
claiming that unavailable live stages were measured.

## Decision drivers

- Scientific effect: preserve the causal sample and pick times while separating
  observation accumulation from compute; do not tune a detector or reinterpret
  the failed Gate-A evidence.
- Critical-path latency: make every currently measured interval disjoint and
  recomposable so later latency budgets cannot double-count work.
- Reliability/failure containment: reject backward, discontinuous, mismatched,
  overflowing, or partially populated timelines before publication.
- Determinism/replay: keep process-monotonic arithmetic inside one producer
  timeline; retain UTC only as separately typed boundary evidence.
- Licensing/data/patent/FTO: use project-authored types and synthetic fixtures;
  no provider, model, coefficient, or external-data boundary changes.
- Security/privacy: add bounded scalar metadata only; no waveform, location,
  provider payload, path, or credential enters a product.
- Operational cost and staffing: extend the current modular-monolith record and
  client paths; do not introduce telemetry infrastructure or a broker.
- Migration/compatibility: retain immutable schema-1 and schema-2 readers and
  require an explicit schema-3 writer/reader contract.

## Options considered

### Option A — Reinterpret the existing four scalar fields

Rename or silently redefine `observation_wait_nanos` as observation-only time,
continue copying preprocessing and detector numbers beside it, and infer the
missing boundaries in consumers.

Rejected. Released schema 1/2 payloads would change meaning without changing
identity. Old fields can be nested, consumers can double-count them, and no
scalar proves which monotonic endpoints were subtracted.

### Option B — Add a versioned disjoint station-processing timeline and explicit downstream unavailability

Add shared timing types to `eew-products`, make detection-candidate and phase-
pick schema 3 require them, populate them from the existing validated frame
breakdown plus the station adapter's injected clock, and retain schema-1/2
readers. Add a client-local, versioned transit observation that distinguishes
the message's existing generated UTC value, the client validation/receipt UTC
boundary, an unavailable backend-publication boundary, and an unavailable one-
way duration.

Selected. This records everything currently knowable and makes the absent
stages explicit without changing the local wire protocol or pretending replay
time is publication time.

### Option C — Introduce protocol version 3 and report end-to-end delivery now

Add host timestamps to every snapshot/delta and subtract them at the console.

Rejected for this slice. A protocol version cannot create the missing external
publisher, and unmonitored cross-process UTC subtraction is not a one-way
measurement. A future protocol revision remains appropriate after backend
publication is instrumented and the clock-quality/uncertainty contract is
registered.

## Decision

### Station-processing timeline

`eew-products` will own one versioned `StationProcessingTiming` contract. It
contains separately typed UTC boundary timestamps and five process-monotonic
intervals:

1. first component observation to preprocessing start;
2. preprocessing start to preprocessing completion;
3. preprocessing completion to station-adapter start;
4. station-adapter start to completed candidate/pick production; and
5. first component observation to completed product production.

Every interval retains start, completion, and `DurationNanos`. Validation
requires forward order, exact duration/end-point agreement, contiguous adjacent
boundaries, and exact recomposition of the total. No API subtracts UTC from
monotonic time. The contract states that monotonic endpoints are comparable
only inside the producing process timeline.

Pick refinement observation wait remains separately identified as a sample-
grid-derived duration. It is not detector compute and carries no invented
monotonic start. Schema-3 validation binds the retained legacy scalar fields to
the exact new intervals so a producer cannot publish contradictory old and new
views. Schema-1 and schema-2 readers preserve their old meaning and do not
require the new fields.

The station adapter will obtain its completion clock only after pending
refinement and product construction complete. Candidate and pick creation UTC
and monotonic boundaries therefore name the completed station-product call,
not the earlier preprocessing boundary. A backward or inconsistent input/frame
clock fails before a product is published.

### Publication and delivery boundary

The current local protocol stays at version 2. A new versioned client-local
`MessageTransitTiming` record will preserve:

- the exact message identity and its existing generated UTC value;
- the client UTC instant after the message validates;
- client clock quality and uncertainty state;
- backend-publication boundary availability; and
- one-way delivery-duration availability.

For the existing archive/demo path, backend publication and one-way delivery
are explicitly unavailable. The console must not subtract replay-generated UTC
from host receipt UTC, must not turn its `Instant`-based staleness timer into a
cross-process duration, and must not display a latency number. The sidecar is
bounded view/diagnostic state, not a scientific product or canonical ledger
field.

A future measured state requires a separately versioned backend publication
boundary, a stated clock relation/quality/uncertainty source, and the relevant
captured, modeled, or prospective evidence class. External signed publication
and device render/audio remain later iterations.

### Claim and scope boundary

This is class-5/6 engineering evidence. It changes no detector, threshold,
refiner, corpus, production DSP coefficient, scientific gate, association,
event, source, warning, or operational state. Offline elapsed time and client-
local framing observations remain ineligible for a live latency or warning-time
claim.

## Consequences

### Positive

- Current products can no longer double-count preprocessing when composing
  observation and compute time.
- Candidate/pick creation timestamps name the completed producer boundary.
- Queue/handoff and adapter compute become measured, typed, and independently
  testable even when their duration is zero.
- Published schema identities expose the compatibility change, while readers
  for versions 1 and 2 remain available.
- The client records why delivery is unavailable instead of displaying zero or
  subtracting unrelated clocks.

### Negative

- Current payloads repeat legacy scalar views beside the authoritative schema-3
  timeline until old readers can be retired under a later compatibility policy.
- Every producer/test fixture must populate a larger record.
- No delivery-performance number results from this work.

### Unknown/residual risk

- Real queues, worker pools, live publication, and client/device boundaries may
  require additional intervals and a future schema version.
- Host clock quality and uncertainty are not yet monitored.
- A full protected latency budget remains impossible while C1 is failed and the
  downstream scientific/product stages do not exist.

## Validation and rollback

- Registered benchmark/gate: SC-RA-07 engineering invariant; class-5 synthetic
  and class-6 component evidence only.
- Success criterion: interval constructor/reader faults cover reverse clocks,
  gaps/overlaps, duration mismatch, total mismatch, missing current timing, and
  legacy/new disagreement; station integration proves exact recomposition and
  completed creation boundaries; version-1/2 payloads remain readable; the
  client retains explicit publication/delivery unavailability; the complete
  local quality gate passes.
- Failure/rollback trigger: a product accepts mixed clock domains, double-counts
  intervals, changes a released payload's meaning, reports a delivery duration
  without its boundary/clock evidence, loses an old reader, or alters scientific
  output.
- Compatibility plan: stop schema-3 writing, retain schema-1/2 readers and all
  immutable fixtures, correct under a new additive schema, and never rewrite
  stored products or ledgers in place.

## Provenance

- `internal/planning/02-evaluation-goals.md`, section 3
- `internal/planning/03-iterative-build-plan.md`, section 5 lane C
- `internal/planning/08-detection-and-phase-picking-evidence-plan.md`
- `internal/planning/09-validation-datasets-and-corpus-plan.md`
- `internal/planning/10-independent-streaming-dsp-review-plan.md`
- `internal/planning/11-regional-statistical-power-and-latency-budget.md`
- ADR-0001 UTC/monotonic type and injected-clock boundary
- ADR-0028 canonical replay clock separation
- ADR-0044 detector-implementation claim boundary
- Public `eew-core/detector-input-timing-breakdown/1` implementation

No provider data, external implementation code, model, scientific coefficient,
or protected outcome is used by this decision.

## Implementation evidence

- Public implementation commit:
  `d709c264d928fcdc5d1498ca705c78512c19f12d`
- Public merge commit / PR: PR #107,
  `5a4b5e87a11093859c5006d605511e3fd2e79fbf`
- Exact public tree: `e05106d2c181716bcdc81560c79b46d4bc3880a6`
- Complete local aggregate gate: pass; 1,416 Rust tests, 241 locked Python
  tests, and 28,107 deterministic offline fuzz-smoke cases, plus formatting,
  all-target checks, strict Clippy, doctests, rustdoc, dependency policy,
  EarthScope libmseed differential verification, bundled-context verification,
  typos, actionlint, and Taplo.
- Hosted run 32922335453: infrastructure unavailable. All 12 jobs contain zero
  steps and the account billing/spending-limit annotation; no hosted repository
  code executed.
- Engineering verdict: `pass` at evidence classes 5 and 6. SC-RA-07 remains
  `partial` because instrumented backend publication, monitored cross-process
  clocks, external delivery, and device render/audio boundaries remain absent.

The implementation preserves the decision's claim boundary: no detector,
threshold, corpus, coefficient, scientific verdict, performance claim, or
warning capability changed.
