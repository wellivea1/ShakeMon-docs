# ADR-0081 — Proportionate development and bounded task completion

- Status: accepted by current maintainer direction
- Date: 2026-09-05
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3; development throughput; Gate A/B;
  raw acquisition; task versus release completion
- Supersedes: blanket development-workflow requirements identified below.
  Scientific thresholds, frozen outcomes, runtime formats, and public-use gates
  are not superseded.

## Context

The maintainer requested a documentation/plan refactor because development
churn is exhausting usage without completing usable capabilities.

Inspection found approximately 50,000 words in mandatory orientation, a
3,307-line completion matrix, and a 697-line STATUS before the review note.
ADR-0016 required a successor after a public documentation response supplied a
language cookie. The first bounded RT0 run accumulated independent commissioning
and host/control-artifact prerequisites. EXP-0017 reached metric computation,
then closed with insufficient evidence after diagnostics exceeded an artifact
cap; its disposition required a distinct scientific strategy.

These are document/code-inspection findings, evidence class 7. They establish
workflow overhead, not measured model-usage savings or scientific improvement.

## Decision drivers

- Scientific effect: retain rigorous consumed-input correctness, continuous
  evaluation, protected selection, uncertainty and negative results.
- Critical-path latency: retain precise clocks and measured latency gates;
  reduce administration without claiming a faster runtime.
- Reliability/failure containment: keep parser, capacity, identity, loss,
  shutdown and recovery controls; separate them from external commissioning.
- Determinism/replay: preserve immutable inputs, stable formats, and recorded
  code/configuration; permit repeatable development.
- Licensing/data/patent/FTO: use-specific rights and release reviews remain.
- Security/privacy: protect credentials, restricted inputs and personal data;
  permit authorized local development diagnostics.
- Operational cost and staffing: complete one useful task at a time and stop
  requiring independent reviewers for routine engineering.
- Migration/compatibility: change planning now; runtime behavior changes only
  through focused, tested implementation. Keep frozen evidence byte-identical.

## Options considered

### A — Retain all gates and add more anti-churn instructions

Earlier anti-churn instructions already conflict with broad entry/stop rules.
Another advisory paragraph would not remove the active blockers. Rejected.

### B — Remove science and safety gates to reach a demo

This would undermine timing, detection reliability, and credible evaluation.
Rejected.

### C — Scope rigor to engineering, scientific evaluation, and deployment

Selected. Routine work uses tests and a short change description. Scientific
claims use controlled evidence. Deployment retains independent/prospective
assurance. Development remains inspectable and tasks can finish.

## Decision

[Planning/03](../planning/03-iterative-build-plan.md) owns the current workflow.

1. A task ends at its agreed deliverable. Full-matrix completion remains a release
   objective. Continuous campaigns require an explicit campaign request.
2. Default reading is AGENTS plus STATUS and affected sections. Keep histories
   in existing canonical evidence and Git, not duplicated current cursors.
3. Routine retrieval, parser compatibility, retries, serialization, diagnostics,
   and tooling need appropriate tests, not an experiment ID or ADR by default.
   Public documentation access does not consume permanent one-shot authority.
4. Gate A uses a small, inspectable development set and the actual consumed
   representation. Keep independent comparison, timestamps, units/epochs,
   causality, resets and meaningful tolerances. Debugging is allowed before a
   pass; scientific tuning/promotion still requires valid inputs.
5. Data may be private and still be development data. Reuse inputs already
   assigned a development role when rights/retention permit. Do not reclassify
   holdouts to obtain a pass or invent a role for unknown data.
6. A development resource/tooling failure permits a recorded fix and another
   run with the same scientific question. Keep prior outcomes; retain compact
   metrics separately from optional diagnostic rendering where practical.
   Required evidence missing from a run remains missing, not a pass.
7. Protected evaluations retain their frozen criteria and access controls.
   Historical results and named frozen registrations remain unchanged. Future
   development uses its recorded split role instead of inheriting old
   one-shot execution bindings. An actual run claiming EXP-0018 or another
   registration must still obey that registration.
8. A bounded internal development acquisition profile needs verified use rights,
   explicit configuration/limits, proper clocks/identity, parser and failure
   tests, integrity, loss, retention, and stop behavior. It does not require
   independent operational commissioning or an immutable activation bureaucracy.
9. Existing registered RT0 runtime and G01–G11 contracts remain intact. The new
   development profile requires focused integration before use; a network run
   must never masquerade as injected/synthetic or qualified prospective evidence.
   No host mutation, provider request, or public release is performed here.
10. Independent reviews and prospective evidence remain gates for the claims and
    deployment stages that need them. Actual findings must be fixed; lack of a
    reviewer does not justify endless review-preparation software.

### Scope of supersession

- AGENTS and GOAL blanket whole-repository continuation: replaced by task scope.
- ADR-0002/0007/0011 and ADR-0014–0025 audit registration, consumed URL/request
  and no-retry rules: retained for those historic audits, superseded as default
  requirements for future documentation/discovery/development retrieval.
- ADR-0031 retrieval budgets: specific existing acquisition budgets remain;
  new development acquisition uses finite configured limits and rights records.
- ADR-0047–0053 and ADR-0075–0080 lineage/access protocols: retained for their
  named frozen experiments; superseded as defaults for new development debugging.
  Scientific representation choices, exact identity, timing, unit conventions,
  protected thresholds, and old verdicts remain in force.
- ADR-0064/0065/0067/0070–0074 commissioning and local lifecycle policies:
  retain their exact registered RT0 scope; do not gate the separately implemented
  development profile. Runtime schemas and readers remain compatible.
- General planning/security/privacy instructions requiring those protocols for
  every private read or any raw contact are scoped accordingly.

The reverse scope index is in decisions/README.md. Hash-bound old decisions and
registrations are not edited to insert backlinks.

## Consequences

### Positive

Routine work can finish with appropriate evidence; debugging can resolve causes
without forcing new science. Critical correctness and alert reliability remain
explicit, and history no longer dominates mandatory orientation.

### Negative and residual risk

Developers must distinguish engineering, development evidence, protected results,
and deployment qualification. A shorter cursor can omit nuance; link the exact
affected contract when necessary. The new capture profile is not implemented by
this decision, and existing clock/reviewer/host failures are not converted to
passes. Actual time and usage savings remain unmeasured.

## Validation and rollback

- Gate: documentation consistency, evidence class 7; no scientific gate rerun.
- Success: smaller entry documents; all 97 completion IDs/criteria/states
  preserved; referenced local files resolve; frozen experiment/ADR/policy JSON
  and existing source edits unchanged; contradictory current instructions
  removed or explicitly scoped.
- Failure/rollback: correct the precise ambiguous rule if development evidence
  can be promoted improperly, old outcomes change, or a real access/control
  requirement is lost. Restore affected text from Git if necessary.
- Compatibility: no code, runtime format, published reader, provider-data
  artifact, scientific threshold, or export rule changes.

## Provenance

- Maintainer requests in this task on 2026-09-05.
- [ADR-0016](0016-documentation-response-cookie-semantics.md).
- [ADR-0065](0065-freeze-conservative-rt0-local-data-lifecycle-and-observability.md).
- [EXP-0017 report](../evidence/reports/2026-09-01-exp0017-observed-profile-qualified-admitted-sample-evaluation.md).
- Pre-refactor internal commit: 9311a66ad99bfce7168e40a0e31f16f0c3de9640.
- Pre-refactor source commit: 55b5ea79137d8e35f0a3d4c366bc5cb8525eac50.
