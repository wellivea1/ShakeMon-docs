# Project status — 2026-11-13

## Current goal and milestone

The maintainer renewed the full M1–M7 software-completion campaign: all 96 required criteria,
applicable evidence, final `cargo xtask ci` and a `software_complete=true` verdict with zero
invalid/stale rows. Intermediate fixes, tests and PRs are checkpoints. [GOAL_PROMPT](GOAL_PROMPT.md)
remains stable; [planning/03](planning/03-iterative-build-plan.md) and
[planning/15](planning/15-live-scientific-backend-console-integration-plan.md) own implementation
and integration. Software completion is distinct from operational qualification.

Current work integrates [review #176](https://github.com/wellivea1/seismic-code/issues/176)
replay/UI repairs and bounded preparation: clock/execution ownership, cancellable atomic
transitions, retention, shared projection and admission. Regression evidence governs fixes; broad
application qualification remains open.

M1 has labelled authored/external/unselected association, fixed-depth sources and conditional
arrivals through backend/client. Retained admitted coincident inputs still have three stations
against the unchanged four-station minimum. M2–M4 have independent causal motion/MMI, original local
ML, opt-in reference prediction/fusion/site previews, signed local messages, reconstruction and
separate final reviews. M5 has default-off bounded live-shadow consumers. Calibration, scientific
selection, later tracks and qualification remain open. [Product owners and remaining
work](planning/15-live-scientific-backend-console-integration-plan.md).

## Current source and validation

- Published [candidate #195](https://github.com/wellivea1/seismic-code/pull/195):
  `codex/stream-prepared-motion`, source `221f6d52fc458960aaaae31a84242b199253518c`, tree
  `a9e4450b03e3169e3eef4377346b9f8dfaf87d73`.
- #175 and #177–185 merged. GitHub rejected #186 despite a clean local merge; normal ancestry-only
  `e62ce6b` now makes #195 mergeable with every remaining stack commit. #186–195 target main; final
  checks are executing after a test-only reconstruction scenario split. No production code or
  timeout changed. Both repositories remain private; no force, administration override or gate
  waiver.
- Last complete aggregate: clean `154e927`, [integrated
  validation](../target/validation/opus-replay-integrated-validation-20261113.json), 2318 Rust
  passes / 20 opt-in skips; 406 Python passes / 1 deselected.
- Failed/cancelled aggregates remain preserved. The final post-review aggregate passes on clean
  `154e927` with two compiler workers, serial tests and locked Python 3.14.7, including both
  dependency graphs, strict workspace/fuzz Clippy, doctests, Rustdoc and references. Disk space is
  available.
- Security fixes pin Tokio 1.53.3 and rustls-webpki 0.103.16 in root/fuzz graphs; compatible
  async-executor/clipboard-win patches replace yanked versions. Unrelated versions and dependency
  edges remain. The maintainer approved only three informational Linux accessibility exceptions
  (RUSTSEC-2026-0370/0371/0372) while AccessKit still requires zbus 5; [ADR-0032
  amendment](decisions/0032-rust-native-visualization-stack.md#maintainer-approved-maintenance-review--2026-11-13).
  Accessibility features and other dependency controls remain.
- The post-review change passes 534 backend/daemon/console checks, an additional exact
  reconnect/open-retry scenario, formatting and strict consumer Clippy. Earlier failed/superseded
  checks remain.
- [Preparation memory](../target/validation/stream-prepared-validation-20261016.json): all 2773
  original envelopes/times/operations/order and the complete summary match. On `93a47e2`, 12 focused
  checks and strict consumer Clippy pass. One Windows debug process peaks at 602 MB versus 3.11 GB;
  allocation peak is 540 MB versus 2.68 GB; schedule retention stays 109.7 MB. JSON optimization is
  included: no isolated speed or whole-app memory qualification. Derived vectors remain;
  serialized-size accounting is a proxy. Terminal receipts govern old stale `running` summary
  fields.
- [Native UI captures](../target/validation/six-station-native-ui-validation-20261113.json) verify
  reconnect, accessible 450/570-second seeks, visible preparation feedback, original waveform
  gaps/markers and readable compact pipeline columns. A genuine failing AccessKit regression
  precedes the fix; 193 console checks/Clippy pass. Prior
  [UI](../target/validation/keyboard-native-validation-20261015.json) and
  [Sites](../target/validation/sites-screenshot-validation-v2-20261012.json) evidence remain.
  CPU-frame maxima 9.53 ms failure / scoped 7.21 ms pass stay recorded; GPU/input latency,
  devices/scales, whole-app RSS and independent AT review remain open.
- After renewed sign-in, the fresh Opus 5.5 Max supplied-source review completed. Two defects were
  reproduced and fixed: connection closure no longer abandons checkpoint acknowledgement, and stale
  retries recover the current cut. Genuine checkpoint deadlines still latch; writer acknowledgement
  is serialized across reconnects. Its final-clock concern was already handled by `advance_to`, now
  confirmed by a regression. Production JSON features, preparation cancellation/ receipt headroom
  and activation side effects were checked within supplied scope. This is static advice and
  engineering verification, not independent numerical or operational qualification. [Review
  result](../target/validation/claude-opus-5-5-integrated-replay-retry1-20261113.txt).

## Scientific evidence and exact remaining dependencies

| Item | Current recorded state |
| --- | --- |
| Matrix states | 20 implemented / 52 partial / 24 not implemented / 1 superseded; SC-QG-04 now has executed supported-OS/artifact evidence |
| Gate A | Scoped counts /3 and physical /5 development passes; exact retained GSC/PASC/DJJ families/configurations, Windows MSVC |
| Picking/selection | Unselected: original physical census has 284 candidates and 52 unreviewed picks (19 S, 33 indeterminate, zero P); human/adjudicated/blinded labels absent |
| Source/magnitude | Development multi-hypothesis fixed-depth constant-velocity source; native ML cannot supply Mw; calibration, saturation/distribution and qualified uncertainty open |
| Motion/site | Independent PGA/PGV/MMI and named opt-in reference children; calibrated spatial/site support and fusion/total uncertainty open |
| Warnings/protective action | Experimental; external public warnings and automated protective action disabled; official native alerts remain primary where available |
| Software complete / operationally qualified | false / false |

[Physical Gate A](evidence/reports/2026-10-09-physical-consumed-scope-development-admission.md) and
the [census](evidence/reports/2026-10-09-physical-classical-station-products-development-census.md)
retain their exact consumed scope. Four fifteen-minute floors pass; the natural-gap 30,000
diagnostic still fails with 14,650 remaining. Original masks, PASC exclusions and phase barriers
remain. Source-clock accuracy is unknown. The fixed 250 ms DJJ live case still fails; backlog
establishes no timely coverage. No threshold, split, protected criterion or scientific claim was
relaxed.

The old hosted [run 38844624028](https://github.com/wellivea1/seismic-code/actions/runs/38844624028)
refused all 24 jobs before steps for billing and remains unchanged. The new [run
43403467858](https://github.com/wellivea1/seismic-code/actions/runs/43403467858) executed real jobs,
then Ubuntu exhausted its runner disk. The preserved
[annotations](../target/validation/opus-replay-hosted-ubuntu-failure-20261113.json) identify the
failure. Workflow-only `87b6240` disables incremental state and reduces debug storage; actionlint
and five recovery checks pass under that profile. [Run
43406068222](https://github.com/wellivea1/seismic-code/actions/runs/43406068222) passes all 24 jobs:
Windows 2318 / Linux and macOS 2320 tests, quality and all 16 sanitizers. [Downloaded
diagnostics](../target/validation/hosted475-artifact-validation-20261113.json) verify usable JUnit,
LCOV for 307 source files and all three native traces; the original four Windows pins remain.
Ancestry-only #195 [run
43412194246](https://github.com/wellivea1/seismic-code/actions/runs/43412194246) passed 23 jobs;
Windows passed 2317 tests and one combined reconstruction test hit its 60-second harness timeout.
Test-only `221f6d5` separates its complete cases, preserving every scenario statement and deadline.
Both pass locally in 29.938/28.599 seconds; strict Clippy passes. Fresh [run
43419692776](https://github.com/wellivea1/seismic-code/actions/runs/43419692776) must finish before
merge. SC-QG-04 records the usable supported-OS evidence. RT0 remains no-go pending [independent
review](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md), [host/clock
remediation](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md) and activation. No new
host mutation or live activation occurred.

## Standing lanes and M1 input work

- Human labels, continuous exposure and uncertainty gate S2 selection/calibration; permitted
  labelled development integration continues independently.
- Last EPOS-France capture remains September 8: three records / 1560 bytes, one metadata snapshot
  and three receipts; trusted age/exposure and standing health remain unqualified. No active capture
  handle is established. CC BY 4.0, Epos-France (1962), RLBP, DOI 10.15778/RESIF.FR.
- Under [ADR-0031](decisions/0031-ci-corpus-source-and-retrieval-budget.md), new private development
  inputs for GR2/SPF/WSS on 2017-073 were availability-checked through seven bounded S3 listings.
  Three StationXML and nine waveform objects were acquired with receipts; the original pinned
  catalog/phase versions are retained. Nine unique historical HH epochs have 100 Hz M/S responses.
  [Provider
  configuration](../../seismic-corpus-private/scedc-ci/m1-coincident-development-20261113/provider-config.json)
  records source-specific terms, citations, limits and private retention. Twelve native-reader
  checks admit 254,925 records with zero rejected records or unresolved/ambiguous epoch joins;
  recorded gaps/overlaps remain explicit. The native metadata tool now emits original epoch hashes
  (60 tests and strict Clippy pass). Chained original-receipt support passes 77 example tests;
  isolated original-request subsets pass 22 consumer checks and strict Clippy. Independent
  source-header phase checks corrected new declarations without shifting samples or tolerances.
  SPF/WSS numerical references pass with 34,450/34,451 samples after the unchanged guards. GR2's
  6-zero/11-pole response stays unavailable; independent raw/scalar and no-fallback checks pass, not
  physical admission. The six-station / 18-channel descriptors bind all 30 original files. V2
  Step/Seek/clock/rebuild equivalence passes; three plots and the native client were inspected. One
  usable system onset and five excluded indeterminate picks cannot supply four-station support. V2's
  coarse grid produces zero births from ten external references at five stations. V3's uniform 63×63
  grid over the same extent produces one provisional source, four revisions and separate P/S fields;
  model, minimum support, residual tolerance and work limits are unchanged. [Draft
  #196](https://github.com/wellivea1/seismic-code/pull/196), clean `aa79954`, publishes
  source/tooling/UI changes; revised-grid replay and integrated checks are pending. Original
  payloads/configurations remain outside Git. [Scope and
  limits](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md).

## One next bounded action

Finish the revised-grid M1 replay/native/aggregate checks in `codex/six-station-development`,
retaining original references and scientific limits while the repair candidate executes hosted
checks before integration.
