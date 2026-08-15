# Whole-chain invariance evidence — DSP Gate A contribution

Date: 2026-08-15
Evidence class: 6 — component tests and analytical reasoning
Scope: `planning/10` Gate A criterion 2 only. **This does not close Gate A.**

## What was done

Added `crates/eew-core/src/chain_invariance_tests.rs`: four metamorphic tests
that compare one execution of the composed causal chain against another, rather
than against an expected value.

Document 10 §3.1 states the gap these address directly: a module can be locally
correct while the composed chain is wrong. Before this change every invariance
test in the workspace lived inside a single module — `causal_filter`,
`causal_resampling`, `response_correction`, `orientation_transform`,
`waveform_health` — and none exercised the composition.

Two chain depths are covered:

```text
miniSEED bytes -> admitted record -> StationXML epoch join -> typed physical
  -> component assembly -> causal health -> causal passband
  -> component assembly -> causal health -> response correction
       -> causal resampling (100 Hz -> 50 Hz) -> canonical Z/N/E orientation
```

## Properties tested

| Test | Property | Varied |
|---|---|---|
| `record_boundaries_do_not_change_filtered_output` | Packetization invariance | Four plans over 300 samples: `[300]`, `[100,100,100]`, `[50,150,100]`, `[25,25,50,100,100]` |
| `record_boundaries_do_not_change_canonical_three_component_output` | Packetization invariance through the resampler and orientation | Four plans over 400 samples: `[400]`, `[200,200]`, `[100×4]`, `[40,60,100,100,100]` |
| `unrelated_station_traffic_does_not_change_filtered_output` | Cross-station isolation | A second station, record-by-record interleaved |
| `appending_later_records_does_not_change_earlier_output` | Prefix invariance | 100-sample prefix against the 300-sample continuation |

Warmup is set to the configuration floor of 1 ms — a tenth of one sample at
100 Hz. A longer warmup would let a warmup difference mask or mimic the
state-continuity defect these tests exist to detect. Warmup behavior itself has
separate module tests and is not re-tested here.

## Non-vacuity and sensitivity

Assertions that compare two executions pass trivially when both are empty. Each
test therefore asserts its own premise first:

- both packetization tests assert a non-empty result before comparing;
- the passband test asserts exactly three canonical sources, each with samples;
- the station-isolation test asserts six sources in the interleaved run and that
  the two stations' outputs are actually distinguishable, so that isolation
  cannot pass because the chain ignores station identity.

Sensitivity was then verified by deliberate fault injection, each applied,
observed, and reverted:

| Injected defect | Result |
|---|---|
| Passband state discarded after the first window | `record_boundaries_do_not_change_filtered_output` **failed** at `FDSN:XF_CHN01_00_H_H_E` sample 100 — exactly the first record boundary of the `[100,100,100]` plan. Difference `2.83230018969100399e2` against `2.83049345583394313e2`. |
| Resampler grid state discarded after the first window | `record_boundaries_do_not_change_canonical_three_component_output` **failed** at canonical vector 100 axis `z_up` — exactly the `[200,200]` boundary after 2:1 decimation. Difference `6.64148391935878557e0` against `4.93968178338930874e-3`. |

Both failures localized to the boundary sample rather than to the end of the
series, which is the behavior expected of a genuine state-continuity check.

## Result

All four tests pass on the current tree. No defect was found in the chain under
these properties.

That is a negative result and is reported as such: it raises confidence in
packetization, interleaving, and prefix behavior for the tested configuration.
It does not establish that the chain is correct, and it does not test any
property outside the table above.

## Incidental finding

The deeper chain produced no canonical vectors under sensitivity-only
StationXML. Response correction requires a fuller response model; with
`InstrumentSensitivity` alone the stage yields no corrected output and
orientation therefore has nothing to consume. This was caught by the
non-vacuity guard rather than by a failing comparison, and the fixture was
changed to a two-stage poles/zeros response.

This is consistent with the documented admission boundary and is not a defect.
It is recorded because Gate A criterion 4 requires unsupported cases to remain
explicit, and because a test written without a non-vacuity guard would have
reported a passing invariance over an empty result.

## Gates executed

Windows x86-64, pinned Rust 1.97.0, current working tree:

```text
cargo fmt --all -- --check                                          pass
cargo clippy --workspace --all-targets --all-features -- -D warnings  pass
cargo xtask ci                                                      exit 0
cargo nextest run --workspace --all-features                        416/416, 0 skipped
```

Baseline before this change was 412 tests; the four added tests account for the
difference.

## What remains for Gate A

This contributes to criterion 2 and only for the properties listed. Gate A also
requires, per `planning/10` §11.1:

- validated time grid, delay, units, response state, and reset policy for every
  representation used for real-data tuning;
- reset and failure-atomicity tests **for the composed path** — module-level
  coverage exists but was not composed here;
- inspection of a small real-record set from `planning/09`, which requires
  Southern California data under ADR-0030 and has not been obtained;
- confirmation that no defect known to invalidate a development pick remains
  unbounded.

Untested composition properties that a later Gate A pass should cover: gap and
overlap locality across the chain, metadata-epoch transition mid-stream, session
change and restart equivalence, component loss and return, and scale/polarity
metamorphic relations.

The real-record set is the binding item and is externally dependent. The
remaining composition properties are ordinary software work.
