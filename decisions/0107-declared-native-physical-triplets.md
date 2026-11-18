# ADR-0107 — Declared physical station triplets on recorded ingress

Accepted for experimental recorded processing, 2026-11-17. Owners are the scientific core and regional station runtime maintainers. This decision extends the single-channel comparison in ADR-0106 to SC-WN-01, SC-WN-02 and SC-SP-01.

## Context

On a corrected packet-end schedule, 4,715 of 5,419 windows in the permitted six-station archive had all three sets of sample indices before the five-second configured ceiling. Index coverage alone did not establish calibrated input. The physical processor still owns source epochs, units, response correction, resampling, orientation, masks, clock continuity and detector state. [Coverage inventory](../../target/validation/recorded-triplet-coverage-opportunity-20261117.json).

## Decision

A recorded series may declare an instrument by three distinct full FDSN source identifiers from one network, station, location and channel family. Source order is normalized for the scientific producer identity. StationXML determines the axes. An additional subscribed source receives an explicit outside-triplet disposition and contributes no physical samples. Stations without a declaration use the original working processor.

The selected station uses its normal physical pipeline and candidate, phase, motion and downstream product interfaces. Its producer configuration binds the actual roster, wait, release rule and correction generation. Complete-set release requires disjoint coverage of every native-grid index for each declared channel within one metadata group. Cross-axis alignment and scientific validity are evaluated by the existing pipeline. A missing channel, overlap or intra-channel grid disagreement retains the bounded deadline. Blocking and expiry order are scoped to the delivery instrument. Explicit timer service records the actual processing clock.

The original compensated-anchor /5 profile applies to a source-array declaration. A per-triplet profile can explicitly select the previously admitted Nyquist-regularized /6 generation under ADR-0104. Its six-zero, eleven-pole restrictions and original coefficient design apply on every record. Neighboring stations can continue to consume /5. Frame diagnostics expose stage dispositions and exact canonical vector hashes. The /6 correction additionally exposes its actual input and corrected output hashes and warmup validity.

When recorded station motion is enabled, its observer requires the actual correction generation selected for that station. The /6 observer retains the 50 Hz, 0.5–20 Hz passband, amplitude recommendation, valid canonical suffix and finite FIR history requirements. Reset clears history while retaining the selected profile. Historical motion and Wood–Anderson callers continue through their existing /5 admission. The producer digest binds the selected pipeline and fixed motion kernels. [Native and converted GR2 measurements](../evidence/reports/2026-11-17-recorded-native-physical-triplets.md).

The finite verified regional socket descriptor accepts the same declaration under `verified_station_assembly`. All three sources must be subscribed on the selected connection before the run is reserved. The worker uses actual host clock reads for admission and timer service. The source and observed-motion projectors bind each station's configured producer. Cold restore compares normalized triplets and their release and response policies and requires matching producer hashes. Optional frame diagnostics retain the original admission clock. [Verified socket comparison](../evidence/reports/2026-11-17-recorded-native-physical-triplets.md#verified-regional-sockets).

## Alternatives and limits

A separate diagnostic-only pipeline would leave ordinary native station products on the old assembly behavior. Global replacement of the release or correction rule would change unrelated instruments and established configurations. The declared station can instead use deadline-only release at precisely the same wait and correction profile, and other stations can retain the original constructor.

The corpus consists of previously exposed development records. An original-clock, per-source numerical comparison and verified private capture provenance support engineering conclusions. Detector selection, prospective latency, geographic transfer and deployment remain separately gated. Omitting the declaration restores the prior series behavior. [Component response decision](0104-explicit-nyquist-regularized-degree-five-response.md) and [bounded vertical decision](0106-bounded-coverage-for-one-recorded-channel.md).
