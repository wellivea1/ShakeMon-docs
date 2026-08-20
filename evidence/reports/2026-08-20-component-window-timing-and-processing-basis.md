# Benchmark report - component-window timing and processing basis

## Identity

- Date: 2026-08-20
- Gate IDs: ADR-0036; SC-RA-07; SC-RA-08; SC-AD-12; SC-RS-01
- Code commit/build provenance:
  `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` on public-code branch
  `c0-coverage-windows-wip`
- Candidate lineage: `eew-core/component-assembler/2`,
  `eew-core/causal-waveform-health/2`, component/health summary schema 2,
  and `eewctl.waveform.assemble/9`
- Model/preprocessing/calibration versions: no detector, picker, learned model,
  calibration, ground-motion coefficient, or response-removal family changed
- Configuration identity: `ComponentAssemblyConfig` retains the explicit
  reorder, record, window, fan-out, group, stream, and recent-ID bounds from
  the preceding milestone
- Corpus and split version: project-authored registered synthetic/fault cases;
  the four SCEDC phase values are reconstructed measurements from the prior
  private archive analysis, not a fresh natural-data replay
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component tests/code inspection
- Reference-data version: no provider-derived bytes or sample values are
  included in this report

## Workload and hardware

- Region/provider/station inventory: synthetic `XF` stations only
- Channel/sample-rate profile: one-second component windows at 100 Hz, plus a
  registered 50 kHz half-period ambiguity case
- Encodings: miniSEED 3 integer and Float32 test records; timing-precision
  classification also covers miniSEED 2 fixed-header and Blockette 1001 bases
- CPU/GPU/RAM/OS: local x64 Windows CPU path; no GPU
- Toolchain: Rust 1.97.0 MSVC
- Clock synchronization and uncertainty: injected monotonic processing clocks;
  timestamp quanta are wire-format representational bounds, not a claim about
  source clock accuracy

## Registered commands

```text
cargo test -p eew-core components::
cargo xtask ci
```

The first sandboxed full-gate attempt reached `cargo deny check` and stopped
because the sandbox made the user Cargo advisory lock read-only. The exact
candidate was rerun with access to that existing cache and exited 0. No network,
dependency, or policy change was made.

## Primary results

| Metric | Threshold | Estimate | 95% interval | Sample/exposure | Verdict |
|---|---:|---:|---:|---:|---|
| Focused component tests | all | 38/38 | not applicable | 38 class-5/6 cases | pass |
| Full nextest suite | all | 856/856, 0 skipped | not applicable | complete workspace suite | pass |
| Timing-basis arrival permutation | byte-identical value-free summary | 2/2 permutations identical | not applicable | one three-channel synthetic window | pass |
| Over-precision residual | retain residual and withhold materialization | 4 ns retained against 3 ns allowance; digital and physical values unavailable | not applicable | one split-channel fault | pass |
| Finalized-window phase shift | no ordinal reopening | shifted input typed late; 0 emitted windows | not applicable | one 1 ns shift | pass |
| Within-window basis transitions | every registered transition typed; no continuous materialization | epoch, response, rate, session, and encoding cases typed | not applicable | five transition families | pass |
| Non-poisoning downstream propagation | typed unavailable; no hard failure | 1 unavailable frame; 0 hard failures; pipeline not poisoned | not applicable | one three-channel epoch/response case | pass |

These are deterministic engineering invariants. Confidence intervals do not
apply, and finite tests do not establish event-frequency, scientific accuracy,
latency, or reliability rates.

The complete gate also passed formatting, all-target/all-feature checks,
warning-denied Clippy, fuzz-crate checks, doctests, Rust documentation, the
22-case official-libmseed differential verifier, both dependency-policy graphs,
23,417 deterministic fuzz-smoke executions over 95 files, spelling, Actions
lint, and TOML formatting.

## Registered slices

| Slice | Required behavior | Result |
|---|---|---|
| Three channels encoded at 0, 1, and 2 ns phase offsets | complete-evidence selection and serialized summary independent of arrival order | pass |
| Measured 8.300, 8.391, 8.393, and 8.394 ms SCEDC phases | accept only under the reconstructed encoded precision allowances | pass |
| Same-rate 4 ns residual with 3 ns allowance | retain signed residual and refuse continuous values | pass |
| Precision allowance reaching half a sample period | refuse ambiguous sample-index assignment | pass |
| Already finalized ordinal with a 1 ns phase shift | classify late and retain the originally selected start | pass |
| StationXML epoch and response sensitivity transition at 0.5 s | retain both boundary hashes; reset health/correction; emit typed unavailable frame | pass |
| 100 Hz to 50 Hz transition inside one window | retain exact rate relation and reset reason | pass |
| Transport-session transition inside one window | retain both session identities and reset reason | pass |
| Int32 to Float32 transition inside one window | retain encoding transition and withhold both materializations | pass |
| Metadata snapshot change | isolate component group and expose snapshot continuity | pass |
| Overlap inside a window | deterministic first-owner coverage, degraded quality, no processing reset | pass |
| Existing component and workspace suites | no regression | pass |

