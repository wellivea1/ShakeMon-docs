# Actual physical station diagnostics — 2026-10-09

## Result and boundary

Opt-in StationProcessor diagnostics now retain the actual detector state around
each call, its returned noise update, and individual candidate dispositions.
The [earlier physical census](2026-10-09-physical-classical-station-products-development-census.md)
remains unchanged: 284 candidates, 52 unreviewed picks and 232 declines across
four distinct fifteen-minute contexts. Every earlier producer, scientific
product and counter field matches exactly; no algorithm, threshold, calibration
or scientific/protected criterion changes.

Source `6a6796fbc6902bf8f9f660b6c0b050069b20abe0`, tree
`51d064b32f27add2a4bd1f8f07ec5a6b2396499b`. Production processing, settings,
configuration-v4 digests and processor /5 identity remain. `observe` retains
the normal path; `observe_with_diagnostics` adds bounded frame observations and
the same failure rollback. Diagnostic work belongs inside adapter compute time.
Released candidate/pick formats remain unchanged.

The new `eew.station-frame-diagnostics/1` record carries half-open ranges in the
original canonical array, preserving skipped-prefix indices. Each range stores
actual before/after phase and characteristic availability, returned noise
learning, sample-count advancement and supplied eligibility. Terminal P/S
rejections retain their existing typed reasons and measurements; S rejection
retains the P path's NotFirstArrival context. Exact little-endian IEEE-754 bits
are authoritative for numeric rejection fields, including signed zero and
nonfinite values whose ordinary JSON numeric projection is null. Retryable
WindowIncomplete waits and pending work actually discarded by a reset remain
separate dispositions. A failed frame exposes no diagnostic result.

`event-rich-physical-station-diagnostics-development` uses the same explicit /5
admission and arguments, returning `eew.physical-station-products-development/2`.
The /1 products command remains available and its entire DJJ output is
byte-identical to the prior published result. New diagnostics are opt-in; they
do not select/calibrate a method or establish phase truth.

## Retained natural observations

The exact DJJ onset-i, PASC onset-e and GSC/PASC quiet/noisy /5 configurations,
raw objects, metadata, masks, input floors, source grids and requested intervals
are reused. [Consumed-scope Gate A](2026-10-09-physical-consumed-scope-development-admission.md)
owns their representation and exclusions. Source terms remain
`scedc-aws-direct-grant/2026-08-16`, exposed development role. No acquisition,
provider contact, protected access, scientific label or activation occurred.
The evidence class remains `historical_scientific_replay_without_latency_claim`:
source-header UTC and original causal grids, synthetic archive availability and
processing clocks, zero handoff/compute adapter clock at upstream completion.
Response/resampling delays are retained; no lag correction or measured latency.

Here “initialized at sample end” means actual sample count advanced, post-sample
phase is not Warmup, post-sample characteristic is available, and eligibility is
not Excluded. This explicitly includes Triggered and Debounce states. It counts
observed initialization, not calibrated decision readiness or a false-pick-rate
denominator. Before/after states and exact source ranges remain available for
future declared evaluation criteria; no eligibility or learning state is guessed.

| Original context | Requested initialized samples, each method | STA requested noise updates | BK requested noise updates | STA / BK refinement wait records |
| --- | --- | --- | --- | --- |
| DJJ onset-i | 43,019 | 38,565 | 41,305 | 1 / 14 |
| PASC onset-e | 42,969 | 33,445 | 38,682 | 15 / 28 |
| GSC quiet/noisy | 42,719 | 42,134 | 42,002 | 4 / 22 |
| PASC quiet/noisy | 42,819 | 42,401 | 41,441 | 5 / 31 |

Each context/method reports 499 post-sample Warmup states, 499 post-sample
characteristic-unavailable states and one warmup exit transition. Within
requested intervals, 173,522 valid samples were offered per method; 171,526 meet
the explicit sample-end initialization definition. Padding is retained separately.
Wait records may repeat a pending candidate and supply no additional exposure.
These natural contexts discard no pending candidates at resets, and finish with
zero pending candidates. An authored invalid-frame test exercises that discard
path with a genuinely pending candidate.

