# Primary development proximity and provisional warning budget — 2026-10-05–06

## Identity, scope and workload

The first development proximity census uses the two existing DJJ chronological
joins, with both unchanged unselected detector configurations. The
[reference/exposure report](2026-10-05-primary-reference-exposure-join.md) owns
waveform/profile, phase/catalog, rights, sample populations and readiness evidence.
This increment adds a bounded non-authoritative Python proximity reader, not a
picker or selected detector. Rust scientific inference and all old bytes/results
remain unchanged. Gate A keeps its existing scope; C1 is not run and Gate B is
not assessed. No protected data or new waveform/phase acquisition occurs.

Evidence is historical scientific replay bookkeeping plus authored component
tests. Native 100 Hz vertical counts use explicit core/station /3 and first-sample
constant prehistory. The exposed development blocks are not an untouched holdout.
Sample times come from retained source headers; phase times use their own exact
provider origin/offset. Reference uncertainty and host UTC quality remain unknown.
No observed arrival/publication/render clocks establish EEW latency.

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/candidate-proximity-development-20261005.
Terms remain scedc-aws-direct-grant/2026-08-16, development only, without public
redistribution. Windows local execution uses the existing locked Python 3.14.7
environment, serial subprocesses, a 30-second deadline and 16-MiB result caps.
No model, physical calibration, GPU or resource-performance gate is evaluated.

## Criteria recorded before execution

`criteria.json` is retained before opening the joins for proximity evaluation.
It is a provisional development configuration, not a protected registration.
Its SHA-256 is
27be14ec8eb2a1da86f5188a621c3f23ab39ce837e43b15bb56e74949d226c03.

- Exact stream identity and detailed phase P only; other phases/components are
  retained with explicit exclusion, without phase-family substitution.
- An admitted nominal reference needs recorded offered state and an available
  characteristic for that method. DetectOnly remains visible. This is nominal
  point admission, not availability over unknown reference uncertainty.
- Candidate first crossing lies in the inclusive interval from one second before
  through five seconds after the nominal reference. The entire window must lie
  inside the requested half-open block. These development inspection bounds are
  assumptions, not calibrated label uncertainty or accepted pick errors.
- Sort references by nominal time/identity and candidates by crossing/ordinal;
  assign the first remaining compatible candidate to each chronological reference,
  separately for each method. Each reference/candidate is used at most once.
  Keep all extra compatible and unmatched candidates, still unreviewed.
- Preserve first-crossing and latest-sample/emission times separately. Record
  confirmation wait and whether it exceeds the one-second provisional allowance.
  This wait is only one observation component, not total detector/EEW latency.
- Retain the existing 93-record census review plan: confirmed false, likely
  uncataloged seismic and unresolved are future adjudication categories. Actual
  reviewed count/fraction stays zero, with no human/independent reviewer recorded.

The [tool](../../../research/eew-reference/src/eew_reference/primary_development_proximity.py)
refuses contradictory clocks, repeated candidate/reference identities, changed
source identity, overlapping same-source blocks, inflated qualification, invalid
allowances and over-bound populations, including at most eight reconstructed
methods per block. It preserves original input content and
hash-binds both criteria and join before writing a new private output. Existing
join /1 and candidate /1-/2 readers and old results are preserved.

## Primary results and common-evidence comparison

| Block / method | Candidates retained | Admitted nominal P points | Proximity pairs | Confirmation wait | Exceeds 1 s |
| --- | ---: | ---: | ---: | ---: | ---: |
| First hour / recursive STA/LTA | 5 | 0 | 0 | 50 ms each | 0 |
| First hour / Baer-family | 28 | 0 | 0 | 50 ms each | 0 |
| 17:00 hour / recursive STA/LTA | 6 | 1 | 1 | 50 ms each | 0 |
| 17:00 hour / Baer-family | 54 | 1 | 1 | 50 ms each | 0 |

