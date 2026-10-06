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
readiness, hosted-CI account availability, and later protected/prospective data,
reviewers, devices/platforms, signing/operator identities and release clearance.
Check availability when needed; do not repeatedly poll an unchanged failure or
manufacture replacement review frameworks. If all remaining work depends on
external inputs, report an incomplete blocked campaign, never completion.

## Current cursor - continuous candidate evaluation and independent lifecycles

Bounded capture/metadata and versioned count lineage pass; STATUS owns identities.
Gate A passes for explicit core/station /3 native 100 Hz observed vertical counts,
first-sample constant prehistory and seven exact profiles across GSC/PASC/DJJ.
C1 is not run and Gate B is not assessed; historical verdicts remain unchanged.
Anchored continuation preserves namespace, old bytes and chain anchors under
[ADR-0086](decisions/0086-bounded-immutable-lifecycle-continuation.md). Whole-owner
views preserve reconnect/degradation under [ADR-0087](decisions/0087-acknowledged-lifecycle-client-view.md).
Independent decisions retain policy/evidence under [ADR-0088](decisions/0088-independent-local-decision-lifecycle.md);
[ADR-0089](decisions/0089-immutable-local-decision-ledger.md) adds registered storage/restart and receipt-gated adoption.
Daemon configuration, anchored CLI inspection and acknowledged decision views
pass protocol/client checks; policy integration remains.
[Provisional proximity criteria and warning budget](evidence/reports/2026-10-05-primary-development-proximity-and-warning-budget.md)
retain both unselected methods and two assignments to one uncertain nominal P
point; all 93 candidates remain unreviewed. The [private inspection packet](evidence/reports/2026-10-06-candidate-census-inspection-packet.md)
provides waveform/reset/health/reference context; human/adjudication input is pending.
Size broader exposure from actual review yield. France's versioned count units
retain their scoped sensitivity check. The [versioned complete anchor](evidence/reports/2026-10-06-versioned-complete-response-anchor.md)
admits DJJ's 0.03 Hz / 2/5 response under explicit /4 with legacy behavior intact.
The [admitted-continuity /4 counter](evidence/reports/2026-10-06-precision-continuity-development-readiness.md)
aligns readiness with ADR-0036/0039, preserving every value/time and legacy result.
The original fifteen-minute block retains 34,450 samples under unchanged guards
and the 30,000 floor. [Whole-product/natural-gap checks](evidence/reports/2026-10-06-complete-anchor-product-invariants-and-natural-gap.md)
pass prefix, packetization, station interleaving, cold restart and gap/reset cases.
The [bounded recovery and natural multi-station check](evidence/reports/2026-10-06-complete-anchor-bounded-recovery-and-multistation.md)
passes exact-mode failures and GSC/PASC isolation with timing barriers retained.
The [compensated /5 reference](evidence/reports/2026-10-06-compensated-response-design-and-natural-reference.md)
passes nine retained designs/arrays and the original DJJ floor. The [natural /5 review](evidence/reports/2026-10-06-physical-natural-review-contexts.md)
passes PASC onset-e and GSC/PASC quiet/noisy contexts while retaining the old /3 exclusion.
Next extend whole-product invariants and the retained natural gap check to /5 before full Gate A.
The planning budget establishes no warning latency. Protected selection stays
behind Gate B and frozen criteria. No provider cap,
protected threshold or deployment gate is relaxed. If scientific promotion is
blocked, continue independent event/alert-action engineering.
Scientific association/source estimation remain separate S3 work; never manufacture event/source products from station picks or claim C1/H2.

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
