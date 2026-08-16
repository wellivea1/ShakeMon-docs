# Whole-chain invariance and reset evidence — DSP Gate A contribution

Date: 2026-08-15
Evidence class: 6 — component tests and analytical reasoning
Scope: `planning/10` Gate A criterion 2 only. **This does not close Gate A.**

Covers the whole work package, combined into one report under the record-volume
rule: composed metamorphic invariance; composed reset and locality semantics for
gaps and overlaps; metadata-epoch transition, including whether the correct
instrument model is applied after the boundary; transport-session change; and
composed failure atomicity.

**Gate A criterion 2 is now satisfied.** Document 10 section 11.1 requires that
"packetization, station-order, prefix, reset, and failure-atomicity tests pass
for the consumed path". All five now do, across both the hand-composed chain and
the product-owned `DetectorInputPipeline`. Gate A itself remains open on
criterion 3.

## What was done

Added seventeen tests that compare one execution of the composed causal chain
against another, rather than against an expected value:

- `crates/eew-core/src/chain_invariance_tests.rs` — packetization, cross-station
  isolation, and prefix invariance;
- `crates/eew-core/src/chain_reset_tests.rs` — composed gap, overlap,
  metadata-epoch, and transport-session reset; post-discontinuity state
  discard; locality across stations; and reset recovery;
- `crates/eew-core/src/detector_input_product_tests.rs` — composed failure
  atomicity for the two soft-rejection dispositions, added to the product-path
  suite merged through PR #9.

The atomicity pair covers `ComponentInputDisposition::Duplicate` and
`Late`. These are rejections the assembler reports as a disposition rather than
as an error, so a test inspecting only `Result` would never see them. Document
10 section 6.8 requires that malformed or unsupported input not partially update
hidden state; the property tested is therefore that the composed output is
byte-identical to the run in which the rejected record never arrived.

Producing a genuine `Late` required care: re-delivering an already-seen record
is classified `Duplicate`, not `Late`. The test instead leaves one span
outstanding, pushes the deadline past the reorder window to finalize the rest,
and then delivers the outstanding span — an unseen interval whose window has
already closed.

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
| `a_gap_resets_every_composed_stage_with_an_explicit_reason` | Composed gap reset | A one-second gap; health, response correction, and resampling continuity each inspected |
| `output_after_a_gap_matches_a_fresh_stream` | Post-gap state discard | Gapped run's tail against the same spans as a fresh stream, with a contiguous control |
| `a_gap_in_one_station_does_not_disturb_another` | Gap locality across stations | A gapped station interleaved with a contiguous one |
| `a_gap_does_not_latch_or_poison_later_windows` | Reset recovery | Continuity of the window following the post-gap reset |
| `an_overlap_resets_every_composed_stage_with_an_explicit_reason` | Composed overlap reset and recovery | A 500 ms overlap; all three stage continuities inspected, plus the following window |
| `output_after_an_overlap_matches_a_fresh_stream` | Post-overlap state discard | Overlapped run's tail against a fresh stream, with its own contiguous control |
| `an_overlap_in_one_station_does_not_disturb_another` | Overlap locality across stations | An overlapped station interleaved with a contiguous one |
| `a_metadata_epoch_change_resets_every_composed_stage` | Composed epoch reset, asserted on the specific reason | Two channel epochs differing in sensitivity, records contiguous in time |
| `a_changed_epoch_applies_the_new_sensitivity_and_not_the_old` | Correct instrument model applied after the boundary | Crossing run tail against both a new-sensitivity and a stale-sensitivity reference |
| `a_session_change_resets_on_provenance_alone_with_the_time_grid_intact` | Session reset carries the transport reason and no timing reason | Contiguous spans split across two transport sessions |
| `output_after_a_session_change_matches_a_fresh_stream` | Post-session state discard | Crossing tail against a fresh stream, with a single-session control |
| `a_duplicate_record_leaves_no_trace_on_composed_output` | Failure atomicity for a soft rejection | A re-delivered record injected mid-stream, against the clean run |
| `a_late_record_leaves_no_trace_on_composed_output` | Failure atomicity after finalization | An outstanding span delivered after its window finalized |
| `losing_one_component_withholds_canonical_output_without_fabricating_an_axis` | Component loss withholds rather than substitutes | One horizontal dropped for a single span |
| `component_loss_does_not_disturb_the_surviving_windows` | Loss containment | Windows preceding the loss compared against the complete run |
| `a_returning_component_restores_canonical_output` | Component return | Availability across all four windows after the component resumes |
| `consistent_count_and_sensitivity_scaling_preserves_physical_output` | Scale invariance through the sensitivity path | Counts and total sensitivity both doubled |
| `polarity_inversion_negates_canonical_output_and_preserves_the_grid` | Sign linearity, with grid and units held fixed | Every input count negated |
| `canonical_orientation_follows_metadata_geometry_not_the_channel_code` | Orientation solves from azimuth and dip, not channel naming | Geometry and component series permuted together |
| `a_cold_restart_resumes_from_zero_state_and_does_not_silently_continue` | Restart equivalence | A second cold pipeline instance mid-stream |

