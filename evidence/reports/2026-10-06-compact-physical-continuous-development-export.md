# Compact physical continuous development export — 2026-10-06

## Concrete gap and implementation

The [original physical export](2026-10-06-physical-detector-input-development-export.md)
could not retain the declared fifteen-minute DJJ block within 128 MiB. The
[versioned complete anchor](2026-10-06-versioned-complete-response-anchor.md)
admitted its response on a two-minute prefix, but repeated processing summaries
and nested bases made the longer export too large. This increment changes the
development artifact encoding; production numerical processing is unchanged.

Explicit configuration/runner/result generation /3 selects the same
CompleteAnchorV4 path as /2. Each frame retains its complete processing summary.
Before removing duplicate component/correction/resampling/orientation summaries
or channel summaries, Rust verifies exact agreement with the retained owner.
Corrected and resampled bases are stored once and referenced by stage-domain
SHA-256. Resampling retains its corrected input basis by reference; canonical
inputs retain their resampling bases by reference. Values, units, timestamps,
validity, unavailable states, source slices and original records remain exact.
The existing 128 MiB, frame/record/sample, station/interval and causal limits
remain; each basis cache is bounded by three times the existing frame limit.
No target, coefficient, scientific threshold, clock or readiness rule changes.

The offline public Python reader supports /1, /2 and /3. It requires the caller's
whole-file SHA-256 before decoding and resolves references into the previous
frame structure without mutating the document or caches. Missing/ambiguous
owners or references are refused; unavailable values stay unavailable. The
whole-file hash protects cache contents. The reader does not reformat floating
JSON to claim independent verification of Rust's stage-domain content hash.
Legacy /1 and /2 remain explicit, with unchanged natural output bytes.

## Focused and natural checks

Five focused Rust example tests pass, including the new exact-basis/duplicate
refusal regression and the end-to-end scope/lineage/no-clobber test for all three
generations. Nine Python reader tests pass, covering exact expansion, signed
zero, independent returned copies, all generations, unavailable states,
missing/ambiguous/malformed references, incorrect whole-file hashes and
nonfinite JSON numbers. Strict Python lint/types and formatting pass.
These are component/synthetic checks, not scientific qualification.

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/compact-physical-development-20261006.
The original five SCEDC objects, request and receipt are reused under
scedc-aws-direct-grant/2026-08-16 and their recorded development role. There is
no acquisition, protected access, human labelling or redistribution. Execution
plans precede runs and pin scripts, binaries, thirteen source files, eight
original planned inputs, configurations and exact argv. Runs are serial with
300-second deadlines and the unchanged 128 MiB output limit. All source/input
hashes remain intact afterward; earlier negative attempts remain unchanged.

The /1 repeat is identical to its retained 22,985,714-byte output. The /2 repeat
is identical to its retained 52,756,026-byte output. Compact /3 on the same
17:08–17:10 UTC prefix is 13,807,071 bytes. Recursive reconstruction matches
every key/type/value in all 125 frames and all other retained root fields,
apart from explicit version/configuration/cache fields. All 592,916 floating
values match by f64 bits, including signed zero. Three corrected bases and
369 resampled bases suffice; no precision reduction or value fallback occurs.

The original 2017-03-14 17:08–17:23 UTC block exits 0 in 94.135 seconds with
100,880,804 bytes. It retains 712 records, three metadata epochs, 271,256 raw
and scalar sample values and 906 frames including whole-record padding. Five
partial-boundary resampling rows retain record_span_off_input_grid refusal;
902 frames have canonical values. The process duration is engineering runtime,
not transport or EEW latency.

The full compact output is byte-identical on a second run. An initial repeat
refused before plan/output creation because the concurrent aggregate rebuilt
the example binary with its all-features profile. That refusal is logged. The
repeat pins an exclusive copy of the rebuilt binary, the same source/input
hashes and configuration, and succeeds without changing any criterion or
original artifact. Its elapsed 84.643 seconds is also engineering runtime.

ObsPy 1.5.0 independently decodes every raw record, timestamp, 100 Hz rate and
scalar sensitivity. NumPy 2.5.2 / SciPy 1.18.0 reconstruct the complete bilinear
root set, bounded target and ridge solution, apply causal SOS/FIR filtering with
visible reset boundaries, reconstruct the Hamming decimator and solve canonical
orientation from independently read in-epoch azimuth/dip metadata. All 271,210
corrected, 135,500 resampled and 135,300 canonical scalar values meet the
unchanged 1e-12 absolute plus 1e-9 relative tolerance. Maximum absolute
differences are 1.331191093025875e-13, 2.710505431213761e-20 and
4.235164736271502e-21. Units and exact output timestamp/50 Hz length relations
also pass. The independent transfer and coefficient checks retain the previous
criteria and observed metrics; no numerical boundary changed. The only reference
warning remains the source metadata's existing invalid CI network URI.

## Readiness and concrete remaining limitation

