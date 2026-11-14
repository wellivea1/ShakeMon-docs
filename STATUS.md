# Project status — 2026-11-14

## Current goal and milestone

Deliver the maintainer's continuous multi-source EEW objective, then the complete
experimental release candidate: all 96 required criteria, applicable evidence,
final `cargo xtask ci`, and `software_complete=true` with zero invalid/stale rows.
[GOAL_PROMPT](GOAL_PROMPT.md) sets the stable campaign.
[ADR-0105](decisions/0105-continuous-regional-runtime-and-review213.md) integrates
[review #213](https://github.com/wellivea1/seismic-code/issues/213): continuous
regional ingress/state → measured native science → independent signed shadow
receiver → scale and all remaining completion work. Software completion remains
distinct from operational qualification.

The static review is corroborated at `f3dba6c`: one-station provider-driven live ingress,
finite lifetime retention, shared source/motion failure, persistence before
science, and transport-bound grouping remain. Existing multiplexing/resume
primitives are reusable; capture-tee ledger admission still blocks and the
normalizer requires a real CaptureReceipt. The review is not executed runtime
or scientific qualification.

The isolated `codex/continuous-regional-runtime` branch now contains `637e943`:
a network-free recorded ingress consumer, actual multiplexed negotiation,
independent connection/station cursors and station-owned native processing.
Seven authored integration checks, 20 daemon CLI/ownership checks and strict
daemon Clippy pass, including split FDSN v4 `.2D`/`.3D` selectors, blank locations,
input/conflict refusal and global clock failure inside a station kernel.
A retained natural routing comparison passes for 612 original records/six stations:
literal summaries and zero native outputs match the existing processors. It used
the initial routing binary and authored sample-end clocks, not final-candidate
accuracy/latency evidence; [receipt](../target/validation/recorded-regional-natural-20261114-execution.json).
This remains a finite draft increment: no automatic redundant failover,
partial-overlap reconciliation, continuous retirement/restart or network authority.
The source-search commit `5de28eb` is integrated there as `0326d25`.
`7a87075` adds typed source resource/deadline refusal: the finite source track
disables and withdraws its last returned bodies while motion/direct fields retain
literal equality to the source-free run. Authored failure-first, original-body
withdrawal and global-clock checks pass. Budgets and scientific criteria remain.
The clean combined candidate `eba2731` passes its own [aggregate](../target/validation/recorded-regional-and-source-isolation-bounded-ci-20261114-execution.json):
**2397 Rust / 26 skips; 410 Python / one deselected** in **1552.681 seconds**.
The earlier four parallel-load timeouts remain retained; all four and the full
repeat pass at two nextest processes with original deadlines and unchanged source.
No completion row is promoted. The separate supervised-ingress checkout remains
uncommitted development and is outside this aggregate's scope.

Root delivered the architecture disposition and opt-in bounded off-grid search at
`5de28eb392a799516cad67b1132523f0695f9902`, on `codex/review213-source-search`.
The [source-search check](../target/validation/review213-source-search-validation-20261114.json)
retains the failure-first authored case, legacy serialization/hash/numerical
compatibility, original acceptance limits and actual historical/system/live
consumers. Its clean Windows aggregate passes **2386 Rust / 25 skips; 410 Python /
one deselected** in **2121.222 seconds**. This is not natural accuracy or calibration.

The active Sol Max full-completion goal continues through supervised ingress,
continuous retirement/restart, measured science and independent shadow delivery.
The current assessment remains 20 implemented / 52 partial / 24 not implemented,
with 96 required rows, zero invalid/stale, and `software_complete=false`.

## Last valid integrated checkpoint and pending work

Main/primary source remains the [PR #211](https://github.com/wellivea1/seismic-code/pull/211)
merge `f3dba6cc693ce44a56b3c1f0ee175c970df96abe`, tree
`702c2838e4365f06c16727ab46e4de8566b8b749`, identical to tested
`559156c07d5f758038e0a638448604de710c3c96`;
[checkpoint](../target/validation/map-notices-merged-validation-20261114.json).

- The [clean aggregate](../target/validation/map-notices-final-integrated-ci-20261114-execution.json)
  passes **2378 Rust / 25 opt-in skips; 410 Python / one deselected** in
  **1238.282 seconds**, including strict workspace/fuzz Clippy, both dependency
  graphs, Rustdoc/doctests, numerical/parser references and deterministic smoke.
- [Windows ASan](../target/validation/repair-ui-phase-local-asan-20261114/retained-binaries.json)
  retains all 64 protocol tests and 100,000 cases each for StationXML/configuration.
  Other platforms/sanitizer targets remain gaps.
- The [three-cut natural repeat](../target/validation/repair-ui-phase-natural-comparison-20261114.json)
  preserves 11,911,792 snapshot bytes and all 30 original input files at
  545/570/900 seconds. Scientific values, clocks, identities and lineage match.
- Selected identity/input scrolling, waveform reachability, narrow map keys and
  bounded map notices are merged. [Latest native review](../target/validation/map-notices-native-validation-20261114.json)
  retains seven full final captures across compact/wide and actual 1.50 scale;
  clipped/earlier findings remain explicit. This is not independent AT or complete
  platform/device qualification.
- Preserve draft [PR #212](https://github.com/wellivea1/seismic-code/pull/212),
  `codex/graticule-chrome-clearance` at `584d5fa3da55a7000ad56c97bd2ab2d5c4ac1e1e`.
  Its 204 console tests and strict Clippy pass; final native pan/zoom follow-through
  and a clean aggregate remain pending. Do not treat it as merged or let another
  UI-polish sequence displace continuous-runtime work.
- Earlier #204 retains the #198–206 repair integration and original draft history.
  [Checkpoint](../target/validation/repair-ui-phase-validation-20261114.json).
  #207 merged the preliminary ShakeMon README and guides; the scoped
  [publishing boundary](policies/PUBLISHING.md) remains private.

## Scientific dependencies and limits

| Item | Current recorded state |
| --- | --- |
| Matrix | [Completed assessment](../target/validation/repair-ui-phase-completion-status-20261114-execution.json): 20 implemented / 52 partial / 24 not implemented / one superseded; zero invalid/stale; software incomplete |
| Gate A | Scoped counts /3 and physical /5 passes for exact recorded development families/configurations on Windows MSVC |
| Native picking | Unselected; human/adjudicated labels and adequate event/continuous-noise evaluation remain absent |
| Six-station path | 37 native candidates and six picks: one S and five excluded indeterminate assessments; unchanged system-source support requirement is not met; demonstrated source uses external references |
| Input timing | Source-clock accuracy unknown; fixed 250 ms DJJ live case still fails; backlog processing is not timely coverage |

The original 284-candidate/52-unreviewed-pick census, masks, exclusions and failed
natural-gap diagnostic remain frozen. Four fifteen-minute floors pass; the
30,000 diagnostic still lacks 14,650 samples. PASC location `00` differs from
reference `10`; GSC HN differs from HH. Only WSS/DJJ native picks share those
exact reference channels. [Evidence and remaining scope](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md).

The /6 development exporter consumes actual station frames with all 43,518 valid
vertical bits, arrays, masks and clocks matching the validated GR2 component.
Historical backend/UI still select /5; GR2 motion remains unavailable there.
Merged phase diagnostics preserve actual arguments, measurements and unselected
products; neither increment selects a method or establishes phase truth.

## Standing lanes and external dependencies

Hosted [run 519](https://github.com/wellivea1/seismic-code/actions/runs/43621242131)
refused all 24 jobs before execution for billing/spending limits;
[receipt](../target/validation/pr211-hosted519-refusal-20261114.json).
The maintainer requests local checks; the existing
[local-evidence fallback](implementation/ci-and-branch-protection.md) remains.
Do not alter account/workflow/check requirements or count unexecuted jobs as passes.
Linux/macOS, independent review, devices, clock qualification, protected/prospective
evidence and release clearance retain their named gates.

The selected-inspector Opus advisory is scoped to its supplied source.
The later waveform quota refusal supplies no review. Existing informational
RUSTSEC-2026-0370/0371/0372 exceptions remain limited to the chosen accessibility
stack under [ADR-0032](decisions/0032-rust-native-visualization-stack.md).

Last EPOS-France capture remains September 8: three records / 1560 bytes, one
metadata snapshot and three receipts. No active capture handle or qualified
standing health is established. Rights: CC BY 4.0, Epos-France (1962), RLBP,
DOI 10.15778/RESIF.FR. RT0 remains no-go pending its review/host/clock/activation.
SCEDC development inputs retain direct-grant terms and original receipts/hashes;
no new acquisition, redistribution or longer network run is authorized here.
External warnings and protective action remain disabled; official alerts remain
primary where available.

## One next bounded action

Finish the supervised daemon adapter using the committed connection/station owners
and real capture receipts; check saturation and independent failure. Add bounded working
state, scoped recovery and restart watermarks before claiming continuous runtime;
preserve the finite modes and provider restrictions.
