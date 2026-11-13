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
arrivals through backend/client. Six retained stations support a five-station external-reference
development source; physical admission remains scoped and system picks remain insufficient.
M2–M4 have independent causal motion/MMI, original local
ML, opt-in reference prediction/fusion/site previews, signed local messages, reconstruction and
separate final reviews. M5 has default-off bounded live-shadow consumers. Calibration, scientific
selection, later tracks and qualification remain open. [Product owners and remaining
work](planning/15-live-scientific-backend-console-integration-plan.md).

## Current source and validation

- [M1/UI #196](https://github.com/wellivea1/seismic-code/pull/196) merged normally as
  `ea4db80127488c7b4614780a709fe1de7f8ca17a`, tree
  `0d77a16820dd49df802982acf1ed73a91ea6ef60`; the clean primary checkout matches main.
- #175 and #177–196 are merged. All original repair heads are verified ancestors;
  [repair integration](../target/validation/repair-stack-merged-20261113.json) and
  [M1 publication](../target/validation/six-station-m1-merged-20261113.json) retain exact identities.
  Both repositories remain private; no force, administration override or gate waiver.
- Last complete aggregate: clean `aa79954`, [integrated
  validation](../target/validation/six-station-m1-integrated-validation-20261113.json), 2320 Rust
  passes / 21 opt-in skips; 406 Python passes / 1 deselected, terminal exit zero in 2250.125 seconds.
- That aggregate includes both dependency graphs, strict workspace/fuzz Clippy, doctests, Rustdoc
  and references, with two compiler workers, serial tests and locked Python 3.14.7. Earlier
  failed/cancelled results remain preserved; disk space is available.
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
- [Native UI captures](../target/validation/six-station-v3-native-validation-20261113.json) verify
  accessible seeks, same-client preparation completion, original conditional P/S cell values and
  expired-field withholding. [Earlier captures](../target/validation/six-station-native-ui-validation-20261113.json)
  retain reconnect, waveform gaps/markers and readable compact columns. A failing AccessKit
  regression precedes the fix; 193 console checks/Clippy pass. Prior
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

Latest repair [run 43419692776](https://github.com/wellivea1/seismic-code/actions/runs/43419692776)
passes all 24 jobs: Windows 2319 / Linux and macOS 2321 tests, quality and all 16 sanitizers.
[Seven usable artifacts](../target/validation/hosted487-artifact-validation-20261113.json) retain
JUnit, LCOV and all three native traces; traces match the preceding same-OS artifacts byte for
byte, including the original Windows pins. The two Windows reconstruction cases pass in
34.765/34.136 seconds after a test-only split preserving every statement and deadline.
Original billing, Ubuntu disk and combined-test timeout failures remain preserved; storage-only
workflow changes and the previous [all-platform pass](../target/validation/hosted475-artifact-validation-20261113.json)
remain scoped. SC-QG-04 records executed supported-OS evidence. RT0 remains no-go pending [independent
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
  model, minimum support, residual tolerance and work limits are unchanged. [Merged
  #196](https://github.com/wellivea1/seismic-code/pull/196), clean `aa79954`, publishes
  source/tooling/UI changes. Revised-grid Step/Seek/clock/rebuild equivalence passes, with all 30
  original file hashes unchanged. Native source/P/S inspection and terminal withholding pass;
  full `cargo xtask ci` passes. [Hosted run
  43420746266](https://github.com/wellivea1/seismic-code/actions/runs/43420746266) passes 19 executed
  jobs, including all three platforms; five unchanged sanitizer jobs were refused before steps
  for billing. The existing fallback uses their prior executed results after a [700-input
  comparison](../target/validation/m1-billing-fallback-input-comparison-20261113.json); refused jobs
  remain nonexecuted, with no retry or check-setting change. An additional M1 Max
  review hit Claude's five-hour usage cap, not authentication; no result is claimed. Original
  payloads/configurations remain outside Git. [Scope and
  limits](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md).

## One next bounded action

Exercise the existing causal local-ML consumer on the same retained six-station inputs, preserving
original waveforms, causal availability, uncertainty and bounded refusal. Billing repair remains
external; do not retry unchanged refusals.
