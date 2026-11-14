# Project status — 2026-11-13

## Current goal and milestone

The maintainer renewed the full M1–M7 software-completion campaign: all 96 required criteria,
applicable evidence, final `cargo xtask ci` and a `software_complete=true` verdict with zero
invalid/stale rows. Intermediate fixes, tests and PRs are checkpoints. [GOAL_PROMPT](GOAL_PROMPT.md)
remains stable; [planning/03](planning/03-iterative-build-plan.md) and
[planning/15](planning/15-live-scientific-backend-console-integration-plan.md) own implementation/integration;
software completion is distinct from operational qualification.

M2 combined local-ML and independent motion/MMI consumers pass original bindings,
numerical references, corrected native mixed-grid placement and authored nominal-site inspection. [Review #197](https://github.com/wellivea1/seismic-code/issues/197)
remains in [draft PR #198](https://github.com/wellivea1/seismic-code/pull/198): recoverable publication,
composed responses, endpoint safety and bounded site writes. The local forward-policy checkpoint
retains crossed fields/known expiry; `7a92ed5` moves paused forward cuts off the owner. Running/backward responsiveness, full history and qualification remain open.

M1 has labelled authored/external/unselected association, fixed-depth sources and conditional
arrivals. Six stations support a five-station external-reference development source; physical
admission remains scoped and system picks insufficient. M2–M4 have causal motion/MMI, local ML,
opt-in reference prediction/fusion/site previews, signed messages, reconstruction and final reviews.
M5 has default-off bounded live-shadow consumers. Calibration, selection, later tracks and
qualification remain open; [product owners](planning/15-live-scientific-backend-console-integration-plan.md).

## Current source and validation

- [M1/UI #196](https://github.com/wellivea1/seismic-code/pull/196) merged normally as
  `ea4db80127488c7b4614780a709fe1de7f8ca17a`, tree
  `0d77a16820dd49df802982acf1ed73a91ea6ef60`; the clean primary checkout matches main.
- #175 and #177–196 are merged. All original repair heads are verified ancestors;
  [repair integration](../target/validation/repair-stack-merged-20261113.json) and
  [M1 publication](../target/validation/six-station-m1-merged-20261113.json) retain identities; both repositories remain private.
- Review candidate `f16b7ccc388f01e0c3c87c2ba243fe7cf50360ce` is clean and unmerged.
  Its [validation receipt](../target/validation/review197-remediation-validation-20261113.json) preserves the invalid pressure fixture and focused correction. The integrated descendant passes below; fresh Unix execution remains required.
- Last complete aggregate is [clean published `7a92ed5`](../target/validation/policy-forward-worker-integrated-ci-retry-20261113-execution.json), tree `039996cb751928daf8342e93a7fc22bf73fa2f1f`; [draft #204](https://github.com/wellivea1/seismic-code/pull/204) extends the existing policy checkpoint over #203:
  2357 Rust passes / 25 skips; 406 Python passes / 1 deselected, exit zero in 2385.125 seconds.
- That aggregate includes both dependency graphs, strict workspace/fuzz Clippy, doctests, Rustdoc
  and references, with two compiler workers, serial tests and locked Python 3.14.7. Earlier
  failed/cancelled results remain preserved; disk space is available.
- Published `7a92ed5` extends #204 with one bounded forward worker, immutable-body sharing and stale-result rejection. All 302 backend/protocol CI-profile unit tests pass / seven opt-in skips; strict consumer Clippy passes. The [natural worker check](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md#bounded-forward-worker-check) preserves original products/scores and admits pause/reconnect within the 2-second target during a 43.616-second job. [Native caption/history review](../target/validation/policy-forward-worker-native-validation-20261113.json) and the full aggregate pass. The [launch diagnosis](../target/validation/policy-forward-worker-empty-export-diagnosis-20261113.json) preserves two empty-export failures and their passing retry, with source unchanged.
- Security fixes pin Tokio 1.53.3, rustls-webpki 0.103.16 and candidate rustix 1.1.6 in root/fuzz graphs; compatible
  async-executor/clipboard-win patches replace yanked versions. Unrelated versions and dependency
  edges remain. The maintainer approved only three informational Linux accessibility exceptions
  (RUSTSEC-2026-0370/0371/0372) while AccessKit still requires zbus 5; [ADR-0032
  amendment](decisions/0032-rust-native-visualization-stack.md#maintainer-approved-maintenance-review--2026-11-13).
  Accessibility features and other dependency controls remain.
- Review #197 has failing-before/passing-after accumulated-state/reconnect, composed-count/byte
  and restored-policy capacity regressions. Focused publication/replay, writer failure/timeout,
  actual daemon shutdown and Windows listener-fault checks pass, with strict consumer Clippy.
  One durable-site worker keeps replay/reconnect live; uncertain writes latch and drain without
  late adoption. Uninterruptible filesystem I/O can delay orderly shutdown. Existing readers stay.
- [Native policy inspection](../target/validation/review197-policy-native-validation-20261113.json)
  at `d241079` verifies readable wrapped playback-history text, authored evidence and disabled
  notification/protective capabilities. Only Unix dependencies and a test fixture changed afterward.
  [ADR-0100](decisions/0100-development-site-policy-replay-previews.md) records path dependence;
  SC-AP-03 remains partial. The initial aggregate stopped at RUSTSEC-2026-0486; both dependency
  checks pass after the minimal 1.1.6 patch, with no advisory waiver.
- [Preparation memory](../target/validation/stream-prepared-validation-20261016.json): all 2773
  original envelopes/times/operations/order and summary match. One Windows debug process peaks
  at 602 MB versus 3.11 GB; allocation peak 540 MB versus 2.68 GB; retained schedule 109.7 MB.
  JSON optimization is included; derived vectors remain and byte accounting is a proxy.
  No isolated speed or whole-app memory qualification. Terminal receipts govern stale run fields.
- [Native mixed-grid repeat](../target/validation/mixed-grid-map-native-validation-20261113.json) verifies
  aligned P/S bands and selected motion at 545/570 seconds; source/arrival expiry leaves independent
  motion current at 900. Original failing captures remain; same-grid goldens and two new regressions pass.
  [Earlier UI captures](../target/validation/six-station-v3-native-validation-20261113.json) retain original
  P/S values, accessible seeks and expired-field withholding; earlier waveform/Sites records remain.
  CPU-frame maxima 9.53 ms failure / scoped 7.21 ms pass stay recorded; GPU/input latency,
  devices/scales, whole-app RSS and independent AT review remain open.
- The [Opus 5.5 Max supplied-source review](../target/validation/claude-opus-5-5-integrated-replay-retry1-20261113.txt)
  preceded fixes for abandoned checkpoint acknowledgement and stale retries. Real deadlines remain
  latched and acknowledgement is serialized. Static advice and engineering checks do not establish
  independent numerical or operational qualification.

## Scientific evidence and exact remaining dependencies

| Item | Current recorded state |
| --- | --- |
| Matrix states | [Fresh assessment at `7a92ed5`](../target/validation/policy-forward-worker-completion-status-20261113-execution.json): 20 implemented / 52 partial / 24 not implemented / 1 superseded, zero invalid/stale; software incomplete |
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

Prior repair [run 43419692776](https://github.com/wellivea1/seismic-code/actions/runs/43419692776)
passes all 24 jobs: Windows 2319 / Linux and macOS 2321 tests, quality and all 16 sanitizers.
[Seven usable artifacts](../target/validation/hosted487-artifact-validation-20261113.json) retain
JUnit, LCOV and all three native traces, identical to preceding same-OS artifacts. The Windows
reconstruction cases pass in 34.765/34.136 seconds with unchanged statements/deadlines. Original
billing, disk and timeout failures remain preserved. RT0 remains no-go pending [independent
review](evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md), [host/clock
remediation](evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md) and activation. No new
host mutation or live activation occurred.

Review #197 runs [491](https://github.com/wellivea1/seismic-code/actions/runs/43444199903) and
[492](https://github.com/wellivea1/seismic-code/actions/runs/43445482127) each refused all 24 jobs
before steps for payment/spending limits. [Current run 493](https://github.com/wellivea1/seismic-code/actions/runs/43451471061)
also refused all 24 jobs before execution; the [final macOS annotation](../target/validation/review197-hosted493-final-macos-20261113.json) confirms the same billing limit.
New Unix code needs fresh Linux/macOS execution; prior passes cannot substitute. PR #198 stays
draft. No unchanged rerun, account modification or check waiver was attempted.

## Standing lanes and M1 input work

- Human labels, continuous exposure and uncertainty gate S2 selection/calibration; permitted
  labelled development integration continues independently.
- Last EPOS-France capture remains September 8: three records / 1560 bytes, one metadata snapshot
  and three receipts; trusted age/exposure and standing health remain unqualified. No active capture
  handle is established. CC BY 4.0, Epos-France (1962), RLBP, DOI 10.15778/RESIF.FR.
- Under [ADR-0031](decisions/0031-ci-corpus-source-and-retrieval-budget.md), new private development
  inputs for GR2/SPF/WSS on 2017-073 were availability-checked through seven bounded S3 listings.
  Three StationXML and nine waveform objects retain original receipts and pinned catalog/phases;
  nine HH epochs have 100 Hz M/S responses. [Provider configuration](../../seismic-corpus-private/scedc-ci/m1-coincident-development-20261113/provider-config.json)
  records terms, citations, limits and private retention. Twelve native-reader checks admit
  254,925 records with zero rejected records or unresolved/ambiguous epoch joins; gaps/overlaps
  remain explicit. Original epoch/hash and receipt-subset checks pass. Independent source-header
  phase checks corrected declarations without shifting samples or tolerances.
  SPF/WSS numerical references pass with 34,450/34,451 samples after the unchanged guards. GR2's
  6-zero/11-pole response stays unavailable; independent raw/scalar and no-fallback checks pass, not
  physical admission. The six-station / 18-channel descriptors bind all 30 original files. V2
  Step/Seek/clock/rebuild equivalence passes; three plots and the native client were inspected. One
  usable system onset and five excluded indeterminate picks cannot supply four-station support. V2's
  coarse grid produces zero births from ten external references at five stations. V3's uniform 63×63
  grid over the same extent produces one provisional source, four revisions and separate P/S fields;
  model, minimum support, residual tolerance and work limits are unchanged. Revised-grid
  Step/Seek/clock/rebuild equivalence and native source/P/S/terminal inspection pass, with all 30
  original file hashes unchanged. [Hosted run
  43420746266](https://github.com/wellivea1/seismic-code/actions/runs/43420746266) passes 19 executed
  jobs, including all three platforms; five unchanged sanitizer jobs were refused before steps
  for billing. The existing fallback uses their prior executed results after a [700-input
  comparison](../target/validation/m1-billing-fallback-input-comparison-20261113.json); refusals remain
  nonexecuted. An additional M1 Max review hit its usage cap; no result is claimed. Original
  payloads/configurations stay outside Git; [scope and limits](evidence/reports/2026-11-13-six-station-development-inputs-and-reference.md).

## One next bounded action

Preserve original admitted station positions when physical response/orientation output is unavailable, withholding missing/conflicting positions and keeping PGA/PGV unavailable. Reuse the existing motion payload/metadata lineage for historical and live consumers; add focused regressions and inspect the actual native GR2 map/details. Its retained three covering HH epochs have identical coordinates; current placement incorrectly depends on a physical basis. No response-support expansion or new format is needed.
The policy checkpoint is published and locally green at `7a92ed5`; both native processes are closed. Running/backward responsiveness and full historical equivalence remain open. The completed Max review supported offloading after a measured miss; its follow-up hit the usage limit (reset 23:30 America/New_York), supplying no advice.
The [authored nominal-site baseline](../target/validation/combined-natural-sites-native-baseline-20261113.json) passes six rounded available/six unavailable results and 12 original parent bindings at 545/570/900 seconds. [Label/reconnect repeat](../target/validation/combined-natural-sites-label-native-validation-20261113.json) at `bdebb4c` preserves both sites/80 products through frontend replacement, with readable clipping; [draft #203](https://github.com/wellivea1/seismic-code/pull/203) has 193 focused passes/strict Clippy. Both owned processes are closed; the integrated descendant now passes above.
Fresh platform/sanitizer execution gates readiness. [Hosted run 501](../target/validation/pr204-hosted501-refusal-20261113.json) refuses all 24 jobs before steps at `7a92ed5`; Windows, Linux and macOS explicitly name billing/spending limits. Earlier refusals remain preserved. PRs #198–204 stay draft; no unchanged rerun, account modification or check waiver.
