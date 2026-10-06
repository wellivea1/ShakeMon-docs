# Software-completion matrix

Status date: 2026-10-06.

Completion contract schema: `eew.software-completion-contract/1`

Expected matrix rows: `97`

Operationally qualified: `false`

This is the long-term release inventory. All 97 IDs and criteria remain.
Current states: 21 implemented, 29 partial, 46 not_implemented, and 1 superseded.
SC-AD-01 includes the independently checked Steim sample correction.
No capability is promoted by shorter prose.

Read only affected rows during a task. A task can finish one usable increment
while a broader row stays partial. Future sensors/tracks remain on the roadmap
without becoming prerequisites for the first conventional-seismic slice.
The whole-matrix completion command intentionally reports incomplete until the
release criteria are met; it is not a default task or merge acceptance gate.

States: implemented (criterion locally evidenced), partial (useful subset),
not_implemented (no claim of complete support), externally_blocked (named
external input prevents the required work), superseded (accepted replacement).
Implementation is distinct from scientific and operational qualification.

Each row links to a contract or canonical evidence with scope/remaining work.
The latest valid gates are in [STATUS](../STATUS.md). Detailed old rows and
supplements remain in Git at internal commit
9311a66ad99bfce7168e40a0e31f16f0c3de9640; original reports retain exact hashes,
methods and negative outcomes. Do not append per-PR histories here.

## Repository and architecture

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-RA-01 | Coherent documented architecture | implemented | Modular-monolith crate boundaries and [architecture](../planning/01-direction-and-architecture.md). |
| SC-RA-02 | Rust production real-time path | implemented | Rust production workspace; see [repository layout](repository-layout.md). No Python runtime fallback. |
| SC-RA-03 | Python restricted to research/artifacts | implemented | Locked offline references and maintained Python tooling; [ADR-0058](../decisions/0058-automate-the-locked-python-reference-quality-gate.md). |
| SC-RA-04 | Modular monolith until measurement justifies separation | implemented | Single-host ownership remains the selected shape; [architecture](../planning/01-direction-and-architecture.md). |
| SC-RA-05 | All internal queues bounded | implemented | Existing queues and retained-state collections are bounded; [acquisition owner evidence](../evidence/reports/2026-08-28-adr0064-package-b-acquisition-owner.md). [Event](../../crates/eew-core/src/event_lifecycle_ledger.rs) and [decision](../../crates/eew-core/src/decision_lifecycle_ledger.rs) workers bound command references, queue capacity and inventory, with explicit refusal and [blocked-worker/queue checks](../../crates/eew-core/src/decision_lifecycle_ledger/tests.rs). Attached lifecycle projection adds 64 MiB serialized-product-byte transport retention with whole-entry eviction and [refusal/resnapshot tests](../../crates/eew-backend/src/service/lifecycle_view/tests.rs); this is not an RSS claim. Recheck affected bounds when extending a component. |
| SC-RA-06 | Explicit backpressure, overflow, shutdown, and failure behavior | implemented | Existing overload, shutdown, cancellation and loss paths have controlled tests; [application finalization](../evidence/reports/2026-08-28-adr0064-package-d-application-finalization.md). |
| SC-RA-07 | Clock domains cannot be conflated | partial | Distinct sample UTC, host UTC and process-monotonic boundaries exist. Cross-process clock discipline/delivery and device timing remain open; [publication boundary](../evidence/reports/2026-08-26-backend-publication-boundary.md). |
| SC-RA-08 | Typed source identity, units, calibration, orientation, provenance, provider | partial | Exact source/epoch/unit/response lineage exists on admitted paths. Live metadata qualification, broader response support and full scientific integration remain open; [StationXML conformance](../evidence/reports/2026-08-26-stationxml-xsd-conformance.md). |
| SC-RA-09 | Unsafe code confined to reviewed boundary | implemented | Workspace unsafe-code restrictions and existing dependency boundaries; [security policy](../policies/SECURITY.md). |
| SC-RA-10 | No global mutable state or undocumented singleton | implemented | Explicit crate/owner state and existing workspace checks; [architecture](../planning/01-direction-and-architecture.md). |
| SC-RA-11 | Separate event lifecycle and alert-action state machines | partial | [Distinct Rust decision owner](../../crates/eew-core/src/decision_lifecycle.rs) and [event owner](../../crates/eew-core/src/event_lifecycle.rs) use different identity/state types. [Authored checks](../../crates/eew-core/src/decision_lifecycle/tests.rs) keep events active through decision downgrade/expiry. The [decision ledger/worker](../decisions/0089-immutable-local-decision-ledger.md) and [registered backend](../../crates/eew-backend/src/decision.rs) verify history and acknowledgement before cache adoption. [Service checks](../../crates/eew-backend/src/service.rs) preserve event state through decision expiry/mode changes. [Explicit offline daemon ownership](../../apps/eewd/src/serve/decision.rs) and [process checks](../../apps/eewd/tests/decision_restart.rs) add independent decision roots/restart/expiry. [Acknowledged decision views](../../crates/eew-backend/src/decision/view.rs) and [client projection](../../apps/eew-console/src/projection/decision.rs) preserve recorded actions/degradation across combined deltas and reconnect. Qualified policy/notification consumption remains open. |
| SC-RA-12 | Raw evidence separate from semantic decision ledger | partial | Raw capture/input/backend journals, [event ledger](../../crates/eew-core/src/event_lifecycle_ledger.rs) and distinct [decision ledger](../decisions/0089-immutable-local-decision-ledger.md) retain separate ownership. Decision commits include stamped operations, producer/limit identities, revision batches/checkpoints and anchored replay; [fault/process recovery](../../crates/eew-core/src/decision_lifecycle_ledger/tests.rs). [Registered decision ownership](../../crates/eew-backend/src/decision.rs) adds bootstrap/control history, acknowledgement verification and exact receipt adoption. [Explicit daemon configuration](../../apps/eewd/src/serve/decision.rs) and [anchored read-only CLI checks](../../apps/eewctl/tests/decision_inspect.rs) preserve history, full-capacity recorded state and unacknowledged tails. Event [client projection](../decisions/0087-acknowledged-lifecycle-client-view.md) and [eight-journal continuation](../decisions/0086-bounded-immutable-lifecycle-continuation.md) retain bytes/anchors. [Complete acknowledged decision projection](../../crates/eew-backend/src/service/lifecycle_view/decision_tests.rs) preserves head/checkpoint identities, pruning and degraded or bounded state across reconnect; full scientific products and broader retention remain open under [ledger architecture](../planning/01-direction-and-architecture.md). |
| SC-RA-13 | Scientific results trace to exact records/models/coefficients/config | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |

