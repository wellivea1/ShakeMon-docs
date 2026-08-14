# ADR-0006 — Gate registry and metric-freeze lifecycle

- Status: accepted
- Date: 2026-08-12
- Decision owners: project maintainers (unassigned)
- Related iteration/gates/risks: Iteration 0 gate registry; all DP/PK/AS/LO/MG/GM/WT gates; R7, R8, R9, R11, R12, R14
- Supersedes: none

## Context

The canonical evaluation plan contains 73 provisional gate rows across data
plane, picking, association, location, magnitude, ground motion, and warning
time. It also requires targets, slices, corpora, evidence classes, workflows,
hardware, artifact hashes, verdict logic, and result/report schemas to be frozen
before protected outcomes are opened. Those rows are currently prose tables,
not an immutable machine inventory or an executable registration.

No scientific component, protected corpus, locked holdout, candidate lineage,
reference hardware, region package, model, coefficient set, or scientific result
exists. Turning provisional rows into apparently active or passing gates would
misstate project readiness.

The plan says every metric must declare one of E, R, C, or S, but three rows use
mixed labels: `AS-7` is `E/R`, while `MG-5` and `MG-6` are `S/R`. Selecting one
class or silently duplicating those gates would override the canonical plan.

## Decision drivers

- Scientific effect: protected outcomes must not influence thresholds, slices,
  exclusions, baselines, or verdict logic.
- Reliability and claim control: every result must be attributable to the exact
  frozen registration and old lineages must remain auditable.
- Determinism: the inventory and later registrations/results need strict,
  versioned, deterministic machine representations.
- Security: protected corpus access, unblinding, and result publication require
  auditable roles and access events; no secret, protected outcome, or data path
  belongs in the inventory.
- Compatibility: current canonical gate IDs and text must be preserved until an
  accepted decision changes them.
- Scope: this Iteration 0 milestone inventories and validates gate contracts; it
  does not implement or score scientific stages.

## Options considered

### Option A — Treat the Markdown tables as the executable registry

Rejected. Table text is the canonical source, but it does not provide immutable
registration lineage, complete freeze fields, strict validation, or a result
binding. A general documentation checker would not solve those requirements and
is outside the repository's accepted documentation policy.

### Option B — Freeze all 73 gates now with placeholder values

Rejected. Placeholder corpora, slices, hardware, owners, commands, or hashes
would create false evidence of readiness. Most thresholds are explicitly
provisional, several need region/baseline evidence, and no protected corpus is
available.

### Option C — Version a complete provisional inventory and a strict lifecycle

Selected. Preserve every current row in a strict source inventory, generate an
immutable expanded registry, expose every missing freeze field, and define
registration/result schemas and change control. Do not permit a result or pass
claim from the provisional inventory.

## Decision

### Inventory boundary

`internal/gates/gate-registry-v1.toml` is a strict private inventory of all 73
current table rows. It records the source gate ID, exact class token represented
as one or more class codes, metric definition, provisional target, and source
section. It carries the canonical-LF SHA-256 of
`internal/planning/02-evaluation-goals.md`.

`cargo xtask gates` validates the schema, source hash, complete expected ID set,
class codes, mixed-class explanations, identifiers, non-empty text, uniqueness,
and output scope. It expands common lifecycle policy into deterministic schema
`eew.gate-registry/1` and refuses to replace an existing report. The command is
an intentional evidence generator, not a general Markdown/link checker and not
part of ordinary CI.

Every current entry has:

- freeze state `provisional_unfrozen`;
- owner `unassigned`;
- no registration path, execution workflow, result, verdict, or protected
  outcome access;
- registration schema `eew.gate-registration/1`;
- result schema `eew.gate-result/1`;
- the class-specific provisional verdict policy;
- a rule that slices/exclusions/thresholds must freeze before protected access;
- a rule that post-access changes create a new lineage and preserve the old one.

### Mixed-class discrepancy

The registry preserves `AS-7` as classes `[E, R]` and `MG-5`/`MG-6` as classes
`[S, R]`, with `classification_unresolved`. They cannot transition to `frozen`
or accept results. A future canonical edit or ADR must either assign one class
or create separately identified gates with distinct scope and verdict logic.

### Lifecycle

The permitted states are:

```text
provisional_unfrozen
-> registered_unfrozen
-> frozen
-> executed
-> reported
-> superseded (when replaced, never deleted)
```