The gap tests use spans `[(0,100), (100,100), (300,100), (400,100)]` at 100 Hz:
two contiguous windows, a one-second discontinuity, then two more.

The overlap tests use `[(0,100), (100,100), (150,100), (250,100)]`: the third
span starts at sample 150 while the second ended at sample 200, so its start
precedes the previous end by 500 ms. Gap and overlap are distinct conditions —
one loses time, the other repeats it — and the assembler classifies them by
comparing incoming start against previous end.

The epoch tests use contiguous spans `[(0,100), (100,100), (200,100), (300,100)]`
against a StationXML document carrying two channel epochs: total sensitivity
2000 until 01:02:05, 4000 thereafter, with stage gains kept consistent. Sample
index 200 is exactly 01:02:05, so the third window is the first in the second
epoch. Because the records are contiguous in time, any reset there is
attributable to metadata rather than to a gap or overlap, and the test asserts
the specific `MetadataEpochChanged` reason rather than merely that some reset
occurred.

A metadata epoch change is not a discontinuity in time — it keeps the sample
grid intact and replaces the instrument model. Its failure mode is accordingly
worse: a missed gap leaves a visible discontinuity, while a missed epoch change
yields samples that are finite, ordinary-looking, and wrong by the sensitivity
ratio. `a_changed_epoch_applies_the_new_sensitivity_and_not_the_old` therefore
tests values rather than continuity, comparing the post-boundary tail against
both a new-sensitivity reference (must match) and a stale-sensitivity reference
(must not), after first asserting that the two sensitivities produce
distinguishable output at all.

### Scale, sign, and basis properties

Document 10 section 8.7 asks for scaling, polarity, component permutation,
rotation, and unit conversion to be tested *where physically valid*, and warns
against imposing invariants a transformation should violate. Two of those are
now covered and one is blocked.

**Scale.** Doubling both the counts and the total sensitivity is the same ground
motion recorded by a twice-as-sensitive instrument, so the physical output must
not move. Injecting the asymmetric case — counts doubled, sensitivity left alone
— produces output exactly twice the baseline, which confirms the equality is
produced by the sensitivity path rather than by the inputs being equal.

**Polarity.** The chain from counts through orientation is linear, so negating
the input negates every canonical axis exactly, within 16 ULP. Only the sign is
asserted: output start, end, unit, target rate, and group delay are asserted
*unchanged*, and health state is deliberately not asserted, since polarity is a
sign property and health need not be symmetric in it. First-motion polarity is a
real downstream consumer of this sign.

**Component permutation — now covered.** The shared fixtures give all three
components the identical sample slice and derive geometry from the channel code,
which made permutation untestable: with `Z == N == E` on input and geometry
implied by the name, a permuted and unpermuted stream are indistinguishable.

Two dedicated builders lift that. `snapshot_with_geometry` supplies azimuth and
dip per channel independently of the code, and `records_per_component` gives each
component its own series. The test then permutes the `Z` and `N` codes' geometry
**and** the series they carry, leaving the physical ground motion unchanged and
moving only the labelling. Canonical output must be identical.

