# Project status — 2026-11-14

## Current goal and milestone

The maintainer-authorized M1–M7 campaign requires all 96 required criteria,
applicable evidence, a final `cargo xtask ci` and `software_complete=true` with
zero invalid/stale rows. Intermediate fixes and PRs are checkpoints.
[GOAL_PROMPT](GOAL_PROMPT.md) stays stable; [planning/03](planning/03-iterative-build-plan.md)
and [planning/15](planning/15-live-scientific-backend-console-integration-plan.md)
own implementation and integration. Software completion and operational qualification remain distinct.

The M1 response increment validates an explicitly selected /6 correction component
for the retained GR2 response, with exact old /5 control preservation. Independent
natural arrays, grids and masks pass; [draft #206](https://github.com/wellivea1/seismic-code/pull/206)
is published with four Max corrections and a passing final-source aggregate.
Existing station/backend/UI
use remains /5 and GR2 motion remains unavailable there; [scope](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#explicit-nyquist-regularized-component--2026-11-14).
[Independent draft #205](https://github.com/wellivea1/seismic-code/pull/205) retains actual
phase-assessment measurements and complete old WSS output. Neither increment selects
a method or establishes phase correctness.

The separate UI/worker checkpoint preserves exact original station positions when
motion is unavailable, makes compact inspection readable and incorporates the Max
review. Old-session Step/forward Seek cannot supersede a pending archive Open.
Running/backward responsiveness, cancellation-to-resume delay and full historical
policy equivalence remain unqualified; [scope and evidence](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#original-metadata-position-and-max-review--2026-11-14).

## Current source and validation

- Main and the clean primary checkout remain merged #196 at
  `ea4db80127488c7b4614780a709fe1de7f8ca17a`. #175 and #177–196 are merged;
  [repair integration](../target/validation/repair-stack-merged-20261113.json) and
  [M1 publication](../target/validation/six-station-m1-merged-20261113.json) retain identities.
- Existing [draft #204](https://github.com/wellivea1/seismic-code/pull/204), over #203,
  is published normally at `aca6e2f7c242faec326e66c641fbcebf74d27cd3`, tree
  `f035a628406794040818cff38e271828f39970b6`. PRs #198–206 remain unmerged drafts;
  both repositories remain private. New #205/#206 are independently main-based.
- The UI/worker [aggregate](../target/validation/motion-max-review-integrated-ci-20261114-execution.json)
  passes at clean `aca6e2f`: **2360 Rust passes / 25 opt-in skips; 406 Python passes /
  one deselected**, exit zero in **2157.312 seconds**. Both dependency graphs,
  strict workspace/fuzz Clippy, doctests, Rustdoc and references pass; exact identities
  and log hashes remain in the linked receipt and consolidated report.
- UI/worker focused checks pass 433 backend/console units / 13 opt-in skips and strict
  backend/console/CLI/daemon Clippy. The [fresh Max review and disposition](../target/validation/max-worker-position-review-disposition-20261114.json)
  retain the confirmed Open/Step defect, red/green regression, snapshot/policy parity,
  reconnect delivery and both durable-site-write orders. Earlier invalid fixtures
  and the interrupted `87d7dd5` aggregate remain incomplete, not passes.
- Independent main-based #205 is clean/published at `7468940301395d9a4a5ef2667314d67a55dde79e`,
  tree `856a86bff7f40998b4225878527cde94d6a5acc5`. Its [checkpoint](../target/validation/phase-evidence-validation-20261114.json)
  records 45 station / three exporter passes, strict station/core/backend Clippy,
  exact old WSS output preservation and actual measurement-bit checks. The
  [full aggregate](../target/validation/phase-evidence-integrated-ci-20261114-execution.json)
  passes **2320 Rust / 21 opt-in skips; 406 Python / one deselected**, exit zero in
  **2789.969 seconds**. The existing Rustix 1.1.6 pin preserves all other graph edges;
  this candidate is independent of the separate UI/worker checkpoint above.
- Independent #206 is clean/published at `c466ecba3666e2ed7b33926017ccc0085407fafc`,
  tree `5109f823e7bf44852a73bac87d7af585fd8ac987`. Its [final checkpoint](../target/validation/nyquist-v6-max-validation-20261114.json)
  passes **2329 Rust / 21 opt-in skips; 406 Python / one deselected**, exit zero
  in **1738.391 seconds**; both graphs, strict workspace/fuzz Clippy, doctests,
  Rustdoc and references pass. [Four Max corrections](../target/validation/max-nyquist-implementation-review-disposition-20261114.json)
  are incorporated. Final natural arrays, 6,323 masks and all 916 raw records pass;
  871 valid canonical frames / 43,518 vectors remain component evidence. [ADR-0104](decisions/0104-explicit-nyquist-regularized-degree-five-response.md)
  keeps station/backend/UI integration open. The earlier timeout is preserved;
  the unchanged deadline passes isolated and in the final full run.
- [Final-source native screenshots](../target/validation/motion-max-review-native-validation-20261114.json)
  pass at 1442×932 and 1920×1032. GR2 retains its original coordinate, neutral
  selected marker and explicit missing PGA/PGV; DJJ's original values, components,
  qualifications and UTC windows wrap without hover. All six motion positions
  appear; detections/picks without authoritative geometry stay unplaced. Both
  owned processes are closed. This is automated visual engineering inspection,
  not independent AT, GPU/input latency, devices or platform qualification.
- The [three-cut natural comparison](../target/validation/motion-metadata-position-natural-comparison-20261113.json)
  preserves clocks, IDs/revisions, all numerical values and all six direct-field
  cell arrays at 545/570/900 seconds. Only GR2 geometry and downstream embedded
  geometry/hash lineage change; it gains zero motion-field contributors. All 30
  original files remain unchanged. The checked scientific source blobs are
  unchanged between `08440b2` and the final UI/worker head; no response guard was expanded.
- [Review #197](https://github.com/wellivea1/seismic-code/issues/197) repairs remain
  in [draft #198](https://github.com/wellivea1/seismic-code/pull/198): recoverable
  publication, composed count/byte controls, endpoint safety and bounded durable
  site writes. Uncertain writes latch; uninterruptible filesystem I/O can delay
  orderly shutdown. Existing readers and host authorities remain intact.
- One paused-forward worker/latest replacement slot preserves crossed policy
  fields and known expiry without extending unchanged input leases. The
  [retained-natural worker check](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#bounded-forward-worker-check)
  retains original products/scores; pause/reconnect draft admission passes during
  a 43.616-second job. That scope excludes transport/checkpoint/render latency.
  Rewind starts fresh authority; /1 history remains bounded/visited-state history
  under [ADR-0100](decisions/0100-development-site-policy-replay-previews.md).
- Dependency security patches and the maintainer-approved three informational
  RUSTSEC-2026-0370/0371/0372 accessibility exceptions remain scoped by the
  [ADR-0032 amendment](decisions/0032-rust-native-visualization-stack.md#maintainer-approved-maintenance-review--2026-11-13).
  Accessibility features and all other dependency controls remain.

## Scientific evidence and exact remaining dependencies

| Item | Current recorded state |
| --- | --- |
| Matrix | [Fresh assessment](../target/validation/nyquist-v6-max-completion-status-20261114-execution.json): 20 implemented / 52 partial / 24 not implemented / one superseded; zero invalid/stale; software incomplete |
| Gate A | Scoped counts /3 and physical /5 development passes for exact recorded families/configurations on Windows MSVC |
| Picking/selection | Unselected; human/adjudicated/blinded labels and adequate continuous evaluation remain absent |
| M1 six-station path | Five-station external-reference development source; 37 native candidates / six picks (one S, five excluded indeterminate), below unchanged four-station system support |
| Source/magnitude | Fixed-depth constant-velocity development sources and local ML; Mw, calibration, saturation/distribution and qualified uncertainty remain open |
| Motion/site | Independent PGA/PGV/MMI and opt-in reference children; calibrated spatial/site support, fusion and total uncertainty remain open |
| Software complete / operationally qualified | false / false |

The [exact-source native/reference diagnostic](../target/validation/six-station-native-reference-diagnostic-20261114.json)
retains eight reference rows on consumed channels, distinct from ten metadata-supported
external-source inputs. PASC waveform location `00` is distinct from reference `10`;
GSC HN is not HH. Only WSS/DJJ native picks share those exact channels. Descriptive
onset differences establish no phase truth, accuracy or false-positive label.
The [existing SPF diagnostic and native join](../target/validation/spf-native-diagnostic-join-20261114.json)
preserve the complete original physical export and all frame/products/statistics.
All three STA/LTA candidate identities/scientific fields match native replay;
two refinements decline below the unchanged separation requirement, and the third
declines at the AIC window edge after one deferred wait. No tuning or phase truth follows.
The original 284-candidate/52-unreviewed-pick physical census, original masks and
exclusions remain frozen. Four fifteen-minute sample floors pass; the natural-gap
30,000 diagnostic still fails with 14,650 remaining. Source-clock accuracy is
unknown; the fixed 250 ms DJJ live case still fails. Backlog is not timely coverage.

## Hosted checks and standing lanes

[Current hosted run 505](https://github.com/wellivea1/seismic-code/actions/runs/43583358039)
refuses all 24 jobs before any steps at `c466ecb`; all three platform annotations
explicitly name account payment/spending limits. The [refusal receipt](../target/validation/pr206-hosted505-refusal-20261114.json)
retains exact messages. Fresh platform/sanitizer execution gates readiness and
merge. [Run 502](../target/validation/pr204-hosted502-refusal-20261114.json) retains the separate #204 refusal.
Earlier executed runs and the older unchanged-input sanitizer fallback
cannot qualify the new protocol-store/journal changes. No unchanged rerun, account
modification, check waiver or merge was attempted. The billing question remains pending.

Last EPOS-France capture remains September 8: three records / 1560 bytes, one
metadata snapshot and three receipts; trusted age/exposure/standing health remain
unqualified and no active capture handle is established. CC BY 4.0, Epos-France
(1962), RLBP, DOI 10.15778/RESIF.FR. RT0 remains no-go pending independent review,
host/clock remediation and activation. No host mutation or live activation occurred.
The retained SCEDC development inputs preserve direct-grant terms, original
receipts, hashes, source-header phases, gaps and metadata epochs under ADR-0031;
no acquisition or redistribution was added. External public warnings and automated
protective action remain disabled; official native alerts stay primary where available.

## One next bounded action

Add an explicit /6 development station consumer using the existing exporter/reader
and actual StationProcessor. Preserve
/5 defaults, readers and frozen negatives; check consumption before backend/UI use.
