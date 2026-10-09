# Implementation backlog and software-completion campaign

Use this file for continued development; a specific current task takes priority.
Rules: [AGENTS.md](../AGENTS.md), [planning/03](planning/03-iterative-build-plan.md).
Current state: [STATUS.md](STATUS.md).

## Active completion campaign — 2026-09-05

The maintainer explicitly authorized successive implementation deliverables for
this completion campaign. Finish each increment and proceed to the next unblocked
dependency; ordinary bounded requests retain their one-task stopping rule.

**Goal:** deliver a reviewable experimental software-complete release candidate
against the [full completion matrix](implementation/software-completion-matrix.md).
The matrix has 97 rows / 96 required; STATUS owns current counts.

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
| 1 | Finish the pending qualified-count Rust/Python contract with authored identity/time/reset/count checks; then Gate A on the exact consumed natural development path. | Planning/03, 08, 10; S1 in planning/15 |
| 2 | Integrate bounded development acquisition, metadata refresh and capture with focused failure tests and one permitted read-back-verifiable smoke run. May proceed independently of Gate A where inputs permit. | Development profile in planning/03 |
| 3 | Evaluate the transparent detector/picker on continuous primary development exposure; close Gate B, freeze protected criteria, and perform the evidence-supported baseline/challenger selection. | Planning/08–11; S2 in planning/15 |
| 4 | Deliver H2: revisioned multi-hypothesis association, point-source location, P/S arrivals and evolving magnitude with uncertainty, concurrent-event and replay evidence. | Iterations 5–7 in planning/03; S3 in planning/15 |
| 5 | Deliver physical ground motion, independent direct observed motion, source predictions, explicit fusion, site impact, and separate event/decision/post-event lifecycles. | Planning/02, 12, 13; S4/S5 in planning/15 |
| 6 | Integrate signed, ordered, expiring/cancellable distribution, reconnect/recovery, L1 scientific shadow and gated opt-in A1 presentation through the same backend/client path. | Planning/02, 05, 14–16; S6 in planning/15 |
| 7 | Complete remaining required input adapters, finite/geodetic and other sensor/source tracks, fallback and interoperability, repeating the gates affected by each expansion. | Remaining matrix criteria and planning/03, 08–12 |
| 8 | Close remaining reliability, clocks, observability, privacy, independent review, cross-platform client/service, packaging, SBOM and provenance criteria; run the final aggregate and completion assessment. | Matrix; S7 in planning/15; planning/05 and 14 |

Southern California is the primary scientific corpus; metropolitan France is the
initial live/provider transfer path. STATUS, accepted decisions and planning/15
own current dependencies. Read detailed contracts as their boundary is reached.

### External dependencies and qualification

Software completion and operational qualification are separate. Public alerting,
redistribution and protective action retain their rights, stage, prospective,
governance/device gates; this goal grants no approval or RT0 contract change.

When a dependency is unavailable, record the exact affected criterion, evidence
needed, and responsible external input, then continue independent useful work.
Current dependencies include registered RT0 independent review and host/clock
readiness and later protected/prospective data,
reviewers, devices/platforms, signing/operator identities and release clearance.
Check availability when needed; do not repeatedly poll an unchanged failure or
manufacture replacement review frameworks. If all remaining work depends on
external inputs, report an incomplete blocked campaign, never completion.

## Current cursor - physical development admission and classical census

STATUS owns current source/aggregate and blockers. Count /3 Gate A passes for
native 100 Hz observed vertical counts, first-sample constant prehistory and seven
exact GSC/PASC/DJJ profiles; C1 is not run and Gate B is not assessed.
The [93-record inspection packet](evidence/reports/2026-10-06-candidate-census-inspection-packet.md)
retains unselected methods and uncertain provider references; human/adjudicated
labels remain pending. Size broader exposure from actual review yield.
The [compensated reference](evidence/reports/2026-10-06-compensated-response-design-and-natural-reference.md)
and [natural review](evidence/reports/2026-10-06-physical-natural-review-contexts.md)
preserve original criteria, masks, phase barriers and fifteen-minute floors.
The [direct /5 product/gap/isolation result](evidence/reports/2026-10-06-compensated-product-invariants-and-natural-gap.md)
adds whole-product/failure checks, exact prefix and retained natural comparisons.
The [physical validity fix](evidence/reports/2026-10-06-physical-station-validity-consumption.md) passes masks/UTC/recovery; timing was already finalized.
The [physical precision /3 fix](evidence/reports/2026-10-06-physical-station-precision-continuity.md) removes all 56 false resets and preserves source UTC.
[Physical /4 provenance](evidence/reports/2026-10-09-physical-station-configuration-provenance.md) binds full settings and rebuilds rate-derived state.
[Physical consumed-scope Gate A](evidence/reports/2026-10-09-physical-consumed-scope-development-admission.md) passes within exact /5 development configurations. The [physical classical census](evidence/reports/2026-10-09-physical-classical-station-products-development-census.md) retains 284 candidates / 52 unreviewed picks on four contexts. [Actual diagnostics](evidence/reports/2026-10-09-actual-physical-station-diagnostics.md) retain ranges and typed dispositions. The [physical review packet](evidence/reports/2026-10-09-physical-candidate-inspection-packet.md) now supplies all figures/context and a blank worklist. [Offline byte verification](decisions/0092-offline-decision-reference-content-verification.md) now covers complete retained decision references; custody/semantics remain open. [Bounded decision continuation](decisions/0093-bounded-immutable-decision-continuation.md) now preserves eight journals and full-chain audits with exact state/bytes and acknowledged clock recovery. [Anchored event binding](decisions/0094-anchored-decision-event-reference-binding.md) now resolves exact emitted revisions across both complete histories, retaining pruned records and original acknowledgement prefixes. Next add bounded model-identified P/S travel-time queries for the S3 locator (SC-SP-09/10), reusing the existing reference model with explicit scope/refusals; hosted execution awaits owner billing correction.
The short gap diagnostic still fails its 30,000 floor; no warning latency or
detector/picker accuracy is established. Protected selection requires Gate B and frozen criteria; preserve provider, host, review and deployment gates.
Independent event/decision lifecycles remain under ADR-0085–0089; content,
policy and delivery remain open. Continue independent engineering if scientific
promotion is blocked. Scientific association/source estimation is separate S3
work; never manufacture it from station picks or claim C1/H2.

## Each deliverable

Preserve the worktree; read STATUS and the affected owner/source. Implement a
concrete outcome, run focused checks and one integrated aggregate. Documentation
needs diff/link/consistency checks. Update STATUS and affected rows once, commit
coherent task changes, then proceed to the next unblocked dependency.

ADR-0081 permits development inspection/retries. Preserve protected inputs,
immutable results, provider rights and private artifacts; do not rebuild review,
host or parser frameworks because an external input is unavailable.
Standing reviewed push/merge authority excludes public release, visibility changes,
redistribution and expanded provider contact. Ordinary tasks need no publication.