All 93 method-specific records are conserved; two receive nominal proximity
assignments and 91 remain unassigned. No extra compatible candidate appears in
these windows. Every record remains unreviewed, including both assigned records.
The first hour has no exact DJJ reference and remains unmatched exposure, not
verified noise. The two second-hour assignments share one uncertain provider
reference and are not two independent event/phase observations.

The retained 37829088 P point is 2017-03-14 17:16:46.688 UTC. Baer-family ordinal
9 first crosses at 1489511806698394000 ns: +10.394 ms relative to that point;
emission is +60.394 ms. STA/LTA ordinal 0 crosses at
1489511806708394000 ns: +20.394 ms; emission is +70.394 ms. These are exact
sample-domain differences to an uncertain nominal reference, not pick error,
arrival latency, calibrated uncertainty, P identification or success labels.
The earlier join's quiet nominal-point state remains unchanged: it precedes both
crossings. No method is selected from these observations.

Both blocks repeat with byte-identical proximity outputs. The criteria and both
original joins match their pre-execution hashes afterward. Thresholds, waveform
values, resets, eligibility and earlier results are unchanged. No accuracy,
precision/recall or false-pick interval is calculated: true/false classifications,
reference completeness and appropriate independent exposure are unavailable.
One uncertain reference cannot support such a rate or calibration comparison.

## Provisional end-to-end objective and sensitivity

The development objective names Los Angeles basin, San Jacinto and Ridgecrest/
Mojave source zones; M 5.0–6.9; Los Angeles, San Bernardino and Palm Springs sites;
and MMI IV as the planning shaking threshold. M 7+ remains a separate expansion/
sentinel regime. Aim for at least three seconds between an eventual local client
render and qualified site threshold crossing. The retained small-event count
pilot supplies no MMI threshold crossing or representative M 5+ performance.

