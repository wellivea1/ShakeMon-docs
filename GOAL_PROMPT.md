# Implementation backlog and software-completion campaign

Use this file when the user asks to continue project development. A specific
current user task takes priority. Execution and evidence rules live in
[AGENTS.md](../AGENTS.md) and [planning/03](planning/03-iterative-build-plan.md);
current state lives in [STATUS.md](STATUS.md).

## Active completion campaign — 2026-09-05

The maintainer requested review of the plans and a goal to bring the project to
completion. This explicitly authorizes successive implementation deliverables
for this campaign. The ordinary one-task stopping rule still applies to other
bounded requests; within this campaign, finish each increment and proceed to
the next unblocked dependency.

**Goal:** deliver a reviewable experimental software-complete release candidate
against the [full completion matrix](implementation/software-completion-matrix.md).
The starting assessment is 97 rows: 96 required, 21 implemented, 25 partial,
50 not implemented, and 1 superseded. Row counts measure inventory state, not
percentage of effort or scientific readiness.

Completion requires all of the following:

- every required criterion is implemented with the evidence its contract needs;
- `cargo xtask completion-status --json` reports `software_complete: true` and
  zero invalid/stale rows; a blocked or insufficient-evidence row is not a pass;
- the final integrated code candidate passes `cargo xtask ci`, with applicable
  reference, scientific, replay, failure/recovery, supported-platform, packaging,
  accessibility, and independent-review evidence linked from the owning rows;
- the end-to-end products are usable through the background service and reference
  client, and remaining claim limits and external qualification are explicit.

Do not remove or supersede required criteria merely to obtain completion.
The first conventional-seismic slice is an intermediate milestone. Later
sensor/source requirements remain in the matrix; speculative ideas in
planning/07 are not additional commitments without an evidence-based decision.

### Execution order and milestone acceptance

| Milestone | Deliverable and exit evidence | Owner |
| --- | --- | --- |
| 1 | Finish the pending qualified-count Rust/Python contract using the fixture acceptance below; then Gate A on the exact consumed natural development path. | Planning/03, 08, 10; S1 in planning/15 |
| 2 | Integrate bounded development acquisition, metadata refresh and capture with focused failure tests and one permitted read-back-verifiable smoke run. May proceed independently of Gate A where inputs permit. | Development profile in planning/03 |
| 3 | Evaluate the transparent detector/picker on continuous primary development exposure; close Gate B, freeze protected criteria, and perform the evidence-supported baseline/challenger selection. | Planning/08–11; S2 in planning/15 |
| 4 | Deliver H2: revisioned multi-hypothesis association, point-source location, P/S arrivals and evolving magnitude with uncertainty, concurrent-event and replay evidence. | Iterations 5–7 in planning/03; S3 in planning/15 |
| 5 | Deliver physical ground motion, independent direct observed motion, source predictions, explicit fusion, site impact, and separate event/decision/post-event lifecycles. | Planning/02, 12, 13; S4/S5 in planning/15 |
| 6 | Integrate signed, ordered, expiring/cancellable distribution, reconnect/recovery, L1 scientific shadow and gated opt-in A1 presentation through the same backend/client path. | Planning/02, 05, 14–16; S6 in planning/15 |
| 7 | Complete remaining required input adapters, finite/geodetic and other sensor/source tracks, fallback and interoperability, repeating the gates affected by each expansion. | Remaining matrix criteria and planning/03, 08–12 |
| 8 | Close remaining reliability, clocks, observability, privacy, independent review, cross-platform client/service, packaging, SBOM and provenance criteria; run the final aggregate and completion assessment. | Matrix; S7 in planning/15; planning/05 and 14 |

Use accepted regional roles: Southern California is the primary scientific
corpus; metropolitan France is the initial live/provider transfer path.
Historical preparation sequences, including planning/13's old PR/tooling
snapshot, do not replace STATUS, accepted decisions, or planning/15's current
dependency sequence. Read detailed contracts only as the boundary is reached.

### External dependencies and qualification

Software completion and operational qualification remain separate verdicts.
Public alerting, redistribution, and protective action retain their existing
rights, stage approvals, prospective, governance, and device gates. This goal
does not grant those approvals or change the registered RT0 activation contract.

