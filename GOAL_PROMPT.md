# Implementation backlog — finish one usable deliverable

Use this file when the user asks to continue project development. A specific
current user task takes priority. Execution and evidence rules live in
[AGENTS.md](../AGENTS.md) and [planning/03](planning/03-iterative-build-plan.md);
current state lives in [STATUS.md](STATUS.md).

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

## Next bounded engineering deliverable

Finish the existing qualified-count production/reference contract on the current
scientific branch, preserving pending code. Use the established count-domain
representation, station adapter, and offline reference implementation.

Acceptance:

- one authored waveform/metadata fixture traverses the actual Rust product path
  and independent Python reference;
- source/sample identity, time grid, reset behavior, units and count-domain
  semantics agree for that fixture;
- a consequential mismatch is diagnosed with a focused regression;
- metrics and bounded diagnostics are usable by a developer;
- focused checks and the integrated code gate pass for the final code candidate.

This deliverable is complete without a private experiment invocation, a detector
selection, a new scientific strategy, or a separate execution-binding merge.
It supplies engineering evidence only. An actual EXP-0018 frozen run, if chosen
later, must still satisfy that registration; its criteria and verdict cannot be
silently rewritten.

## Subsequent deliverables, chosen one task at a time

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

These are separate deliverables. They are not an instruction to exhaust the
roadmap in one task. Keep GNSS/DAS/finite-source expansion and speculative GIS
work outside the first conventional-seismic slice.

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
