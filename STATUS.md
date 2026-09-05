# Project status — 2026-09-05

## Current task

Documentation/plan refactor: implement proportionate development and finishable
tasks under [ADR-0081](decisions/0081-proportionate-development-and-bounded-task-completion.md).
This is a documentation task, evidence class 7; scientific/runtime verdicts
below are retained from their existing evidence.

Current scientific iteration: 3. The qualified-count product path is partial.
The standing scientific branch is codex/exp0018-count-export-evaluate and
contained seven pre-existing modified/untracked source files when this task
started. Preserve that pending implementation.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 25 partial / 50 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Station detection/picking | Engineering paths; thresholds unselected |
| Gate A/C1 | No passing natural stream class |
| Live development capture profile | Planned; current application entry points refuse provider execution |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Last recorded complete code aggregate, from the 2026-09-01 cursor:

- public main: 51c3aa878aa29942c2a49e878f09b29d4565876b;
- tree: d2efac7525c7e68965c280f1558c96804c7b73ac;
- cargo xtask ci: pass; 1,772 Rust tests, 301 selected locked Python tests,
  1 registered test deselected, 23 immutable-v1/30 current-v2 libmseed cases,
  and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0;
- [qualified-count product report](evidence/reports/2026-09-01-exp0018-qualified-count-product-reachability.md).

These are recorded prior results, not a fresh gate on the current working tree.
Hosted aggregate evidence is incomplete; the last recorded PR #171 annotation
reported account billing/spending refusal. Do not poll unchanged account failure
or claim that zero-step jobs tested the code.

## Scientific cursor

Use the existing qualified native-count representation and unselected recursive
STA/LTA adapter. Metadata units, response, sensitivity, epochs, source identity,
sample ownership, resets, and time remain explicit; counts are not a physical
amplitude product.

Historical dispositions remain unchanged:

- EXP-0013: numerical failure; no detector-selection authority.
- EXP-0014: insufficient profile evidence.
- EXP-0015/0016: header discovery/public profile qualification only.
- EXP-0017: terminal insufficient evidence after required diagnostic artifacts
  exceeded the cap; no emitted numerical result.
- EXP-0018: registered count-domain strategy; public product path partial;
  no natural scientific verdict.

Canonical links:
[experiments](evidence/experiments/README.md),
[EXP-0017 result](evidence/reports/2026-09-01-exp0017-observed-profile-qualified-admitted-sample-evaluation.md),
[ADR-0080 representation](decisions/0080-use-qualified-count-domain-passband-for-first-detector-development.md).

Development checks now follow planning/03 and planning/09: inspect and reuse
permitted development data; preserve previous outcomes; fix engineering
failures without requiring a new strategy. Frozen experiment claims still
require their exact contracts. No holdout or old verdict is reclassified.

## Live and standing lanes

- Existing injected capture, continuity, metadata, format-2 storage, shutdown,
  restart classification, host-verifier and parser-test foundations are present.
  Reuse them; do not prepare another general verification framework.
- The simpler development acquisition profile needs an application/configuration
  integration with focused failure tests before network use.
- Registered RT0 commissioning remains blocked by named independent review,
  actual host remediation/clock verification, and an all-pass activation.
  [Review inventory](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md)
  retains mechanical/L1 pass, commissioning not_ready, independent review
  not_run, G04 no_go, and aggregate activation no_go.
- The prior Windows host result remains no-go, including unavailable clock
  offset/uncertainty and unresolved filesystem/ACL evidence.
  [Host report](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md).
- No live provider health was observed during this documentation task.
  No capture, host mutation, provider contact, or retention action occurred.
- H1 remains available for user testing. Work on concrete correctness,
  accessibility, misleading-state, and required product views.
- Public release, provider-data redistribution, external warning qualification,
  and protective action remain outside current authority.

## Refactor checks and changed risk

Documentation checks pass: all 97 completion IDs/criteria/states are unchanged;
the existing completion executable reports zero invalid/stale rows and the
expected incomplete release verdict. Local links and diff formatting pass.
All seven pre-existing source-file hashes are unchanged; old decisions,
registrations, results and policy JSON have no changes. Current continuation,
commissioning and development-debugging instructions are reconciled.

Required startup reading is now AGENTS plus this cursor, about 2,000 words,
instead of the previous roughly 50,000-word five-document set. The matrix is
198 lines instead of 3,307; detailed evidence remains in existing history.
The documentation deliverable is complete. No scientific/runtime gate was rerun.

The process now separates engineering, scientific evidence, and deployment.
The principal residual risk is mistaking a development pass for qualification;
claim limits and runtime checks remain explicit. Development speed and usage
savings have not been benchmarked.

## One next bounded action

Finish the existing count-domain Rust/Python fixture and reference contract on
the pending branch. A real production artifact must traverse the independent
reference with matching identity, timing, reset, and bounded diagnostic behavior.
Run focused checks and one integrated code gate; deliver that engineering task.
It does not require a private run or a new execution binding to count as complete.

Choose the next task from [GOAL_PROMPT](GOAL_PROMPT.md) after that deliverable.
