# Physical classical station products development census — 2026-10-09

## Result and scope

The bounded development exporter now runs the actual production recursive
STA/LTA and Baer-Kradolfer methods through StationProcessor /5, with fixed
unselected detector and station settings. Four retained fifteen-minute SCEDC
development contexts produce 284 candidates and 52 picks; every product remains
unreviewed. This is an engineering census, with no detector/picker selection,
threshold tuning, phase accuracy, calibration or false-pick-rate assessment.

The declared evidence class remains
`historical_scientific_replay_without_latency_claim`. Source-header UTC and the
original physical causal grid are retained; archive availability and processing
clocks are synthetic. The adapter clock is explicitly zero handoff/compute at
upstream synthetic preprocessing completion. These timestamps do not measure
EEW latency or corrected physical first-motion truth. Original response and
resampling delays remain in the parent frame basis; no lag is fitted or removed.

Inputs retain the exact GSC/PASC/DJJ /5 development configurations admitted by
the [consumed-scope Gate A audit](2026-10-09-physical-consumed-scope-development-admission.md):
100 Hz integer observations, exact metadata and units, compensated response,
0.5–20 Hz causal target, 50 Hz resampling and canonical Z/N/E validity. No new
acquisition, provider contact, protected access, scientific label or activation
occurred. Source terms remain `scedc-aws-direct-grant/2026-08-16`; these are
exposed development data. Raw/derived private artifacts remain outside Git.
Old frozen producers, count-domain results and the 93-record inspection packet
are unchanged. C1 is not run; Gate B is not assessed.

## Implementation and retained products

Source: `9bac123efacaaff443fd3aeb322d0c54a9f22a86`;
tree: `91552556d29e0e8bba1902551b9399d94419c5fe`.
Only the existing gate_a_coverage development example and its modules change.
Production scientific calculations, settings, identities, defaults and released
formats are unchanged. The new command is
`event-rich-physical-station-products-development`, with the same positional
arguments as the physical input export and an explicit /5 configuration.

The `eew.physical-station-products-development/1` wrapper retains the complete
unchanged physical producer. Each interval/method starts a fresh processor and
consumes all original frames, including padding and unavailable frames. It
records actual factory parameters/rate, full station configuration, threshold
basis/version, configuration digest, complete validated candidates/picks,
local parent-frame ordinal, original group/window identity, component
eligibility, validity, per-frame/cumulative counters, resets and precision
receipts. Product times have explicit original half-open requested-interval
membership flags. A pick retains its earlier candidate owner.

Errors refuse the complete export. Existing development request/rights/hash,
outside-Git, no-clobber and atomic-output admission applies. Bounds remain
16,384 frames and a 128 MiB combined output; each method also caps retained
products at 16,384 and row bytes at 128 MiB. Original run deadlines are 300 s.
No bound or setting changed after observing these results.

Station configuration SHA-256 at 50 Hz:

- recursive STA/LTA: `2472998246568f5914c80ae6ff407e51ca8d65842b00103488bc9386eca915f9`;
- Baer-Kradolfer: `97f04018650f37052df2eed341399c6eccbd1ebae0789cf515d8d927a169383c`.

## Actual observations, without labels

The rows below exclude the repeated DJJ execution. Candidate/pick counts include
all supplied context; all emitted crossing/onset grids happen to fall within
their original requested intervals. Padding and requested boundaries remain
explicit. Valid supplied values are input counts, not method-ready exposure.

| Context | Frames | Valid values per method | STA candidates / picks / declined | BK candidates / picks / declined |
| --- | --- | --- | --- | --- |
| DJJ 2017-073 17:08–17:23, original onset-i context | 906 | 43,568 | 5 / 1 / 4 | 39 / 2 / 37 |
| PASC 2017-073 05:01–05:16, original onset-e context | 904 | 43,518 | 34 / 11 / 23 | 65 / 20 / 45 |
| GSC 2017-010 00:00–00:15, original quiet/noisy context | 902 | 43,218 | 7 / 2 / 5 | 52 / 3 / 49 |
| PASC 2017-011 00:00–00:15, original quiet/noisy context | 901 | 43,318 | 14 / 3 / 11 | 68 / 10 / 58 |
| Total, four distinct contexts | 3,613 | 173,622 | 60 / 17 / 43 | 224 / 35 / 189 |

All eight final method states have zero pending candidates. STA emits seven S
and ten indeterminate products; BK emits twelve S and twenty-three indeterminate
products. Neither emits a P product in these contexts. These are unselected
algorithm outputs, not verified phase identifications, successes or failures.
Every pick has score 0 with absent calibration, is experimental and has warning
capability false. The 232 declines are actual aggregate counts; individual
refusal reasons are not exposed and are not inferred. Actual method warmup and
noise-learning ranges are also unavailable. No method-ready denominator,
accuracy or false-pick rate follows from this census.

