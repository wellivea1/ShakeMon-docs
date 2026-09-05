# Project status — 2026-09-05

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. The goal and milestone sequence remain in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

Current scientific iteration: 3; campaign milestone 1. Versioned first-sample
count conditioning resolves the demonstrated raw-offset reset artifact;
integrated count-path invariants and both natural numerical comparisons pass.
**Gate A remains insufficient evidence** for exact-source impulsive-arrival
review coverage. The result and artifact identities are in the
[development review](evidence/reports/2026-09-05-first-sample-anchor-development-review.md).

Source branch: codex/qualified-count-causal-anchor. Source commit
982ecff8c9463ffab1b728692c32aa96a15cf667; the source worktree is clean.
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

- source commit: 982ecff8c9463ffab1b728692c32aa96a15cf667;
- tree: 7a8b1c8d047d42e3c4616ba6f1312979286ccdd9;
- cargo xtask ci: pass; 1,781 Rust tests, 334 selected locked Python tests,
  1 registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases, and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0;
- 11 focused core count, 4 station and 32 Python development/profile-plan tests
  pass; ADR-0082 selects first-sample conditioning, with the v1 path retained.

Hosted aggregate evidence remains incomplete. The last recorded PR #171
annotation reported account billing/spending refusal. Do not poll unchanged
account failure or claim that zero-step jobs tested the code.

## Scientific cursor and exact blockers

The natural main and supplemental runs compare 1,151,069 samples in total with
zero samplewise tolerance violations and zero best-fit lag. All six observed
profiles occur across the retained windows. Quiet/noisy and catalog contexts,
reset classes and rare profiles have inspectable bounded plots. This is
historical scientific replay without latency claims, not detector accuracy.

The versioned first-sample anchor makes authored constant offsets exactly zero
while preserving raw ownership, native time and 150-sample warmup. Packetization,
translation, station isolation/interleaving, prefix, reset, restart, unavailable
recovery and rollback checks pass through the count composition. The independent
SciPy oracle uses constant-prehistory SOS state on uncentered raw counts.

Codex inspected 22 plots, without assigning phase/morphology labels. Provider
metadata supplies an exact CI.PASC.00.HHZ emergent reference. A bounded 29-file
search found no exact target impulsive reference; found impulsive labels use
different channels or locations. Gate A needs an inspectable exact-source
impulsive case with defensible morphology provenance, or qualified analyst
classification of an existing exact-source case. Detector tuning remains gated.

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
- This task verified and locally replayed the same 33 development objects.
  Separately retrieved 29 public SCEDC phase-metadata files / 220,582 bytes under
  the existing source grant, with bounded requests and verified hashes. No new
  waveform acquisition, protected access, live capture, host mutation or
  redistribution occurred. Payloads, sidecars and plots remain outside Git.
- H1 remains available for user testing. Public release, external warning
  qualification and protective action remain outside current authority.

## Completion boundary and one next bounded action

The conditioning and invariant deliverable is implemented, checked and
reviewable. Matrix states remain unchanged: 97 total / 96 required, zero
invalid/stale rows, software complete false. Its incomplete assessment exit is
expected. The overall campaign remains active.

Implement milestone 2's bounded development acquisition profile through existing
application configuration and adapters, with focused failure tests and a permitted
read-back-verifiable smoke run. Existing runtime activation restrictions remain
until the development mode is implemented. Retain the specific Gate A morphology
gap, zero-state baseline and all frozen results; do not tune detectors or promote
Gate A from numerical agreement alone. Finish each increment under ADR-0081.
