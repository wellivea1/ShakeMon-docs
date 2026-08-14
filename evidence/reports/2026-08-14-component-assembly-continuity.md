# Benchmark report - bounded component assembly and continuity v1

## Identity

- Date: 2026-08-14
- Gate IDs: DP-1; DP-3; DP-4; DP-5; SC-AD-12; SC-WN-01;
  SC-WN-03; SC-WN-04; SC-RS-01
- Code commit/build provenance:
  `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` on public-code `main`,
  pushed to `origin/main`
- Candidate lineage: strict immutable-capture verification, strict miniSEED
  admission, exact StationXML epoch resolution, typed waveform normalization,
  and component assembler identity `eew-core/component-assembler/1`
- Model/preprocessing/calibration versions: no learned model, response removal,
  filter, resampler, health classifier, or noise model; unchanged normalized
  records are assembled
- Configuration/coefficient/schema identity:
  `eew.component-window.summary/1`,
  `eew.component-assembly.statistics/1`, and
  `eewctl.waveform.assemble/1`; default component wait 250 ms, configured
  ceiling 5 s, orientation tolerance 5 degrees, and sample-rate relative
  tolerance `1e-9`
- Corpus and split version: project-authored synthetic unit/integration cases
  plus locally generated exact miniSEED 3 and StationXML fixtures; no
  train/test split
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component evidence
- Reference-data version: admitted StationXML 1.2 synthetic snapshots; no
  natural-event or reviewed-catalog reference

## Workload and hardware

- Region/provider/station inventory: synthetic XF stations and channels; no
  provider connection or provider-derived waveform/metadata bytes
- Channel/sample-rate profile: Z/N/E and rotated 1/2 component triplets at
  100 Hz, plus registered missing, transition, and disagreement cases
- CPU/GPU/RAM/OS: x64 CPU path; no GPU; Microsoft Windows NT 10.0.26200.0
- Toolchain: Rust 1.97.0 (`2d8144b78`, LLVM 22.1.6), MSVC target
- Queue/batch/reorder settings: default 250 ms causal wait; maximum configured
  wait 5 s; default 4,096 pending records, 1,024 groups, 3,072 streams, 8,192
  recent record IDs, and at most six records in one interval; the CLI defaults
  to 10,000 captures and a 3,600 s capture-arrival span
- Clock synchronization and uncertainty: caller-supplied monotonic processing
  clock in the core; CLI virtual clock identity
  `eewctl/capture-arrival-utc-offset/1` derived from exact capture receipt UTC;
  no clock-performance claim

## Registered commands

```text
cargo test -p eew-core components -- --nocapture
cargo test -p eew-capture -- --nocapture
cargo test -p eewctl -- --nocapture
cargo clippy -p eew-capture -p eew-core -p eewctl --all-targets --all-features -- -D warnings
cargo xtask ci
cargo nextest run --workspace --all-features --profile ci
```

## Primary results

| Metric | Threshold | Estimate | Sample/exposure | Verdict |
|---|---:|---:|---:|---|
| Focused component-assembly cases | all | 10/10 | 10 synthetic cases | pass |
| Capture crate cases | all | 13/13 | 13 synthetic/local cases | pass |
| Reference CLI cases | all | 6/6 | 6 synthetic/local cases | pass |
| Configured component wait | default no more than 250 ms; finite ceiling | 250 ms default; 5 s maximum | configuration validation and deadline cases | pass |
| Missing-component pipeline stall | 0 indefinite stalls | 0 observed | incomplete-station plus unrelated-complete-station case | pass for registered boundary |
| Duplicate accepted as new work | 0 within retained horizon | 0 observed; duplicate counted | pending and recent-ID cases | pass for registered boundary |
| Silent capacity overflow or reset loss | 0 | 0 observed | pending/group/stream/window capacity, reset, and recovery faults | pass |
| Full local repository gate | all | 350/350, zero skipped | exact public tree | pass |

These are engineering invariants, not estimates of natural-event frequency;
confidence intervals are not applicable. The complete gate also passed one
compile-fail doctest, warning-denied build/lint/docs, both dependency graphs,
the 22-case offline official-libmseed verifier, 23,417 deterministic fuzz-smoke
executions over 95 synthetic files, spelling, Actions lint, and TOML format.

## Registered slices

| Slice | Expected behavior | Result |
|---|---|---|
| Complete Z/N/E interval before deadline | retain records, wait until deadline, then eligible | pass |
| Rotated 1/2 horizontal axes | use StationXML geometry and accept orthogonal axes | pass |
| Missing component at deadline | emit ineligible window; do not stall unrelated station | pass |
| Pending or recently emitted record ID repeated | count and report duplicate; create no new work | pass |
| Record for finalized interval | count and report late; do not reopen interval | pass |
| Reordered records inside configured wait | deterministic event-time output | pass |
| Exact per-channel contiguous samples | report contiguous | pass |
| Gap and overlap | report exact nanosecond duration and degrade eligibility | pass |
| Same-snapshot metadata epoch change | retain both epoch identities and degrade | pass |
| Metadata snapshot change | separate group identity and report transition on channel continuity | pass |
| Sample-rate or transport-session change | report transition and degrade | pass |
| Position/rate/count/unit disagreement | explicit ineligible reasons | pass |
| Missing physical representation | explicit ineligible reason; counts remain retained | pass |
| Misoriented or nonorthogonal axes | explicit ineligible reasons | pass |
| Pending/group/stream/window bound | fail closed without silent eviction | pass |
| Processing clock regression | typed failure without pending-record loss | pass |
| Reset with pending work | refuse reset; explicit flush then reset recovers | pass |
| Repeated summary serialization | deterministic, value-free output | pass |

