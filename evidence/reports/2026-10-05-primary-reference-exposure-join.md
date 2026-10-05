# Primary development reference/exposure join — 2026-10-05

## Result and interpretation

The offline development join now preserves hash-bound catalog/phase provenance,
exact source identity and integer UTC arrivals, and joins nominal provider
references to actual qualified-count frame and detector observations. Candidate
output /2 adds compact per-frame ranges for post-observe phase, characteristic
availability and noise updates. The /1 reader remains supported and explicitly
reports its unrecorded detector readiness. This is non-authoritative research
bookkeeping; Rust still owns conditioning and detector inference.

The first DJJ hour retains its previous 5 STA/LTA / 28 Baer-family candidates and
all previous frames, method configurations, ownership, bases and exposure totals.
Both catalog events have retrieved phase files, but neither contains an exact
CI.DJJ.--.HHZ reference. That absence is preserved; the interval is not noise.
The complete chronological 17:00–18:00 UTC block contains one retained exact
provider P reference. At its nominal point both methods are quiet, have an
available characteristic and retain DetectOnly health handling with no noise
update. No reference/candidate matching or success/failure classification occurs.

Across the two blocks the census plan contains **93 method-specific candidate
records, all unreviewed**. Actual reviewed count and sampling fraction are zero;
no responsible human or independent reviewer is recorded. The plan's future
categories are confirmed false, likely uncataloged seismic and unresolved.
These are planned review categories, not assigned labels or rate estimates.

Evidence class is historical scientific replay without latency qualification.
Source headers define sample times; provider references retain unknown timing
uncertainty. Local execution/retrieval UTC is unqualified. This adds no physical
clock truth, P/S picking, accuracy, false-pick rate, threshold selection, C1,
Gate B, protected evaluation or prospective claim. Gate A retains its
[declared count-development scope](2026-10-05-impulsive-source-development-admission.md).

## Scope, selection and exact timing

The original first-hour configuration is unchanged. The second interval is the
full 2017-03-14 17:00–18:00 UTC hour, chosen to exercise the already retained
DJJ reference. It is a development plumbing check, not representative random
exposure or a new untouched holdout. Both runs retain native input/profile and
health resets; there are no individual-event resets or added continuity tolerance.
The first-hour repeat adds instrumentation, not another independent exposure hour.

The catalog origin inventory includes the preceding 600 seconds. This bounded
margin is explicit and does not establish complete arrivals or complete catalog
truth. Five phase files are bound before opening the new candidate output:
37828232, 37828240, 37829072, 37829080 and 37829088. All five searched catalog
events have a bound phase file. Only 37829088 has the exact DJJ vertical source;
other locations/components/stations are not substituted.