## Acquisition and data

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-AD-01 | SeedLink and miniSEED waveform input | implemented | Bounded transport, durable capture and read-back exist. Versioned current Steim decoding fixes D0, lane order and wrapping with Xn checks; explicit legacy readers remain. [Correction evidence](../evidence/reports/2026-09-08-steim-decoder-correction.md) covers authored failures, 13 natural records and the normalization path. Downstream conditioned-count lineage/replay remains in SC-WN-01; registered RT0 stays separately gated. |
| SC-AD-02 | StationXML metadata | partial | Versioned provider admission preserves ASCII bytes, UTC conventions and exact future epochs; legacy readers remain. Independent natural metadata comparison and daemon retrieval, durable snapshot and three pinned receipt checks pass; see [current checks](../STATUS.md) and [ADR-0083](../decisions/0083-exact-metadata-epochs-and-versioned-provider-admission.md). Physical calibration and operational metadata evidence remain open; [legacy conformance](../evidence/reports/2026-08-26-stationxml-xsd-conformance.md). |
| SC-AD-03 | Terrestrial seismic channels | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AD-04 | Strong-motion channels | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AD-05 | Borehole channels where available | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AD-06 | Ocean-bottom observations where available | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AD-07 | GNSS observations/displacement products | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AD-08 | DAS edge products/arrays | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AD-09 | External picks and amplitudes | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AD-10 | Official/agency event products | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AD-11 | Source-based/direct observed-motion products | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AD-12 | Health, latency, timing, and quality observations | partial | Timing, gap and digital-health observations exist. Qualified live timing, aggregate health and downstream use remain open; [component timing](../evidence/reports/2026-08-20-component-window-timing-and-processing-basis.md). |
| SC-AD-13 | Deterministic historical and captured replay input | partial | Verified original/accelerated/step and historical coverage replay exist. Complete scientific decisions and qualified captured-latency input remain open; [archive availability](../evidence/reports/2026-08-20-causal-archive-availability.md). |
| SC-AD-14 | Per-stream support level, admission, metrics, provenance, legal status, fixtures, failures, assumptions | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |

