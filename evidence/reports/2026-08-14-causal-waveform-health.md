# Benchmark report - bounded causal waveform health v1

## Identity

- Date: 2026-08-14
- Matrix/gate IDs: SC-AD-12; SC-WN-03; SC-WN-04; SC-RS-01;
  SC-RS-02; MG-9 is explicitly not run
- Code commit/build provenance:
  `2d260ab96b220991319dee2633cee871e62e61a1` on public-code `main`,
  pushed to `origin/main`
- Candidate lineage: verified immutable capture, strict miniSEED admission,
  exact StationXML epoch resolution, typed waveform normalization, bounded
  component assembly, and analyzer identity
  `eew-core/causal-waveform-health/1`
- Model/preprocessing/calibration versions: no learned model, response removal,
  filter, resampler, orientation transform, or calibrated noise model
- Schemas: `eew.channel-waveform-health.summary/1`,
  `eew.health-assessed-component-window.summary/1`,
  `eew.waveform-health.statistics/1`, and `eewctl.waveform.assemble/2`
- Corpus and split version: project-authored synthetic unit/integration cases
  plus locally generated exact miniSEED 2/3 and StationXML fixtures; no
  train/test split
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component evidence
- Reference data: no natural waveform, reviewed phase, event catalog, or
  independently labeled station-health reference

## Registered configuration

- maximum tracked streams: 3,072 by default, validated range 1 to 300,000;
- repeated encoding-rail minimum duration: 20 ms by default;
- exact-value stuck minimum duration: 2 s by default;
- causal spike trailing window: 400 ms by default, hard maximum 4,095 samples;
- maximum short spike duration: 50 ms by default;
- spike threshold: 10 times trailing median absolute deviation by default;
- adaptive noise history: at least 4 and at most 32 prior clean records;
- adaptive noise warmup: 5 s cumulative clean exposure after continuity reset;
- elevated/quiet ratios: 8 and 0.125 against the prior median;
- adaptation clamp: at most factor 2 per accepted record.

All duration thresholds are converted from the admitted effective sample rate.
The noise feature is the per-record standard deviation about its mean in the
unchanged digital sample units. It is not response corrected.

## Registered commands

```text
cargo test -p eew-core waveform_health --all-features
cargo test -p eewctl --all-features
cargo clippy -p eew-core -p eewctl --all-targets --all-features -- -D warnings
cargo xtask ci
```

## Primary results

| Metric | Threshold | Estimate | Exposure | Verdict |
|---|---:|---:|---:|---|
| Focused waveform-health cases | all | 11/11 | 11 synthetic/fault cases | pass |
| Reference CLI cases | all | 6/6 | 6 synthetic/local cases | pass |
| Silent sample mutation | 0 | 0 observed | retained-record and value-free-summary cases | pass |
| Silent unavailable rail inference | 0 | 0 observed | float encoding case | pass |
| Future-sample use | 0 | 0 by construction and boundary case | trailing spike and prior-record noise state | pass for registered boundary |
| Silent capacity eviction or partial window mutation | 0 | 0 observed | stream and spike-window overload cases | pass |
| Full local repository gate | all | 361/361, zero skipped | exact public tree | pass |

These are controlled engineering invariants, not estimates of natural-event
performance. The complete gate also passed one compile-fail doctest,
warning-denied build/lint/docs, both dependency graphs, the 22-case offline
official-libmseed verifier, 23,417 deterministic fuzz-smoke executions over 95
synthetic files, spelling, Actions lint, and TOML formatting.

## Registered slices

| Slice | Expected behavior | Result |
|---|---|---|
| Invalid thresholds and sample-derived window above cap | typed error without retained state change | pass |
| miniSEED 2 data-quality bits | expose amplifier saturation, digitizer clipping, spikes, and questionable time exactly | pass |
| miniSEED 3 legacy bits | report unavailable; do not infer zero flags | pass |
| Int16 representable rail | distinguish any exact rail contact from a repeated same-rail run | pass |
| Floating encoding | report finite encoding rail unavailable and preserve samples | pass |
| Exact-value stuck run | use sample-rate-aware duration and retain longest run | pass |
| Contiguous record boundary | carry exact-value, rail, spike, and noise history | pass |
| Gap/overlap/metadata/rate/session/encoding transition | discard causal history with structured reset reasons | pass |
| Isolated spike at record boundary | leave pending at first record and confirm only after later recovery sample | pass |
| Prior-record noise baseline | warm up, then report nominal, elevated, and quiet ratios causally | pass |
| Faulted record | exclude it from adaptive noise history | pass |
| Tracked-stream overload | fail atomically; explicit reset recovers | pass |
| Spike-window hard bound | fail atomically without extending retained history | pass |
| Explicit analyzer reset | clear history and make missing-state reset visible on the next record | pass |
| Complete three-component window | deterministic value-free channel and station summary | pass |

## Exact diagnostic boundary