Permuting the metadata alone, without moving the data, changes `z_up` by roughly
400-fold. The solve therefore consumes azimuth and dip rather than assuming the
code ending in `Z` is vertical — which is the specific defect this property
exists to exclude.

The older shared fixtures remain symmetric. That still bounds what the *other*
orientation assertions can claim, and rotation beyond this permutation case is
not attempted.

### Restart equivalence

No state persistence exists, so a restart is a cold start by construction. The
test runs the first half of a stream through one pipeline instance, drops it,
and continues on a second. Output after the restart must equal a stream that
began at that point.

It carries the same control the discontinuity tests use: an uninterrupted run
over the whole stream must produce a *different* tail, since state legitimately
carries across a continuous boundary. Without it the equality would not
distinguish a genuine cold start from a chain that never carries state at all.

### Component loss and return

Dropping one horizontal for a single span makes the affected window **withhold
canonical output entirely** — `canonical()` returns `None` with an explicit
`CanonicalOrientationAvailability::Unavailable` reason — rather than emitting a
three-axis vector with a substituted value.

Withholding is the property that matters. Document 10 section 8.4 names
"missing component treated as zero" as a mutation-testing priority precisely
because a fabricated axis still produces a well-formed vector: a detector
consuming it could not distinguish a real horizontal from a synthetic one, and
the resulting particle motion would be wrong in a way no downstream check would
catch. Withholding makes the condition unmissable instead.

The other two tests confirm the loss is contained — windows preceding it are
bit-identical to the complete run — and that availability recovers on the
following window rather than latching off.

The session tests split contiguous spans `[(0,100), (100,100)]` and
`[(200,100), (300,100)]` across two transport session identities. This is what a
reconnect-and-resume produces: the stream continues exactly where the previous
connection stopped, under a new session. A session change alters neither the
time grid nor the instrument model — only provenance — so the test asserts both
that `TransportSessionChanged` appears and that **no** timing reason does. A
spurious gap or overlap there would mean the session change had corrupted time
accounting rather than only provenance.

### Observation for detector tuning

The project resets on a session change even when the resumed stream is
perfectly contiguous. This is a defensible fail-safe: a new connection carries
no guarantee that nothing was lost or duplicated at the boundary, and the
alternative is splicing filter state across an unverified seam.

The cost is that every reconnect produces a warmup transient in the detector's
input, and reconnects are routine in live operation rather than rare. This is
not a defect and no change is proposed, but it is a property of the consumed
representation that should be known before detection thresholds are tuned, and
it belongs in the reconnect behavior a later false-pick-rate measurement has to
account for.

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
| Gap removed from the span plan | `a_gap_resets_every_composed_stage_with_an_explicit_reason` **failed** with `health did not reset after the gap: Continuous`, and `output_after_a_gap_matches_a_fresh_stream` **failed** at post-gap sample 0 — `1.21246176219359691e0` against a fresh stream's `7.21448565202465527e-5`. |
| Overlap removed, all three overlap span sets made consistently contiguous | `an_overlap_resets_every_composed_stage_with_an_explicit_reason` **failed** with `health did not reset after the overlap: Continuous`, and `output_after_an_overlap_matches_a_fresh_stream` **failed** at post-overlap sample 0 — `1.21246176219359691e0` against a fresh stream's `9.80139407867921229e-5`. The four gap tests continued to pass under this mutation, confirming the two discontinuity classes are tested independently. |
| Epoch transition removed — the crossing stream given a single epoch at the first sensitivity, simulating the change going unnoticed | `a_metadata_epoch_change_resets_every_composed_stage` **failed** with `response correction did not reset with MetadataEpochChanged: Continuous`, and `a_changed_epoch_applies_the_new_sensitivity_and_not_the_old` **failed** at post-boundary sample 0 — `1.21246176219359691e0` against the new epoch's `4.90069703933960615e-5`. All seven gap and overlap tests continued to pass. |
| Metadata geometry permuted while the component series were left conventional | `canonical_orientation_follows_metadata_geometry_not_the_channel_code` **failed** at `vector 0 axis z_up differs: 1.54596121114814077e-7 versus 6.18899804862972451e-5`, roughly a 400-fold change. Permuting the metadata alone moves the output, so the solve genuinely consumes azimuth and dip. |
| Sensitivity left unscaled while counts were doubled | `consistent_count_and_sensitivity_scaling_preserves_physical_output` **failed** at `vector 0 axis z_up differs: 1.54596121114814077e-7 versus 3.09192242229628155e-7` — exactly twice the baseline, confirming the sensitivity path is what cancels the scale. |
| Polarity left uninverted | `polarity_inversion_negates_canonical_output_and_preserves_the_grid` **failed** at `vector 0 axis z_up is not the exact negation`. |
| Component dropped from the final span, so it never returns | `a_returning_component_restores_canonical_output` **failed** with `canonical output did not recover after the component returned: [true, true, true, false]`. |
| Component dropped from two spans instead of one, with the premise guard relaxed to match | `losing_one_component_withholds_canonical_output_without_fabricating_an_axis` **failed** with `expected exactly one window to withhold canonical output`. With the guard at its real value it fails earlier on the dropped-record count, so both the setup and the outcome are checked. |
| Rejected record replaced with an accepted one, and the premise guard bypassed | `a_duplicate_record_leaves_no_trace_on_composed_output` **failed** with `canonical vector count differs`. With the guard restored it fails earlier, at `premise vacuous: no record was rejected as a duplicate`. The test therefore has two independent guards: the rejection must occur, and the composed output must be unchanged. |
| Session change removed — both halves delivered under one session identity | `a_session_change_resets_on_provenance_alone_with_the_time_grid_intact` **failed** with `response correction did not reset with TransportSessionChanged: Continuous`, and `output_after_a_session_change_matches_a_fresh_stream` **failed** at post-session sample 0 — `1.21246176219359691e0` against a fresh stream's `9.80139407867921229e-5`. The nine gap, overlap, and epoch tests continued to pass. |