## Latency decomposition

Not measured. DP-6 and DP-7 remain insufficient. DP-3 passes only as a
configured causal-wait invariant: the priority-path default is 250 ms and the
constructor rejects waits above 5 s. This is not an observed processing,
ingestion, queue, end-to-end, or warning-latency distribution.

The offline CLI maps exact capture receipt UTC offsets into an explicit virtual
monotonic processing clock. Its final flush represents finite offline input
completion, not a live deadline observation.

## Calibration and sharpness

No probabilistic calibration or sharpness applies. The 5-degree orientation
tolerance is a registered engineering classification bound, not a
region/instrument-calibrated scientific coefficient. No signal sample is
filtered, resampled, transformed, response-corrected, or scored for noise.

## Failures and counterexamples

- Exact grouping includes waveform provider/endpoint, network, station,
  location, channel family, StationXML snapshot hash, and metadata
  provider/endpoint. Every component retains its exact metadata epoch,
  response, unit, timing, transport, and capture provenance.
- More than six records in one interval and global pending/group/stream
  capacity exhaustion are typed errors. Pending records are not silently
  evicted.
- A backwards processing clock is rejected. Reset refuses while pending work
  exists, so recovery requires an explicit final flush or caller-owned loss
  decision.
- Duplicate detection is bounded to pending and recent record-ID state.
  Explicit reset or process restart clears recent history; persistent
  idempotence is not established.
- Inter-record gaps and overlaps become observable when the subsequent record
  is admitted. No live feed-staleness timer or provider-wide outage detector
  exists.

## Comparison with baselines and prior candidate

The prior exact public candidate
`c13ac35a298db305156ef63579d607c003417255` normalized one verified
record against one exact metadata epoch but had no component grouping,
deadline, continuity state, duplicate/late policy, geometry validation, or
component eligibility. This milestone adds those bounded interfaces. No paired
accuracy, latency, resource, warning-time, or scientific comparison was run,
so no improvement claim is made.

## Reference limitations

- All results are project-authored synthetic/component evidence.
- The product-reachable path is an offline `eewctl` command. `eewd` has no
  live metadata registry, streaming normalizer, assembler, or persistent
  continuity state.
- Component geometry is classified but not transformed into a common frame.
  Coordinates must match exactly and the 5-degree tolerance is not calibrated.
- Scalar physical values still have `response_removed = false`; no causal
  response correction, passband selection, filter-state warmup, or resampling
  exists.
- No clipping, saturation, stuck, spike, or causal noise-health observation
  exists. Eligibility is a structured input for that later stage, not a
  complete station-health score or downstream scientific weight.
- No long-run capacity, resource, latency, outage, natural-event, R, S, or C
  evidence is supplied.

## Resource regressions

Not measured. Memory use is structurally bounded by validated configuration
counts, and overload is explicit, but no allocation, throughput, RSS, CPU, or
24-hour stability benchmark was run. The assembler intentionally retains each
complete normalized record until deadline emission.

## License/provenance/security changes

- No production dependency, provider-terms, data-redistribution, patent/FTO,
  model, coefficient, credential, privacy, or network boundary changed.
- `miniseed-rs` was added only to `eewctl` development dependencies to build
  local CLI test fixtures; it was already pinned in the workspace and product
  dependency graph.
- CLI output contains hashes, identities, dispositions, quality reasons, and
  counts, but no waveform sample values or exact metadata source URL.

## Verdict and next bounded action

**DP-1, DP-3, DP-4, and DP-5 pass for the registered bounded in-process
component seam.** Exact component identity is retained, the wait is
configurable and finite, missing components cannot indefinitely block other
groups, and duplicate inputs are idempotent and counted within retained
history.

These verdicts do not establish persistent restart idempotence, daemon
integration, live provider continuity, latency performance, or operational
qualification.

**SC-WN-01, SC-WN-03, SC-WN-04, SC-AD-12, and SC-RS-01 remain partial.**
Assembly, continuity, and structured eligibility now exist, but orientation
transformation, causal response processing, full station health, downstream
scientific weighting, and durable metrics do not.

Next, implement deterministic causal clipping, saturation, stuck, spike, and
noise-health observations on retained normalized channels, with explicit
warmup, unknown/degraded states, bounds, recovery, and value-free evidence.
Do not begin detection or UI work before that health boundary passes.
