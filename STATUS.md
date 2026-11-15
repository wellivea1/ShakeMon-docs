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

[Draft PR #214](https://github.com/wellivea1/seismic-code/pull/214), clean `1b484e9`,
adds recorded regional ingress with actual multiplexed negotiation, station-owned
native processing, exact split FDSN v4 selectors and explicit redundant refusal.
Typed source capacity/deadline refusal disables/withdraws only the finite source
track; original motion/direct fields remain literally equal to the source-free
run. Opt-in off-grid search is integrated with unchanged scientific criteria.
Its latest [aggregate](../target/validation/response-design-cache-storage-repeat-ci-20261114-execution.json)
passes **2419 Rust / 27 skips; 410 Python / one deselected** in **1492.065 seconds**.
Earlier failures remain retained. The cache aggregate first hit zero disk bytes
and failed 56 storage checks; generated workspace artifacts were cleared and the
unchanged-source repeat disabled incremental builds, preserving original deadlines.

The [natural routing check](../target/validation/recorded-regional-natural-20261114-execution.json)
passes literal summaries/zero native outputs for 612 original records/six stations.
It used the initial routing binary and authored sample-end processing clocks;
this is routing equivalence, not final-candidate detection or latency evidence.

The same tested head pools enabled finite profiles into production provider
connections with real durable receipts, pinned metadata, bounded station workers
and journal. No external provider contact or longer capture was run.
The selected mode adds opt-in native group retirement,
closed input progress and a distinct producer identity. Core frontier, unchanged
legacy-hash, 40-document/32-group, pending-overload, scoped reset and actual provider
checks pass. The [natural frame comparison](../target/validation/response-design-cache-natural-20261114-execution.json)
preserves all retained values in 714 frames (45 canonical), from 612 original
records/six stations, with authored sample-end clocks and unchanged metadata.
The bounded design cache's result matches frozen `afa0bce` byte for byte; no timing claim.
Continuous operation/restart, automatic failover, blank-location network profiles,
regional source/policy/client integration and live qualification remain open.
No verdict is promoted; finalized cold-predecessor recovery is being checked separately.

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
| Matrix | [Current assessment](../target/validation/response-design-cache-completion-status-20261114.json): 20 implemented / 52 partial / 24 not implemented / one superseded; zero invalid/stale; software incomplete |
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

Hosted [run 524](https://github.com/wellivea1/seismic-code/actions/runs/43647030747)
again refused all 24 jobs before execution; a sampled annotation identifies
payment/spending limits; [receipt](../target/validation/pr214-hosted524-refusal-20261114.json).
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

Finish finalized cold-predecessor recovery and its natural numerical comparison,
then address interrupted-tail and continuous progress. Preserve finite readers,
raw history, provider restrictions and healthy state; no periodic reset or cap increase.