The 232 actual terminal refusals are: S/onset_not_refined 183, S/no_arrival 27,
S/not_rectilinear 10, P/no_arrival 5 and P/onset_not_refined 7. Typed refinement
details, measurements, required values and exact bits stay in the artifact.
These are algorithm dispositions, not verified arrival absences or error rates.
All candidates/picks remain unreviewed and uncalibrated; C1 is not run and Gate B
is not assessed. The old short-gap diagnostic still fails its original floor.

## Checks and reproduction

Private root:
`C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/physical-station-diagnostics-development-20261009`.
The existing runner/checker are reused for six serial runs: four contexts,
complete diagnostic DJJ repeat, and original-mode DJJ control. All terminate
successfully in 83–105 s and 101–107 MB, under unchanged 300 s and 128 MiB limits.
Source, inputs, prior results, binary and contracts are pinned before/after.
Reproduction needs a fresh exclusive output root; never overwrite retained files.

- Execution plan: `44b7c42ab2938188020e9d2ce0c7a0ad400f3fa06f3daf8e2464b9fd62f3a3d0`.
- Binary: `f652696f9f034f974f0d1a93e8d1fce43cd066568a47a6d2b9e95be74c5ed2f8`.
- Reference plan: `461040aefd7001a6cc8882b0026eb312c219023e1c2f2fd48860ba568d8804cd`.
- Reference result: `2a79f0daa1a11b51a81177a3d55216ceb8a67c57247bba89705a4b8f0bd5805c`.

All 8,101,221 prior floating-point fields match exactly, including control and
repeat; no scientific product or producer field is excluded. Only the new
diagnostic additions and their declared wrapper availability/semantics differ.
Independent checks retain every old frame field, partition each valid source
suffix, verify state continuity/reset boundaries and learning eligibility,
decode rejection bits, join candidate owners and conserve pending work.
The diagnostic DJJ repeat hash is
`92eb0384332979e9614cf6a9961fe450a52a6aa08340f86846c64799fff2e3e9`;
original-mode DJJ retains
`9e4893bf204a36ea65aaa195b81dd3c6ef7449f2bd307492c748f4a0ac51ada4`.

Focused checks pass: five station units, three opt-in adapter tests, three actual
station exporter tests, and strict station/core Clippy. Authored tests compare
both methods against independent direct detector calls and normal complete
products/counters, require actual candidates/picks/noise/warmup, verify late
clock rollback/retry and pending reset discard, preserve all supported P/S/
indeterminate branches, and retain signed-zero/infinity/NaN rejection bits.
The exporter checks explicit /5, protected/hash/no-clobber refusal and unchanged
embedded producer. The initial focused compilations caught incorrect enum names
in new test fixtures; corrected fixture names change no production behavior.

The final integrated `cargo xtask ci` passes on Windows x86_64 MSVC / Rust
1.97.0 with one worker: 1,995 Rust tests, one doctest, 388 locked Python tests /
one deselected, 23 immutable-v1/30 current-v2 libmseed cases, 43,785 parser cases,
strict Clippy/Rustdoc, dependency policy, Python lint/types and repository checks.
Log: `target/validation/physical-diagnostics-final-ci-20261009.log`, SHA-256
`a304efc3c02e37a7a1c35addc3435212efae4ac49d2086186a45aa38775c452b`.
JUnit: `target/validation/physical-diagnostics-6a6796f-junit-20261009.xml`, 1,995
cases and zero errors/failures, SHA-256
`b4c4116d928851f1bbcc45b68807c106637ea2229cad12255cd98bbb739a533d`.
The demo remains byte-identical with all four original pins, SHA-256
`003497a4958630e5de3c8a57fe41dc65c67ada0f0d45492e6904a9cb8effd30d`.

The [current-head hosted run](https://github.com/wellivea1/seismic-code/actions/runs/37952479603)
refuses all 24 jobs before steps, citing account payment/spending limits. It
provides no executed native/coverage evidence. Both repositories remain private
and PR #174 remains draft; owner billing correction and platform execution remain.

Next prepare the physical product/context review packet using these actual
observations, then obtain human/adjudicated labels. Broader exposure, calibration,
C1, Gate B/frozen protected criteria and selection remain open. SC-SP-01 stays
partial; no warning capability or software completion is claimed.