Original physical masks, guards, unavailable states and four input floors remain
unchanged. Each distinct context skips 1,532 invalid canonical samples and has
30 entirely invalid canonical frames. Precision continuations are respectively
44/52/4/60 for each method. Complete resets/counters stay in the artifact.
The previously recorded short-gap diagnostic/floor failure remains applicable;
it was not included or relabelled as a fifth fifteen-minute context here.

## Reproducibility and checks

Private root:
`C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/physical-classical-products-development-20261009`.
`run-natural.py` reuses the exact original DJJ, PASC onset and quiet/noisy plans,
pinning source/head/tree, binary, 34 inputs and three contracts before/after
every serial run. `check-results.py` uses the existing expanded physical reader.
Reproduction requires a fresh exclusive output root, the pinned /5 inputs and
source build; existing artifacts must not be overwritten.

- Execution plan: `fb59673104110261c172560d1ebc569084a6008e06f664669bb28094eab58e30`.
- Binary: `91359578f820bb3a63f89a63c9f4679f2f6df33403f90b2b70904aedc0d6570b`.
- Reference plan: `90bbf879d41d80b150514c11f372a6ee236b157f20c548b2e6595710fc914225`.
- Reference result: `1d1f114506109c001540a8fae1bc780e82bf0672cd515999eaa8bc1d5716b891`.

All five executions terminate successfully in 84–105 s and 100–106 MB under
the original bounds, with source/inputs unchanged. Every frozen producer key,
type, content and f64 bit matches, with no exclusions: 6,745,386 comparisons
including the DJJ repeat, 5,391,277 across distinct contexts. Independent joins
check parent groups/windows, exact valid/invalid input counts, original source
grids, stream/epoch/capture lineage, factory/product configuration, requested
membership, ordered candidate/pick ownership and cumulative/final statistics.
The complete DJJ wrapper repeats byte-identically:
`9e4893bf204a36ea65aaa195b81dd3c6ef7449f2bd307492c748f4a0ac51ada4`.

The first reference-check invocation failed at Python parse time because of a
missing closing brace; its log is retained as
`target/validation/physical-products-reference-syntax-failure-20261009.log`.
No reference plan/result or production output was created by that invocation.
The corrected checker preserves all criteria, input and production bytes.

Sixteen physical example checks pass, including every retained export generation,
declared station order/isolation, resource/encoding admission and the new product
wrapper. The new synthetic fixture emits actual candidates, joins picks to
their owners, checks configuration/counters, compares the entire embedded
producer against the old mode, and refuses /4 configuration, protected requests,
hash mismatch and output replacement. Examples are checked explicitly because
the configured nextest aggregate does not execute them.

The final integrated `cargo xtask ci` passes on Windows x86_64 MSVC / Rust
1.97.0 with one worker: 1,990 Rust tests, one doctest, 388 locked Python tests /
one deselected, existing 23 immutable-v1/30 current-v2 libmseed and 43,785 parser
cases, strict Clippy/Rustdoc, dependency policy, Python lint/types and repository
checks. Log: `target/validation/physical-products-final-ci-20261009.log`, SHA-256
`1a96dc2e87ae362153fba7f750d80aed20f6ce0db89f468a386800442722cc8e`.
The retained JUnit has 1,990 cases with zero errors/failures:
`target/validation/physical-products-9bac123-junit-20261009.xml`, SHA-256
`f606a7264dfd07485c00c46e705dea1bb22ae4cccbb3ee086380ab32949424c5`.
The demo trace remains byte-identical to the previous frozen Windows runtime
and retains all four original pins: SHA-256
`003497a4958630e5de3c8a57fe41dc65c67ada0f0d45492e6904a9cb8effd30d`.
Sixteen example checks are recorded separately in
`target/validation/physical-products-example-suite-20261009.log`, SHA-256
`9b821e79437df39ccdab224a84ce590296834af80a732c77d8543d621ccdb131`.

The [current-head hosted run](https://github.com/wellivea1/seismic-code/actions/runs/37944170802)
refuses all 24 jobs before any steps, citing account payment/spending limits.
It supplies no executed native/coverage evidence. Both repositories remain
private and PR #174 remains draft. The completion assessment has zero
invalid/stale rows and expected incomplete exit 1: 20 implemented, 30 partial,
46 not implemented and one superseded; software completion remains false.

## Remaining work

Expose bounded actual method readiness and individual pick refusal diagnostics
before interpreting continuous exposure or constructing a labelled evaluation.
Then prepare the physical product review context and obtain human/adjudicated
labels. Calibration, broader exposure, C1, Gate B/frozen protected criteria and
selection remain open; SC-SP-01 stays partial. This increment makes no warning
opportunity, public qualification or software-completion claim.
