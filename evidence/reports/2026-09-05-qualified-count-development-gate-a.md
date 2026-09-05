# Qualified-count development comparison and Gate A review

Date: 2026-09-05. Campaign milestone 1. **Gate A: insufficient evidence.**
The development exporter/reference tooling passes its engineering checks and
both natural streams pass numerical comparison. Detector tuning remains blocked
by unresolved reset-transient behavior and incomplete integrated invariant
evidence for this count product. This is an ordinary development check under
[ADR-0081](../../decisions/0081-proportionate-development-and-bounded-task-completion.md),
not an EXP-0018 execution or C1 verdict. No frozen registration or old result
was changed.

## Scope and input identity

The consumed path is the existing Rust qualified-count product: exact admitted
vertical integers, native 100 Hz times, a causal second-order 0.5 Hz high-pass
followed by a second-order 20 Hz low-pass, zero initial state, and 150-sample
warmup. Units, sensitivity, response, metadata epochs, raw ownership and reset
lineage remain visible. Sensitivity is not applied; response removal,
resampling and orientation are absent. This does not establish physical motion.

Evidence class: **historical scientific replay without latency claims**, with
authored/component tests for engineering invariants. The comparison clock is
the retained sample timestamp. Processing uses the existing injected clock;
arrival latency, wall-clock performance and warning time are not evaluated.

Only the retained SCEDC development set was used. Its accepted source/terms
record is [ADR-0031](../../decisions/0031-ci-corpus-source-and-retrieval-budget.md),
terms ID `scedc-aws-direct-grant/2026-08-16`. The recorded receipt designates
GSC and PASC and days 2017-010, 011, 041, 046 and 073 as development. All 33
objects were rehashed and their sizes checked: 325,935,849 bytes, no discrepancy.
The exporter additionally verifies the consumed objects. No acquisition,
provider contact, protected access or redistribution occurred. Payloads,
sample-valued sidecars, plots, local paths and detailed review records remain
outside Git. The following are compact non-reconstructive evidence identities.

| Input | SHA-256 |
| --- | --- |
| Original configuration | `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd` |
| Development request | `32bb77231bdf3b685ab527d4671d48af178e77a96a2def03f42d273eaf878606` |
| Acquisition receipt | `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185` |
| Existing review criteria, used only as inspection configuration | `4e19722cc35819528d8bbb3b75d6a1514eda0a7bf19ed261d79c4c42012258a9` |

## Implementation and execution

The separate `event-rich-qualified-count-development-export` entry point checks
the request's development role, stations, locations, channels and UTC days
before decoding. It reuses existing qualification, planning, normalization,
assembly, health and count-filter code. Its three-file export has a distinct
development identity and an 80 MiB cap. A bounded first-header-per-profile
inventory is selected in configured object/record order before sample decoding.

`eew-qualified-count-development-evaluate` validates the input hashes and exact
development identities, reconstructs metadata, topology and SciPy output, and
fixes reference-based inspection selections before opening candidate values.
Python does not independently decode the natural waveform payload. Decoder
evidence remains the existing qualified-profile conformance/differential tests;
this run adds independent downstream reconstruction from admitted integers.
Results are capped at 1 MiB; diagnostics at 32 PNGs / 32 MiB per invocation.
Development plots explicitly identify Rust production and SciPy reference.

The main run keeps all original five 15-minute intervals. It qualifies 197,683
headers across six profiles and processes 2,134 selected records. The first
development result passed numerically but found no complete quiet/noisy windows:
the selector incorrectly required a zero-phase UTC grid. The corrected selector
keeps the UTC-minute bins and checks a complete 6,000-sample grid beginning at
the observed native phase. It still rejects missing samples, duplicates and
phase discontinuities. Original timestamps and thresholds are unchanged.
The main admitted/candidate files are byte-identical before and after this fix.

Two profiles occurred outside the original intervals. A supplemental development
configuration selects one 15-minute window around the first header occurrence
of each missing profile, starting one UTC minute before its containing minute:

| Window | UTC start | UTC end |
| --- | --- | --- |
| Supplemental day 041 | 2017-02-10 20:18:00 | 2017-02-10 20:33:00 |
| Supplemental day 046 | 2017-02-15 03:04:00 | 2017-02-15 03:19:00 |

These reuse the same approved channel-day objects and retain the original five
windows as separate evidence. Selection used header identity/time, not waveform
amplitude, residuals, candidate agreement or detector performance. The supplement
qualifies 80,015 headers from a subset of the original objects and processes 900
records; those header counts are not additional unique corpus exposure.

