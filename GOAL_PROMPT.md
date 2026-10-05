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
| 1 | Finish the pending qualified-count Rust/Python contract with authored identity/time/reset/count checks; then Gate A on the exact consumed natural development path. | Planning/03, 08, 10; S1 in planning/15 |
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

## Current cursor — event lifecycle integration and Gate A provenance

Bounded capture and metadata integration pass. The [Steim correction](evidence/reports/2026-09-08-steim-decoder-correction.md)
has native sample references and explicit legacy reproduction. [Decoder lineage
and renewed development conditioning](evidence/reports/2026-10-04-qualified-count-decoder-lineage-development.md)
now bind count basis/reset state and pass the corrected consumed comparison.
Old conditioning results remain historical. The bounded 32-file phase-metadata
follow-up found no exact target references; Gate A still needs exact-source
impulsive morphology provenance or qualified classification. Detector tuning
stays gated. The core lifecycle owner now provides revisioned identities,
replacement lineage, leases and checkpoint recovery with synthetic/fault checks.
The lifecycle ledger now retains batches and checkpoints in atomic immutable
commits, verifies command replay on reopen, requires acknowledged integrity
anchors and exposes the host flush boundary. Its bounded worker keeps storage
off forwarding paths. [ADR-0085](decisions/0085-atomic-lifecycle-ledger-commits.md)
owns that engineering subset; it is not the complete scientific decision ledger.
The headless backend now owns registered lifecycle state and adopts batches only
after immutable acknowledgements. Explicit daemon startup retains/reopens that
namespace; mode gating and a separate lifecycle clock preserve its evidence class.
Scientific source/protocol products and retention continuation remain open.
Next qualify the concrete DJJ development input: event 37829088 has an exact
CI.DJJ.--.HHZ P/onset-i provider reference and newly retained matching waveform
and metadata. PASC location 10 would exceed the pilot's one-family/location
per station cap, so DJJ was used instead. The development-only single-station
interface exists. Whole-object qualification rejects 440 records whose blockette
1001 microsecond octet is 97; the existing qualified set remains unchanged.
Independently decode representative retained records, justify only the required
development profile extension, then replay/inspect fresh outputs. Never transfer
labels, infer units or tune before Gate A is satisfied. If a scientific promotion
remains blocked, continue independent event/alert-action engineering.
Scientific association and source estimation remain separate S3 work;
do not manufacture event/source products from station picks or claim C1/H2.
RT0 activation, frozen reports and the whole software-completion contract remain
unchanged. STATUS owns current identities and blockers; do not replace the campaign.

## Each deliverable

Inspect and preserve the worktree. Read STATUS and the affected owner/source;
state one concrete outcome, implement it, run focused checks, then one complete
aggregate on the integrated code candidate. Documentation-only work needs
diff/link/consistency checks. Update STATUS and changed matrix evidence once.
Commit coherent task changes; do not force unrelated pending work into a commit.
Proceed to the next unblocked campaign dependency after finishing each increment.

Use ADR-0081 for permitted development inspection and retries. Keep protected
inputs, immutable results, provider rights and private artifacts intact. Do not
rebuild review/host/parser frameworks because an external input is unavailable.
Existing standing reviewed push/merge authority does not authorize public
release, visibility changes, redistribution or expanded provider contact.
Ordinary task completion does not require publication.