Parsing follows [SCEDC cloud layout](https://scedc.caltech.edu/data/cloud.html)
and the [STP manual, sections 4.5 and 6.9](https://scedc.caltech.edu/data/stp/STP_Manual_v1.01.pdf).
The reader accepts current separate-type and legacy combined-type event headers.
It retains original rows/line numbers, detailed phase, onset, polarity, quality,
geometry, decimal offset, and both phase-header and catalog origins. Arrival is
the phase file's own origin plus its decimal offset, with exact nanoseconds;
nonzero sub-nanosecond digits are refused rather than rounded. Catalog revisions
or precision differences do not rebase phase arrivals. Provider quality is not
converted to seconds or a calibrated probability; analyst/mode and timing
uncertainty remain unknown.

For 37829088, phase origin 17:16:45.720 plus offset 0.968 gives
**17:16:46.688 UTC**. Its exact source is CI.DJJ.--.HHZ, detailed phase P,
onset i, polarity d., quality 1.0. The nominal point lies in recorded sample
interval [1489511806678394000, 1489511806688394000) ns, frame 1250, sample index
67, state epoch 66. This is a half-open native interval join; the label is not
snapped to its start or supplied as exact pick truth. Readiness describes the
post-observe state at that interval's start, not all possible reference uncertainty.

## Recorded exposure and readiness

An integer-index census checks every observation range partitions exactly the
offered samples, unavailable-characteristic and noise-update ranges remain
subsets, requested counts match method totals, reference intervals contain their
nominal points, and every candidate remains unreviewed/unmatched. Each block has
360,000 distinct requested timestamps with zero duplicates. No gaps are filled.

| Requested population | First hour | 17:00 hour |
| --- | ---: | ---: |
| Recorded frames, including boundary padding | 4,414 | 4,460 |
| Unique requested native timestamps | 360,000 | 360,000 |
| DSP warmup excluded | 51,150 | 32,250 |
| Health excluded after validity | 1,082 | 1,396 |
| Offered to each detector | 307,768 | 326,354 |
| Detector noise warmup / characteristic unavailable | 188,794 | 124,600 |
| Offered past detector warmup | 118,974 | 201,754 |
| Detector resets including initial state | 357 | 231 |
| STA/LTA candidates inside block | 5 | 6 |
| Baer-family candidates inside block | 28 | 54 |

Counts are actual recorded populations, not effective independent exposure or
false-pick denominators. Both unselected configurations remain unchanged from the
[original candidate pilot](2026-10-05-continuous-candidate-development-pilot.md).
The additional hour retains 343 offered padding samples separately; its 32,400
whole-record DSP warmup samples include 150 outside the requested interval.

## Retrieval and immutable identities

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/primary-reference-exposure-development-20261005.
All provider payloads/results stay outside Git under
scedc-aws-direct-grant/2026-08-16, development only, without redistribution.

One bounded metadata GET retrieves previously missing 37828232.phase, 2,708 bytes.
The plan predates contact: one request, 262,144-byte cap, 20-second deadline,
concurrency one, zero retries, redirects refused, default CA/hostname verification.
HTTP 200, zero failed/skipped objects; ETag and Last-Modified are retained.
No waveform acquisition or live-provider activation occurred. The other four
phases reuse their original flat/object/search receipts and content identities.
The join validates exact provider key/URL, event identity, retrieval status,
terms, split, hashes and the pilot's original catalog acquisition receipt.

The five original waveform/StationXML/catalog objects total 45,396,095 bytes;
hashes are verified before and after execution, as is the immutable original
pilot-v2 result. New outputs use fresh directories/files and 16-MiB caps;
Rust subprocess deadlines are 300 seconds. No frozen results are rewritten.

| Artifact under private root | SHA-256 |
| --- | --- |
| phase-acquisition-plan.json | 1bfcc491d04b5940fa9820bfdd2df0b24d5e514b298dcc29b0729ba20728ffd3 |
| phase-acquisition-receipt.json | 00a15e908012a4d3395afcb1697b774f465678581b98fbe9a64ccc5ab9713528 |
| 37828232.phase | 0497bd3b9788b11f3c61c60ddd054ca3371e1ee2f97f18c8bd5ec22b66a15f34 |
| phase-bindings.json | bd6c0b82fdcb66fd5377076965fa2e3ea6968cc9c7ce164dc266be40fc0a783f |
| configuration-hour17.json | 2d099b4941e937929d83c6c74c36654bea87c332030997b065802952d79c914a |
| execution-plan.json | c55cfd1f913695c614bec1563d0e562146083b6d46edd031f1b911f621e655db |
| first-hour-readiness-v1/result.json | 00f03a94d66024f7451b19733fb58a8131969c620952d6cd08bdc82252cdea2e |
| first-hour-readiness-v1-join.json | f6fe3bc06537b91874522fb04464e3c4b50957c31d3134a42f13b4617f4e18fb |
| hour17-readiness-v1/result.json | 97e266b52e9e4ceb555ef5070a917cfd1e8c350eddb3b0e43423e1f63d6ed08e |
| hour17-readiness-v1-join.json | 642d6a669f18d286257803596ae2061b5b5402fbb4baa3cda31d7d4e04884649 |
| execution-result.json | 30e40f3b953f79f2928e6b8072b4c2c6225e925365ae0d17a25c8cf6565a943c |
| readiness-reconciliation.json | 55c22471f1c9108f3c008e0d42ccb8d67d78e603d2a4d376ff71b8316d7404d1 |

The execution plan owns executable/source/script hashes, five raw object paths,
previous-result identity and the staged source tree. Bindings own the five phase
hashes and original receipt paths/hashes. Per-run execution records retain exact
argv, exit status, monotonic elapsed time and stdout/stderr. The first private
census attempt used the wrong existing counter field name and failed before
writing output; the logged engineering correction only fixes that lookup.

## Checks and remaining work

Tested/committed tree: 01d7084dba435b6762fa3e0333f6c40b291c3de0; source commit
c651a5408b411faeb6c68bca383ebea20c46d539, parent commit
153ac447c8a913a170f3b5b2a611e2ab4e873097. The full `cargo xtask ci` passes:
1,844 Rust tests, 357 selected locked Python tests / one registered-schema test
deselected, 23 immutable-v1 / 30 current-v2 libmseed cases and 43,785 deterministic
parser cases. Platform: Windows x86_64 MSVC, Rust 1.97.0, one test worker.
Formatting, strict Clippy, doctests/Rustdoc, dependency policy, Python lint/types,
typos, actionlint and taplo pass. The aggregate log is
target/validation/phase-exposure-final-ci-20261005.log, SHA-256
65520cfb636e6f4be32eef0f691117568ec85d23b07368928cf981254f75252a.

Focused checks pass: four Rust example regressions, the end-to-end Python
readiness partition regression and 19 authored reference-join cases. Cases cover
exact offset/UTC arithmetic, legacy headers, rollover, sub-nanosecond/invalid
times, distinct origins, DSP/health/detector warmup, missing/overlapping exposure,
old schema readiness, source contradiction, private hashes/splits, nested retained
HTTP receipts and failed status refusal. Rust formatting/strict Clippy and Python
lint/types pass. Natural first-hour instrumentation comparison and both complete
range/exposure censuses pass.

Completion assessment retains 21 implemented / 26 partial / 49 not implemented /
one superseded row, zero invalid/stale rows and software_complete=false. Its exit
status 1 is the expected incomplete-roadmap verdict, not a failed increment.

SC-SP-01 remains partial. Before tuning, record provisional warning-budget
constraints, timing/matching and duplicate policies appropriate to the intended
development evaluation, expand continuous/reference exposure within permitted
scope, and obtain actual candidate review with its sampling fraction and
uncertainty. Picking needs its own consumed-path qualification. Independent
review, Gate B and frozen criteria still precede protected comparison/selection.
The broader software-completion campaign remains active; these dependencies do
not block independent event/lifecycle/retention engineering.
