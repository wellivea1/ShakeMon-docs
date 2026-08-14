# Software-completion matrix

Status date: 2026-08-14.

Completion contract schema: `eew.software-completion-contract/1`

Expected matrix rows: `97`

Operationally qualified: `false`

The first full baseline was audited at commit
`2fffe3830da7b441b32f0b553883d46e7145c4b0`; rows below include subsequent
provenance, R0 workload/deployment, bounded parser-hardening, deterministic
inventory-comparison executor, authenticated metadata-audit transport,
candidate-isolated versions 3 and 4 live evidence, GPL-3.0-only licensing, and
ADR-0018's shared direct-Rust documentation transport plus its one-shot
official-page observation, ADR-0022's implemented exact offline legacy XML
profile and parser evidence, and ADR-0023's implemented no-retention metadata
compatibility transport plus its consumed bounded `missing_final_frame` result,
ADR-0024's offline classification of that result as an insufficient registered
ceiling for an unpaginated full listing, ADR-0025's implemented live-disabled
four-request France FDSN metadata contract, plus ADR-0013's
standards-compatible station-text implementation and renewed deterministic/
sanitizer evidence. ADR-0026 now selects metropolitan France and direct
EPOS-France as the initial development path from bounded current metadata and
waveform diagnostics while retaining Southern California `CI` through
EarthScope as an authenticated conformance provider.
ADR-0027 now also supplies bounded exact StationXML 1.2 snapshot admission and
a non-overlapping channel-epoch catalog around the reviewed Rust decoder.
Exact code commit
`d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8` closes the configured
SeedLink-to-immutable-capture seam through both product binaries with
negotiation, bounded reconnect/resume, explicit sequence state, capture
read-back before miniSEED admission, and live data-age reporting. Metadata
retrieval and refresh remain absent. Exact commit
`c13ac35a298db305156ef63579d607c003417255` adds a product-reachable,
verified-capture-to-StationXML typed normalization seam with exact record-
interval epoch resolution, unchanged digital samples, supported SI scalar-
sensitivity conversion, and explicit non-physical states. Exact commit
`ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` adds bounded component
assembly, per-channel continuity, StationXML geometry validation, duplicate/
late dispositions, and structured eligibility through an offline reference
CLI. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1`
adds bounded causal digital quality flags, encoding-rail, stuck, spike, and
prior-record noise observations plus categorical detection/amplitude
recommendations. Exact commit
`ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` retains a project-owned bounded
StationXML response model with numeric stage order, sensitivity/units, gains,
poles/zeros, coefficients, FIR, decimation, parser/snapshot/response/stage/model
 hashes, and fixed-size value-free product summaries. Exact commit
 `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` adds a separately typed,
 sensitivity-anchored, passband-limited causal correction for one registered
 analog two-origin-zero/two-stable-pole response subset, with pinned SciPy
 transfer/output/state comparison and explicit unavailable states for every
 unsupported chain. Exact commit
 `02058bac2c52173b7f1946801bd906fe0613b33c` adds a separately typed stable
 causal identity/exact-integer downsampling representation with explicit rate,
 UTC grid, delay, validity, reset, bounds, value lineage, and a pinned SciPy
 FIR/output/frequency comparison. Exact commit
 `bbcd6783a4b8378bf5324fde9d084a2e227cecc9` adds a separately typed,
 metadata-derived canonical `Z(up), N, E` representation with FDSN direction
 cosines, a bounded closed-form solve, explicit determinant/conditioning/
 uncertainty, intersected validity, exact basis/value lineage, unavailable
 states, atomic bounds, and analytical synthetic comparison. Exact commit
 `28acf652f32e2b0b168904df485197f7568185c9` adds a separately typed,
 bounded causal rolling observation of centered zero-lag `Z-N`, `Z-E`, and
 `N-E` correlations, with exact valid-sample/basis/grid/segment lineage,
 numerical-degeneracy guards, explicit reset/unavailability, atomic bounds,
 analytical synthetic comparison, and no automatic weight change. Live metadata
 version selection, refresh, daemon streaming integration, broader response
 families, station/provider aggregation, common-mode dependencies, calibrated
 weights, and operational station health remain absent.
Version 4 validates the exact previously rejected GEOFON body into 69 `BH?`
rows, but GeoNet again returned HTTP 400 and the two-candidate comparison
remains insufficient.

This is an honest implementation map for the continuous software-completion
objective. It is not a qualification scorecard. A row is `implemented` only
when useful behavior and evidence exist for the full current criterion; a
placeholder type, planned iteration, or CI configuration alone does not count.

States:

- `implemented` - the criterion is implemented and locally evidenced;
- `partial` - useful implementation exists, but the complete criterion does not;
- `not_implemented` - no claim of support;
- `externally_blocked` - software work cannot finish without the named external input;
- `superseded` - a newer accepted repository decision replaced the literal
  requirement while preserving its intent.

Canonical iteration ordering still applies. Rows for future scientific stages
are not permission to begin them before Iteration 0 exits.

## Repository and architecture

| ID | Criterion | State | Current evidence or remaining work |
|---|---|---|---|
| SC-RA-01 | Coherent documented architecture | implemented | ADR-0001, workspace crate boundaries, implementation notes, and modular-monolith layout. |
| SC-RA-02 | Rust production real-time path | implemented | Rust 2024 workspace; Python is absent from runtime. |
| SC-RA-03 | Python restricted to research/artifacts | implemented | Python is restricted to three project-authored offline synthetic reference generators with exact pinned NumPy/SciPy requirements and deterministic byte checks. None is imported, invoked, or available as a fallback in the Rust production runtime. |
| SC-RA-04 | Modular monolith until measurement justifies separation | implemented | ADR-0005 fixes one single-host process, two async workers, one serial capture consumer, and at most one capture blocking job; no broker or service topology. |
| SC-RA-05 | All internal queues bounded | implemented | Tokio channel capacity is validated, queue slots times maximum payload cannot exceed 256 MiB, and full queues reject explicitly. Every future queue must repeat this evidence. |
| SC-RA-06 | Explicit backpressure, overflow, shutdown, and failure behavior | implemented | Tests cover full/closed channels and draining accepted work; future priority forwarding and persistence tee remain unimplemented. |
| SC-RA-07 | Clock domains cannot be conflated | partial | UTC and monotonic types are distinct with compile-fail evidence; event, observation-wait, compute, and delivery boundary types do not exist yet. |
| SC-RA-08 | Typed source identity, units, calibration, orientation, provenance, provider | partial | Exact commit `c13ac35a298db305156ef63579d607c003417255` cross-checks capture, SeedLink, decoded miniSEED, canonical FDSN source, exact complete-record epoch, rate, StationXML snapshot, response, unit, calibration, and retrieval provenance while preserving digital samples and typing supported scalar-sensitivity physical series. Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` adds provider/endpoint-bound instrument-group identity, preserves every component's exact epoch/provenance, and validates StationXML orientation geometry. Exact commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` retains the bounded project-owned response-stage model with parser, snapshot, decoded-response, full-model, and stage hashes plus units, sensitivity, gains, transfer parameters, and decimation. Exact commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` makes one exact analog two-origin-zero/two-stable-pole subset causally correctable with sensitivity/epoch/response/coefficient/value lineage and explicit unavailable reasons. Exact commit `02058bac2c52173b7f1946801bd906fe0613b33c` retains the corrected-input hash, FIR hash, exact input/target rates and ratio, UTC grid, group delay, validity, unit/response/epoch basis, and resampled-value hash for supported integer downsampling. Exact commit `bbcd6783a4b8378bf5324fde9d084a2e227cecc9` retains each sorted input source and channel label, exact StationXML azimuth/dip and metadata epoch, direction row, response/correction/resampling basis, unit, rate, grid, group delay, intersected validity, determinant, condition number, uncertainty availability, geometry/input/output hashes, and separately typed canonical-axis values. Live metadata version selection/refresh, broader response support, and complete station health remain unimplemented. |
| SC-RA-09 | Unsafe code confined to reviewed boundary | implemented | Workspace forbids unsafe code; no FFI crate exists. |
| SC-RA-10 | No global mutable state or undocumented singleton | implemented | Ownership and explicit handles are used in current code. |
| SC-RA-11 | Separate event lifecycle and alert-action state machines | not_implemented | Iteration 10 after event/product foundations. |
| SC-RA-12 | Raw evidence separate from semantic decision ledger | partial | Immutable raw capture is separate by design; no semantic ledger exists. |
| SC-RA-13 | Scientific results trace to exact records/models/coefficients/config | not_implemented | No scientific result or canonical decision trace exists. |

