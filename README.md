# Internal Project Records

This tree contains planning, governance, architecture, audit, evidence, and
operator records for the experimental EEW workspace. It is intentionally excluded
from the future public source archive. The root `README.md` is the only Markdown
document in that archive.

These records remain authoritative inside the working repository; exclusion from
publication does not weaken their engineering, evidence, or claim-control rules.

## Contracts and current state

- [`../AGENTS.md`](../AGENTS.md) — root agent and evidence contract
- [`GOAL_PROMPT.md`](GOAL_PROMPT.md) — bounded-milestone continuation prompt
- [`STATUS.md`](STATUS.md) — current iteration, evidence, blockers, and next action

## Canonical planning

- [`planning/01-direction-and-architecture.md`](planning/01-direction-and-architecture.md)
- [`planning/02-evaluation-goals.md`](planning/02-evaluation-goals.md)
- [`planning/03-iterative-build-plan.md`](planning/03-iterative-build-plan.md)
- [`planning/04-technical-references.md`](planning/04-technical-references.md)
- [`planning/05-licensing-and-governance.md`](planning/05-licensing-and-governance.md)
- [`planning/06-risks-and-open-questions.md`](planning/06-risks-and-open-questions.md)
- [`planning/07-experimental-ideas.md`](planning/07-experimental-ideas.md)
- [`planning/08-detection-and-phase-picking-evidence-plan.md`](planning/08-detection-and-phase-picking-evidence-plan.md)
- [`planning/09-validation-datasets-and-corpus-plan.md`](planning/09-validation-datasets-and-corpus-plan.md)
- [`planning/10-independent-streaming-dsp-review-plan.md`](planning/10-independent-streaming-dsp-review-plan.md)
- [`planning/11-regional-statistical-power-and-latency-budget.md`](planning/11-regional-statistical-power-and-latency-budget.md)
- [`planning/REVIEW_NOTES.md`](planning/REVIEW_NOTES.md)

The split planning files are canonical. There is no generated consolidated plan.

## Durable records

- [`decisions/`](decisions/README.md) — accepted and proposed ADRs
- [`audits/`](audits/README.md) — pre-registered non-scientific audits
  and the planning-only raw-capture feasibility contract
- [`evidence/reports/`](evidence/reports/README.md) — benchmark, regression,
  prospective, and incident evidence
- [`evidence/experiments/`](evidence/experiments/README.md) — registered challenger
  experiments
- [`implementation/`](implementation/repository-layout.md) — implemented format,
  configuration, CI, and repository-boundary notes
- [`implementation/software-completion-matrix.md`](implementation/software-completion-matrix.md)
  — current requirement-to-evidence and blocker audit
- [`gates/`](gates/README.md) — provisional gate inventory, strict schemas, and
  metric-freeze/protected-access procedure
- [`policies/`](policies/DEVELOPMENT.md) — development, contribution, security,
  research, and publication policy
- [`policies/THREAT_AND_PRIVACY_MODEL.md`](policies/THREAT_AND_PRIVACY_MODEL.md)
  — current R0/R1 assets, trust boundaries, threats, privacy limits, and gates
- [`provenance/`](provenance/README.md) — curated provenance inputs and the
  immutable inventory-generation contract
- [`workloads/`](workloads/README.md) — strict synthetic sizing registrations;
  not provider-rate or benchmark evidence
- `user sources/` — internal discovery catalogs; references are not adopted
  code, data, model, coefficient, provider, or licensing decisions
- [`templates/`](templates/STATUS_TEMPLATE.md) — continuity templates

## Publication boundary

[`policies/PUBLISHING.md`](policies/PUBLISHING.md) defines the future public
source boundary. Publishing is not currently authorized: the license strategy,
provider/data rights, and legal review remain blockers. When those blockers are
resolved, the public repository must be seeded from a reviewed `git archive`
export rather than by mirroring this working repository's history.
