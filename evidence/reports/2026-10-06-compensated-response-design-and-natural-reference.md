# Compensated response design and retained natural reference — 2026-10-06

## Result and scope

Pass for this engineering numerical boundary: explicit correction /5 with
equalizer /3 passes the already declared 1e-8 absolute FIR coefficient criterion
on six retained GSC/PASC and three retained odd-root DJJ metadata designs. Independent corrected,
resampled and canonical component checks pass with the original tolerances.
The released /4 control is byte-identical to its earlier 26,422,464-byte result.
SC-WN-01 remains partial; full physical/vector Gate A is **insufficient evidence**.

The change is [ADR-0091](../../decisions/0091-versioned-compensated-response-design.md).
Existing constructors and all earlier arithmetic/export generations remain
selectable. /5 is an explicit experimental development profile. Target, delay,
candidate order, tap/ridge registry, pivot, transfer, startup, state and resource
limits are unchanged. There is no detector selection, waveform fitting, human
labelling, protected access, acquisition, network contact or operational activation.

Private artifact root:
`C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/fir-reference-diagnosis-development-20261006`.
The [earlier multi-station report](2026-10-06-complete-anchor-bounded-recovery-and-multistation.md)
owns acquisition rights, input hashes, rejected first-boundary timing and prior
negative reference attempts. This increment reuses those exposed development
objects under `scedc-aws-direct-grant/2026-08-16` without altering them.

## Arithmetic diagnosis

`diagnose-fit.py` is metadata-only. Independent analog/digital response and
bilinear roots produce the same real ridge least-squares problem on the original
4,097-point grid. The diagnostic compares normal LU, normal Cholesky, augmented
QR, augmented SVD and independently summed Toeplitz/Cholesky systems. It also
uses declared SOS coefficients as a separate input to isolate root reconstruction.

GSC's regularized condition number is 46,688,544. Normal accumulation order
changes coefficients by several e-9; the released coefficients differ from
augmented SVD by 2.88444e-8. Root/SOS reconstruction differs by at most 3.68e-13
in complex response and does not explain the gap. Compensated independent sums
agree with stable SVD to 2.06e-9 using rebuilt roots and 6.35e-10 using declared
SOS inputs. PASC's three regularized systems have condition numbers about
1.21–1.26e7 and already fit within the existing coefficient criterion.

This supports the inference that sequential normal-system accumulation is the
material error source on this retained case. Rust /3 adds only per-entry
compensation; its unchanged Cholesky solver agrees with independent augmented
QR within 4.962e-10 on every GSC component and 4.395e-10 on every PASC component.
QR/SVD disagreement in the new checker is at most 2.695e-13. All six retain
33 taps: GSC ridge 2^-24, PASC ridge 2^-22. No coefficient criterion was widened,
root changed, target moved, candidate added or parameter tuned after inspection.

## Natural checks and compatibility

The exact original two-minute midnight context retains 168 admitted records,
245 frames and all six reported-phase barriers. Outputs include whole-record
padding and are not a substitute for the original 15-minute exposure/floor.
Both process runs finish with exit 0 under the declared 300-second deadline:
/5 in 112.588 seconds; /4 control in 108.248 seconds. These are local replay
durations, not measured EEW latency or a qualified performance comparison.

ObsPy independently decodes 71,277 raw/scalar samples with exact values, sample
times, sensitivity and units. The checker compares 71,227 corrected values,
35,350 resampled values and 34,800 canonical scalars. All differences satisfy
1e-12 absolute plus 1e-9 relative, with zero violations or lag adjustment:

| Component boundary | Maximum absolute difference |
| --- | ---: |
| Corrected | 1.0280040707577598e-12 |
| Resampled | 1.1102230246251565e-16 |
| Canonical orientation | 1.0408340855860843e-17 |

The corrected check applies independently reconstructed SOS and augmented-QR
FIR coefficients to the exact scalar stream, with station-local state and resets.
Resampling consumes the actual Rust corrected arrays and checks SciPy filtering
and decimation independently. Orientation consumes actual resampled arrays and
independently reads ObsPy directions before NumPy solve. These are separate
consumed-component checks; downstream rows do not establish independent end-to-end
waveform truth. Every array, unit, time and availability check remains explicit.
Ten resampling `record_span_off_input_grid` states remain visible.

All six independent transfer checks pass the original amplitude, delay and
response-engine criteria. Maximum transfer magnitude error is 0.000489039,
maximum RMS error 0.000063972, mean delay error below 0.87 microseconds and
maximum delay spread 102.43 microseconds. Source clock accuracy is unknown.
Evidence class is historical scientific replay with source-header sample times
and synthetic processing/record-end availability, with no observed-arrival or
qualified UTC latency claim.