## Acquisition and data streams

One experimental configured SeedLink waveform-input class now reaches exact
immutable capture and post-capture miniSEED admission. It is a single-station
development profile, not a scientifically admitted or operationally qualified
stream class. The older audit-only SeedLink INFO probe remains separate.

| ID | Required stream or capability | State | Current evidence or remaining work |
|---|---|---|---|
| SC-AD-01 | SeedLink and miniSEED waveform input | implemented | ADR-0027 and exact code commit `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8` provide configured SeedLink 3/4 plaintext/TLS negotiation, bounded frame reads, in-process reconnect/resume, explicit gap/overlap/reset diagnostics, exact immutable capture and read-back before strict miniSEED 2/3 admission, provider/endpoint/session/source/sequence provenance, data age, and shared `eewctl`/`eewd` activation. Exact commit `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe` adds the required 22-case official-libmseed 3.5.4 differential gate. Exact commit `c13ac35a298db305156ef63579d607c003417255` then rechecks transport sequence and station identity before exact waveform/metadata joining. One private EPOS-France v3 frame remains component-only input evidence. Live metadata integration, process-restart resume, multi-station v3 attribution, and operational qualification remain separate work and claim limits. |
| SC-AD-02 | StationXML metadata | partial | ADR-0027 and `eew-ingest` preflight bounded exact StationXML 1.2 bytes, reject unsafe XML/time/geometry/response structures, panic-contain and cross-check `stationxml-rs` 0.2.4, retain snapshot/retrieval/parser provenance, classify calibration support, and index non-overlapping start-inclusive/end-exclusive channel epochs. Exact commit `c13ac35a298db305156ef63579d607c003417255` resolves one admitted waveform's complete interval against exactly one canonical-source epoch with no nearest-epoch or cross-snapshot fallback. Exact commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` retains a project-owned response model that exposes no parser-crate types in every response-bearing epoch, including sensitivity, normalized units, numeric stage order, gains, poles/zeros, coefficients, FIR, decimation, and exact snapshot/decoded-response/stage/model lineage. Provider retrieval/refresh, immutable snapshot storage, current-version selection, XSD conformance evidence, and live `eewd` integration remain unimplemented. |
| SC-AD-03 | Terrestrial seismic channels | not_implemented | ADR-0026 selects open permanent-network `FR/HH?` channels, and one configured `FR_ABJF:00HH?.D` development frame reaches raw capture and strict miniSEED admission. Generic synthetic seams can normalize and assemble three exact metadata-bound components, but no live France metadata snapshot/triplet, stream support policy, health admission, or scientific admission exists, so no terrestrial scientific stream is supported yet. |
| SC-AD-04 | Strong-motion channels | not_implemented | Current `FR/HN?` and `RA/HN?` metadata plus bounded live `CI/HN?` establish development candidates. The generic StationXML boundary can explicitly classify units/response support, but no selected strong-motion stream is configured, joined, normalized, or scientifically admitted. |
| SC-AD-05 | Borehole channels where available | not_implemented | Region-dependent. |
| SC-AD-06 | Ocean-bottom observations where available | not_implemented | Region-dependent specialized metadata and common-mode model required. |
| SC-AD-07 | GNSS observations/displacement products | not_implemented | Access, latency, geometry, and rights audit required. |
| SC-AD-08 | DAS edge products/arrays | not_implemented | Specialized metadata, edge-product contract, and provider agreement required. |
| SC-AD-09 | External picks and amplitudes | not_implemented | Language-neutral observation schema and provenance policy required. |
| SC-AD-10 | Official/agency event products | not_implemented | Must remain distinct from experimental identity and products. |
| SC-AD-11 | Source-based/direct observed-motion products | not_implemented | Iterations 8-10. |
| SC-AD-12 | Health, latency, timing, and quality observations | partial | Structured acquisition events expose connection attempts, transport failures, reconnects, captured/skipped-overlap counts, sequence dispositions, receipt UTC/monotonic clocks, post-capture data age, miniSEED timing quality/flags, correction, and expected-next-sample time. Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` adds bounded per-channel gap/overlap, metadata/rate/session transitions, duplicate/late records, group eligibility, and value-free counters. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds causal datalogger-flag, encoding-rail, clipping, stuck, spike, adaptive digital-noise, reset, recommendation, and outcome observations. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds value-free causal canonical-component correlation availability, numerical-degeneracy, reset, capacity, lineage, and observation-only recommendation summaries. The one live proof remains only a 3.5133813 s data-age observation; no long-run station/provider continuity, clock-relation model, durable export, aggregation, SLO, or alerting exists. |
| SC-AD-13 | Deterministic historical and captured replay input | partial | Exact public commit `b18db73d0391b492fa0ef9048537a0a721ee7ec8` verifies and deterministically replays released immutable captures through original-time, integer-accelerated, and explicit-step modes, retains original UTC/monotonic receipt clocks separately from virtual time, and regenerates canonical input-ledger bytes from supplied captures. The archive-derived historical miniSEED adapter with explicit modeled-arrival provenance remains unimplemented. |
| SC-AD-14 | Per-stream support level, admission, metrics, provenance, legal status, fixtures, failures, assumptions | not_implemented | Must be delivered with each selected stream; no placeholder support claim. |

## Capture and deterministic replay

| ID | Criterion | State | Current evidence or remaining work |
|---|---|---|---|
| SC-CR-01 | Capture exact live records with receipt/session provenance | implemented | Exact code commit `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8` captured one 520-byte EPOS-France SeedLink v3 frame through the production `eewctl` path before miniSEED trust, retained UTC and monotonic receipt time plus provider/endpoint/physical-peer/session/source/sequence identity, finalized immutable envelope/chunk/manifest hashes, read the record back before acknowledgement, and independently re-verified the same bytes and hashes with `eewctl provider verify`. Synthetic failure tests cover malformed framing, reconnect duplicate suppression, reset-to-zero, backpressure, read-back failure, and retention denial. Evidence is component-only and does not qualify continuity or operations. |
| SC-CR-02 | Immutable integrity-checked finalized capture | implemented | Atomic no-clobber finalization, hashes, manifests, read-back, corruption and incomplete-write tests. |
| SC-CR-03 | Original-time, accelerated, and step replay | implemented | Exact public commit `b18db73d0391b492fa0ef9048537a0a721ee7ec8` exposes all three modes through `eewctl replay run`; controlled virtual-clock tests prove exact repeated ledger bytes for each mode, reverse time and incomplete execution fail closed, and capture-regenerating verification requires exact canonical output. |
| SC-CR-04 | Delay/reorder/duplicate/loss/corruption/clock/clipping/outage/concurrency faults | implemented | Versioned bounded fault-plan schema `eew.replay.fault-plan/1` implements registered delay, reorder, duplicate, explicit loss, byte corruption, separate UTC/monotonic clock offsets, byte-range replacement, stream outage, and concurrent synthetic identity faults. Exact deterministic tests cover all operations together, drop/delivery semantics, immutable-capture preservation, conflict/range/target failures, fault hashes, and repeated canonical bytes. Byte-range replacement is a transport-fault surrogate, not calibrated sample saturation detection. |
| SC-CR-05 | Deterministic canonical decisions on pinned platform | not_implemented | Canonical input-delivery decisions now exist, but no canonical scientific decision, model/coefficient lineage, degradation decision, or scientific baseline exists. |
| SC-CR-06 | Cross-platform tolerances and decision-boundary behavior | not_implemented | Requires numerical/scientific outputs. |
| SC-CR-07 | Reconstruct complete alert from raw evidence | not_implemented | Raw evidence and an input ledger exist, but no alert or scientific decision ledger exists. |
| SC-CR-08 | Historical replay isolated from prospective results | not_implemented | Requires lineage and evidence stores. |
| SC-CR-09 | Raw-capture spike entry, stop, retention, capacity, clock, security, and evidence contract | partial | `eew.raw-capture-feasibility-plan/1` defines eleven hard go/no-go gates. An explicitly enabled, operator-asserted permitted private-retention profile now passes configuration entry, bounded one-frame stop, exact capture/read-back, provenance, queue backpressure, and basic clock/security behavior. The plaintext EPOS-France proof is not a campaign: retention-volume, capacity/disk alarms, long-run clock/continuity, excluded-exposure accounting, incident response, and scheduled stop gates remain unexecuted or insufficient. |

## Waveform normalization and station health

| ID | Criterion group | State | Current evidence or remaining work |
|---|---|---|---|
| SC-WN-01 | Three-component grouping, orientation, epochs, units, response | partial | Exact commit `c13ac35a298db305156ef63579d607c003417255` joins a verified admitted record to exactly one complete StationXML epoch, preserves counts, and types supported scalar-sensitivity SI values without claiming response removal. Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` assembles exact snapshot/provider-bound channel families, retains each component and epoch unchanged, validates Z/N/E and rotated 1/2 geometry, and emits explicit eligibility. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds bounded causal digital channel-health summaries without transforming samples. Exact commit `e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98` adds a product-reachable, explicitly configured, zero-lookahead Butterworth passband over typed sensitivity samples with exact coefficient/epoch/response provenance, visible warmup/reset/unavailability, value-free output, atomic bounds, and a pinned SciPy 1.18.0 differential fixture; every output says response removal is false. Exact commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` retains the bounded project-owned response-stage chain, deterministic full-model/stage lineage, and fixed-size value-free product observations while preserving unsupported states. Exact commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` adds a separately typed, sensitivity-anchored, passband-limited correction for one registered analog two-origin-zero/two-stable-pole subset, with explicit warmup/reset/unavailability, atomic bounds, value-free lineage, and pinned SciPy coefficient/output/state/frequency comparison. Exact commit `02058bac2c52173b7f1946801bd906fe0613b33c` adds stable causal identity and exact-integer downsampling of supported corrected values, with exact rate/grid/delay/validity/reset semantics, atomic bounds, value-free lineage, and a pinned SciPy FIR/output/frequency fixture. Exact commit `bbcd6783a4b8378bf5324fde9d084a2e227cecc9` adds a product-reachable, separately typed canonical `Z(up), N, E` transform derived only from exact StationXML azimuth/dip, with source-sorted direction rows, a bounded closed-form inverse, explicit determinant/conditioning/handedness/uncertainty, exact validity intersection and lineage, no label inference or fallback, atomic bounds, and analytical identity/horizontal/oblique comparisons. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds a product-reachable, separately typed causal rolling centered zero-lag correlation observation over valid canonical vectors, with exact pair order, basis/grid/segment/value lineage, numerical-degeneracy guards, visible reset/unavailability, atomic bounds, analytical comparison, and no automatic weighting. Broader response families, representative natural records, regional passband selection, and calibrated downstream use remain unimplemented. |
| SC-WN-02 | Separate causal and finalized processing | partial | Exact commit `e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98` emits a separately identified causal passband representation with zero lookahead, frequency-dependent phase, explicit validity/warmup, exact derived coefficients, and unchanged original samples. Exact commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` adds an independently identified causal corrected representation while preserving counts, scalar-sensitivity values, and passband-only values. Exact commit `02058bac2c52173b7f1946801bd906fe0613b33c` adds an independently identified zero-lookahead causal resampled representation with explicit linear-phase group delay while preserving every prior representation. No finalized/noncausal processing counterpart, comparison, or product exists. |
| SC-WN-03 | Detect gaps, overlaps, timing anomalies, clipping, saturation, stuck/noisy channels, metadata failures | partial | Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` deterministically reports per-channel gaps/overlaps, sample-rate and transport-session changes, metadata epoch/snapshot changes, duplicates, late records, geometry faults, and missing components under bounded deadline/overload behavior. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds exact miniSEED 2 datalogger quality flags, explicit miniSEED 3 unavailability, integer encoding-rail contact/repetition, exact-value stuck runs, a causal trailing spike state, and a bounded prior-record digital standard-deviation baseline with visible reset/recovery. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds bounded causal centered zero-lag canonical-component correlation observations with explicit warmup, constant-axis, upstream-unavailable, reset, capacity, rollback, and no-inference states. Configured physical instrument rails, complete datalogger support knowledge, feed-staleness timers, representative natural records, independent scientific comparison, causal common-mode diagnosis, and calibrated thresholds remain incomplete. |
| SC-WN-04 | Station health affects downstream weighting | partial | Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` emits stable eligible/degraded/ineligible states and structured component reasons. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` refines these with causal per-channel/station health states and separate categorical `no_restriction`, `downweight`, or `exclude` recommendations for detection and amplitude use. No calibrated numeric weights or downstream detector, associator, source, ground-motion, or policy consumer exists, so no scientific weighting is yet applied. |
| SC-WN-05 | Unknown units/calibration cannot become physical measurements | implemented | Exact commit `c13ac35a298db305156ef63579d607c003417255` emits physical values only for admitted finite positive scalar sensitivities mapping `COUNTS` to typed `M/S**2`, `M/S`, or `M`; unknown/missing/unsupported units, response, sensitivity, or non-finite conversion preserve original digital samples in a structured non-physical state. Registered class-5/6 tests and the product CLI prove no silent unit fallback. |
| SC-WN-06 | Specialized OBS/DAS metadata and dependency models | not_implemented | Region-dependent later tracks. |
| SC-WN-07 | Common-mode cable/clock/provider/power/landing/interrogator dependencies | not_implemented | Dependency identity model required. |

