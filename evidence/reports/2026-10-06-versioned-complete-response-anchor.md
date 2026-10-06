# Versioned complete-response sensitivity anchor — 2026-10-06

## Defect, decision and implementation

The [physical export diagnostic](2026-10-06-physical-detector-input-development-export.md)
retained zero corrected/resampled/canonical values on DJJ. Its exact metadata
declares sensitivity at 0.03 Hz and two origin zeros / five stable poles. The
released corrector requires an in-band anchor and lacks this odd-root family.
Changing the processing band or deleting a pole would change the objective or
source response. [ADR-0090](../../decisions/0090-versioned-complete-response-sensitivity-anchor.md)
instead selects an explicit versioned treatment with the previous limits intact.

FDSN defines InstrumentSensitivity as complete-system scalar sensitivity and
Frequency as the frequency at which its value is valid. The distinction between
that calibration point and this software's processing band is our design
inference. [FDSN StationXML reference](https://docs.fdsn.org/projects/stationxml/en/latest/reference.html)
was checked on 2026-10-06. The initializer uses the standard Tustin substitution
without prewarping, consistent with [SciPy bilinear_zpk](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.bilinear_zpk.html).
Only public documentation was retrieved; no provider waveform/metadata contact occurred.

New explicit CompleteAnchorV4 uses causal-sensitivity-anchored-pz-correction/4
and bounded-rational-fir-full-response-correction/2. It permits finite positive
sub-Nyquist anchors outside the target band and adds only the 2/5 bounded family
to the existing 0/4, 2/4 and 4/6 families. The complete admitted response is
normalized at the exact sensitivity anchor; the initializer matches the target's
actual attenuated magnitude there. It does not force unity gain outside the band.

For odd roots, form the complete proper inverse/target polynomial before pairing.
Cancel canonical origin zeros only against target +1 zeros and degree-fill poles
only against target -1 zeros. The single real sensor root pairs with a remaining
real target root. Original roots are validated before mapping; no dummy root,
reflection, dropped pole, approximate cancellation or provider coefficient table
is introduced. Four SOS sections suffice for the observed 2/5 case, inside the
existing five-section cap. Design has no waveform or provider-specific inputs.

The fourth-order bounded target, seven-sample delay, grids, candidate registry,
gain/L1, amplitude/phase, resolution, transient, 30-second startup, resource and
zero-lookahead limits remain unchanged. Narrow 2/2 retains its separate existing
target and digital-chain checks. Unsupported candidates remain unavailable.
Method/schema identities and bases expose the selected generation. Existing
constructors and pipeline configuration default to LegacyV3; its newly optional
profile field is omitted from legacy serialization. Physical development
configuration/runner/result /2 selects v4; /1 retains old semantics and bytes.
No default runtime activation, threshold tuning, registered trial or promotion occurs.

## Checks and natural reference

All 24 correction tests pass, including existing frozen references and two new
v4 regressions. The authored 2/5 fixture admits 0.03 Hz only under v4; legacy
anchor/cardinality refusals remain. Invalid anchors, right-half-plane roots and
nonconjugate pairs are refused. Both generations exercise continuous versus
split filtering, exact design reuse, a visible gap reset and warmup. The updated
exporter test passes for /1 and /2, including identity, lineage, claim limits,
registered/count scope exclusion, protected-role refusal and no-clobber behavior.
These tests are synthetic/component evidence.

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/complete-anchor-development-20261006.
The same original SCEDC development objects, receipt, request, phase and
2017-03-14 17:08–17:10 UTC block are reused. Source terms remain
scedc-aws-direct-grant/2026-08-16; no acquisition, protected access, human labels
or redistribution occurs. Plans precede executions, pin source/input/script/
binary/configuration hashes, use serial 300-second process deadlines and the
unchanged 128 MiB export limit. Eleven source files and eight original planned
inputs retain their hashes afterward. Earlier negative results remain unchanged.

Both final runs exit 0. Legacy output is byte-identical to the prior 22,985,714-byte
artifact. V4 output is 52,756,026 bytes and byte-identical across two runs. It
retains 96 records / three epochs / 37,231 original raw and scalar samples, 125
frames including whole-record padding, all 373 corrected channel rows, 369
resampled rows and 122 canonical frames. Four partial-boundary resampling rows
retain record_span_off_input_grid refusal; three frames have no canonical values.
No zero fill or unavailable-value fallback is applied.

ObsPy 1.5.0 independently decodes every raw record, timestamp, rate and scalar
sensitivity value. NumPy/SciPy 1.18.0 independently reconstruct the proper
bilinear root set and target, solve the same declared ridge system, apply causal
SOS/FIR filtering with exported reset boundaries, reconstruct the Hamming
decimator and solve orientation from independently read azimuth/dip metadata.
All 37,097 corrected, 18,450 resampled and 18,300 canonical scalar values meet
the predeclared 1e-12 absolute plus 1e-9 relative numerical tolerance. Maximum
absolute differences are 9.695822246344682e-15, 5.082197683525802e-21 and
1.0587911840678754e-21 respectively. These are component comparison values,
not exposure, seismic pick errors or operational latency measurements.

The maximum independent residual FIR coefficient difference is
7.71345662342604e-9, within the predeclared 1e-8 tolerance used by existing
cross-runtime coefficient checks. Each component selects 33 taps and ridge
2^-24. Direct response and ObsPy evalresp agree after the existing explicit
timestamp-correction convention is reconciled: maximum relative magnitude
difference 3.1086244689504383e-15 and sampled delay spread
3.3560714917125625e-13 seconds. The independently evaluated complete corrected
transfer has maximum magnitude error 0.0003939004083568509, RMS error
0.00005209761987191399, mean delay 0.06999900936848423 seconds and delay spread
0.00011529952453018244 seconds. All satisfy the unchanged bounded limits.
Extrema are sampled dense-grid estimates, not exact continuous extrema.

The first reference queried exactly at an epoch boundary; ObsPy warned of
multiple matches. That result is retained but is not valid exact-epoch evidence.
A logged engineering repeat uses actual source timestamps strictly inside the
admitted half-open epoch and refuses ambiguous matches, with all numerical and
transfer criteria unchanged. The final repeat also independently derives
orientation rather than using the exported inverse matrix as an oracle.
Only the existing invalid network-URI warning for CI remains. Raw samples,
metadata, production output and original reference attempts remain intact.

There are 119 fully-inside available frames and an upper bound of 4,468 valid
vectors after startup. The unchanged edge rule excludes all of them; the
30,000-sample readiness floor is not met. No full physical/vector Gate A pass,
detector/picker accuracy, threshold selection, warning or public-use claim follows.
Counts Gate A retains its previous /3 scope; C1 is not run and Gate B is not assessed.
Human/adjudicated review of the existing 93 candidates remains absent.

Evidence class: historical natural-record/component reference checking. Source
sample times come from retained headers. Archive processing clocks and record-end
availability are synthetic; source-clock accuracy, observed transport arrivals,
trusted UTC latency and warning opportunity remain unqualified. The 28.593 ms
known instrument residual and 320 ms resampling delay are filter lineage, not
measured EEW latency. No source association or protective action is enabled.

| Private artifact | SHA-256 |
| --- | --- |
| execution-plan-final.json | c4493c8726ae5becc73c261f1acb0f796f592260f733138cdaf80986baa49c31 |
| execution-final.json | b83bdcb8055d2ca1cbd2fdf7de0e290a5529f84ff4f0a81384005d5a2e25d63e |
| configuration-v2-final.json | 929c924ab53e1dcfa7d1def5256f5b35cbdc0a1943f517b6e7d2c5f5aa456a81 |
| legacy-production-final.json | e83c51f586140cd3eb2abd6fd453154846acb3724d8c22a4e632fcf8f9ce9dce |
| v4-production-final.json | c031b4c3b75bbf0971500cc6c00b831c5a712c6017b203ad483c21acd1debf17 |
| reference-plan.json | 2b2231a6969c035b0a65d1922b6c892024f22a39a5a3246a15e903f8a1f5a1df |
| reference-result.json | a2121b985327195b7b36811ca3ffe7aea8d0bd6fe3b0350351e841e1c622e1cb |
| reference-plan-v2.json | 419620218837fd4d0da4c6366bc2f44471a155407d68999d813f616b253a9c64 |
| reference-result-v2.json | 5c122eac7b8e97eed917cba452a83d758d3ef8ccfe1a8bdba63901b014016243 |
| reference-plan-final.json | 8a5b2420e050eed38d5297962bb1d37824beee8da2f2f7c024650625dad5a983 |
| reference-result-final.json | 9eb836633f8087605da2034ecd9dd8444ffcce35cf0747f45e351a034af74acc |

## Integrated candidate and next dependency

Parent source: f2c27f404fca9526b1c05b033bfca5dfe475be27.
Candidate tree: 5d3f822c0b9751876006379c1dc34aa63c1a68ac.
Committed source: a9278c5fdbea272368c22acbe4f828a23c798e39.
Source worktree is clean; no push or merge occurred.

Final cargo xtask ci exits 0: 1,935 nextest tests, one doctest, 375 selected locked
Python tests / one schema-dependent test deselected, 23 immutable-v1 / 30 current-v2
libmseed 3.5.4 cases and 43,785 deterministic parser cases. Formatting, strict
Clippy/Rustdoc, dependency policy and repository lints pass. Platform is Windows
x86_64 MSVC, Rust 1.97.0, one nextest worker. The 24 focused correction tests pass;
the focused exporter test exercises both generations and their scope/claim controls.
Log: target/validation/complete-anchor-final-ci-20261006.log; SHA-256
fd6698f492464be3f1fccfedf30633fc53453ce531663445ba36175203cc3dba.

Completion assessment: target/validation/complete-anchor-completion-status-20261006.json;
exit 1 is the expected incomplete-roadmap result. Counts remain 21 implemented /
29 partial / 46 not implemented / 1 superseded, 97 total / 96 required, zero
invalid/stale rows and software_complete=false. The campaign remains active.

Private final-candidate.json SHA-256:
8097ede76f29ce6a481ef3a0a661b3871fad17b93ec7238e5b6997d200581113.
It inventories immutable attempts, marks the ambiguous reference superseded,
and binds the final source tree, terminal CI, assessment and exact-epoch result.
Eleven source files, eight inputs, eleven table hashes and 186 local document
links pass checks; STATUS remains 148 lines.

SC-WN-01 stays partial. Next make the exact export compact enough to retain the
original fifteen-minute development block under the same bound, then check
continuous validity, gaps/restarts and the unchanged readiness/edge criteria.
Do not substitute shorter exposure or weaker criteria for consumed-path qualification.