The /4 control's entire artifact hash matches its earlier control, including
clocks. The structured compatibility checker additionally compares 1,196,092
f64 fields by bits, exact raw records/metadata and every old /4 frame field;
its documented frame comparison excludes only the previously declared eight
injected clock fields. /5 preserves component windows, slices, units, source and
output times, masks, presence and unavailable reasons while its coefficients,
values and corresponding lineage hashes change explicitly.

## Reproduction and checks

New immutable plans/scripts/results retain exact source/input/configuration
hashes. The binary is copied outside Git before bounded local execution. The
execution plan's parent is f9ce6f1340f47bea2fbdc3404a6dae2c21d8cb1b and pins the
current changed source files. Source/input checks pass before and after both runs.
`prepare-reference.py` creates a fresh checker while retaining the earlier failed
checker and plans. Its changes select the new identities and the same ridge
problem through independent augmented QR/SVD; every tolerance remains fixed.

Four focused Rust cases pass under the configured CI profile: summation
cancellation regression, all three existing authored root families against
augmented QR, odd-root streaming/reset/design reuse, and /5 bounded export
lineage/claim limits. Their durations are 0.023/5.096/1.750/22.658 seconds.
The offline-reader tests pass all 11 cases, including generations /1–/5.
The authored public QR fixture has no provider data or waveform fitting and
preserves previous frozen fixtures. Full aggregate/final candidate binding is
recorded after terminal completion below.

The first full aggregate passed 1,950 Rust tests, doctests, differential/parser
checks, Rustdoc and dependency policy, then failed Ruff's format check on mixed
line endings in the two edited Python files. Preserve
`target/validation/compensated-response-final-ci-20261006.log` as a failed run.
Ruff fixes only line endings; exact pre-format bytes are reconstructed, checked
against both original execution-plan hashes and retained privately. Normalized
text is identical. The export test also now asserts the independently declared
/5 profile/identity, rather than deriving its expectation through the helper
under test; its focused CI repeat passes in 22.039 seconds. Exact reconstruction
matches the earlier example-source hash and confirms an unchanged production
prefix. `formatting-and-test-binding-v2.json` SHA-256
6013eceda6d0942ee9f9c4353d37bd631589b7a142876978fc4deec960ee39d6
owns these narrow post-replay differences. Scientific plans/results remain
immutable. The new final aggregate uses a fresh v2 log.

| Private artifact | SHA-256 |
| --- | --- |
| diagnosis-plan.json | f8c1884a57fbe353fcfaad34621f0a71d077d4193835f955058ef26757d4b66a |
| diagnosis-result.json | e6de53a078381e1935d98e4edd44b3841887c2253df1af13b7991056bafc966c |
| compensated-execution-plan.json | c52aa2c2e49a31bccff47a2bff6abcea5caf53ad92531328f4e4d04625f13ca0 |
| compensated-v5.json | fa9c3121d829088e0b013c442f801455761e6afb6584784dfae5d4e5f4503592 |
| legacy-v4-control.json | 5fc0494c9faba823103ec7900ca9edfed1f56c5cb195c3a974a1a6b18e74c8d7 |
| filter-reference-plan-v5.json | d3dc4a3356313990f2b5fca91dd243a7695a2c0178a55f1b15cab76be18a61c4 |
| filter-reference-result-v5.json | 8a89e5139d1e0c55384228f8105b6202df5145d9ee69b769f53c41c953da2a58 |
| compatibility-plan.json | d0fa2277917bd8ec0977d8df0b67e189fd39b4a0b835ffa9988df5ac1ce941b3 |
| compatibility-result.json | 8a2c93cb978e238b117fd7a23c7f7a7bb3cc0e02d1a9dcc339122f7d8f871b42 |

## Retained odd-root DJJ path

The companion private root is
`C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/compensated-djj-development-20261006`.
It reuses exactly the original 2017-03-14 17:08–17:23 UTC block, source objects,
request, receipt, phases, guards and 30,000 floor from the
[admitted-continuity result](2026-10-06-precision-continuity-development-readiness.md).
Only explicit numerical generation changes. The bounded replay exits 0 in
94.352 seconds and produces 100,881,120 bytes, within the unchanged 128 MiB cap.
Source/input hashes remain pinned and unchanged. No latency claim follows.

All three 0.03 Hz anchor / 2-zero / 5-pole designs retain 33 taps and ridge
2^-24. The independent QR coefficient difference is 1.278763e-9, below 1e-8;
QR/SVD disagreement is 3.770e-13. Independent response/transfer criteria pass:
maximum magnitude error 0.000393901, RMS 0.000052098, mean delay error below
0.991 microseconds and delay spread 115.30 microseconds. Rational reconstruction
differs by 7.644e-11 and satisfies its fixed combined absolute/relative criterion.