For miniSEED 2, the analyzer reports the admitted fixed-header data-quality
bits. A set bit is datalogger-supplied evidence; a clear bit does not prove the
datalogger implements or reliably sets that diagnostic. miniSEED 3 has no
equivalent legacy field in this boundary and is marked unavailable.

For Int16, Int32, Steim1, and Steim2, exact decoded contact with the encoding's
representable integer minimum or maximum is reported. Repetition on one rail
for the configured duration is reported separately. This does not discover an
instrument, sensor, ADC, gain-stage, or telemetry rail inside the encoding
range. Float32 and Float64 therefore do not receive an invented finite rail.

Stuck state compares exact decoded sample bits and crosses only records that
the component assembler classified as continuous. The spike detector compares
the current sample with a bounded trailing prior-sample median/MAD window,
does not add pending outliers to that baseline, and waits for a recovery sample
before confirming a short run. A candidate at the end of a record remains
pending rather than using future data.

The noise ratio uses only prior accepted records after explicit count and
clean-exposure warmup. Faulted records and zero-variance records do not adapt
the retained nonzero baseline. Accepted adaptation is clamped, history length
is bounded, and all state is discarded on a visible continuity reset.

## Latency, calibration, and comparison

Latency, throughput, CPU, RSS, allocation behavior, and warning time were not
measured. The algorithms are causal by state dependency, but this report does
not establish a processing-latency distribution or real-time capacity.

The prior public candidate
`ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` exposed component continuity and
eligibility but no signal-health observations. This candidate adds the bounded
diagnostics and structured `no_restriction`, `downweight`, and `exclude`
recommendations. No downstream detector, amplitude estimator, associator,
source product, ground-motion product, or policy consumes them, and no paired
scientific or performance comparison was run. No improvement claim is made.

The thresholds are provisional configurable engineering values. They have not
been calibrated by region, station class, sensor, datalogger, gain, encoding,
sample rate, or event/noise distribution. The causal trailing spike check is
not claimed equivalent to EarthScope MUSTANG's noncausal daily metric, and the
per-record digital standard-deviation baseline is not an external noise model.

## Failure, overload, degradation, recovery, and rollback

- Configuration bounds reject zero/unbounded state, invalid durations,
  non-finite ratios, and inconsistent baseline sizes.
- New streams are rejected when tracked capacity is full; no existing stream
  is evicted.
- A sample-rate-derived spike window above 4,095 samples is rejected.
- A component summary/record mismatch and decoded sample/encoding mismatch are
  typed failures.
- Window assessment backs up affected stream state and counters and restores
  them after any error, including failures after an earlier component changed
  state.
- Gap, overlap, duplicate-source conflict, metadata epoch/snapshot, rate,
  session, encoding, assembler restart, and analyzer reset boundaries prevent
  stale causal state from crossing an unsupported transition.
- Original records and digital/physical representations are retained
  unchanged. Summaries contain identities, counts, ratios, states, and reasons
  but no waveform sample values.

## Reference limitations

- Evidence is synthetic/component-only on one Windows target.
- No representative natural-event or continuous-noise corpus, independently
  reviewed health labels, negative station-hour exposure, or independent
  scientific implementation comparison was run.
- No configured physical instrument rail exists. Encoding-rail contact is not
  proof of physical saturation, and clear datalogger flags are device-specific.
- The noise baseline is digital and per-stream; it is not response corrected,
  regional, seasonal, event-aware, or calibrated for instrument changes.
- Component coherence, orientation transformation, causal filters, stable
  resampling, and passband-limited response correction remain absent.
- The product-reachable path is offline `eewctl`. `eewd` has no live metadata,
  normalization, assembly, health state, or durable restart continuity.
- Recommendations are categorical interfaces, not calibrated numeric weights.
- MG-9 remains not run: the provisional gate is unfrozen/unregistered and no
  magnitude estimator exists. Supporting health tests cannot qualify it.
- No R, S, or C scientific/operational gate is satisfied by this result.

## License, provenance, privacy, and security changes

- No production dependency, FFI, provider terms, redistribution right,
  patent/FTO, model, credential, privacy, network, or signing boundary changed.
- No provider-derived waveform or metadata bytes were added to either
  repository.
- The CLI schema advances from version 1 to version 2 because windows now carry
  versioned health summaries; raw samples remain undisplayed.

## Verdict and next bounded action

The bounded causal digital waveform-health engineering boundary passes for the
registered class-5/6 cases. `SC-WN-03`, `SC-WN-04`, `SC-AD-12`, and
`SC-RS-01` remain partial. `SC-RS-02` advances from not implemented to partial
because a useful bounded stream-quality baseline and relative shift state now
exist, while model divergence and calibrated operational monitoring do not.

Next, continue Iteration 3 / Phase E with a versioned causal calibration seam:
stable passband-limited filters and response correction, filter warmup/reset
semantics, orientation transformation, and stable resampling. Validate exact
synthetic transfer functions and representative legally usable records against
at least one independent scientific implementation before adding component
coherence, station/provider aggregation, and common-mode dependencies. Do not
begin detector, picker, or UI work yet.