## Capture and replay

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-CR-01 | Capture exact live records with receipt/session provenance | implemented | Exact record/session/receipt capture is implemented with controlled evidence. No current RT0 provider-run qualification; [capture seam](../evidence/reports/2026-08-14-seedlink-capture-seam.md). |
| SC-CR-02 | Immutable integrity-checked finalized capture | implemented | Immutable format-1/2 readers, hashes, read-back and bounded compressed ownership exist; [format 2](capture-format-v2.md). |
| SC-CR-03 | Original-time, accelerated, and step replay | implemented | Original-time, accelerated and step input replay; [deterministic replay](../evidence/reports/2026-08-14-deterministic-capture-replay.md). |
| SC-CR-04 | Delay/reorder/duplicate/loss/corruption/clock/clipping/outage/concurrency faults | implemented | Registered input/replay fault mechanisms exist; [reference vectors](../planning/13-reference-models-and-test-vectors.md). This does not complete future alert/device failure testing. |
| SC-CR-05 | Deterministic canonical decisions on pinned platform | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-CR-06 | Cross-platform tolerances and decision-boundary behavior | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-CR-07 | Reconstruct complete alert from raw evidence | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-CR-08 | Historical replay isolated from prospective results | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-CR-09 | Raw-capture spike entry, stop, retention, capacity, clock, security, and evidence contract | partial | Bounded development capture integrates HTTPS metadata admission and pinned receipts, with explicit stop/deadline, raw read-back and clock/loss evidence; [current checks](../STATUS.md). The Steim correction has offline reference evidence, while clocks, complete exposure and qualification remain open. Registered RT0 remains no-go under its [existing disposition](../evidence/reports/2026-08-28-adr0064-package-e-activation-disposition.md); development scope is owned by [planning/03](../planning/03-iterative-build-plan.md). |

