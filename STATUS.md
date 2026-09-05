# Project status — 2026-09-05

## Current goal and milestone

Active maintainer-requested campaign: bring the project to experimental software
completion against all required matrix criteria. The goal, milestone sequence,
acceptance checks and external dependencies are in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

Current scientific iteration: 3. The first engineering deliverable in campaign
milestone 1 is complete: the qualified-count production exporter and independent
reference compose on an authored waveform/metadata fixture. Natural Gate A is
still open. Evidence class: synthetic/fault and component tests.

Source branch: codex/exp0018-count-export-evaluate. The seven previously pending
source files were preserved and completed; the source worktree is clean.
No push or merge was performed in this task.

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

Latest complete local code aggregate, 2026-09-05:

- source commit: f5a7d551c2dd5023859afc00d82e81d92bd29cd6;
- tree: 0d65c4e0935255ed4ecebfd2b6b766b6006738ca;
- cargo xtask ci: pass; 1,774 Rust tests, 319 selected locked Python tests,
  1 registered test deselected, 23 immutable-v1/30 current-v2 libmseed cases,
  and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0;
- [authored composition results](../research/eew-reference/VALIDATION.md#qualified-count-composition--2026-09-05).

This is a fresh local gate on the recorded source candidate. Hosted aggregate
evidence is incomplete; the last recorded PR #171 annotation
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
- EXP-0018: registered count-domain strategy; production/reference engineering
  contract checked on authored data; no natural scientific verdict.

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
- No live provider health was observed. No provider capture, host mutation,
  provider contact, or retention action occurred. The existing development
  acquisition receipt was located and its recorded SHA-256 matched; no natural
  waveform evaluation was performed.
- H1 remains available for user testing. Work on concrete correctness,
  accessibility, misleading-state, and required product views.
- Public release, provider-data redistribution, external warning qualification,
  and protective action remain outside current authority.

## Engineering result and completion boundary

Fresh `cargo xtask completion-status --json` assessment: 97 total / 96 required
rows, 21 implemented / 25 partial / 50 not implemented / 1 superseded,
zero invalid/stale rows; software complete and operationally qualified are false.
Its exit status 1 is the expected incomplete-roadmap result.

Fixed a dotted-ID/canonical-ID mismatch that made exporter resets ineffective,
separated warmed-up from comparison-interval sample counts, corrected Windows
PNG flushing, and cleaned up diagnostics after result-encoding failures.
Nine focused composition tests pass, including deterministic/no-clobber export
and injected diagnostic-cap, result-encoding and result-write failure cleanup.

Both authored streams: 1,138 filtered / 238 warmed-up / 138 compared samples,
six explicit resets, zero retained streams, maximum compared error 7.134e-12
counts and zero tolerance violations. Five bounded PNGs were emitted and one
reset plot inspected. The tiny fixture remains insufficient for the registered
sample floor; this does not pass natural Gate A or select a detector.

## One next bounded action

Run an inspectable Gate A development check on the recorded 33-object SCEDC
development set, using the actual qualified-count production path and independent
reference. Resolve the existing local inputs, verify their rights/identity and
development role, and keep outputs outside Git with honest evidence labels.
Use ADR-0081 for development diagnosis/retries; any command claiming the named
EXP-0018 frozen run must still satisfy its exact registration. Preserve all old
results and protected controls. Diagnose concrete failures before promotion.

Continue with the next unblocked [campaign milestone](GOAL_PROMPT.md) after that
deliverable; complete and check each increment under ADR-0081.