## Scientific processing

All rows below are `not implemented`. Starting them before Iteration 0 exits
would violate the canonical build order.

| ID | Criterion group | State | Canonical destination/prerequisite |
|---|---|---|---|
| SC-SP-01 | Transparent classical causal detector | not_implemented | Iteration 3 after acquisition, normalization, ledger, and corpus. |
| SC-SP-02 | Justified learned/advanced challenger with continuous-noise evaluation | not_implemented | Iterations 3-4 with registered experiment and locked artifacts. |
| SC-SP-03 | Calibrated P/S uncertainty, false picks per station-hour, difficult-condition tests | not_implemented | Iterations 3-4. |
| SC-SP-04 | CPU fallback, bounded batching delay, reproducible models | not_implemented | Required with any production learned inference. |
| SC-SP-05 | Multiple simultaneous probabilistic event hypotheses | not_implemented | Iteration 5. |
| SC-SP-06 | Event birth/update/split/merge/supersession/cancel/retire/expire | not_implemented | Iterations 5 and 10. |
| SC-SP-07 | Duplicate/merge, edge, and teleseismic association tests | not_implemented | Iteration 5 registered corpus. |
| SC-SP-08 | One canonical event-identity authority; no station-count-only alert eligibility | not_implemented | Iterations 5 and 10. |
| SC-SP-09 | Fast regional locator and global/out-of-region fallback | not_implemented | Iteration 6 after region selection. |
| SC-SP-10 | Versioned travel-time models/corrections and calibrated source uncertainty | not_implemented | Iteration 6. |
| SC-SP-11 | Catastrophic-error, poor-geometry, offshore/edge tracking and refinement path | not_implemented | Iteration 6. |
| SC-SP-12 | Time-dependent magnitude distribution and correlated evidence | not_implemented | Iteration 7. |
| SC-SP-13 | Explicit saturation/clipping/incomplete/growing states and large-event sentinel | not_implemented | Iteration 7. |
| SC-SP-14 | Separately inspectable finite-fault, geodetic, point-source, and direct-motion tracks | not_implemented | Iterations 7-10; region/data dependent. |
| SC-SP-15 | Source-based PGA/PGV/SA/intensity products | not_implemented | Iteration 8. |
| SC-SP-16 | Direct observed-motion path independent of association | not_implemented | Iteration 9. |
| SC-SP-17 | Site response, separate observed/predicted provenance, calibrated uncertainty | not_implemented | Iterations 8-9. |
| SC-SP-18 | Distinct MMI/JMA/finalized/causal/long-period semantics | not_implemented | Region decision plus Iterations 8-9. |
| SC-SP-19 | Explicit ground-motion product fusion policy | not_implemented | Iteration 10 after independent track evidence. |