## Waveform normalization and health

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-WN-01 | Three-component grouping, orientation, epochs, units, response | partial | Supported component/epoch/response/orientation paths and first-sample conditioning exist; decoder identity participates in count provenance and resets. The [consolidated Gate A audit](../evidence/reports/2026-10-05-impulsive-source-development-admission.md) passes for explicit /3 native 100 Hz observed vertical counts, first-sample constant prehistory and seven exact GSC/PASC/DJJ profiles, with 1,315,382 numerical comparison rows and /3 streaming/restart checks. [Versioned count-unit admission](../evidence/reports/2026-10-06-versioned-stationxml-count-unit-normalization.md) preserves v2/v3 readers and verifies v4 sensitivity normalization on three retained France records. The [versioned complete anchor](../evidence/reports/2026-10-06-versioned-complete-response-anchor.md) admits DJJ's 0.03 Hz / 2/5 response under explicit /4, preserving legacy behavior and all bounds. The [lossless compact /3 export](../evidence/reports/2026-10-06-compact-physical-continuous-development-export.md) retains the original fifteen-minute block within the unchanged byte limit and passes independent array/transfer checks. The [versioned admitted-continuity counter](../evidence/reports/2026-10-06-precision-continuity-development-readiness.md) fixes the mismatch with ADR-0036/0039: /4 preserves every value/time and retains 34,450 samples under the unchanged guards/floor; /1-/3 keep their prior outcomes. The [whole-product and natural-gap tranche](../evidence/reports/2026-10-06-complete-anchor-product-invariants-and-natural-gap.md) passes five /4 metamorphic cases, exact natural prefix and independent gap/reset arrays with four unavailable windows retained. The [bounded recovery and natural multi-station checks](../evidence/reports/2026-10-06-complete-anchor-bounded-recovery-and-multistation.md) add typed capacity/poison/replay and duplicate/late cases, declared exporter run orders, and exact GSC/PASC isolation with six phase barriers retained. The [versioned compensated arithmetic](../evidence/reports/2026-10-06-compensated-response-design-and-natural-reference.md) adds explicit /5 with old /4 byte compatibility. All nine retained GSC/PASC/DJJ designs pass the unchanged 1e-8 coefficient criterion, independent consumed-component arrays and transfer limits; original DJJ guards/floor and all masks remain. The [natural /5 review contexts](../evidence/reports/2026-10-06-physical-natural-review-contexts.md) pass original PASC onset-e and GSC/PASC quiet/noisy numerical/transfer/floor checks, preserving the old /3 reference-time exclusion and identical physical /4-/5 masks/continuity. The [direct /5 product, gap and isolation checks](../evidence/reports/2026-10-06-compensated-product-invariants-and-natural-gap.md) pass twelve whole-product/failure cases, exact prefix and retained natural references/masks, preserving the gap diagnostic floor failure. The [physical consumer /2 fix](../evidence/reports/2026-10-06-physical-station-validity-consumption.md) passes invalid-mask/suffix-time/recovery and retained natural consumed-bit/loss checks with unchanged producer artifacts; the prior timing-absence source finding was incorrect because observe already finalizes timing. The [physical consumer /3 continuity fix](../evidence/reports/2026-10-06-physical-station-precision-continuity.md) removes all 56 precision resets, retains original candidate/pick source times and matches exact natural bits/loss/other resets. Full physical Gate A still requires complete configuration provenance and the consolidated consumed-scope audit; broader response-removal/live qualification remain open; C1 not run, Gate B not assessed. |
| SC-WN-02 | Separate causal and finalized processing | partial | Causal values, validity, delay and unavailable states are distinct. Broader finalized ground-motion processing remains open; [DSP review](../planning/10-independent-streaming-dsp-review-plan.md). |
| SC-WN-03 | Detect gaps, overlaps, timing anomalies, clipping, saturation, stuck/noisy channels, metadata failures | partial | Digital faults, gaps and processing-basis changes are explicit on implemented paths. Operational/continuous-data qualification remains open; [digital health](../evidence/reports/2026-08-14-causal-waveform-health.md). |
| SC-WN-04 | Station health affects downstream weighting | partial | Categorical eligibility/recommendations exist; calibrated scientific weighting remains open; [digital health](../evidence/reports/2026-08-14-causal-waveform-health.md). |
| SC-WN-05 | Unknown units/calibration cannot become physical measurements | implemented | Unknown units or unsupported calibration cannot become physical values; [typed normalization](../evidence/reports/2026-08-14-typed-waveform-normalization.md). |
| SC-WN-06 | Specialized OBS/DAS metadata and dependency models | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-WN-07 | Common-mode cable/clock/provider/power/landing/interrogator dependencies | partial | Provider/component identities and declared coupling are retained. Calibrated common-cause dependence remains open; [component coherence](../evidence/reports/2026-08-14-component-coherence.md). |