All attempts and label-only rerenders use fresh no-clobber outputs. Earlier
results remain immutable, including the initial incomplete selection. The last
rerenders were checked to preserve numerical comparisons, reference freeze,
record plan and selection exactly. ObsPy emitted its existing metadata warning
that the StationXML source string `CI` is not a valid URI; it did not reject the
metadata. No warning was suppressed.

## Numerical result

All four stream/run comparisons pass the existing numerical conditions and
sample floor, with no failed conditions or insufficient numerical reasons.
Every comparison has zero samplewise tolerance violations and best lag zero.
Coefficient maximum absolute error is 2.220446049250313e-16.

| Run / stream | Compared samples | Maximum absolute error, counts | Normalized RMSE |
| --- | ---: | ---: | ---: |
| Main / CI.GSC.--.HNZ | 424,006 | 3.5214497984270565e-10 | 4.605650424841095e-12 |
| Main / CI.PASC.00.HHZ | 391,709 | 2.8740032576024532e-9 | 2.964769368044777e-14 |
| Supplement / CI.GSC.--.HNZ | 168,600 | 2.942215360235423e-10 | 4.618458390539563e-12 |
| Supplement / CI.PASC.00.HHZ | 166,754 | 9.908376341627445e-10 | 2.539641813455325e-13 |

These are deterministic DSP agreement measurements, not event-performance
estimates or a false-alarm study. No confidence interval or accuracy claim is
inferred from the selected exposure. Runtime: CPython 3.14.7, NumPy 2.5.2,
SciPy 1.18.0, ObsPy 1.5.0; Windows x86_64 MSVC, Rust 1.97.0.

## Inspection and unresolved readiness

The corrected main selector finds 15 eligible quiet/noisy windows for GSC and
12 for PASC. Both low/high reference-RMS selections and all three catalog
contexts per stream are available. Catalogs supply context, not phase truth.
Across the main and supplemental development records, all six qualified
profiles are represented:

| Profile prefix | Main records | Supplemental records |
| --- | ---: | ---: |
| 21da2bd1 | 0 | 1 |
| 6b9114cf | 1,657 | 678 |
| 85bb6162 | 4 | 0 |
| 8e934d76 | 36 | 118 |
| 96224b7d | 0 | 1 |
| ebb13074 | 437 | 102 |

The final main review has 20 PNGs / 774,881 bytes; the supplement has 14 PNGs /
569,089 bytes. Codex inspected all 20 main images and the two rare-profile
supplement images. This is automated visual inspection, not independent human
review. No morphology or phase labels were assigned. Each machine result
honestly retains `required_selection_status=insufficient_evidence` for its
individual selection and `gate_a=pending_development_review`. Joint development
coverage does not satisfy the frozen EXP-0018 single-run/human-review contract.

The reset panels reveal a concern that a matching reference cannot resolve:
zero-state filtering of a large raw DC offset creates a transient. An authored
constant-input diagnosis in the same locked reference environment gives:

```python
import numpy as np
from scipy.signal import sosfilt
from eew_reference.gate_a_native_passband import _sections

y = sosfilt(_sections(), np.full(6000, -5000.0))
print(y[150], np.max(np.abs(y[150:])), np.max(np.abs(y[1000:])))
# 145.14082467013597 145.14082467013597 8.669065825387237e-07
```

At the first sample declared eligible by the current 150-sample warmup, a
constant signal still produces approximately +145 counts. This establishes a
reference step-response concern, not a measured natural false-pick rate. The
natural reset plots show the corresponding shape. Both implementations may
agree while the conditioning remains unsuitable for onset development. No
post-result acceptance threshold, longer warmup or alternative initialization
has been selected here.

Existing product tests cover exact counts, sensitivity/unit lineage, explicit
and profile/gap resets, unqualified input refusal, and failure rollback. Shared
assembly/filter tests cover additional behavior. An explicit integrated evidence
check is still needed for count-product packetization, station interleaving,
prefix and restart relationships; generic upstream tests alone are not a claim
that this composition has passed them.

**Disposition:** numerical equivalence passes; Gate A remains insufficient
evidence. C1/EXP-0018 remains not run. Detector selection, protected evaluation,
physical motion, latency, warning and operational qualification remain open.
This does not block independent ingestion or application engineering.

## Reproduction and retained artifacts

