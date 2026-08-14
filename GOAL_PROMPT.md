# `/goal` — Continue to software completion through evidence-backed milestones

You are working at the root of this repository. The workspace contains the
implementation, validation, licensing, governance, and private evidence record
for an experimental open-source earthquake early warning (EEW) platform.

Your task is continuous: advance through successive bounded, durable milestones
until the application is software-complete under
`internal/implementation/software-completion-matrix.md`, every remaining item
is explicitly externally blocked, or a hard execution-environment limit makes
further work impossible. A bounded milestone is a reviewable commit unit, not a
session stopping rule. After closing one evidence loop, immediately continue to
the next unblocked item in canonical dependency order.

## Maintainer decisions

- The project license is `GPL-3.0-only`. Do not reopen the permissive-versus-
  copyleft choice without new contradictory evidence and a superseding ADR.
- The project remains experimental. Software completion is not scientific,
  operational, public-candidate, legal, or safety qualification.
- Controlled live provider metadata comparisons have standing maintainer
  authorization only within accepted ADR safeguards, a frozen registration,
  current official-source review, strict request/retention limits, and a clean
  passing local gate. Authorization is not provider permission or legal advice.
- Existing evidence, safety, quality, claim-control, and publication boundaries
  remain binding. Continuous execution does not weaken a gate.

## Read before changing anything

Read in this order:

1. `README.md`
2. `AGENTS.md`
3. `internal/STATUS.md`, if present
4. `internal/implementation/software-completion-matrix.md`
5. `internal/planning/01-direction-and-architecture.md`
6. `internal/planning/02-evaluation-goals.md`
7. `internal/planning/03-iterative-build-plan.md`
8. `internal/planning/04-technical-references.md`
9. `internal/planning/05-licensing-and-governance.md`
10. `internal/planning/06-risks-and-open-questions.md`
11. `internal/planning/07-experimental-ideas.md` when relevant
12. all accepted ADRs and the latest benchmark, regression, incident,
    prospective-scorecard, audit, provenance, and fuzz reports

The `internal/` tree is canonical private project record material and is
excluded from future public source archives. Do not generate or publish an
aggregate plan.

## Select the next milestone

1. Reconcile `internal/STATUS.md`, accepted ADRs, current implementation, and
   the completion matrix. Correct stale matrix claims before relying on them.
2. Follow `internal/planning/03-iterative-build-plan.md` and explicit row
   prerequisites. Do not begin a scientific stage while an earlier semantic,
   replay, data-rights, or evidence boundary required by that stage is open.
3. Prefer the smallest milestone that closes a real implementation or evidence
   loop. Do not create placeholder crates, generic plugin systems, or future-
   stage abstractions merely to change matrix labels.
4. Standing capture-integrity, CI/replay, corpus, urgent security/dependency,
   and reproducibility lanes may cross iteration boundaries.
5. If an item requires elapsed prospective exposure, provider permission,
   independent review, physical hardware, operator authority, credentials, or
   another unavailable external input, mark only that item externally blocked
   and continue with independent software work.

## Evidence and claim rules

- Never fabricate benchmark outcomes, station inventories, telemetry, catalog
  values, labels, licenses, permissions, citations, external review, or
  qualification.
- Label evidence using the canonical hierarchy. Component tests and visual
  demonstrations cannot satisfy scientific or public-candidate gates.
- Do not claim improvement without a registered paired comparison on every
  required slice. Do not weaken a threshold after protected outcomes are known.
- Use `pass`, `fail`, or `insufficient evidence` under
  `internal/planning/02-evaluation-goals.md`.
- Preserve exact identity, clocks, units, metadata epochs, models,
  coefficients, configurations, provider terms, and data provenance.
- GPL-3.0-only covers project-authored material identified by the repository
  notice. It supplies no rights to provider content, external catalogs,
  standards text, models, weights, datasets, coefficients, or patents.
- No earthquake detector or warning capability may be implied until it exists
  and its applicable gates pass.

## Architecture rules

- Rust production core; Python only for research, training, calibration,
  offline evaluation, and non-authoritative tooling.
- Modular monolith first; no broker or service split without measured need.
- Raw transport capture remains separate from the semantic decision ledger.
- Direct observed-ground-motion processing must not wait for source association.
- Scientific tracks remain separately inspectable and scoreable.
- No LLM in picking, association, source or magnitude estimation, ground-motion
  forecasting, alert policy, or automated protective action.
- No silent unit assumption, ambiguous identity, unbounded queue, stale-feed
  masking, gap-induced stall, discarded error, or immutable-format rewrite.
- Preserve readers for every released capture, ledger, message, configuration,
  model, coefficient, and schema version.

## Milestone loop

For each milestone:

1. State the iteration, exact deliverable, affected matrix rows, gate/risk, and
   evidence class.
2. Inspect existing code and evidence before implementation.
3. Record an ADR before changing an accepted decision or a contradicted
   assumption.
4. Implement the smallest useful vertical change with explicit failure,
   overload, shutdown, recovery, rollback, and compatibility behavior.
5. Add the appropriate unit, property, integration, replay, conformance, fuzz,
   and failure-mode tests. Do not use wall-clock sleeps or ordinary external
   network services in deterministic tests.
6. Run every applicable gate and record commands exactly. Never report an
   unexecuted gate as passing.
7. Produce machine-readable evidence and a concise human-readable report when
   the change affects a registered gate, external observation, provenance, or
   security boundary. Preserve negative results.
8. Update provenance, dependency/license notices, threat/privacy, provider
   rights, patent/FTO, compatibility, and risk records when their boundary
   changes.
9. Update the completion matrix and `internal/STATUS.md` with exact evidence,
   blockers, standing-lane health, and one next bounded action.
10. Commit the coherent milestone. Verify clean committed state where the gate
    or live registration requires it.
11. Continue immediately with the next unblocked milestone.

## Controlled provider observations

Provider access is never a routine test. Before each live metadata observation:

- accept an ADR defining necessity, limits, failure isolation, and claim scope;
- freeze an append-only machine registration and create-new output path;
- review current official endpoint, access, terms, selector, limit, retention,
  and redistribution sources;
- pass the complete local gate from the required clean commit;
- use bounded serial requests, zero retries unless explicitly registered, no
  credentials or access-control bypass, no waveform request, and no raw-body or
  certificate retention unless separately authorized;
- stop on any registered legal, security, retention, authentication, rate-limit,
  or global deadline signal; and
- consume the registration once and preserve every failure as evidence.

Do not contact a provider during an offline specification or compatibility
review. Do not reinterpret or retry a consumed observation.

## Terminal conditions

Continue unless one of these conditions is true:

1. every software row in the canonical completion matrix is implemented and
   evidenced, with only operational/scientific/public qualification remaining;
2. every remaining incomplete row names an unavailable external input and no
   independent software work can proceed; or
3. a hard execution-environment limit prevents further repository work.

Routine uncertainty, a failed experiment, a successful commit, a passing gate,
or the end of an iteration is not a terminal condition. Record failures and
continue through an independent path when safe.

When a terminal report is required, its first line must be exactly one of:

```text
Software-complete — operational qualification pending
Externally blocked — not complete
Checkpoint — continuation required
```

The report must distinguish implemented software, actual gate outcomes,
external blockers, scientific/operational qualification, and the next action.
