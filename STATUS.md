# Project status — 2026-11-14

## Current goal and milestone

The maintainer-authorized M1–M7 campaign requires all 96 required criteria,
applicable evidence, a final `cargo xtask ci` and `software_complete=true` with
zero invalid/stale rows. Intermediate fixes and PRs are checkpoints.
[GOAL_PROMPT](GOAL_PROMPT.md) stays stable; [planning/03](planning/03-iterative-build-plan.md)
and [planning/15](planning/15-live-scientific-backend-console-integration-plan.md)
own implementation and integration. Software completion and operational qualification remain distinct.

The M1 response increment now consumes explicit /6 frames through the actual
StationProcessor in the existing bounded development exporter. All 43,518 valid
vertical sample bits, arrays, masks and clocks match the validated GR2 component;
the original /5 product output remains byte-identical. The station extension at
`ecf87be` passes focused checks and the full aggregate. Backend/UI remain /5
and GR2 motion is still unavailable there; [scope](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#explicit-nyquist-station-consumption--2026-11-14).
[Independent draft #205](https://github.com/wellivea1/seismic-code/pull/205) retains actual
phase-assessment measurements and complete old WSS output. Neither increment selects
a method or establishes phase correctness.

The separate UI/worker checkpoint preserves exact original station positions when
motion is unavailable, makes compact inspection readable and incorporates the Max
review. Old-session Step/forward Seek cannot supersede a pending archive Open.
Running/backward responsiveness, cancellation-to-resume delay and full historical
policy equivalence remain unqualified; [scope and evidence](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#original-metadata-position-and-max-review--2026-11-14).

## Current source and validation

- Main and the clean primary checkout include merged #206 at
  `b9ed765af01df33ce3ebd653c941104dc38495dd`, tree `2fc3fe889abd3a73cd102f47c80a3edbdf942d01`.
  #175, #177–196 and #206 are merged;
  [repair integration](../target/validation/repair-stack-merged-20261113.json) and
  [M1 publication](../target/validation/six-station-m1-merged-20261113.json) retain identities.
- Existing [draft #204](https://github.com/wellivea1/seismic-code/pull/204), over #203,
  is published normally at `aca6e2f7c242faec326e66c641fbcebf74d27cd3`, tree
  `f035a628406794040818cff38e271828f39970b6`. PRs #198–205 remain unmerged drafts;
  both repositories remain private. #205 remains independently main-based.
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
- Independent draft #205 remains at `7468940301395d9a4a5ef2667314d67a55dde79e`.
  Its [checkpoint](../target/validation/phase-evidence-validation-20261114.json) retains original measurement bits/WSS output and
  the aggregate: **2320 Rust / 21 skips; 406 Python / one deselected**, exit zero in **2789.969 seconds**.
- Merged #206 was tested at clean `ecf87be8c21bfcf8aa5addb807796afd1322a6ea`;
  its tree exactly equals merged main above. The [aggregate](../target/validation/nyquist-v6-station-integrated-ci-20261114-execution.json)
  passes **2329 Rust / 21 opt-in skips; 410 Python / one deselected**, exit zero
  in **1687.390 seconds**; dependency graphs, strict workspace/fuzz Clippy,
  doctests, Rustdoc, references and parser smoke pass. Four component Max repairs
  remain incorporated. [Natural station consumption](../target/validation/nyquist-v6-station-natural-consumption-20261114.json)
  preserves the entire /5 output and matches all /6 arrays, masks, grids and
  43,518 valid vertical bits. Two fresh [native Windows ASan campaigns](../target/validation/nyquist-station-local-asan-20261114/result.json)
  pass 100,000 cases each, with actual runtime imports, copied corpora and no
  artifacts. [ADR-0104](decisions/0104-explicit-nyquist-regularized-degree-five-response.md)
  keeps backend/UI and scientific qualification open; the earlier timeout and
  its unchanged-deadline passes remain preserved.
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

[Hosted run 506](https://github.com/wellivea1/seismic-code/actions/runs/43588924285)
refuses all 24 jobs before steps at `ecf87be`; three platform failure annotations
identify billing/spending limits. The [receipt](../target/validation/pr206-hosted506-refusal-20261114.json)
preserves additional platform notices too. The maintainer requests local checks
while billing remains unavailable. Existing [local-evidence fallback](implementation/ci-and-branch-protection.md)
supports #206's ordinary development merge with the current aggregate, references
and relevant Windows ASan evidence. No CI/account settings or configured requirements
change. Linux/macOS, other sanitizer targets and Linux coverage remain gaps;
the separate pending protocol-store/journal repairs need their own current scope.

The fresh station-consumer Max attempt authenticates but hits Claude's five-hour
usage limit, reporting an 08:50 Eastern reset. No new review or retry is inferred;
the earlier component review remains scoped to its original patch.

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

Integrate pending #198–205 with merged #206 (#198/#205 now conflict), check the
affected store/parser paths and native screenshots, then merge validated increments.
