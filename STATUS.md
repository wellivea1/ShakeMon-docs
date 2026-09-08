# Project status — 2026-09-08

## Current goal and milestone

Active maintainer-requested campaign: experimental software completion against
all required matrix criteria. The goal and milestone sequence remain in
[GOAL_PROMPT](GOAL_PROMPT.md#active-completion-campaign--2026-09-05).
Software completion remains distinct from operational qualification.

Campaign milestone 2: bounded development acquisition is implemented and a
three-record provider capture passes readback. Application StationXML refresh
and pinning remain open. Scientific iteration 3 retains the milestone 1
first-sample conditioning result and passing natural numerical comparisons.
**Gate A remains insufficient evidence** for exact-source impulsive-arrival
review coverage. Scientific artifact identities remain in the
[development review](evidence/reports/2026-09-05-first-sample-anchor-development-review.md).

Source branch: codex/development-seedlink-capture. Source commit
c40daf0af5a84cf00103bb6c4e154a7f37388d73; the source worktree is clean.
No push or merge was performed for this deliverable.

## Capability and last recorded checks

| Item | Recorded state |
| --- | --- |
| Completion rows | 21 implemented / 25 partial / 50 not implemented / 1 superseded |
| Historical playback | User-testable backend, waveform, station products, console, GIS and private sites |
| Station detection/picking | Engineering paths; thresholds unselected |
| Gate A / C1 | Development numerical comparison passes; Gate A insufficient; registered C1 not run |
| Live development capture profile | Schema 4 eewctl/eewd capture works; application metadata refresh pending |
| Registered RT0 provider run | No recorded run; activation remains no-go |
| Association/location/magnitude | No authoritative end-to-end implementation |
| Ground motion/decisions/public alerts/protective action | Absent |
| Software complete / operationally qualified | false / false |

Latest complete local aggregate, 2026-09-08:

- source commit: c40daf0af5a84cf00103bb6c4e154a7f37388d73;
- tree: 5ed08eedaf6153a92b3389c8caaeddf3d26050d4;
- cargo xtask ci: pass; 1,791 Rust tests, 334 selected locked Python tests,
  1 registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed
  cases, and 43,785 deterministic parser cases;
- platform: Windows x86_64 MSVC, Rust 1.97.0;
- log: target/validation/development-capture-ci-cache-access-20260908.log;
  SHA-256 e600353510ad1c851449ba72c1da460753a03f2f59b091d7389606181125aef0;
- focused coverage includes schema isolation, read-only doctor, reconnect,
  duplicate/gap handling, identity rejection, receipt-clock failure, ingress
  bounds, storage preflight and persistence deadlines. Configuration received
  Claude Opus 5 xhigh review; runtime review and validation were local.

The initial parallel aggregate hit an existing 60-second fuzz-test timeout;
the isolated test passed in 35 seconds. The final aggregate passed with one
test worker and permission for the standard advisory cache. No test threshold
or gate was relaxed. All eleven execution-source hashes match this commit.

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

## Development capture and standing lanes

- Schema 4 uses the existing serial Rust capture owner, finite guard and
  immutable writer. Each run requires a fresh root outside Git. Receipt UTC is
  unqualified; offset, uncertainty and data age remain unknown. This is real
  development acquisition, with no complete-exposure or scientific claim.
- EPOS-France rtserve.resif.fr:18000, SeedLink 3 plaintext, FR.ABJF.00.HHZ:
  one connection, three received/captured/decoded/readback-verified records,
  1,560 transport bytes, six finalized raw files, zero observed exclusions,
  transport failures or unresolved complete frames. Two wire-sequence
  discontinuities do not establish missing waveform samples. Stopped at the
  configured three-record cap; the legacy termination label does not mean RT0.
- Run bounds: 60 seconds, 12 complete frames, 32,768 complete-frame bytes and
  one retry. A bounded 325-byte public channel-metadata response identifies
  100 Hz. This one-off retrieval is not application metadata refresh/pinning.
  [Provider policy](https://seismology.epos-france.fr/data-policy/) records
  open permanent FR data under CC BY 4.0; attribution: Epos-France (1962),
  RLBP, DOI 10.15778/RESIF.FR. Retention is seven days, operator managed.
- Private prefix: C:/Users/Guardian/Documents/seismic-corpus-private/epos-france/
  development-smoke-20260908T120818Z. Sibling configuration and execution
  records and the run's start/result/raw artifacts preserve provenance.
  SHA-256 configuration: f4f0b141c073817d6a889e8279f65bc933a67b93235d1fca80787f710b15f2fc;
  execution: dcebb23fca9bf3bf205ff75e3020fd0f5c80aac1ca23f4cac3bab818f64f264a;
  result: 3242ff5f668a542ee765db56f56bc4a71337a04c35514c17c4e2c69292feba69.
  Existing provider verify independently reverified all three raw records.
  Payloads remain outside Git; no redistribution, protected access or RT0 run.
- Application StationXML refresh remains disabled. Reuse the existing bounded
  HTTPS client, refresh controller and metadata pin owner for development mode.
- Registered RT0 remains blocked by named independent review, actual host
  remediation/clock verification and all-pass activation. The [review inventory](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md)
  retains mechanical/L1 pass, commissioning not_ready, independent review
  not_run, G04 no_go and aggregate activation no_go.
- The prior [Windows host result](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md)
  remains no-go: unavailable clock offset/uncertainty and unresolved filesystem/
  ACL evidence. No clock/ACL remediation occurred; the bounded smoke does not
  establish standing-lane health or trusted data age.
- H1 remains available for user testing. Public release, external warning
  qualification and protective action remain outside current authority.

## Completion boundary and one next bounded action

The bounded raw-acquisition deliverable is implemented, checked and
reviewable. Matrix states remain unchanged: 97 total / 96 required, zero
invalid/stale rows, software complete false. Its incomplete assessment exit is
expected. The overall campaign remains active.

Integrate the existing bounded HTTPS StationXML client and refresh controller
into development mode, pinning exact metadata before the daemon's bounded
normalization queue. Check refresh failure/staleness and raw preservation.
Retain unknown clock/data age, the specific Gate A morphology gap, zero-state
baseline, registered RT0 controls and all frozen results. Do not tune detectors
or promote Gate A from numerical agreement. Finish each increment under ADR-0081.