There are 899 fully-inside available/eligible frames and an upper bound of
43,468 valid vectors. The current exact-continuity calculation splits them into
45 segments and excludes 28,568 samples under the unchanged
ceil(0.05 * segment duration) + 60 seconds rule on both ends. Only 14,900 remain,
below the unchanged 30,000 floor. An independent sample-grid calculation exactly
reproduces all four counters and the failed readiness boolean.

The seam inventory finds 819 windows at phase 8,394,000 ns and 80 at 8,396,000 ns.
All 44 nonzero adjacent semantic/canonical time seams are phase changes:
22 at +2,000 ns and 22 at -2,000 ns, with consecutive window indices and no
orientation reset. The original record headers contain both phase bins in all
three channels. The block reports no proven gaps or gap-affected decisions.
This diagnoses the segment split; it establishes no provider clock accuracy or
physical gap cause. No seam is merged, timestamp adjusted or criterion relaxed.

Evidence class: historical natural-record/component reference checking, with
source-header sample times and synthetic archive processing clocks/record-end
availability. Observed arrivals, qualified source-clock accuracy, UTC latency
and warning opportunity remain absent. No full physical/vector Gate A pass,
detector/picker accuracy, tuning, selection, public-use or protective-action
claim follows. Counts Gate A retains its existing /3 scope; C1 is not run and
Gate B is not assessed. Human/adjudicated review of the 93 candidates is pending.

## Integrated candidate and exact artifacts

Parent source: a9278c5fdbea272368c22acbe4f828a23c798e39.
Candidate tree: 219ccdaff99e79d7237e937f09a7e222ee342fba.
Committed source: 814b1ed1d3f94056bee35828a832ff3792c30f3f.
The source worktree is clean; no push or merge occurred.

Final cargo xtask ci exits 0: 1,935 nextest tests, one doctest, 384 selected
locked Python tests / one schema-dependent test deselected, 23 immutable-v1 /
30 current-v2 libmseed 3.5.4 cases and 43,785 deterministic parser cases.
Formatting, strict Clippy/Rustdoc, dependency policy, Python lint/types and
repository lints pass. Platform: Windows x86_64 MSVC, Rust 1.97.0, one nextest
worker. Log: target/validation/compact-physical-final-ci-20261006.log; SHA-256
9856f6d0dcacc648bc25a7b275a4f9f973bfe5b8708c7cde2e01e1792d1e17ea.

Fresh completion assessment has 97 total / 96 required rows: 21 implemented,
29 partial, 46 not implemented, one superseded and zero invalid/stale.
software_complete remains false; exit 1 is expected for the incomplete roadmap.
Assessment: target/validation/compact-physical-completion-status-20261006.json;
SHA-256 9ea8c6c1c0b1f4640b97bff7d4474494bf083dc7fe56f58da644a5f96a7ff20f.
The private final-candidate.json binds the committed tree, terminal CI,
assessment, canonical report and exact output/reference artifact hashes.

| Private artifact | SHA-256 |
| --- | --- |
| execution-plan.json | cd63c37270d6e62971f0cd213443df29629bb3e8ada0f2e0d12fabc8a7f49532 |
| configuration-short.json | 7d2fbf4bd2b789529e15b90342788c17edbeebe8149f3ae3e311c125c92bcbe5 |
| configuration-full.json | 340c8276ff555b10acbeb64302ce46b1dcbeffd5099e2ba28281203965f52555 |
| compact-short.json | f4757bdde47673b95731e3fae70695e488bfd003140d853feec0a34c540a01e3 |
| compact-full.json | ac307d7b57e6934be076c6a5c7573351ee7a6de4f5cea886e9075269f286c875 |
| lossless-plan.json | 27bb35b4989cada80702f48a40c092c272ed00521b8298c7322fef2302f4883d |
| lossless-result.json | b9b53495942873bb15b5c1560167faffc47401579e6d632dba0847b1b1eae9d1 |
| reference-plan.json | 0eb3931d0d7744815280427e177f9ed1edc20610783ec583d3ce68cedf04bb57 |
| reference-result.json | 6b979d897c51bcd5538cea85c4b3acf2efa2df4f007e8ac1334827dd9877b34c |
| seam-plan.json | 2d033d73bac9f4893b0de5fd78902c7ae845756025d44da0b75de13ae1510a28 |
| seam-result.json | cab06d96c76f8aeef8d27330098001bb5b9c86e72a508f272c0efeea51c4fb8d |
| repeat-binary-refusal.json | f2d1e25042bb0faf85d2442b27683e7a60606b7ffbe1e771a4dcdbc952fb224d |
| repeat-plan-v2.json | a29000576a7c4f28f1325cac4cc936f6acbb92a0ad178345e34bfb3f8dc8b86e |
| repeat-result-v2.json | 10a417c694f38c275e2d9841e8ab0162c32a536aeb497395d51a2b736c435dd2 |

Next inspect and bound selected-grid continuity across the observed phase seams,
then qualify the consumed path's prefix, packetization, gap/restart and station
order behavior. Preserve this negative readiness result and all frozen criteria.
Software completion remains false; SC-WN-01/SC-SP-01 remain partial.