Commands used the existing compiled Rust example and the locked offline Python
environment. Private absolute paths are resolved from the retained execution
records; commands are shown with role placeholders to preserve that boundary:

```text
gate_a_coverage event-rich-qualified-count-development-export OBJECT_ROOT RECEIPT CONFIG CONFIG_SHA REQUEST REQUEST_SHA NEW_PRODUCTION
uv run --offline --locked --all-extras python -m eew_reference.qualified_count_development --production-directory PRODUCTION --manifest-sha256 MANIFEST_SHA --configuration CONFIG --receipt RECEIPT --development-request REQUEST --object-root OBJECT_ROOT --output NEW_RESULT --diagnostic-directory NEW_DIAGNOSTICS
```

The main evaluation additionally passes `--review-criteria CRITERIA` and
`--review-criteria-sha256 CRITERIA_SHA`. The supplement uses its two configured
intervals for non-catalog inspection without claiming new catalog contexts.

| Artifact | SHA-256 |
| --- | --- |
| Initial execution | `d9a4c5563fb1dd8f4b1d048926496d33350a5e7994c322643ab8fdca9eab6abd` |
| Initial result, retained unchanged | `b580c7e3e8f4082b8b0238a176eb6d15f1793ed0217b8d7954e9882877f9d19e` |
| Main production execution | `134e9dc87f97e58dc8d1aee5e7443fe7a142eb74236282271a6df9dc1d71ca08` |
| Main production manifest | `5db04fceff754deb421c001441999394c328950defeeb45656f026b7492716d4` |
| Main final result | `a1d0fba7a3929f90019df7355232b2f346f88514c03fed901b5c1829ebb11a7d` |
| Supplemental selection record | `614fdd824b3e8a2d792c04c602936729e068593a12681774c943238697feaf00` |
| Supplemental configuration | `94998ad0ec983fddcb407f00b21e81a13a2e32bb8a8fd63f96c3dfb972764e26` |
| Supplemental production execution | `37f9822aba0ed9bc270c355411c32f4761f5344b4e7dd426258452f86ad1ca2b` |
| Supplemental production manifest | `4692c1be31046991402bc0ce778942d672505d105a6c2baad9b9720335f2ee0b` |
| Supplemental final result | `b652905ff72ee844d6a267d9e4310632a3728f82e4c5d5c4aafd53fa20c22e42` |
| Detailed development review, 22 inspected artifact hashes | `4418fdd2c3e5986002bb3c97f45b087ccd1979224974c069112b93d240340604` |

Production execution records bind the executable, source base and changed-file
hashes. Final evaluation records bind the final Python modules. The natural run
base is `f5a7d551c2dd5023859afc00d82e81d92bd29cd6`. The completed source commit
is `494f05c841c0b0097120c4442028131322a80479`, tree
`65edbaa0da4fe19a41867d13386e9dbebf497fce`.

## Code validation and next action

The 31 focused authored tests pass, including development scope refusal,
independent-reference-before-candidate ordering, deterministic/no-clobber
exports, profile inventory, result cleanup, explicit plot identity, fractional
phase and broken-grid regressions, and existing frozen-path tests. Focused
Clippy, Python formatting/lint/type checks and diff checks pass.

`cargo xtask ci` passed on the completed source candidate: 1,774 Rust tests,
333 selected Python tests / 1 registered-schema test deselected, 23 immutable-v1
and 30 current-v2 libmseed cases, and 43,785 deterministic parser cases.
Formatting, strict Clippy, documentation, dependency policy, Python lint/type
checks, typos, actionlint and taplo passed. Local aggregate log SHA-256:
`1a760e8c3f8c9578a847aeb1201525546efd5cc5b43478b5161d2cdb7d93cae5`.

The completion assessment still reports 97 total / 96 required rows: 21
implemented, 25 partial, 50 not implemented, 1 superseded and zero invalid/stale.
Its incomplete exit status is expected. A concurrent `cargo xtask
completion-status` rebuild encountered the Windows lock on the already-running
aggregate's `xtask.exe`; invoking the existing binary completed the read-only
assessment. This did not affect the aggregate. No hosted-CI check, push or merge
was attempted.

Next bounded scientific action: diagnose cold-start/reset offset transients
with authored constant, offset-plus-onset and discontinuity cases; establish a
reviewable causal initialization/eligibility choice and its independent
reference before any changed natural rerun. Add the exact count-path
metamorphic invariants. Preserve the zero-state baseline and all frozen evidence;
do not tune detector thresholds or promote Gate A from numerical agreement alone.