When a dependency is unavailable, record the exact affected criterion, evidence
needed, and responsible external input, then continue independent useful work.
Current dependencies include registered RT0 independent review and host/clock
readiness, hosted-CI account availability, and later protected/prospective data,
reviewers, devices/platforms, signing/operator identities and release clearance.
Check availability when needed; do not repeatedly poll an unchanged failure or
manufacture replacement review frameworks. If all remaining work depends on
external inputs, report an incomplete blocked campaign, never completion.

## Start

1. Inspect the worktree and preserve existing changes.
2. Read STATUS and the source/tests for the chosen deliverable.
3. State one concrete outcome and its acceptance checks. Use existing work.
4. Implement, check, and finish that outcome. Update STATUS once.
5. Stop after delivering the agreed task unless the user requested a continuing
   campaign. Do not start another framework or report because a component passed.

Do not fetch every remote, read every completion row, or run the full test
aggregate merely to orient. A missing external reviewer does not create another
review-preparation task.

## Completed engineering deliverable — 2026-09-05

The qualified-count production/reference contract is implemented in source
commit f5a7d551c2dd5023859afc00d82e81d92bd29cd6. The actual Rust exporter and
independent reference compose on authored data, preserving the pending work.
[Fixture evidence](../research/eew-reference/VALIDATION.md#qualified-count-composition--2026-09-05)
and the latest full aggregate are recorded in STATUS.

Completed acceptance:

- one authored waveform/metadata fixture traverses the actual Rust product path
  and independent Python reference;
- source/sample identity, time grid, reset behavior, units and count-domain
  semantics agree for that fixture;
- a consequential mismatch is diagnosed with a focused regression;
- metrics and bounded diagnostics are usable by a developer;
- focused checks and the integrated code gate pass for the final code candidate.

This engineering deliverable is complete without a private experiment invocation, a detector
selection, a new scientific strategy, or a separate execution-binding merge.
It supplies engineering evidence only. An actual EXP-0018 frozen run, if chosen
later, must still satisfy that registration; its criteria and verdict cannot be
silently rewritten.

## Next deliverables, chosen one task at a time

1. Run an inspectable Gate A development check on the narrow consumed path and
   permitted inputs already designated development. Reuse existing references,
   diagnose failures, and retain results. No fresh experiment ID per retry.
2. Complete bounded development acquisition through existing ingest/capture
   components under planning/03's development profile. Current binaries still
   refuse network acquisition; implementation and focused failure tests must
   precede contact. No network run may be labeled synthetic or prospective merely
   to fit an existing schema.
3. After Gate A passes, evaluate the existing transparent detector/picker on
   continuous development exposure, then freeze the protected comparison.
4. Deliver the first revisioned association/point-source historical slice.
5. Add ground motion, site impact, decisions, live scientific shadow, and
   experimental alert delivery in dependency order.

These remain separate deliverables within the active campaign. Finish and check
each before continuing; GNSS/DAS/finite-source expansion remains outside the
first conventional-seismic slice and returns when its required matrix rows are
due. Speculative GIS work is not a substitute for the scientific dependencies.

## Engineering versus qualification

Development corpus inspection and tooling retries follow planning/09 and
ADR-0081. Keep protected inputs and frozen results intact. Privacy and provider
rights still govern local artifacts.

Independent parser/operations review, reference-host qualification, immutable
RT0 activation, and prospective exposure remain requirements for their named
registered or deployment claims. They do not gate documentation retrieval,
public fixtures, ordinary engineering, or designated development-data diagnosis.

A blocked registered RT0 or scientific qualification is recorded once. Do not
rebuild its host verifier, capture schema, review inventory, or parser framework.

## Checks and delivery

Use focused tests while editing and one full aggregate on the integrated code
merge candidate. Documentation-only tasks use diff, link, and consistency checks.
The repository completion command is a release assessment; an incomplete result
does not invalidate a completed task.

Commit only coherent task changes. Existing standing authority for reviewed
pushes/merges applies to the current private repositories, not public release,
repository visibility changes, data redistribution, or provider contact beyond
its authorized scope. Ordinary task completion does not require publication.
