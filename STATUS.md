# Project status — 2026-11-14

## Current goal and milestone

The maintainer-authorized M1–M7 campaign requires all 96 required criteria,
applicable evidence, a final `cargo xtask ci` and `software_complete=true` with
zero invalid/stale rows. Intermediate fixes and PRs are checkpoints.
[GOAL_PROMPT](GOAL_PROMPT.md) stays stable; [planning/03](planning/03-iterative-build-plan.md)
and [planning/15](planning/15-live-scientific-backend-console-integration-plan.md)
own implementation and integration. Software completion and operational qualification remain distinct.

[PR #210](https://github.com/wellivea1/seismic-code/pull/210) merges the bounded
map key and isolated recovery fixtures at `c71e0d796ba1e1a01efb8a12b9f26eb56dc84410`.
Its tree exactly equals tested `216a491fb0fadfb076246b76435c546b936ffc63`:
`0936493bf9bf5367a75976df09c553973f93643e`; [checkpoint](../target/validation/map-key-width-merged-validation-20261114.json).
The primary checkout is synchronized. Both repositories remain private; no
branch/account/workflow settings changed.

Earlier [PR #204](https://github.com/wellivea1/seismic-code/pull/204) integrates
#198–205 with merged #206. All original tips remain in history; #198/#204/#205
are merged and included stacked drafts #199–203 are closed. The
[retained checkpoint](../target/validation/repair-ui-phase-validation-20261114.json)
binds its tested and merged tree.

[PR #207](https://github.com/wellivea1/seismic-code/pull/207) merges the preliminary
ShakeMon name, friendly README and application/reference guides. Link, spelling,
example and documentation archive checks pass; runtime/scientific state is unchanged.
[Publishing policy](policies/PUBLISHING.md) records the scoped guide boundary.

## Current validation and implementation limits

- The clean integrated [aggregate](../target/validation/map-key-width-final-isolated-ci-20261114-execution.json)
  passes **2377 Rust / 25 opt-in skips; 410 Python / one deselected**, exit zero
  in **1205.485 seconds**. Both dependency graphs, strict workspace/fuzz Clippy,
  doctests, Rustdoc, numerical/parser references and deterministic smoke pass.
  [Focused checks](../target/validation/repair-ui-phase-focused-checks-20261114.json)
  cover protocol, owner/client/viz/daemon, station adapter and /5–/6 exporter composition.
- Fresh native Windows [ASan evidence](../target/validation/repair-ui-phase-local-asan-20261114/retained-binaries.json)
  passes all 64 protocol tests and 100,000 cases each for existing StationXML and
  configuration targets. Original limits and seeds remain unchanged; private corpus
  copies, executable/runtime imports and zero failure artifacts are retained.
- The integrated [three-cut natural repeat](../target/validation/repair-ui-phase-natural-comparison-20261114.json)
  preserves all **11,911,792 snapshot bytes** at 545/570/900 seconds and all 30
  original input files. Scientific values, clocks, IDs, revisions and lineage are identical.
- [Eleven final native captures](../target/validation/selected-motion-final-native-validation-20261114.json)
  review DJJ/GSC at 1442×664 and 1920×1032: fixed identity/revision, independently
  scrolling values/inputs, original components/UTC windows and actual Reset withholding.
  New map selection compacts controls; native Tab/Page Down shows visible focus and
  qualifications without advancing replay. Actual scale 1.50 reaches the whole-observation
  fallback and original disclosure. That run exposed narrow map-key clipping, repaired below.
  All 196 console tests pass. Tree child limits/lag, one misnamed GSC capture and cleanup
  are explicit; this is not independent AT, complete scaling, device or platform qualification.
- [Waveform native review](../target/validation/waveform-reachability-native-validation-20261114.json)
  reaches every final lane at 1442×664 and keeps provenance separate. Actual Space
  selects without replay; manual scrolling persists and the original-input link
  reveals the same WSS Z channel again. Final lane/footer also fit at actual scale
  1.50. Eight captures include one pipeline baseline; 198 console tests pass.
- [Map-key native review](../target/validation/map-key-width-native-validation-20261114.json)
  keeps the full title, warning, units, ramp and endpoints visible at minimum height
  and actual scale 1.50; 200 console tests pass. Pipeline wrapping passes unchanged.
  The first two-worker aggregate exposed shared recovery-fixture directories;
  unique owned tempfiles and an isolation regression repair all three failures.
  The passing repeat keeps original assertions, deadlines and two-worker selection.
  Bottom notices still cover Fit/zoom at 1442×664 / 1.50; complete scaling stays open.
- [Review #197](https://github.com/wellivea1/seismic-code/issues/197) repairs now reach
  main: complete recoverable-state/composed count and byte admission, controlled
  Windows listener failure, private owned Unix endpoints and bounded durable-site
  writes. Uncertain writes latch; uninterruptible filesystem I/O can delay orderly shutdown.
- Paused forward replay uses one worker/latest replacement slot, preserves pending
  Open, processes retained policy revisions and known expiry, and cannot renew an
  unchanged input lease. Running settlement/backward reconstruction remain inline.
  Rewind starts fresh preview authority; full historical policy equivalence remains open.
- The /6 response increment consumes actual StationProcessor frames in the bounded
  development exporter. All 43,518 valid vertical bits, arrays, masks and clocks match
  the validated GR2 component; original /5 output remains byte-identical.
  Historical backend/UI still select /5, so GR2 motion remains unavailable there;
  [scope](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#explicit-nyquist-station-consumption--2026-11-14).
  Merged phase diagnostics retain actual assessment arguments/measurement bits and
  original unselected products. Neither increment selects a method or establishes truth.
- The three maintainer-approved informational RUSTSEC-2026-0370/0371/0372 exceptions
  remain scoped to the selected accessibility stack; [ADR-0032](decisions/0032-rust-native-visualization-stack.md#maintainer-approved-maintenance-review--2026-11-13).
  Accessibility features and all other dependency controls remain.

## Scientific evidence and exact remaining dependencies

| Item | Current recorded state |
| --- | --- |
| Matrix | [Latest completed assessment](../target/validation/repair-ui-phase-completion-status-20261114-execution.json): 20 implemented / 52 partial / 24 not implemented / one superseded; zero invalid/stale; software incomplete |
| Gate A | Scoped counts /3 and physical /5 development passes for exact recorded families/configurations on Windows MSVC |
| Picking/selection | Unselected; human/adjudicated/blinded labels and adequate continuous evaluation remain absent |
| M1 six-station path | Five-station external-reference development source; 37 native candidates / six picks (one S, five excluded indeterminate), below unchanged four-station system support |
| Source/magnitude | Fixed-depth constant-velocity development sources and local ML; Mw, calibration, saturation/distribution and qualified uncertainty remain open |
| Motion/site | Independent PGA/PGV/MMI and opt-in reference children; calibrated spatial/site support, fusion and total uncertainty remain open |
| Software complete / operationally qualified | false / false |

The [native/reference diagnostic](../target/validation/six-station-native-reference-diagnostic-20261114.json)
retains eight reference rows on consumed channels, distinct from ten metadata-supported
external-source inputs. PASC waveform location `00` is distinct from reference `10`;
GSC HN is not HH. Only WSS/DJJ native picks share those exact channels. Descriptive
onset differences establish no phase truth, accuracy or false-positive label.
The [SPF diagnostic/native join](../target/validation/spf-native-diagnostic-join-20261114.json)
preserves original frames/products/statistics: all three STA/LTA candidate identities
match; two refinements decline below unchanged separation and the third at the AIC
window edge after one deferred wait. No tuning or phase truth follows.
The original 284-candidate/52-unreviewed-pick census, masks and exclusions stay frozen.
Four fifteen-minute sample floors pass; the natural-gap 30,000 diagnostic still fails
with 14,650 remaining. Source-clock accuracy is unknown; the fixed 250 ms DJJ live case
still fails. Backlog is not timely coverage.

## Hosted checks and standing lanes

[Hosted run 517](https://github.com/wellivea1/seismic-code/actions/runs/43616529059)
refuses all 24 jobs before steps at `216a491`; three platform failure annotations
identify billing/spending limits. The [receipt](../target/validation/pr210-hosted517-refusal-20261114.json)
preserves full job/step details and additional notices. The maintainer requests local
checks while billing remains unavailable. Existing [local-evidence fallback](implementation/ci-and-branch-protection.md)
supports this ordinary development merge with the current aggregate, references and
relevant Windows ASan evidence, through normal GitHub merge enforcement. Linux/macOS,
other sanitizer targets and Linux coverage remain gaps, not passes.

Fresh Opus 5.5 Max completes the selected-inspector architecture/churn review;
[disposition](../target/validation/selected-motion-opus-disposition-20261114.json).
Selection/reset findings, reproduced value clipping and keyboard gaps are repaired.
This supplied-source advisory does not review the broader /6 consumer or qualify science/AT.
The waveform Max attempt hits its five-hour quota and supplies no new review;
the merged checkpoint retains the refusal. Do not retry before 18:50 UTC November 14.

Last EPOS-France capture remains September 8: three records / 1560 bytes, one
metadata snapshot and three receipts; trusted age/exposure/standing health remain
unqualified and no active capture handle is established. CC BY 4.0, Epos-France
(1962), RLBP, DOI 10.15778/RESIF.FR. RT0 stays no-go pending independent review,
host/clock remediation and activation. No host mutation or live activation occurred.
SCEDC development inputs preserve direct-grant terms, receipts, hashes, source-header
phases, gaps and metadata epochs under ADR-0031; no acquisition/redistribution was added.
External warnings and automated protective action remain disabled; official native
alerts stay primary where available.

## One next bounded action

Bound overflowing map notices below the controls and key, keeping the experimental
label visible and all original notices reachable by pointer and keyboard. Check
painted bounds and repeat native review at 1442×664 / actual scale 1.50.