The checker independently verifies 271,256 raw/scalar samples and compares
271,210 corrected, 135,500 resampled and 135,300 canonical values across
712 records / 906 frames. The maximum respective array differences are
5.807793211198148e-15, 2.710505431213761e-20 and 4.235164736271502e-21;
all original 1e-12 absolute plus 1e-9 relative criteria pass. The same component
independence limits described above apply. Five partial-boundary
`record_span_off_input_grid` states remain visible.

The independent counter reuses the existing /4 admitted-precision continuity
rule, rather than the earlier exact-reported-time /3 rule. It recomputes one
segment, 43,468 valid vectors, 9,018 edge exclusions and 34,450 remaining samples,
matching Rust and passing the unchanged 30,000 floor. This is the original
guard formula on the original interval; no short-context or floor substitution.
`check-masks.py` verifies all 906 old/new component windows and slices, exact
raw records/metadata, source/output times, units, masks and unavailable reasons
with 295,563 f64 comparisons by bits and no clock exclusions. Derived /5 values
and their hashes change explicitly. Previous immutable /4 results remain intact.

| Companion artifact | SHA-256 |
| --- | --- |
| execution-plan.json | 659822f9f85c3a12c0c9e2d3dcf11dadfbe870e0f63a646d0ef24632bcfdfce0 |
| execution-result.json | ab9a9f2f51096bb0e5249254309afe16eaea2c27b317c1b01fb05484fcd9a86d |
| djj-v5.json | a943dde07b90ebf262c0286848983d417d6b41c1330d12da382abd843a0a834a |
| reference-plan.json | 5a4c802fa4fcd48dd4b8cd8e8510ebeac0630a84337926c8c511f9e561e0f033 |
| reference-result.json | f2cbd87e7caf77c2bc6ad72d9eb031e1ceb4f15a05732e7bf6dbc6cd531f999f |
| mask-plan.json | 87d54a6751f18296e20cdb767e6dd5e151110c61d8197f43aed76a1239001e73 |
| mask-result.json | 97d69d952b38eb64f0abad85776e4664cf7088da9efc7b2f24f3582405c138a2 |

## Final candidate and aggregate

Source commit: `9fe7b60f4d19ce9d1cf076d40eb85455374bb932`.
Tested/committed tree: `ee79eb4116e803690fc37893e96d0b46d212f860`.
The public source worktree is clean. The final binding verifies exact original
source/input hashes, with only the proven Python newline and example-test
differences described above. Rust production and scientific inputs are unchanged
from the replay candidate. Final binding:
`fir-reference-diagnosis-development-20261006/final-candidate.json`, SHA-256
5673421c930a70209242b350ad456099ecd472345b94fc9bc59f455f3dc18a68.

`cargo xtask ci` exits 0 on this candidate, Windows x86_64 MSVC / Rust 1.97.0,
one test worker. All 1,950 nextest cases pass in 437.786 seconds, one doctest
passes, and 386 selected locked Python tests pass / one registered-schema case
is deselected (180.83 seconds). The aggregate also passes strict formatting,
Clippy, Rustdoc, dependency policy, 23 immutable-v1 and 30 current-v2 libmseed
3.5.4 cases, 43,785 deterministic parser cases, Python formatting/lint/types,
typos, actionlint and taplo. The configured main nextest command omits examples;
the /5 exporter is separately verified by the focused CI runs above.
Final log: `target/validation/compensated-response-final-ci-v2-20261006.log`,
SHA-256 4a7c1fc739d16f7b61cacb2f25c93709c060fd593efd52088ecf72a2511cc543.
The failed first aggregate remains distinct and is not counted as a pass.

Fresh `cargo xtask completion-status --json` exits 1 as expected: 97 total /
96 required, 21 implemented / 29 partial / 46 not implemented / one superseded,
zero invalid/stale, software complete false and operationally qualified false.
Result: `target/validation/compensated-response-completion-status-20261006.json`,
SHA-256 9ea8c6c1c0b1f4640b97bff7d4474494bf083dc7fe56f58da644a5f96a7ff20f.
Its bytes match the prior assessment because capability states/counts did not
change; this is a fresh command, not inherited terminal evidence.
The full 96-criterion campaign remains active.

## Remaining work

Complete required natural slices before any full physical/vector Gate A promotion.
Next check the retained PASC emergent provider context (event 37828544,
2017-03-14 05:01–05:16 UTC) under /5. The earlier count-scope audit owns the
uncertain onset-e provenance and known reset/warmup exclusion; retain both and
infer no new morphology or phase labels. Quiet/noisy and other required slices
remain an explicit coverage audit before promotion.
The two-minute check does not independently recompute the readiness/exposure
floor. It supplies no human/blinded review, scientific picking/accuracy,
protected evaluation, warning capability, prospective operation or external
deployment clearance. SC-WN-01/SC-SP-01 remain partial; all campaign criteria
and experimental protective-action defaults remain unchanged.
