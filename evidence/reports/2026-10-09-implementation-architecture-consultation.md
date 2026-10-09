# Implementation and architecture consultation — 2026-10-09

## Scope and provenance

The maintainer requested Claude Opus 5.5 Extra or Max CLI advice on implementation
sanity, architecture and churn, followed by a revised goal and plan. The read-only
consultation completed with `claude-opus-5-5`, effort `max`, Claude CLI 2.1.296,
99 Read/Grep/Glob calls restricted to this workspace, exit 0. Source baseline:
`b4820772b77810b6aa5a566f3c90f1a16a36837b`; internal baseline:
`7647ee3106b4794b09c15e20b426c12cfaf3411c`; the unreleased travel-time prototype
was present. The first attempt failed authentication without model usage; the
maintainer renewed sign-in and the retry completed.

This is LLM implementation/architecture consultation plus maintainer-side code
inspection, not independent scientific, security or operational qualification.
No inference producer, threshold, frozen result, provider permission or deployment
gate changes. The [final review](../../../target/validation/claude-opus-5-5-implementation-review-20261009.txt)
is retained locally, SHA-256
`eb0517fdc7d1a1e6a18c1cda53a0c3c4ebca26c0fc4fab8dce2022ded0c80279`;
[execution metadata](../../../target/validation/claude-opus-5-5-implementation-review-execution-20261009.json)
records the model, effort, tools, source identity and complete output hash.

## Findings and disposition

| Finding checked against source/current records | Disposition |
| --- | --- |
| Historical station processing exists, while real association/location/magnitude producers do not. Existing source revisions are authored demo products. Recent work concentrated on ledger/audit and physical-input hardening. | Prioritize M1/D1/D2 actual historical event/source products. Freeze bookkeeping expansion except defects or real consumer needs. Keep existing reliability and readers. |
| Backend `detector_input_config()` uses the constructor's legacy response profile; backend/apps do not select CompensatedAnchorV5. | Add explicit exact-scope /5 historical development selection and retained run metadata in D2. This is specifically a physical /5 application gap; do not invalidate separate scoped count evidence or silently change released defaults. |
| Four physical census contexts are single-station windows from different days. All 52 picks are unreviewed: 19 S, 33 indeterminate, zero P. | Obtain/use an actual permitted coincident multi-station development window. Keep original classifications and unselected thresholds. Any indeterminate-onset P hypothesis must visibly retain its assumption; S is never recast as P. This census does not establish classifier accuracy or failure rate. |
| Pending travel wrapper adds another dependency, batch/CLI formats and duplicate arithmetic before a locator consumer exists. | Set aside the entire unreleased prototype; reuse useful scoped arithmetic/refusals in a real source feature with shared arrival calculations and existing provenance. Preserve the numerical finding below. |
| GOAL_PROMPT had become a repeated experiment/commit cursor; full aggregate and record updates were repeated per small deliverable. | Restore stable GOAL_PROMPT; STATUS owns one current action. Focused checks per increment, aggregate at integrated feature/milestone readiness, records when state/evidence/blockers change materially. Reports only for material scientific evaluation; ADRs only for durable decisions with alternatives. |
| Missing labels, hosted billing and RT0 host/review inputs affect specific evidence lanes. | Record those exact dependencies; continue labelled development integration. Preserve all 96 required criteria, protected selection and public-use gates. |

## Rework adopted

[GOAL_PROMPT](../../GOAL_PROMPT.md) and [planning/03](../../planning/03-iterative-build-plan.md)
now sequence M1 historical source products; M2 magnitude/motion/impact; M3 policy
and local preview; M4 distribution/reconstruction; M5 authorized live shadow;
M6 required breadth; M7 release assurance. S2 remains an independent selection
lane. [Planning/15](../../planning/15-live-scientific-backend-console-integration-plan.md#15-immediate-action)
defines D1 external phase references through actual association/location/arrivals
and D2 exact /5 application selection, unselected system hypotheses and direct
station motion. Development outputs remain distinct from qualified H2.

Clarifications to the advice: retrospective phase files plus an assumed delay
remain historical/modeled-availability evidence, not causal captured latency.
C3/mode gates still control notification presentation; development work adds only
previews until those gates pass. Direct observed motion remains independent of
source association. No new acquisition, live activation, warning delivery, merge
or public release is authorized by this rework.

## Prototype preserved, runtime restored

The [recoverable archive](../../../target/validation/travel-time-prototype-set-aside-20261009.zip)
contains all eleven working files, four original tracked versions, the tracked
patch and a hash manifest. SHA-256:
`a65450bd0bc905afcdc493e728cb53d2e77b8a6b30dc57c7d618347f3ec4b2ef`.
[Disposition metadata](../../../target/validation/travel-time-prototype-set-aside-20261009.json)
records exact paths. Only these own unreleased edits were removed; production
source is restored to b482077. No standalone travel capability is delivered.

Initial checks: five pass/one fail for coefficient JSON roundtrip. Selective exact
decimal-token parsing fixed the one-ulp difference for `5.8995998830589516` (bits
`40179930b634e4fd`), with 2,048 roundtrip cases passing. Subsequent focused checks:
77 pass/one fail, because the new CLI expected hex while released ContentHash
Serde emits byte arrays. Both logs remain under target/validation. Future file
identity work must preserve original bytes, actual interpreted coefficients and
released readers; do not change global hash serialization to fix an unreleased CLI.

## Optimizations deferred pending focused implementation

The review also proposed dropping duplicate cargo check/Clippy work, reducing dev
debug information, isolating heavy nextest tests and gating heavy draft hosted
jobs. These runtime/tooling changes are not implemented by this documentation
rework; make a bounded measured change if their cost remains a bottleneck. Keep
serial Windows build/test settings after the observed resource failures. The
review's locator query-count estimate is not a measured budget. Hosted billing
refusal does not establish that CI frequency caused an account payment problem.

Validation for this deliverable is documentation links, consistency, UTF-8,
spelling and diff checks, archive integrity, unchanged runtime/matrix/frozen
material, and retained last-code aggregate identity. No new scientific pass,
speedup, completion promotion or independent-review clearance is claimed.

Focused checks pass: seven UTF-8 documents, spelling and both repository diffs,
36 local links (including used anchors), four retained hashes and all 16 archive
file hashes. Completion assessment is unchanged: 20 implemented / 30 partial /
46 not implemented / one superseded, zero invalid/stale, software complete false.
Runtime source, matrix criteria and frozen records are unchanged. The last full
code aggregate remains b482077; this documentation task does not rerun it.