## Alert policy, distribution, desktop, and post-event products

| ID | Criterion group | State | Current evidence or remaining work |
|---|---|---|---|
| SC-AP-01 | Probability/arrival-based regional or site policy | not_implemented | Iteration 10. |
| SC-AP-02 | Separate human, fixed-asset, and protective-action policy classes | not_implemented | Iteration 10; R5 remains a separate program. |
| SC-AP-03 | Issue/update/escalate/expand/downgrade/cancel/expire with hysteresis | not_implemented | Iteration 10. |
| SC-AP-04 | Exact policy/science provenance and separated outcome metrics | not_implemented | Iteration 10 ledger and evaluation. |
| SC-AP-05 | Distinguish physically unwarnable sites from software failures | not_implemented | Iteration 10 evaluation. |
| SC-DP-01 | Versioned language-neutral internal schemas for all products/health | not_implemented | Iterations 1, 10, and 11. Capture JSON is not the semantic protocol. |
| SC-DP-02 | Ordered, idempotent, expiring revisions with stable IDs/provenance/uncertainty | not_implemented | Iteration 11. |
| SC-DP-03 | Signing, replay protection, reconnect, and state recovery | not_implemented | Iterations 11 and 13; keys/operator externally blocked for activation. |
| SC-DP-04 | Appropriate external adapters without dictating internal model | not_implemented | Iteration 11, consumer-driven. |
| SC-DP-05 | Distribution latency separate from scientific latency | not_implemented | Iteration 11. |
| SC-UI-01 | Alert engine independent of visible UI and survives UI closure | partial | `eewd` is a background process, but no alert engine or UI exists. |
| SC-UI-02 | Saved locations/policies and lifecycle/uncertainty/provenance/status UI | not_implemented | Iteration 12 with privacy controls. |
| SC-UI-03 | Distinguish product/source types and expose P/S arrivals | not_implemented | Iteration 12. |
| SC-UI-04 | Full-screen, audio, speech, device-change, sleep/wake behavior | not_implemented | Iteration 12 with accessibility and platform tests. |
| SC-UI-05 | Replay/scenario and waveform/health/latency/disagreement inspection | not_implemented | Iteration 12. |
| SC-UI-06 | Keyboard/screen-reader/contrast/scaling/non-color accessibility | not_implemented | Iteration 12 and independent review before public stages. |
| SC-UI-07 | Never present stale/expired alerts as current | not_implemented | Iterations 11-12 conformance tests. |
| SC-PE-01 | Warning and later impact products remain separate | not_implemented | Later product lifecycle. |
| SC-PE-02 | Post-event products cannot rewrite alert record | not_implemented | Immutable ledger required. |
| SC-PE-03 | Final products labeled and original-time evaluation preserved | not_implemented | Ledger/replay and post-event schemas required. |

