# Benchmark report — phase-preserving causal integer resampling

## Identity

- Date: 2026-08-20
- Gate IDs: ADR-0039; EXP-0003; DSP Gate A; C0; SC-RA-07;
  SC-RA-08; SC-WN-01; SC-WN-02; SC-RS-01; SC-RS-09
- Code commit/build provenance:
  exact validated head `d8fa9c8804fea0728016de34ebb9475e71ed796b`
  on public-code branch `c0-coverage-windows-wip`; implementation commit
  `38aa05b157ed3aba6c61e3644aa9cf70d0b0a570`
- Candidate lineage: `eew-core/causal-hamming-integer-decimator/2`
- Model/preprocessing/calibration versions: 65-tap causal Hamming FIR for the
  registered 100-to-50 Hz case; semantic input indices `0, 2, 4, ...`; no
  learned model or regional calibration
- Configuration/coefficient/schema hashes: public commit and paired machine
  report retain all fixture hashes and migrated schema identities
- Corpus and split version: project-authored 257-sample v2 SciPy fixture and
  the exact EXP-0002 first-400-record GSC/PASC private development slices
- Evidence class: class 5 registered synthetic/fault injection and class 6
  component/analytical tests; class 4 historical scientific replay without a
  latency claim for private reachability only
- Reference-data version: `eew.scipy-causal-resampling-reference/2`, generated
  with NumPy 2.5.2 and SciPy 1.18.0; immutable v1 retained as the phase-zero
  value-bit baseline

## Workload and hardware

- Region/provider/station inventory: Southern California `CI.GSC` HN and
  `CI.PASC` HH, three components each
- Channel/sample-rate profile: six 100 Hz channels, exact 50 Hz target, phases
  0, 8.300, 8.391, 8.393, and 8.394 ms
- CPU/GPU/RAM/OS: local x64 Windows `10.0.26200`; CPU path only; RAM quantity
  was not collected
- Inference provider and precision: no inference; Rust `f64` production and
  pinned NumPy/SciPy `float64` offline reference
- Queue/batch/reorder settings: existing bounded synchronous DSP state; private
  diagnostic used the pre-existing five-second component deadline
- Clock synchronization and uncertainty: the selected window basis retains
  miniSEED precision and phase; private harness clock is invalid for causal or
  latency evidence because it exposes whole records at record start

## Registered commands

```text
C:\Python314\python.exe \
  tests/fixtures/scipy-causal-resampling/v2/generate_reference.py --check

cargo test -p eew-core causal_resampling --no-fail-fast
cargo xtask ci

EEW_COMPONENT_DEADLINE_NANOS=5000000000 cargo run -p eew-core \
  --example gate_a_spike -- \
  <private-corpus-root> CIGSC__HN@___2017010 stationxml/CI_GSC.xml

EEW_COMPONENT_DEADLINE_NANOS=5000000000 cargo run -p eew-core \
  --example gate_a_spike -- \
  <private-corpus-root> CIPASC_HH@00_2017010 stationxml/CI_PASC.xml
```

The private commands made no network request. Provider sample arrays,
StationXML payloads, local paths, and derived waveform values are absent from
both reports.

## Primary results

The deterministic numeric checks did not emit estimates below their limits, so
the report records bounded pass verdicts rather than inventing values. A
statistical 95% interval does not apply.

| Metric | Frozen threshold | Estimate | 95% interval | Sample/exposure | Verdict |
|---|---:|---:|---:|---:|---|
| FIR coefficient maximum absolute error | ≤5e-14 | within limit | not applicable | 65 taps | pass |
| Filtered input-rate maximum absolute error | ≤2e-12 | within limit | not applicable | 257 samples | pass |
| Selected output maximum absolute error | ≤2e-12 | within limit | not applicable | 129 outputs | pass |
| Frequency magnitude maximum absolute error | ≤3e-12 | within limit | not applicable | 9 frequencies | pass |
| Frequency phase maximum absolute error | ≤5e-11 rad | within limit | not applicable | 9 frequencies | pass |
| Phase-zero value-bit compatibility with v1 | exact | exact | not applicable | 129 outputs | pass |
| Registered nonzero phase affects timestamps/basis only | exact | 4/4 | not applicable | 4 phases × 50 outputs | pass |
| Orientation phase/precision mismatch identity | exact typed rejection | exact | not applicable | 2 registered faults | pass |
| Blockette 1001 +1 µs accepted phase change | zero resampler reset | 0 resets | not applicable | 2 windows | pass |
| Skipped/repeated semantic indices | explicit reset | explicit | not applicable | registered faults | pass |
| Complete local repository gate | all checks | 876/876, 0 skipped | not applicable | local Windows | pass |
| Hosted cross-platform gate | jobs execute | 0/12 started | not applicable | GitHub run 32370659126 | insufficient evidence |

The `UtcTimestamp` domain deliberately starts at 1970, so a pre-epoch
timestamp is typed unrepresentable. Epoch plus one nanosecond and all registered
legal nonzero phases pass; upstream signed residual tests retain the separate
before/after-grid classification.

## Registered slices