## Timing and processing contract

One causally first record per canonical channel votes for the exact grid rate.
The modal rate is selected; a tie uses the lower rate only as a deterministic,
allocation-bounded reference and leaves mismatching slices unavailable. Among
channel-first observations at that rate, the finest timestamp quantum wins,
then the earliest implied window start and immutable capture ID. The selection
identity is
`per_channel_first_record_modal_rate_then_finest_precision_then_earliest_window_start_then_capture_id_v1`.

Every slice retains its observed grid, phase, precision basis and quantum,
selected-basis residual, allowance, and verdict. A nonzero residual is usable
only when its magnitude is within the sum-of-representations allowance and
strictly below half a sample period. The assembler does not circularly shift a
sample index to make a residual fit.

Every causal boundary inside a channel window separately retains sample,
metadata snapshot/epoch, response hash, rate, transport session, and encoding
relations. A gap or a change of processing basis rejects continuous
materialization. An overlap is retained and degraded, with deterministic
first-owner sample placement, but is not itself a causal-state reset.

## Latency decomposition

Not measured. The configured reorder wait remains separate from processing
time. Selecting a basis and constructing boundary summaries adds bounded
per-window sorting and comparison work, but this report establishes no DP-6,
DP-7, throughput, end-to-end latency, or warning-time result.

## Calibration and sharpness

Not applicable. No probabilistic output or scientific threshold changed.

## Failures and counterexamples

- The parent candidate retained only the grid selected by whichever record
  first opened a pending window. Network arrival order could therefore select
  a different phase and summary.
- The parent candidate finalized by a selected start timestamp rather than the
  window ordinal, so a slightly different recorded phase could reopen the same
  semantic second.
- The parent candidate exposed record-to-record continuity only at emitted
  window boundaries. An epoch, response, rate, session, or encoding transition
  between two records inside a window could be flattened into one sample run.
- The parent candidate allowed downstream health and correction stages to use
  representative-record provenance even when later slices changed that basis.
- This correction does not establish that the historical SCEDC waveform and
  StationXML response selected for the 2026-08-19 digital-chain report share an
  explicit epoch. Repairing that evidence join is the next bounded action.

## Comparison with baseline and prior candidate

The direct baseline is parent commit
`beb5ae110219ce4be267309183dfcff1e68db1b1`. The comparison is code-path and
registered-fault based: the parent lacks complete-evidence timing selection,
per-slice residual evidence, ordinal finalization, within-window processing
boundaries, response continuity, and typed downstream unavailability for this
condition. No paired scientific, performance, resource, latency, or natural-
event benchmark was run, so no broader improvement claim is made.

## Reference limitations

- Class-5/6 evidence cannot close natural-data, prospective, R, S, or C gates.
- The SCEDC phase values are registered reconstructions of a prior measurement;
  this report did not reread the private archive or test all stations, epochs,
  rates, encodings, clock states, or response families.
- Timestamp representational precision is not station clock accuracy or timing
  quality. The raw residual and miniSEED timing-quality fields remain distinct.
- The candidate remains an unreleased draft-branch schema change; no backward-
  compatibility promise or public-candidate qualification is established.
- Response correction is still sensitivity-plus-passband only. Full response
  removal and epoch-aware natural-data comparison remain open.

## Resource regressions

No quantitative resource benchmark was run. Each retained slice now carries an
exact `SampleGrid`; emitted summaries add bounded timing observations and
boundary vectors. Sorting is bounded by the existing 48-slice-per-window cap.
This report makes no lower-memory, lower-CPU, throughput, or long-run stability
claim.

## License/provenance/security changes

- No dependency, license, provider-terms, redistribution, patent/FTO, privacy,
  credential, network, model, coefficient, or raw-data boundary changed.
- Raw normalized records remain immutable and reachable through retained
  slices; summaries remain value-free.
- No provider-derived data or sample values enter this report.

## Verdict and next bounded action

**Pass for the registered ADR-0036 engineering invariants.** Timing-basis
selection and summary bytes are independent of the tested arrival permutation;
representational residuals remain explicit; ambiguous or over-precision timing
and within-window processing-basis transitions fail closed; downstream stages
return typed unavailable results without poisoning the pipeline.

This does not close C0. Next, make the SCEDC digital-chain measurement join each
waveform to an explicitly covering StationXML channel epoch and response before
interpreting GSC/PASC passband equivalence.