Official [ShakeAlert delivery documentation](https://www.shakealert.org/system-information/alert-delivery-thresholds/)
distinguishes magnitude/intensity thresholds and delivery methods. The
[USGS warning-time study](https://pubs.usgs.gov/publication/ofr20211026) describes
dependence on geometry and chosen shaking thresholds. These sources motivate
separate boundaries; the numerical allowances below are project assumptions,
not copied official requirements. Direct USGS publication/PDF retrieval returned
403; the publication abstract was discoverable, and no full-paper quote or
review is claimed.

| Post-sensor boundary | Assumed allowance |
| --- | ---: |
| Provider transport and recordization | 2.00 s |
| Reorder, normalization and filter accumulation | 0.25 s |
| Detector/picker observation | 1.00 s |
| Detector/picker queue and compute | 0.25 s |
| Association, source, magnitude and shaking | 0.50 s |
| Policy and publication | 0.10 s |
| Local reference-client render | 0.40 s |
| Total | 4.50 s |

Use assumed P/S velocities of 6/3.5 km/s and stylized hypocentral distances.
S-arrival proxy lead is target distance / 3.5 minus first-sensor distance / 6
minus 4.5 seconds. Exact rational arithmetic is retained in the sensitivity
artifact; the table rounds only its display. These distances are sensitivity
cases, not measured source/site pair geometry. S arrival is a planning proxy
and does not establish the actual `t_I,x` threshold crossing.

| First usable sensor distance | Target 10 km | Target 30 km | Target 100 km |
| --- | ---: | ---: | ---: |
| 5 km | -2.48 s | 3.24 s | 23.24 s |
| 15 km | -4.14 s | 1.57 s | 21.57 s |
| 30 km | -6.64 s | -0.93 s | 19.07 s |

Four of nine assumed cases meet the three-second objective; five do not. Negative
and insufficient-lead cases remain explicit. Additional observation windows above
one second are unsuitable for this proposed first-alert role unless the complete
budget is revised before tuning/protected freeze; slower refinement may retain
a separate role. Actual geometry, network evidence, rupture, threshold-crossing
times, transport distributions, compute tails and signed delivery/qualified client
clocks must replace assumptions before a protected warning-opportunity verdict.
The 50-ms confirmation wait alone does not show that any complete budget passes.

## Execution identities, checks and verdict

The plan owns exact argv, source/test/lock/interpreter hashes, timeout, private
inputs/outputs and split. Execution retains exit status, stdout/stderr and local
monotonic process duration. Execute with the locked project's Python interpreter:

```text
python C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/candidate-proximity-development-20261005/bounded-methods-repeat/execute.py
```

The orchestration refuses existing outputs; a later replay must use a fresh root
and the same recorded CLI arguments/criteria. It is not a production inference
interface. No network access occurs during execution.

After the initial execution, implementation review found that candidate/reference
counts were bounded but reconstructed method inventory was not. The engineering
fix caps that inventory at eight before reference-output amplification; two
regressions cover candidate-derived and exposure-derived inventories. A fresh
`bounded-methods-repeat` retains the changed source/test identities and previous
plan anchor. All four repeated outputs equal the initial output hashes exactly;
criteria, scientific strategy, input joins and old outputs remain unchanged.

| Artifact under private root | SHA-256 |
| --- | --- |
| execution-plan.json | bca416dae52de631f02afc5a32f0582b00997e8d1f4d4d986e7ca715667f8346 |
| execution-result.json | 0b9c56deedfd05c6bfe7f16d5e369b791ca2b88aa6b7591b67c51f6cde97de77 |
| first-hour-proximity.json | 39ec5526e1d8143c931c66259e4af13397f8bacc2372da4a35987a96dc876c5e |
| hour17-proximity.json | 75ec94b7fd8be54a47f33af092b2bba24360926acc00fe903a706d1ad7b9b16e |
| warning-budget-sensitivity.json | 5b9169daffe8318ca8b4858c073880c92a22e10cccf186032fa12e38ac867e9a |
| bounded-methods-repeat/execution-plan.json | 4b96a5390c21652967d811c24988c504caa5a0bb7a0a37531ce08e679d027033 |
| bounded-methods-repeat/execution-result.json | 52fc0e8367a1570d7574984dc1bf3017dcbd9e67c56fd777c764704c945f44f5 |

Focused checks pass: 18 new authored proximity cases plus 19 existing join cases;
Ruff formatting/lint and strict mypy pass. Cases cover exact window edges,
first-crossing versus emission clocks, deterministic one-to-one overlap/duplicates,
requested boundaries, unavailable methods, phase/source exclusions, contradictory
clocks/identities/populations and CLI hash/no-overwrite behavior.

The corrected integrated candidate passes `cargo xtask ci` on 2026-10-06:
source commit 99b78dcb219b48fa759e55965161ab7317b68dc3, tested/committed tree
2fad9c677c9f9e8744b431daeb003145555f2f2e. It records 1,931 nextest tests, one
doctest, 375 selected locked Python tests / one registered-schema test deselected,
23 immutable-v1 / 30 current-v2 libmseed cases and 43,785 deterministic parser
cases. Platform: Windows x86_64 MSVC, Rust 1.97.0, one test worker. Formatting,
strict Clippy, doctests/Rustdoc, dependency policy, Python lint/types, typos,
actionlint and taplo pass. Log:
target/validation/development-proximity-bounded-final-ci-20261006.log; SHA-256
fbbb70e95e0cf96f88cb77408d33fe9c0ccaf129d1ceb26eb854dd7675e180ef.
The initial candidate aggregate also passed before the specific method-bound
finding; it is not substituted for this corrected candidate's validation.

Completion assessment retains 21 implemented / 29 partial / 46 not implemented /
one superseded row, zero invalid/stale rows and software_complete=false. Expected
exit 1 describes the incomplete roadmap, not a failed increment.
Engineering bookkeeping is supported by the authored checks and bounded repeat.
Scientific detector/picker accuracy, false-pick rate,
calibration and real warning opportunity remain **insufficient evidence**.
SC-SP-01 remains partial. Next inspect the retained candidate census with raw
waveform/reset/health/reference context, keeping automated inspection distinct
from human/adjudicated labels, then size broader continuous exposure from actual
review yield. Protected selection remains behind Gate B and frozen criteria.