| Slice | Output grid | Value behavior | Timing/state behavior | Verdict |
|---|---|---|---|---|
| Identity rate | admitted phase | bit-exact copy | zero delay | pass |
| Phase 0 ns | semantic indices | v1-compatible bits | exact timestamps | pass |
| Phase 8,300,000 ns | semantic indices | phase-zero values | exact shift | pass |
| Phase 8,391,000 ns | semantic indices | phase-zero values | exact shift | pass |
| Phase 8,393,000 ns | semantic indices | phase-zero values | exact shift | pass |
| Phase 8,394,000 ns | semantic indices | phase-zero values | exact shift | pass |
| 8.393→8.394 ms Blockette 1001 windows | station local | continuous FIR values | no reset; precision retained | pass |
| Skipped/repeated window | none silently continued | fresh history | typed semantic reset | pass |
| Wrong span/upstream unavailable/gap | unavailable or reset | no fallback | typed and isolated | pass |
| Capacity/rollback/repeatability | bounded | deterministic | atomic | pass |

The real-data diagnostic changed only reachability evidence:

| Private slice | Frames | Available | Unavailable | Hard failures | Poisoned | Prior available |
|---|---:|---:|---:|---:|---|---:|
| `CI.GSC..HN[ZNE]` | 2,735 | 1,819 | 916 | 0 | no | 0 |
| `CI.PASC.00.HH[ZNE]` | 1,211 | 1,156 | 55 | 0 | no | 0 |

No frame is refused through `RecordStartOffInputGrid`; that version-1 reason
does not exist in the candidate. Remaining typed unavailability includes
incomplete component sets, correction-basis resets, and partial window spans.
Because the diagnostic still clocks a whole record at its start and omits the
registered final flush, these counts are not completion rates, latency evidence,
or a valid EXP-0002 attempt.

## Latency decomposition

Not measured. The candidate retains zero lookahead and the unchanged
16-target-sample (320 ms) signal group delay. That signal delay is not compute,
recordization, queue, transport, publication, arrival-to-output, or warning
latency. The private diagnostic cannot supply any of those boundaries.

## Calibration and sharpness

Not applicable. This boundary emits no probability, detector decision, pick,
event hypothesis, or calibration curve. Timing precision and phase are retained
provenance, not a clock-accuracy estimate.

## Failures and counterexamples

- A wrong component-window span is refused rather than padded, truncated, or
  relabelled.
- Skipped and repeated semantic indices visibly reset only the affected stream.
- Upstream correction unavailability clears state and cannot fall back to
  counts, scalar sensitivity, or passband-only values.
- Unsupported ratios/rates and configured capacity faults remain typed; the
  process-window transaction restores prior state and counters on hard error.
- Canonical orientation requires its triad to agree on extent, target rate,
  selected station-local phase, timing precision, and timing-basis identity.
- Common cross-station waveform alignment remains unsupported; no timestamp is
  changed to create it.

## Comparison with baselines and prior candidate

The identity baseline remains bit-exact. On phase zero, v2 output value bits
equal the immutable v1 reference. On the registered nonzero phases, v1 emitted
no resampled representation because it required Unix-zero modulo alignment;
v2 preserves the admitted timestamp and emits unchanged numeric output.

The private paired diagnostic changes GSC reachability from 0 to 1,819
available frames and PASC from 0 to 1,156. This is a registered implementation
reachability result only. It does not establish better detection, warning time,
accuracy, reliability, or natural-waveform suitability.

## Reference limitations

- The independent numeric input is project-authored synthetic data, not an
  earthquake record.
- The private slice covers two stations, one day, and only the first 400
  records per component.
- The private replay clock and flush behavior are invalid for causal exposure
  and remain deliberately unresolved here.
- No ObsPy/evalresp, protected event, prospective exposure, or independent
  review result is included.
- Sample-level cross-station alignment is absent by decision.

## Resource regressions

The complete local gate passes at exact head
`d8fa9c8804fea0728016de34ebb9475e71ed796b` with 876/876 tests and zero
skipped, the 22-case
official-libmseed differential verifier, both dependency-policy graphs, and
23,417 deterministic fuzz-smoke executions over 95 files. The FIR remains
bounded at 65 taps for the registered case and uses the existing stream/sample
caps. Only fixed-size phase/window/precision fields were added. Throughput and
measured memory were not instrumented, so no resource-improvement claim is
made.

GitHub run `32370659126` was triggered for the exact validated head after
publication, but all 12 jobs were rejected before execution because GitHub
reported failed account payments or an Actions spending limit. This is an
external runner-state observation, not code-test evidence; PR #40 therefore
remains a draft and was not merged.

## License/provenance/security changes

No dependency, network, provider, credential, signing, privacy, model,
coefficient, patent, or redistribution boundary changed. Public source adds
Rust code and a project-authored synthetic NumPy/SciPy fixture. Private waveform
and StationXML bytes remain outside both repositories. No patent/FTO clearance
is claimed.

## Verdict and next bounded action

- ADR-0039 engineering contract: **pass for the registered class-4/5/6
  component scope**.
- EXP-0003 version-2 station-local resampler: **promote**.
- DSP Gate A: **insufficient evidence**.
- C0 real detector-input readiness: **insufficient evidence**.
- Natural-event, latency, warning-time, reliability, and operational claims:
  **not evaluated**.

The next bounded action is to pre-register and implement a causal archive
availability clock and final flush that orders complete records no earlier than
their end time, then rerun the unchanged 250 ms EXP-0002 condition before any
ObsPy/natural-record result is viewed.
