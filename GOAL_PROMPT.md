# Implementation backlog and software-completion campaign

Use this stable prompt when continuing the maintainer-authorized campaign.
A specific current request takes priority. [STATUS](STATUS.md) owns the current
milestone, exact blockers and next action. Rules: [AGENTS](../AGENTS.md) and
[planning/03](planning/03-iterative-build-plan.md). The
[implementation consultation](evidence/reports/2026-10-09-implementation-architecture-consultation.md)
records the 2026-10-09 rework; [planning/15](planning/15-live-scientific-backend-console-integration-plan.md)
owns end-to-end integration.

## Active completion campaign — 2026-09-05

Deliver a reviewable experimental software-complete release candidate against
the [full completion matrix](implementation/software-completion-matrix.md):
97 rows / 96 required. Complete successive usable milestones, continuing through
independent work when scientific promotion or an external input is blocked.

Completion requires all of the following:

- every required criterion is implemented with the evidence its contract needs;
- `cargo xtask completion-status --json` reports `software_complete: true` and
  zero invalid/stale rows; blocked or insufficient evidence is not a pass;
- the final integrated code candidate passes `cargo xtask ci`, with applicable
  reference, scientific, replay, failure/recovery, supported-platform, packaging,
  accessibility and independent-review evidence linked from the owning rows;
- end-to-end products work through the background service and reference client,
  with remaining claim limits and external qualification explicit.

Do not remove or supersede required criteria to obtain completion. The first
conventional-seismic slice is intermediate; all required later tracks remain.
Speculative planning/07 ideas need an evidence-based decision before commitment.

## Product milestones

| Milestone | Usable deliverable and exit evidence | Owner |
| --- | --- | --- |
| M1 | Historical development event/source path: bounded external phase input, explicit admitted /5 processing, distinct unselected system-onset association, multi-hypothesis point-source origin/location, conditional P/S arrivals, independent causal station PGA/PGV, actual backend revisions and console inspection. Authored recovery/concurrency/refusal/repeat checks and permitted multi-station development diagnostics; original phase assessments and explicit assumptions remain visible, with no qualified H2 claim. | S3 and D1/D2 in planning/15; planning/10/12 |
| M2 | Evolving provisional magnitude, source prediction, independent observed motion, explicit fusion/disagreement, intensity and site impact. Declared relations/scope, numerical references and development comparisons; calibrated claims require their gates. | S4; planning/02/12/13 |
| M3 | Site policy produces existing decision records and local preview/timeline through issue/update/cancel/expiry. Notification presentation requires applicable C3/mode gates. | S5; planning/02/12/15 |
| M4 | Signed ordered expiring/cancellable distribution, reconnect/recovery, reconstruction and separate post-event outcomes, with boundary fault tests. Development keys do not authorize delivery. | Planning/02/05/12/15 |
| M5 | The same pipeline in bounded authorized development live shadow, retaining read-back, ages, clocks, loss and recovery. No qualified latency or warning claim. | S6; planning/03/15 |
| M6 | Remaining required adapters, strong-motion/other sensors, finite/geodetic tracks, fallback and interoperability. Repeat affected qualification as scope expands. | Matrix; planning/03/08–12 |
| M7 | Remaining reliability, clocks, observability, privacy, independent review, supported platforms, client/service packaging, SBOM and provenance; final aggregate and all-required completion assessment. | S7; matrix; planning/05/14 |
| S2 lane | Human labels, continuous development exposure, Gate B, frozen protected selection, challengers and calibration. Controls scientific promotion and qualified H2 claims; does not stop labelled development integration. | Planning/08–11/15 |

Southern California remains the primary scientific corpus; metropolitan France
is the initial provider transfer path. Read affected contracts at their boundary.

## Implementation loop and invariants

Implement a consumer-visible feature using existing owners, product contracts
and readers. Freeze audit/ledger/host/registration expansion except defects or
real consumer needs. Reuse shared scientific kernels; avoid wrapper-only formats.
Continue native UI integration through the same client: explicit replay versus
live clocks, idle lease withholding, readable independent tracks and private
saved-site workflows. [Planning/14](planning/14-native-console-ui-design-specification.md)
owns presentation and concept references; images never author scientific values.
Per increment, run focused package/consumer tests and relevant Clippy, then commit
coherent changes. At integrated feature/milestone delivery run one full aggregate;
repeat only for relevant changes/failures. Documentation uses link/consistency/diff
checks. Update STATUS and affected rows when milestones, blockers or evidence
change materially; routine increments need no report or ADR. Publish ready coherent
changes under standing authority; PR readiness and merge require applicable checks.

Preserve identity, epochs, units, causal time, bounded recovery, immutable evidence,
released readers, provider rights and protected split/access rules. Authored,
external-reference and unselected products remain visibly distinct; retrospective
phase files and assumed availability do not establish captured latency or picking
accuracy. No LLM participates in scientific inference or alert decisions.

Incorporate [application review #176](https://github.com/wellivea1/seismic-code/issues/176)
against current source in separate behavioral changes: historical step/seek release
equivalence; backend replay execution and client/session isolation; coherent
publication/cursor/session/site transitions; then byte-bounded retention, shared
UI state and reliable request admission. Preserve production scientific composition,
immutable sample sharing and product-level validation. Prioritize those correctness
repairs before further UI polish; resume native waveform review afterward. Source
findings need executed regressions, not an unqualified review or performance claim.

## External dependencies and qualification

Human labels gate selection; independent review and host/clock readiness gate
registered RT0/qualified latency; hosted execution needs owner billing correction.
Later protected/prospective inputs, devices/platforms, signing/operator identities
and release clearance gate their named criteria. Record exact affected work once,
continue independent implementation, and do not repeatedly poll unchanged failures.
If no meaningful work remains without external input, report the campaign incomplete.

Keep software completion separate from operational qualification. Maintain private
publishing/provider boundaries, experimental status and disabled protective action.
This prompt grants no new provider contact, live activation, merge, public release,
visibility change, redistribution, warning delivery or protective-action authority.
