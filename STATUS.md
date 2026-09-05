# Project status — 2026-09-05

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. The goal and milestone sequence remain in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

Current scientific iteration: 3; campaign milestone 1. The inspectable
qualified-count development exporter/reference is implemented and exercised on
the retained natural development data. Both streams pass numerical comparison;
**Gate A remains insufficient evidence** pending reset-transient handling and
integrated count-path invariants. The complete result and retained artifact
identities are in the [development review](evidence/reports/2026-09-05-qualified-count-development-gate-a.md).

Source branch: codex/exp0018-count-export-evaluate. Source commit
494f05c841c0b0097120c4442028131322a80479; the source worktree is clean.
No push or merge was performed for this deliverable.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 25 partial / 50 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Station detection/picking | Engineering paths; thresholds unselected |
| Gate A / C1 | Development numerical comparison passes; Gate A insufficient; registered C1 not run |
| Live development capture profile | Planned; current application entry points refuse provider execution |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-09-05:

- source commit: 494f05c841c0b0097120c4442028131322a80479;
- tree: 65edbaa0da4fe19a41867d13386e9dbebf497fce;
- cargo xtask ci: pass; 1,774 Rust tests, 333 selected locked Python tests,
  1 registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases, and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0;
- 31 focused development/frozen-path tests pass; no new production DSP rule.

Hosted aggregate evidence remains incomplete. The last recorded PR #171
annotation reported account billing/spending refusal. Do not poll unchanged
account failure or claim that zero-step jobs tested the code.

## Scientific cursor and exact blockers

The natural main and supplemental runs compare 1,151,069 samples in total with
zero samplewise tolerance violations and zero best-fit lag. All six observed
profiles occur across the retained windows. Quiet/noisy and catalog contexts,
reset classes and rare profiles have inspectable bounded plots. This is
historical scientific replay without latency claims, not detector accuracy.

Visual inspection found raw-offset transients after zero-state resets. In an
authored constant -5,000-count reference case, the first sample eligible after
the 150-sample warmup is approximately +145 counts. Numerical equivalence does
not settle this readiness concern. No replacement initialization, warmup or
detector threshold has been selected. Count-product packetization, station
interleaving, prefix and restart evidence also needs an integrated check.

Frozen outcomes remain unchanged: EXP-0013 numerical failure; EXP-0014
insufficient profile evidence; EXP-0015/0016 header/public qualification only;
EXP-0017 terminal insufficient evidence after the diagnostic cap; EXP-0018
registered but not run. The current development outputs have distinct identities
and cannot be presented as that frozen trial or independent human review.

Permitted development inspection and retries follow planning/03, planning/09
and ADR-0081. Protected inputs and old results retain their recorded roles.

## Live and standing lanes

- Existing injected capture, continuity, metadata, format-2 storage, shutdown,
  restart classification, host-verifier and parser-test foundations remain.
- The simpler development acquisition profile needs application/configuration
  integration and focused failure tests before network use.
- Registered RT0 remains blocked by named independent review, actual host
  remediation/clock verification and all-pass activation. The [review inventory](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md)
  retains mechanical/L1 pass, commissioning not_ready, independent review
  not_run, G04 no_go and aggregate activation no_go.
- The prior [Windows host result](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md)
  remains no-go: unavailable clock offset/uncertainty and unresolved filesystem/
  ACL evidence. No host mutation or new live provider health was observed.
- This task verified the 33 retained development objects and used them locally.
  No provider contact, acquisition, protected access, retention change or
  redistribution occurred. Private waveforms, sidecars and plots remain outside Git.
- H1 remains available for user testing. Public release, external warning
  qualification and protective action remain outside current authority.

## Completion boundary and one next bounded action

The development tooling and comparison deliverable is implemented, checked and
reviewable. Matrix criteria remain unchanged: 97 total / 96 required, zero
invalid/stale rows, software complete false. Its incomplete assessment exit is
expected. The overall campaign remains active.

Diagnose cold-start/reset offset transients with authored constant,
offset-plus-onset and discontinuity cases. Establish a reviewable causal
initialization/eligibility choice and independent reference, and add the exact
count-product metamorphic invariants before a changed natural rerun. Preserve
the zero-state baseline and all frozen results; do not tune detectors or promote
Gate A from numerical agreement alone. Bounded development acquisition remains
an independent next milestone. Finish and check each increment under ADR-0081.