A freeze package must exist in committed history before any protected outcome
access. It binds the metric, threshold, corpus/version, registered slices,
exclusions, evidence/replay class, command/workflow, hardware/profile,
configuration/model/coefficient/build hashes, baseline, statistical unit and
interval method, verdict logic, owner/reviewers, result schema, report path, and
lineage ID. The package hash is the registration identity.

Access logs record actor/role, UTC time, reason, registration hash, corpus split,
and operation. UTC records the cross-system boundary; monotonic time is used for
durations inside an executing process. Outcome access before freeze invalidates
untouched-holdout status and must be recorded.

### Verdict rules

- E: pass/fail once the component exists; `insufficient_evidence` only when the
  required fixture itself is unavailable and the blocker is recorded.
- R: pass/fail/insufficient evidence with the frozen slices, correct uncertainty,
  and conservative registered bound.
- C: pass only with the registered prospective exposure, independent scientific
  and operational review, and required operations evidence.
- S: always `sentinel_only`; report every observation and never convert sparse
  evidence into a pass.
- Mixed: no verdict until classification is resolved in a new lineage.

`not_run` is an execution status, not a gate verdict. Failed or adverse
registered slices cannot be omitted from a valid report.

### Change control

Before protected access, a registration may be superseded by a reviewed new
version. After any protected access, changing a threshold, metric, slice,
exclusion, corpus, baseline, statistical method, or verdict rule requires a new
lineage and an ADR explaining the evidence and consequences. The old
registration, access log, and result remain immutable. Repeated holdout access is
itself lineage evidence and cannot be erased.

## Consequences

### Positive

- Every current gate is discoverable and machine validated without claiming it
  is ready or passed.
- Missing owners, data, hardware, workflows, and hashes remain visible rather
  than becoming placeholders.
- Class-specific verdict semantics and protected-slice timing are uniform.
- Future registration tools can consume one stable contract without parsing
  planning Markdown.
- The mixed-class contradiction is preserved and blocks misuse.

### Negative

- All 73 entries remain provisional; the registry does not close a scientific or
  public-candidate gate.
- Canonical evaluation-plan changes require a reviewed registry/source-hash
  update and a new immutable report.
- A future execution tool must validate full registration and result instances;
  this milestone does not prebuild the benchmark engine.

### Unknown/residual risk

- Owners and independent reviewers are unassigned.
- Protected corpus storage, identity/access management, audit-log retention, and
  unblinding authority are not selected.
- Region-specific thresholds, providers, reference hardware, models,
  coefficients, and baselines are absent.
- Statistical implementations and result-schema conformance need tests when the
  first executable gate is authorized.
- Project licensing and publication remain blocked independently.

## Validation and rollback

- Success: the generator accounts for exactly DP-1..16, PK-1..8, AS-1..11,
  LO-1..10, MG-1..11, GM-1..10, and WT-1..7; emits deterministic output; rejects
  missing/duplicate/invalid/mixed-unexplained entries, source-hash drift,
  overwrite, and out-of-scope output; repository and clean-export gates pass.
- Failure trigger: any gate is omitted, text/class changes silently, a mixed gate
  is treated as frozen, a result is accepted without a frozen registration, or
  protected access occurs without an audit record.
- Rollback: retain this inventory/report, disable the generator command if it is
  defective, and supersede with a corrected schema/ADR. Never rewrite a frozen
  registration or result.

## Provenance

- [`../planning/02-evaluation-goals.md`](../planning/02-evaluation-goals.md),
  especially Sections 1, 13.4, and 15 through 18
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md),
  Iteration 0 gate-registry deliverable
- [`0004-initial-users-operator-and-release-boundary.md`](0004-initial-users-operator-and-release-boundary.md),
  R0 user/operator and claim boundary
- [`0005-r0-workload-and-deployment-envelope.md`](0005-r0-workload-and-deployment-envelope.md),
  active workload/deployment evidence boundary
- Canonical source SHA-256 after CRLF-to-LF normalization:
  `02f844e76f37fd1412c0a80d3b5baa8e2a330cd38f054d6b4cee26a9ea146bad`

No protected outcome, provider contact, waveform, model, coefficient, benchmark
result, external method implementation, or new licensing decision is introduced
by this ADR.