Both packetization failures localized to the boundary sample rather than to the
end of the series, which is the behavior expected of a genuine state-continuity
check.

`output_after_a_gap_matches_a_fresh_stream` additionally carries a permanent
control rather than relying only on injection. It runs a contiguous stream
ending on the same two spans and asserts that its tail **differs** from the
fresh stream, because state legitimately carries across a continuous boundary.
Without that control the gap comparison could hold for a trivial reason — a
stateless chain, or output determined by the tail data alone — and would
demonstrate nothing about the reset. The equality after a gap is therefore
attributable to the reset rather than to the data.

The three locality and recovery tests —
`a_gap_in_one_station_does_not_disturb_another`,
`an_overlap_in_one_station_does_not_disturb_another`, and
`a_gap_does_not_latch_or_poison_later_windows` — were not proven by direct fault
injection; contaminating one station's state from another, or latching a reset,
cannot be induced from the test boundary. They rest on their premise assertions
— the undisturbed station never resets on its own, and the post-discontinuity
window is observed as `Reset` before the following window is asserted
`Continuous` — plus the demonstrated sensitivity of the shared comparator. This
is weaker evidence than the other twelve and is recorded as such.

## Result

All twenty-four tests pass on the current tree. No defect was found in the chain
under these properties.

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
cargo nextest run --workspace --all-features                        448/448, 0 skipped
```

Baseline before this work package was 412 tests. The difference is fifteen
whole-chain tests, two composed failure-atomicity tests, and the product-path
and timing tests merged through PRs #8 and #9.

## What remains for Gate A

This contributes to criterion 2 and only for the properties listed. Gate A also
requires, per `planning/10` §11.1:

- validated time grid, delay, units, response state, and reset policy for every
  representation used for real-data tuning;
- inspection of a small real-record set from `planning/09`, which requires
  Southern California data under ADR-0030 and has not been obtained;
- confirmation that no defect known to invalidate a development pick remains
  unbounded.

Composed gap and overlap reset, and locality for both, are now covered. Untested composition
properties that a later Gate A pass should still cover:

- direct fault injection for cross-station contamination and reset latching,
  which would require a test seam the current API does not expose.

The real-record set is the binding item and is externally dependent. The
remaining composition properties are ordinary software work.
