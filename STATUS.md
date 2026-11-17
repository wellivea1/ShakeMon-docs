# Project status — 2026-11-17

## Current goal and milestone

Deliver the continuous multi-source EEW objective, then all 96 required release
criteria, applicable evidence and final `cargo xtask ci`, with
`software_complete=true` and zero invalid/stale rows. [GOAL_PROMPT](GOAL_PROMPT.md)
remains stable. [ADR-0105](decisions/0105-continuous-regional-runtime-and-review213.md)
orders regional runtime/state → measured native science → independent signed
shadow delivery → scale and remaining completion. Operational qualification is
separate; intermediate PRs and component counts do not complete this goal.

[Draft PR #214](https://github.com/wellivea1/seismic-code/pull/214) is published at
`8468327`. The [clean local aggregate](../target/validation/regional-shadow-milestone-ci-retry-20261117-execution.json)
passed 2447 Rust tests with 30 skips and 410 Python tests with one deselection
in 1460.273 seconds, including both policy graphs, strict workspace/fuzz Clippy,
docs, references and smoke. The [first attempt](../target/validation/regional-shadow-milestone-ci-20261117-execution.json)
stopped compiling the public fixture exporter. The retry requires its real receipt.

The finite regional daemon pools exact subscriptions, including blank locations,
pins metadata, isolates station loss and preserves bounded closed progress.
Checkpoint/1 and v5 execution distinguish confirmed frontiers and unknown
captured intervals. [Recovery and lease checks](../target/validation/regional-confirmed-checkpoint-focused-20261117-execution.json)
cover killed processes and late I/O. Before this milestone, `9edd85d`
[passed its aggregate](../target/validation/maintained-time-ci-20261117-execution.json) after replacing unmaintained chrono.

The selected shadow DSP lane uses the same once-stamped input as capture.
[Core comparisons](../target/validation/prepared-input-dsp-regional-hook-20261117.json) matched 32 canonical
frames from 96 authored inputs before disk writes, and 1236 original ABJF samples
across 14 frames with unavailable canonical motion. The [raw-writer regression](../target/validation/raw-writer-deadline-20261117.json)
requires sealed intake and a responsive runtime after a blocked write outlives
its acknowledgement and drain deadlines. A real receipt gates ordinary products.

[Milestone WSS loopback](../target/validation/regional-shadow-dsp-milestone-natural-20261117.json)
consumed three original packets under an authored paced schedule and emitted
three provisional frames. In the fixed-interval case, all 12 packets were
captured. Three reached shadow DSP, three exceeded queue age and six had stale
generations. Burst input also hit station drain deadlines. The
[blank-location cold successor](../target/validation/regional-blank-location-natural-loopback-20261117.json)
withheld all three intentionally resent old packets. These are component checks.

The published reader still waits for each capture acknowledgement before its
next read. The subsequent local recorded-series work retains station state
across bounded inputs. Its [three-packet WSS comparison](../target/validation/recorded-regional-series-natural-20261117.json)
preserves split/unsplit science rows. The sustained 4110-input test, scoped
loss and explicit cold failover are later local changes, outside the published gate.

Prior [714-frame](../target/validation/response-design-cache-natural-20261114-execution.json)
and [358-frame cold/loss](../target/validation/maintained-time-cold-natural-20261117-execution.json)
results retain their original scope. The [interval check](../target/validation/regional-confirmed-checkpoint-natural-20261117.json)
withheld 29 of 612 original records around an authored cut. Source-track refusal
preserves independent motion. [Off-grid source evidence](../target/validation/review213-source-search-validation-20261114.json)
remains authored. Continuous network operation, retention, exact recovery,
native science, regional policy/receiver integration and qualification remain open.

The [roadmap assessment](../target/validation/prepared-input-completion-status-20261117.json) remains
20 implemented / 52 partial / 24 not implemented, 96 required, zero invalid/stale
and `software_complete=false`. Provider acquisition limits remain in force.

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
| Matrix | [Current assessment](../target/validation/prepared-input-completion-status-20261117.json): 20 implemented / 52 partial / 24 not implemented / one superseded; zero invalid/stale; software incomplete |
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

Hosted [run 529](https://github.com/wellivea1/seismic-code/actions/runs/44138982217)
again refused all 24 jobs before execution; a sampled annotation identifies
payment/spending limits; [receipt](../target/validation/pr214-hosted529-refusal-20261117.json).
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

Allow bounded regional intake to continue while a raw acknowledgement is pending.
Preserve per-write storage checks, confirmed resume cursors and explicit crash-tail
uncertainty. Verify the recorded-series milestone separately from the published gate.