## Scientific processing

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-SP-01 | Transparent classical causal detector | partial | Unselected classical detectors and the opt-in qualified-count /3 station seam exist; the [consolidated Gate A audit](../evidence/reports/2026-10-05-impulsive-source-development-admission.md) passes within declared development scope. The [reference/exposure join](../evidence/reports/2026-10-05-primary-reference-exposure-join.md) preserves source/UTC/provenance and actual readiness across two chronological blocks. [Provisional proximity criteria and warning budget](../evidence/reports/2026-10-05-primary-development-proximity-and-warning-budget.md) retain two assignments to one uncertain nominal P point without accuracy/latency claims. The [93-record private inspection packet](../evidence/reports/2026-10-06-candidate-census-inspection-packet.md) adds raw/Rust-conditioned waveform, health/reset/basis and reference context with integrity/layout checks; all candidates remain unreviewed. Human/adjudicated review, broader exposure and bounded tuning remain. The [physical consuming-boundary fix](../evidence/reports/2026-10-06-physical-station-validity-consumption.md) gates canonical masks, discards invalid history and preserves suffix UTC; finalized processing timing already existed. The [physical continuity/source-time fix](../evidence/reports/2026-10-06-physical-station-precision-continuity.md) passes precision, real-reset and natural-consumption checks. Complete physical configuration provenance and consumed-scope qualification remain before physical-path tuning. Protected selection requires Gate B/frozen criteria; no detector accuracy or phase-picking qualification is established. |
| SC-SP-02 | Justified learned/advanced challenger with continuous-noise evaluation | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-03 | Calibrated P/S uncertainty, false picks per station-hour, difficult-condition tests | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-04 | CPU fallback, bounded batching delay, reproducible models | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-05 | Multiple simultaneous probabilistic event hypotheses | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-06 | Event birth/update/split/merge/supersession/cancel/retire/expire | partial | [Rust lifecycle owner](../../crates/eew-core/src/event_lifecycle.rs) and [immutable ledger](../../crates/eew-core/src/event_lifecycle_ledger.rs) preserve IDs, revisions, replacement batches and replay. [Acknowledged whole-owner views](../decisions/0087-acknowledged-lifecycle-client-view.md) reach the console, preserving lineage, allocator/pruning and recorded clocks across deltas/catch-up/reconnect with explicit storage/clock/mode/resource degradation. [Publication fault tests](../../crates/eew-backend/src/service/lifecycle_view/tests.rs), [partial-frame checks](../../crates/eew-backend/tests/session.rs), [native no-UI expiry/restart](../../apps/eewd/tests/lifecycle_restart.rs) and [accessible client projection](../../apps/eew-console/src/a11y.rs). [Eight-journal continuation](../decisions/0086-bounded-immutable-lifecycle-continuation.md) retains old bytes and exact state. Scientific association/source products and full semantic decision ledger remain open under [S3](../planning/15-live-scientific-backend-console-integration-plan.md#s3--first-revisioned-eventsource-vertical-slice); no C1/H2 or alert-action claim. |
| SC-SP-07 | Duplicate/merge, edge, and teleseismic association tests | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-08 | One canonical event-identity authority; no station-count-only alert eligibility | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-09 | Fast regional locator and global/out-of-region fallback | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-10 | Versioned travel-time models/corrections and calibrated source uncertainty | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-11 | Catastrophic-error, poor-geometry, offshore/edge tracking and refinement path | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-12 | Time-dependent magnitude distribution and correlated evidence | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-13 | Explicit saturation/clipping/incomplete/growing states and large-event sentinel | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-14 | Separately inspectable finite-fault, geodetic, point-source, and direct-motion tracks | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-15 | Source-based PGA/PGV/SA/intensity products | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-16 | Direct observed-motion path independent of association | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-17 | Site response, separate observed/predicted provenance, calibrated uncertainty | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-18 | Distinct MMI/JMA/finalized/causal/long-period semantics | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-SP-19 | Explicit ground-motion product fusion policy | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |

## Alert policy

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-AP-01 | Probability/arrival-based regional or site policy | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AP-02 | Separate human, fixed-asset, and protective-action policy classes | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-AP-03 | Issue/update/escalate/expand/downgrade/cancel/expire with hysteresis | partial | [Decision lifecycle](../../crates/eew-core/src/decision_lifecycle.rs) implements revisioned caller-authored actions, strict policy-ordinal and target-reference set changes, terminal cancellation/expiry and conservative clock recovery; [atomic/failure checks](../../crates/eew-core/src/decision_lifecycle/tests.rs). [Immutable history/replay](../decisions/0089-immutable-local-decision-ledger.md) and [registered backend](../../crates/eew-backend/src/decision.rs) preserve action batches/checkpoints with background expiry; [incomplete-frame check](../../crates/eew-backend/tests/session.rs) and [daemon no-console/restart checks](../../apps/eewd/tests/decision_restart.rs). [Typed console projection](../../apps/eew-console/src/projection/decision.rs) and [accessible recorded details](../../apps/eew-console/src/a11y.rs) retain actions, references and clocks without lease evaluation or notifications. Probability/arrival policy evaluation, hysteresis, polygon-area semantics and end-to-end delivery remain open. |
| SC-AP-04 | Exact policy/science provenance and separated outcome metrics | partial | [Decision records](../../crates/eew-core/src/decision_lifecycle.rs) bind caller-owned policy/evaluation, target snapshot, evidence and optional event revisions with evidence class/clock epoch. The [immutable ledger](../../crates/eew-core/src/decision_lifecycle_ledger.rs) retains producer software/configuration identities and stamped operations; [replay/corruption checks](../../crates/eew-core/src/decision_lifecycle_ledger/tests.rs) verify exact emitted history. [Backend registration/restart checks](../../crates/eew-backend/src/decision/tests.rs) preserve namespace/class/limits and retained producer provenance through compatible writer changes. [Acknowledged client views](../../crates/eew-backend/src/decision/view.rs) retain exact recorded references and explicitly refuse qualification inflation; referenced-content/custody verification, full policy/science product provenance and separate outcome metrics remain open; [ADR-0089](../decisions/0089-immutable-local-decision-ledger.md). |
| SC-AP-05 | Distinguish physically unwarnable sites from software failures | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |

## Distribution and protocol

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-DP-01 | Versioned language-neutral internal schemas for all products/health | partial | Local revision/product/site contracts exist. Complete event, magnitude, intensity, decision and external schemas remain open; [backend integration](../planning/15-live-scientific-backend-console-integration-plan.md). |
| SC-DP-02 | Ordered, idempotent, expiring revisions with stable IDs/provenance/uncertainty | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-DP-03 | Signing, replay protection, reconnect, and state recovery | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-DP-04 | Appropriate external adapters without dictating internal model | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-DP-05 | Distribution latency separate from scientific latency | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |

## Reference client

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-UI-01 | Alert engine independent of visible UI and survives UI closure | partial | Backend and console are separate with reconnect/stale-state tests. A qualified UI-independent alert service remains open; [backend audit](../evidence/reports/2026-08-20-b0-u0-h1-implementation-audit.md). |
| SC-UI-02 | Saved locations/policies and lifecycle/uncertainty/provenance/status UI | partial | Private local sites, provenance and unavailable-impact state exist; [site console](../evidence/reports/2026-08-24-gis2-site-console.md). The [typed lifecycle panel](../../apps/eew-console/src/views.rs) shows acknowledged IDs/revisions/replacements, state, evidence, clocks and explicit degradation without geographic source inference or countdown; [projection/accessibility checks](../../apps/eew-console/src/a11y.rs). Available impact, policies, scientific uncertainty and later products remain open. |
| SC-UI-03 | Distinguish product/source types and expose P/S arrivals | partial | Station candidates/picks and waveform markers are distinct. Authoritative multi-track event/source/arrival products remain open; [markers](../evidence/reports/2026-08-22-detection-pick-waveform-markers.md). |
| SC-UI-04 | Full-screen, audio, speech, device-change, sleep/wake behavior | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-UI-05 | Replay/scenario and waveform/health/latency/disagreement inspection | partial | Historical waveform/health/lineage and synthetic scene inspection exist. Full scientific chain and representative long-session qualification remain open; [backend/UI performance](../evidence/reports/2026-08-20-ui-backend-performance-and-boundedness.md). |
| SC-UI-06 | Keyboard/screen-reader/contrast/scaling/non-color accessibility | partial | Keyboard/AccessKit/contrast and local visual checks exist. Independent assistive technology, supported platforms and representative-user review remain open; [H1 review](../evidence/reports/2026-08-24-h1-map-legibility-control-density.md). |
| SC-UI-07 | Never present stale/expired alerts as current | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |

## Post-event products

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-PE-01 | Warning and later impact products remain separate | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-PE-02 | Post-event products cannot rewrite alert record | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-PE-03 | Final products labeled and original-time evaluation preserved | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |

## Reliability, security and governance

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-RS-01 | Critical health, latency, data-age, queue, failure, and version metrics | partial | Bounded local counters, lineage, health and timing diagnostics exist. Durable aggregate metrics, SLOs and paging remain open; [architecture](../planning/01-direction-and-architecture.md). |
| SC-RS-02 | Model divergence and stream-quality shift observability | partial | Categorical digital health and component observations exist. Continuous calibration, aggregation and scientific model-divergence consumers remain open; [DSP review](../planning/10-independent-streaming-dsp-review-plan.md). |
| SC-RS-03 | Server/gateway/client/disk/GPU/network failure tests | partial | Injected acquisition/storage/control failure tests exist. Actual host crash/disk/permission, provider, gateway, GPU and client qualification remain open; [host no-go](../evidence/reports/2026-08-29-rt0-windows-reference-host-probe.md). |
| SC-RS-04 | No committed secrets | implemented | Existing secret-exclusion and source controls; [security policy](../policies/SECURITY.md). |
| SC-RS-05 | Signed configuration/model artifacts | not_implemented | Implementation remains open; use the relevant stage and acceptance boundary in [planning/03](../planning/03-iterative-build-plan.md). |
| SC-RS-06 | Dependency/license/advisory/source checks | implemented | Locked dependencies and provenance/advisory checks exist. The [current increment](../evidence/reports/2026-10-04-qualified-count-decoder-lineage-development.md) updates rustls to 0.23.45 for RUSTSEC-2026-0285; focused TLS/HTTPS tests and advisory checks pass. Release clearance remains separate; [provenance inventory](../evidence/reports/2026-08-12-provenance-inventory.md). |
| SC-RS-07 | Release provenance and SBOM | partial | License/NOTICE and machine inventory exist. Release SBOM, notices, source package, attestations and review remain open; [publishing](../policies/PUBLISHING.md). |
| SC-RS-08 | Location/community-sensor privacy policy enforced | partial | Private local sites and deletion/stream-rotation behavior exist. Export, OS/geocoder, community-sensor and independent privacy review remain open; [site registry](../evidence/reports/2026-08-24-gis2-site-registry-and-protocol.md). |
| SC-RS-09 | No silent failure | implemented | Existing paths have explicit errors, refusal/degradation and failure tests; [acquisition exposure](../evidence/reports/2026-08-28-acquisition-exposure-ledger.md). Future components must preserve this invariant. |
| SC-RS-10 | Untrusted parser fuzz boundaries | partial | Sixteen-target harness/inventory and selected campaigns exist. Independent review and production scope remain open; [commissioning inventory](../evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md). |

## Quality gates

| ID | Criterion | State | Evidence or remaining work |
| --- | --- | --- | --- |
| SC-QG-01 | Rust formatting/check/Clippy/nextest/doctest/Rustdoc/deny | implemented | Configured full Rust/code gate and prior passing runs exist; latest recorded aggregate in [STATUS](../STATUS.md). No new test result is implied by this document refactor. |
| SC-QG-02 | Documentation check command | superseded | ADR-0003 removed the aggregate document validator; [publication boundary](../policies/PUBLISHING.md). |
| SC-QG-03 | Maintained Python locked/linted/typed/tested | implemented | Locked offline sync, format/lint/type/test tooling exists; [Python gate](../evidence/reports/2026-08-26-python-quality-gate.md). |
| SC-QG-04 | Supported-OS CI and diagnosable JUnit/coverage artifacts | implemented | Supported-OS CI and artifacts have historical execution evidence. [PR #174 hosted run](https://github.com/wellivea1/seismic-code/actions/runs/37486690772) executed and exposed platform regressions/timeouts; no current complete hosted pass. Python audit portability is fixed locally; replacement-head checks and remaining platform failures are recorded in [STATUS](../STATUS.md). [CI contract](ci-and-branch-protection.md). |
| SC-QG-05 | Versioned gate inventory, metric freeze, protected access, and result contracts | implemented | Gate inventory, registration/result/access schemas and validation exist; [gate registry](../evidence/reports/2026-08-12-gate-registry.md). Individual scientific/qualification verdicts remain separate. |

## External inputs and scope

| Input | Blocks | Does not block |
| --- | --- | --- |
| Provider-specific access/retention rights | That provider/use and any redistribution lacking rights | Local fixtures, approved development sources, unrelated engineering |
| Independent scientific/security/operations reviewers | Required registered/pilot/public qualifications | Routine engineering and inspectable development checks |
| Actual host/clock and device evidence | Qualified live latency, operational availability and device claims | Clearly labeled local component tests and clock-unqualified protocol diagnostics |
| Prospective exposure | Prospective/operational claims | Historical development and protected evaluation with their own evidence labels |
| Signing credentials/operator responsibilities | Deployment using those identities and keys | Signed-message fixture/conformance implementation |
| Release legal, SBOM and authorship approval | Public distribution | Existing authorized private development |

The registered RT0 mode retains its old activation requirements. The ordinary
development acquisition profile has bounded capture/metadata/normalization
integration under [planning/03](../planning/03-iterative-build-plan.md); this
does not qualify live clocks, complete exposure or RT0 operation.
No raw data, protected outcome, reader, or frozen registration changes here.