## Reliability, security, observability, and gates

| ID | Criterion | State | Current evidence or remaining work |
|---|---|---|---|
| SC-RS-01 | Critical health, latency, data-age, queue, failure, and version metrics | partial | Structured local/acquisition health includes provider/endpoint/session identity, connection/reconnect/failure counters, sequence dispositions, bounded-queue rejection, receipt clocks, and per-record post-capture data age. Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` adds value-free component input dispositions, eligibility/reason summaries, bounded-state sizes, duplicate/late/overload/reset counters, and emitted-window outcomes. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds versioned saturation/clipping/stuck/spike/noise, health-level, recommendation, reset, and tracked-state counters. Exact commit `e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98` adds value-free passband availability, validity/warmup, reset, input/output hash, sample, capacity-rejection, and tracked-stream observations. Exact commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` adds fixed-size response schema/parser/hash, stage-family, gain, and decimation observations without exposing response arrays. Exact commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` adds response-correction availability/reason, validity/warmup, reset, input/output hash, response/basis/coefficient lineage, response-removal, sample, capacity-rejection, rollback, and tracked-stream observations. Exact commit `02058bac2c52173b7f1946801bd906fe0613b33c` adds resampling availability/reason, exact rate/ratio/grid/delay, validity/history, reset, FIR/input/output hash lineage, response-removal, sample, capacity-rejection, rollback, and tracked-stream observations. Exact commit `bbcd6783a4b8378bf5324fde9d084a2e227cecc9` adds orientation availability/reasons, determinant, condition number, handedness, uncertainty availability, direction geometry and hashes, intersected validity, upstream reset, input/output counts, capacity rejection, rollback, and stateless-transform observations. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds component-correlation availability/reasons, fixed pair order, normalized centered energies, exact analysis span/basis/input/observation lineage, reset/discard counts, sample/group/capacity/rollback statistics, and explicit no-automatic-weight semantics. Durable metric export, aggregation, station/model/client dashboards, SLOs, and paging do not exist. |
| SC-RS-02 | Model divergence and stream-quality shift observability | partial | Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds a bounded causal per-stream baseline over prior accepted digital sample standard deviations and exposes elevated/quiet ratios after explicit warmup, resets, and adaptation limits. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds a bounded causal relationship observation over canonical component pairs, while explicitly declining a health class or automatic weight. These are useful class-5/6 stream-quality observations, but they have no representative continuous-data calibration, station/provider aggregation, durable alert, common-mode cause model, or model-divergence consumer; one live input frame remains insufficient. |
| SC-RS-03 | Server/gateway/client/disk/GPU/network failure tests | partial | Disk/storage and local channel failures plus deterministic DNS/connect/deadline, generated-CA TLS, plaintext, certificate, HTTP framing, HTTP policy, cookie-name, strict temporary-output, registration-window, evidence-tamper, unregistered-output, and dirty-worktree faults exist for audit-only tooling. Consumed live versions 2-4 demonstrate append-only fail-closed HTTP/parser evidence and zero retries. Versions 3 and 4 prove candidate isolation after GeoNet HTTP 400; version 4 continues through all four GEOFON requests, validates 138 rows, handles two 204 responses, durably reads back the result, and retains no raw body. ADR-0018's France documentation fixture proves exact body routing and value-free cookie evidence; its one registered official-page request then passed with one connection, zero retry, no provider endpoint access, strict read-back, and exact cleanup. ADR-0019 adds first-address-only/peer-match, DNS/connect/read/total-timeout, malformed/incomplete/oversized greeting, strict failure-record, storage, corruption, and no-retry coverage. Its one identity execution consumed one DNS/address/connection/write, returned two bounded SeedLink 3.1 lines, sent no INFO/data command, retried nothing, and retained no raw bytes or addresses. ADR-0020 adds empty/truncated/overbound, bad-signature/filler/marker, missing-final, and trailing-after-final failure coverage for strict offline legacy INFO frames. ADR-0021 adds every inner identity/time/blockette/count/text/padding fault plus error-channel, sequence/timestamp disagreement, and short-continuation coverage. ADR-0023 adds injected DNS/connect/peer/partial-read/partial-write/phase-timeout/closure/allocation/reservation/finalization/schema/hash/retention/expiry/dirty-worktree faults, exact final-frame stop, and no-retry/no-retention validation for the composed transport. Its sole registered live attempt matched the greeting, wrote INFO once, received exactly 512 valid continued frames without a final marker, stopped with typed `missing_final_frame`, retried nothing, retained no provider content or parser summary, and cleaned its temporary output. ADR-0024's offline exact-source review classifies that as an insufficient registered ceiling for the producer's unpaginated full listing, rejects retry and arbitrary cap escalation, and authorizes no endpoint. Production provider, gateway, GPU, and client components do not exist. |
| SC-RS-04 | No committed secrets | implemented | Examples contain no credentials; local env/capture paths are ignored. |
| SC-RS-05 | Signed configuration/model artifacts | not_implemented | Requires schema, keys, and ownership decision. |
| SC-RS-06 | Dependency/license/advisory/source checks | implemented | ADR-0010 selects `GPL-3.0-only`; every project Cargo package reports that expression, root/fuzz `cargo deny` license checks pass, and the current 197-record provenance observation separates project, dependency, provider, fixture, and internal-reference rights, including exact no-feature `quick-xml` 0.41.0. Release legal review remains separate. |
| SC-RS-07 | Release provenance and SBOM | partial | Root `LICENSE` and scoped `NOTICE` exist and a validated machine-readable Iteration 0 inventory records 197 items. Release-grade SPDX/CycloneDX, complete third-party notices, Corresponding Source packaging, attestations, authorship approval, and reproducible-build evidence remain Iteration 13 work. |
| SC-RS-08 | Location/community-sensor privacy policy enforced | partial | ADR-0004 and the R0/R1 threat/privacy model forbid central collection; no client, consent/deletion flow, or community-sensor path exists. |
| SC-RS-09 | No silent failure | implemented | Typed errors and failure tests cover existing paths; must be re-proven per component. |
| SC-RS-10 | Untrusted parser fuzz boundaries | partial | Six shared targets now have 95 reviewed synthetic seeds and a 23,417-case deterministic gate; the new StationXML target contributes six seeds and 1,498 stable cases through the production admission API. ADR-0022 extends the provider-audit target to 44 seeds and composes strict outer-frame, inner-record, and producer-specific XML parsing. Exact commit `6974633c81f896ae1e14255981cd01837ead382f` passed 100,000 Windows AddressSanitizer executions with final coverage 2,594, 5,424 features, 435 MiB reported peak RSS, and no failure artifact. Exact ADR-0023 transport commit `c6340df67e0e92ac969430edba3e0c570e901e1f` reran the same parser boundary for 100,000 executions with fixed seed 230823, final coverage 2,553, 5,475 features, 438 MiB reported peak RSS, and no crash, hang, timeout, or artifact; its separate transport state machine has injected partial-I/O property/fault tests rather than a dedicated fuzz target. The StationXML target has no sanitizer campaign yet. Earlier exact commits preserve separately reported reader campaigns. Remote Linux observation, longer scheduled campaigns, a triage owner, production transport disposition, and every future parser remain open under SEC-001. |
| SC-QG-01 | Rust formatting/check/Clippy/nextest/doctest/Rustdoc/deny | implemented | Clean commit `e21b2091a9026fb707cb82173a791fbc82942345` and its isolated 131-file public archive both pass `cargo xtask ci`. Later clean ADR-0013 implementation commit `897ac518fe345b3320d876f6897fe5b6604deca4` passes with 138/138 nextest tests. Exact clean ADR-0014 implementation commit `6540e43684063d1c96c32ba5c6de45ca2c7bf2c2` passes with 141/141 tests and every gate. Exact clean hardened ADR-0018 implementation commit `f4aaf857e2234b8b6c624aaff6f4f085f99986b5` passes with 154/154 tests and every gate; exact clean registration integration commit `eb5943a7ee0356d4f1849716874b3c23904f1038` and exact clean result commit `5cc9e09447cbcd663704361ad618301dbf92dc61` each pass with 156/156 tests and every configured local gate. Exact clean ADR-0019 identity implementation commit `25cb5b82f545ed983e394196326da5a6442e979d` passes every local gate with 172/172 nextest tests. Exact clean identity registration integration commit `022e8cb3be4aef671ce78cfd1bb9b40e7a280117` and exact clean consumed-result commit `f0f1dd0c3e3cfab5a482ef0f5503496d0659c87a` each pass every local gate with 174/174 nextest tests, zero skipped, and one doctest. Exact clean ADR-0020 parser commit `0c08b1c1884a524df2721bcaf3238195452ec6a2` passes every configured gate with 180/180 tests. Exact clean ADR-0021 implementation commit `23fdbc63dc607ee4e048fefccf09ff7eaa75c4cd` passes every configured gate with 187/187 tests. Exact clean ADR-0022 implementation commit `6974633c81f896ae1e14255981cd01837ead382f` passes every configured gate with 204/204 tests, zero skipped, and one doctest. Exact clean ADR-0023 implementation commit `c6340df67e0e92ac969430edba3e0c570e901e1f` passes every configured gate with 219/219 tests, zero skipped, and one doctest; exact clean registration-integration commit `435be8805db7c785b1d633917827feb0830ed267` and exact clean consumed-result commit `1a4a89b8c7faf9c11e4ea690674c8a1f94caa708` each pass every configured gate with 220/220 tests, zero skipped, and one doctest. ADR-0012 removed test dependence on excluded internal records without weakening production checks. Hosted cross-platform evidence remains tracked separately by SC-QG-04. |
| SC-QG-02 | Documentation check command | superseded | ADR-0003 removed the agent-authored Python document validator; internal records are excluded from public export and reviewed directly. |
| SC-QG-03 | Maintained Python locked/linted/typed/tested | partial | Three maintained offline synthetic reference generators have exact NumPy/SciPy requirements, type annotations, deterministic generation, and byte-identical `--check` verification. No automated Python lint or type-check gate exists. No generator enters the production runtime. |
| SC-QG-04 | Supported-OS CI and diagnosable JUnit/coverage artifacts | implemented | Exact commit `1a0412ac9930370b5d812b1a86755f161435710b` passed hosted run `31762918019`: Linux, Windows, macOS, coverage, dependency policy, repository/Rust lint, and five sanitizer jobs. |
| SC-QG-05 | Versioned gate inventory, metric freeze, protected access, and result contracts | implemented | ADR-0006, 73-row strict inventory, deterministic validator, and registration/result/access JSON Schemas exist; zero gates are frozen or executed and future instance validation remains required. |

## External blockers versus unimplemented software

Most rows are unimplemented, not externally blocked. The project can continue
through Iteration 0 documentation, local security, deterministic replay design,
and synthetic tooling without provider data. External blockers currently are:

| Blocker | Prevents | Resume input |
|---|---|---|
| Provider/network-specific redistribution review beyond the selected open EPOS-France profile | Public reusable waveform corpora for every supported network | Written terms, permission, attribution/provenance review, or a demonstrably compatible public-data policy for each network. |
| Authorship/employer clearance and qualified release legal review | Public source distribution | GPL-3.0-only is selected and current Git identities are inventoried; a reviewer must still confirm authority, complete notices/SBOM, and approve the exact export. |
| Public operator entity, funding, support, and liability allocation | R2-R5 activation | Named accountable organization and approved responsibilities. |
| Signing keys/deployment accounts | External signed pilot/service activation | Operator-controlled credentials and key-management plan. |
| Reference and physical target hardware/facilities | Measured CPU/RSS/throughput budgets and real device/audio/sleep/GPU/protective-action qualification | Select reference hardware after provider workload evidence; for R5, add representative hardware and site-specific commissioning. |
| Prospective exposure, independent review, and safety approval | Operational qualification | Elapsed evidence, reviewers, and governance approval; cannot be simulated into existence. |

## Current conclusion

The repository is **groundwork-complete for its synthetic capture slice**, but it
is not software-complete and not operationally qualified. The charter, initial
R0/R1 threat/privacy model, current-scope provenance inventory, synthetic R0
workload/deployment envelope, provisional gate registry/metric-freeze procedure,
and GPL-3.0-only project-license decision are complete. The raw-capture
feasibility plan fixes legal, data, clock, format, storage, backpressure,
security, recovery, and provenance no-go conditions without authorizing live
capture. The bounded audit, FDSN station channel-text, HTTP/1.1 response, and
both existing format-1 reader boundaries have deterministic and local sanitizer
evidence. ADR-0013 records the station-text standards mismatch exposed by the
consumed version-3 observation, and exact implementation commit
`897ac518fe345b3320d876f6897fe5b6604deca4` now passes the standards-derived
fixture, unit/property tests, 14,181-case stable fuzz gate, clean 138-test
aggregate, and a 100,000-run local AddressSanitizer campaign. This does not
reinterpret the discarded response or qualify a provider.

Version 2 ran once: GeoNet returned HTTP 400, the append-only result records
`fail` and `insufficient_evidence`, and GEOFON was not attempted under the
frozen stop policy. ADR-0009's version-3 executor, synthetic fixture, source
review, and clean pre-execution gate then passed. Its one execution isolated the
candidate failures: GeoNet again returned HTTP 400; GEOFON returned HTTP 200 but
its first channel row failed the registered RFC 3339 timestamp invariant. Both
authorizations are consumed, neither request was retried, no raw response body
was retained, and no region/provider qualification follows.

Production acquisition/exact capture, public-history and release-notice review,
a fuzz triage owner, and longer scheduled campaigns remain separate gates.
Hosted run `31762918019` now passes all configured supported-OS, coverage,
dependency, lint, and five sanitizer jobs. ADR-0014's registered version-aware
shared executor, strict reader, exact implementation-evidence boundary, and canonical
suffix-free version-4 synthetic fixture are implemented at clean commit
`6540e43684063d1c96c32ba5c6de45ca2c7bf2c2`; its 141-test aggregate passes.
Registration
`339107fd8256c7bc1d73f07a12cb049ebd633d3f778713fd830a6631e3d61b4b`
still is not live eligibility by itself. Clean evidence checkpoint
`fa913222f5ad1b3d100981e3b07cb75c00d390c6` passes the aggregate; the absent-
review preflight stopped before resolver construction; and the fresh ten-source
review found no material documentation change while retaining no page body.
The single version-4 execution is now consumed: GeoNet returned HTTP 400;
GEOFON completed with 138 `BH?`/`HH?` rows and 204 for `BN?`/`HN?`; zero
requests were retried; and comparison remains insufficient. Exact result commit
`6f2566488cf868758517f99d7262ea5ec6c842e4` passes every local gate.
ADR-0015 now retires the current GeoNet audit endpoint, retains GEOFON/CX only
as an unselected degraded metadata benchmark, and requires a strict
documentation-only screen of at least three serious replacement candidates.
Version 1 registered 29 official pages across France, Switzerland, and southern
California and passed its exact clean gate. Its first Epos-France documentation
page returned HTTP 200 plus a language-preference `Set-Cookie`; the registered
global stop left 28 pages untouched. No provider data endpoint was contacted,
no cookie value or body was retained, and the screen remains insufficient.
Exact result commit `7dba0f59da386cd5492071620dcd4fa314e7e86f` passes all
local gates. ADR-0016 now permits a separately versioned successor to ignore an
unsolicited response cookie only on a directly available exact public HTTP 200
page with no redirect, challenge, access denial, required state, consent action,
or unavailable content. Cookies remain unsent, unpersisted, and unreused; every
ambiguous access-control signal is a global stop. The next dependency-ordered
work is a registration containing only the 28 unattempted pages plus the
immutable carried-forward source evidence. That v2 registration is now frozen:
15,842 bytes, SHA-256
`9a8cf0052fb835070dc5bdf4fea074d7b7c56d51d1dd6d5c837b452c47f51452`,
with exact source-set/order validation, no provider service-query URL, and all
qualification fields false. Its exact clean registration gate and one-shot
documentation execution then passed: all 28 exact URLs returned HTTP 200 with
zero redirect, retry, credentials, cookie use, or provider-data access. The
48,230-byte strict result has SHA-256
`ef37818e0489f26cc967f1e42a6fb3b0734b14bf272832adddffd9cf337e5eb9`,
selects metropolitan France only as the priority for a later exact registration,
and leaves every qualification field false. Exact clean result commit
`9e39e42414220bf4da6a262b91e398a93b885677` passes `cargo xtask ci` with
141/141 tests and every local repository gate. Switzerland remains incomplete on
current CH-to-ORFEUS mapping and seismic rights; southern California remains
incomplete on current CI mapping and stream rights. The exact France
SeedLink endpoint/selector, live inventory, latency, continuity, and
capture-specific rights are still unobserved. The consumed page may not be
retried. ADR-0017 and its 8,676-byte registration now freeze exactly one new
human-facing Epos-France SeedLink documentation page, SHA-256
`c0d6bfb4e68b3d430b57030c8ad1daae7ec3b8b5eaf0fb78cb70e15f7f58984f`.
The registration authorizes no provider endpoint or follow-up link and keeps
every qualification field false. Exact clean registration commit
`6eec5095578643aca213004ddb3560fbcd8b80af` passes all local gates. The one-shot
request is now consumed: the exact page returned HTTP 200 headers, but a
diagnosed Windows PowerShell empty-native-argument shift prevented the
registered address pin and body review. The 6,450-byte failure result has
SHA-256 `daf99254eeac10f9adfcbd83cc6567afd67595a0e5c8da016a572e7f24eac5e1`,
zero provider endpoint requests, insufficient evidence, and all qualification
fields false. Exact clean result commit
`fa6cbe1249d9aaba9be9bbac0c09ad0c47c4c305` passes all local gates with
141/141 tests. ADR-0018's tested version-2 transport now passes at exact clean
commit `f4aaf857e2234b8b6c624aaff6f4f085f99986b5`, including a strict
documentation fixture and 154-test aggregate. Exact clean registration commit
`eb5943a7ee0356d4f1849716874b3c23904f1038` then passes 156/156 tests. Its one
official-page GET completed under the direct transport, documented
`rtserve.resif.fr:18000`, eleven permanent network codes, metadata-only client
commands, and temporary-campaign exclusion, contacted no provider endpoint,
deleted 64,478 temporary bytes, and leaves every qualification field false. A
clean result commit `5cc9e09447cbcd663704361ad618301dbf92dc61` passes all
local gates with 156/156 tests. ADR-0019 now requires a `HELLO`-only identity
observation before any version-specific station-list parser or command. Exact
implementation commit `25cb5b82f545ed983e394196326da5a6442e979d` passes its
deterministic fixture, strict failure reader, greeting parser/fuzz seeds, and
clean 172-test gate. The one-use registration then passed its clean 174-test
integration gate and was consumed exactly once: one HELLO exchange observed
SeedLink 3.1, with zero INFO/data command, retry, provider payload, or waveform
retention. ADR-0020 records that no formal legacy specification exists and
accepts only a strict de facto 520-byte outer-frame profile. Exact offline
implementation commit `0c08b1c1884a524df2721bcaf3238195452ec6a2` passes the
clean 180-test gate and a 100,000-run local sanitizer campaign. ADR-0021 accepts
and exact commit `23fdbc63dc607ee4e048fefccf09ff7eaa75c4cd` implements the
RingServer `v2020.075` 56/456 inner-record profile from the official FDSN manual
and exact tagged source, while incompatible producer and test-fixture variants
are explicit. Its clean 187-test gate and separate 100,000-run sanitizer
campaign pass. ADR-0022 accepts and exact commit
`6974633c81f896ae1e14255981cd01837ead382f` implements an offline
producer-specific XML profile through a no-feature `quick-xml` 0.41.0 pull
reader. Its clean 204-test gate, deterministic corpus, coverage diagnostic, and
100,000-run local sanitizer campaign pass. ADR-0023 now freezes and exact
commit `c6340df67e0e92ac969430edba3e0c570e901e1f` implements the same-session
`HELLO`/`INFO STREAMS` bytes, single-connection/no-retry deadlines, strict
parser composition, temporary/promoted schemas, retention exclusions, and
failure stops. Its deterministic fixture, 15 focused implementation tests,
clean 219-test aggregate, local sanitizer parser campaign, and coverage
diagnostic pass. A separate 5,464-byte expiring registration (SHA-256
`0fc430e01965a582b7ac5bb8317025d83329dfda2885553be563ebbfae7b9626`)
binds that lineage and adds a sixteenth focused integration test. Exact clean
commit `435be8805db7c785b1d633917827feb0830ed267` passes the 220-test gate.
The one-use attempt is consumed: the exact greeting matched and INFO write
completed, but 512 complete frames contained no registered final marker, so the
executor stopped with `missing_final_frame`, retained no parser/inventory
summary or raw provider content, retried nothing, and verified cleanup. The
result remains insufficient for provider, inventory, region, or capture
qualification. ADR-0024's offline exact-source review now classifies the 512
valid continued frames as an insufficient registered project ceiling for
RingServer's unpaginated full listing. It rejects retry and a guessed 10 MiB
ceiling escalation, deletes all source-review clones, and selects only a future
offline contract review of the documented HTTPS FDSN station service.
ADR-0025 completes that offline review and freezes four serial `FR/BH?`,
`FR/HH?`, `FR/HN?`, and `RA/HN?` requests with exact hashes, one 45-second
monotonic budget, strict shared transport/parser/retention policy, and empty
initial live constants. Exact implementation commit `e596d419...` and evidence
checkpoint `2b85051...` add the caller, deterministic fixture, strict reader,
injected transport/storage failures, and local sanitizer evidence. No request
was made through that profile and no provider, inventory, region, capture, or
scientific qualification follows from the implementation.

ADR-0026 and its adjacent Phase B machine/human reports now select metropolitan
France and direct EPOS-France SeedLink for the initial production-development
path. Current serial FDSN observations identified complete `FR/BH?`, `FR/HH?`,
and `FR/HN?` three-component groups plus substantial `RA/HN?` inventory. A
bounded direct continuous selection returned all nine requested `FR/HH?`
sources; an authenticated EarthScope SeedLink 4 `CI/HN?` selection also
succeeded and remains the cross-provider conformance path. No raw waveform byte
was retained, the samples are non-simultaneous component diagnostics, no
same-region secondary is confirmed, and no general latency, continuity,
provider, capture, scientific, or operational qualification follows from those
earlier diagnostics. Phase C now has class-6 bounded SeedLink/miniSEED and
StationXML admission boundaries plus a configured production
acquisition-to-capture path at exact commit
`d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8`. One private, explicitly
enabled EPOS-France v3 proof captured and independently re-verified one exact
520-byte frame with full receipt/session/source/sequence provenance before
miniSEED admission. This is a component-only seam proof: metadata retrieval/
refresh and waveform-epoch joining, multi-station profiles, restart-persistent
resume, long-run continuity, public corpus rights, and operational
qualification remain absent. Exact commit
`b18db73d0391b492fa0ef9048537a0a721ee7ec8` now adds product-reachable
deterministic captured replay, canonical input-ledger version 1, registered
fault injection, and capture-regenerating verification. The archive-derived
historical adapter remains absent. The official-libmseed differential corpus is
complete at exact commit `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe` with
12 equivalent acceptances, three mutual rejections, six explicit
project-stricter outcomes, and one retained reference-process crash. Exact
commit `c13ac35a298db305156ef63579d607c003417255` now supplies the first exact
waveform-to-StationXML epoch join and typed scalar-sensitivity unit/calibration
boundary. Exact commits `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9`,
`2d260ab96b220991319dee2633cee871e62e61a1`,
`e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98`,
`ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b`, and
`5faf60669584d40b37f36527d18ce6fd6ebf9f5c`, and
`02058bac2c52173b7f1946801bd906fe0613b33c`, and
`bbcd6783a4b8378bf5324fde9d084a2e227cecc9`, and
`28acf652f32e2b0b168904df485197f7568185c9` then add bounded component
assembly/continuity, causal digital health, a separately identified causal
passband, project-owned response-stage retention, and a separate causal
correction for one registered analog subset, followed by stable causal
identity/exact-integer resampling, metadata-derived canonical orientation, and
a causal observation-only canonical-component correlation boundary. Provider/
station aggregation, common-mode dependencies, and calibrated weights are the
next dependencies.
No scientific stage may be inferred from this matrix.
