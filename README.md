# Internal Project Records

This tree contains private planning, governance, architecture, evidence,
operator, and research records for the experimental EEW workspace. It is
intentionally excluded from public source archives. Exclusion from publication
does not weaken its engineering or claim-control rules.

## Start here

- [`../AGENTS.md`](../AGENTS.md) — standing working and evidence rules
- [`GOAL_PROMPT.md`](GOAL_PROMPT.md) — continuous software-completion execution prompt
- [`STATUS.md`](STATUS.md) — concise current state, risks, and next work
- [`planning/00-planning-map.md`](planning/00-planning-map.md) — authority, task-specific reading, and record proportionality
- [`implementation/software-completion-matrix.md`](implementation/software-completion-matrix.md) — requirement state

Inspect current code and rerun applicable gates. Old reports are not substitutes
for current behavior.

## Canonical planning

### Core contracts

- [`planning/01-direction-and-architecture.md`](planning/01-direction-and-architecture.md) — durable architecture
- [`planning/02-evaluation-goals.md`](planning/02-evaluation-goals.md) — clocks, evidence classes, metrics, and claim rules
- [`planning/03-iterative-build-plan.md`](planning/03-iterative-build-plan.md) — dependency order and stage exits
- [`planning/05-licensing-and-governance.md`](planning/05-licensing-and-governance.md) — licensing, release, data-rights, and governance boundaries
- [`planning/06-risks-and-open-questions.md`](planning/06-risks-and-open-questions.md) — active and retired risks

### Scientific transition into detection

- [`planning/08-detection-and-phase-picking-evidence-plan.md`](planning/08-detection-and-phase-picking-evidence-plan.md) — detector/picker outputs, candidates, evaluation, and promotion
- [`planning/09-validation-datasets-and-corpus-plan.md`](planning/09-validation-datasets-and-corpus-plan.md) — regional corpus roles, splits, labels, rights, and reproducibility
- [`planning/10-independent-streaming-dsp-review-plan.md`](planning/10-independent-streaming-dsp-review-plan.md) — DSP development and protected-selection readiness gates
- [`planning/11-regional-statistical-power-and-latency-budget.md`](planning/11-regional-statistical-power-and-latency-budget.md) — protected-comparison power, unmatched review, and latency budget

### Reference material

- [`planning/04-technical-references.md`](planning/04-technical-references.md) — curated method and implementation references
- [`planning/07-experimental-ideas.md`](planning/07-experimental-ideas.md) — optional later research
- [`planning/REVIEW_NOTES.md`](planning/REVIEW_NOTES.md) — historical planning-review rationale
- `user sources/` — discovery material only

The split files are canonical. There is no generated consolidated plan.

## Durable records

- [`decisions/`](decisions/README.md) — durable ADRs; not routine implementation notes
- [`audits/`](audits/README.md) — historical and still-applicable registrations
- [`evidence/reports/`](evidence/reports/README.md) — consolidated material gate, comparison, incident, and boundary results
- [`evidence/experiments/`](evidence/experiments/README.md) — protected scientific experiment registrations
- [`implementation/`](implementation/repository-layout.md) — implemented formats, CI, and repository boundaries
- [`gates/`](gates/README.md) — executable gates and protected-access procedure
- [`policies/`](policies/DEVELOPMENT.md) — development, research, security, privacy, and publication policies
- [`provenance/`](provenance/README.md) — data, model, dependency, and coefficient provenance
- [`workloads/`](workloads/README.md) — synthetic sizing registrations, not provider or benchmark evidence
- [`templates/`](templates/STATUS_TEMPLATE.md) — continuity templates

## Record-volume rule

Routine engineering normally requires code, tests, behavior documentation, and
a status update only when the current state changes. Create a separate report
only for a material gate verdict, protected scientific comparison, external
provider/data/security boundary, public claim, or incident. Combine related
module results into one work-package report.

## Publication boundary

[`policies/PUBLISHING.md`](policies/PUBLISHING.md) defines the public-source
boundary. Public exports must exclude this private record tree, credentials,
captured or restricted data, `.git`, virtual environments, build output,
caches, and disposable fuzz or sanitizer artifacts.
