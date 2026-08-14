# ADR-0029 — Automated seismic analysis and interpretation precede any user interface

- Status: accepted
- Date: 2026-08-14
- Decision owners: maintainer (`wellivea1`)
- Related iteration/gates/risks: build order for items 3–10 of the active goal
  prompt; `SC-UI-01` through `SC-UI-07`; `SC-SP-01` through `SC-SP-19`;
  `SC-RS-01`
- Supersedes: the deferred-and-undecided UI ordering left open by the 2026-08-14
  goal prompt as first drafted

## Context

The project's stated objective is a robust seismic monitoring program **and**
visualization system. The inherited thirteen-phase roadmap placed all user
interface work at Phase L, twelfth of thirteen, behind the complete scientific
chain.

The 2026-08-14 goal prompt, as first drafted, questioned that ordering. It
argued that a monitoring surface — live waveform display, station and channel
health, data age, gap and sequence state — depends only on ingestion and
normalization, needs no detector or associator or magnitude estimator, and could
therefore land immediately after normalization while making later stages easier
to debug and demonstrate. It instructed the implementation agent to raise the
question with the maintainer and record the answer.

The maintainer has now decided, and decided against that argument. A decision is
required now because the replay milestone is closing and normalization is the
next item; without a recorded decision the question would be re-litigated at the
exact moment it becomes actionable.

## Decision drivers

- **Scientific effect:** an interface built before the analysis chain has
  nothing to display except raw signal, and risks freezing presentation choices
  before the products they present are defined.
- **Critical-path latency:** none. UI work is off the real-time path either way.
- **Reliability/failure containment:** an early UI adds a consumer that later
  scientific refactors must not break, raising the cost of every subsequent
  change.
- **Determinism/replay:** unaffected; replay already exists independently.
- **Licensing/data/patent/FTO:** unaffected.
- **Security/privacy:** deferring the client also defers its privacy surface
  (saved locations, consent, retention), which is preferable while the threat
  model is still R0/R1.
- **Operational cost and staffing:** a single implementation path; effort spent
  on presentation is effort not spent on interpretation.
- **Migration/compatibility:** building the client last lets it consume the
  finished versioned product schemas rather than tracking them as they churn.

## Options considered

### Option A — Monitoring surface after normalization, alerting UI last

Pull waveform and health visualization to position 3, immediately after
normalization and station health. Keep the alerting client at position 10.

Advantages: earlier visible progress; easier manual debugging of ingestion and
normalization; earlier demonstration artifact.

Disadvantages: introduces a presentation consumer before any product schema is
stable; creates a maintenance burden across every subsequent scientific
milestone; risks the surface becoming the de facto product while interpretation
lags; splits UI work across two widely separated phases.

Failure mode: the project acquires a demo that looks like a monitoring system
while containing no seismic interpretation — a presentation-layer restatement of
the same imbalance the 2026-08-14 review identified in the audit tooling.

### Option B — Complete the analysis and interpretation chain first

Require detection and picking, association, location, magnitude, and ground
motion and intensity to exist, be tested, and be scored against registered
metrics before any interface work begins.

Advantages: the client consumes finished, versioned products; no presentation
consumer constrains scientific refactoring; effort concentrates on the part of
the objective that is actually hard; the eventual UI is built once.

Disadvantages: no visual artifact for an extended period; debugging of
normalization and detection relies on structured records, tests, and offline
research plots rather than an interactive view.

Failure mode: structured observability proves insufficient for diagnosing a
scientific defect, forcing ad-hoc tooling. Mitigated by `SC-RS-01` instrumentation
and by permitting offline research plots under `internal/`.

## Decision

**Option B.** Automated seismic analysis and interpretation — explicitly
including intensity and magnitude estimation — must be developed before any user
interface is built.

Items 3 through 7 of the active goal prompt (detection and picking; association
and event identity; location and uncertainty; magnitude and large events; ground
motion and intensity) must all exist, be tested, and be scored against their
registered metrics before work starts on item 10, the desktop client and
visualization.

Scope of the prohibition: no waveform viewer, station map, health dashboard,
debug UI, or rendering dependency ahead of item 10. No visualization introduced
as a side effect of another milestone.

Explicitly permitted and in fact required: versioned structured observability —
health, data age, queue depth, per-stream continuity, gap and sequence state —
emitted throughout under `SC-RS-01`. Emitting the data is required; drawing it is
deferred. Offline diagnostic plots produced during scientific evaluation remain
research artifacts under `internal/` and do not migrate into the client.

## Consequences

### Positive

- The client is built once, against stable versioned product schemas.
- Scientific refactoring stays unconstrained by a presentation consumer.
- Effort concentrates on interpretation, which is the objective's hard half.
- The privacy surface of a client is deferred while the threat model matures.

### Negative

- No interactive visual artifact until late in the program.
- Diagnosis of normalization and detection defects relies on structured records,
  tests, and offline plots.
- Demonstrating progress to any non-technical audience is harder.

### Unknown/residual risk

- Whether structured observability is sufficient for diagnosing scientific
  defects at scale is unproven. If it demonstrably is not, that is new
  contradictory evidence and grounds for a superseding ADR — not grounds for
  building a UI incrementally without one.

## Validation and rollback

- Registered benchmark/gate: none. This is an ordering decision, not a measured
  claim.
- Success criterion: items 3–7 reach implemented state with registered scientific
  metrics before any `SC-UI-*` row leaves `not_implemented`.
- Failure/rollback trigger: a demonstrated inability to diagnose a scientific
  defect through structured records, tests, and offline research plots. Requires
  a superseding ADR citing the specific defect and the specific missing view.
- Compatibility plan: not applicable; no interface exists to migrate.

## Provenance

Maintainer instruction of 2026-08-14, given in response to the ordering question
raised in §7 of the 2026-08-14 goal prompt. No external standard, provider term,
or third-party material informs this decision.
