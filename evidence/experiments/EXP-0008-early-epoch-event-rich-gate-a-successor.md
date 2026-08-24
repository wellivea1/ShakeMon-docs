# EXP-0008 — Early-epoch event-rich Gate A successor

- Status: Stage 1 pass — three prior four-command batches are retained as
  invalid harness/orchestration evidence with zero result files; the fresh
  persistent batch and frozen evaluator pass every registered invariant and
  authorize Stage 2, which remains unrun and requires a separate implementation
  binding
- Owner: project maintainer
- Date registered: 2026-08-24
- Related iteration/gates/risks: Iterations 1.5 and 3, DSP Gate A, C1,
  ADR-0030, ADR-0031, ADR-0034, ADR-0036, ADR-0038, ADR-0039, ADR-0040,
  ADR-0041, ADR-0044, EXP-0002, EXP-0005, EXP-0007, R1, R2, R3, R6, R7,
  R9, R15, SC-RA-07, SC-WN-01, SC-WN-02, SC-WN-03, SC-SP-01,
  SC-RS-01, SC-RS-09
- Evidence class: future historical scientific replay without a latency claim;
  registration and listing/acquisition checks are component/provenance evidence
- Frozen machine registration:
  `EXP-0008-early-epoch-event-rich-gate-a-execution-registration.json`, SHA-256
  `9767634ef9660b262ee9bf4283e02a795750afd7127f9e6ef3d205b6d05dfcb6`
- Receipt-bound machine registration:
  `EXP-0008-early-epoch-event-rich-gate-a-receipt-binding.json`, SHA-256
  `d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`
- Frozen Stage-1 configuration:
  `EXP-0008-early-epoch-event-rich-gate-a-run-configuration.json`, SHA-256
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`
- Frozen public runner and command binding:
  `EXP-0008-early-epoch-event-rich-gate-a-runner-binding.json`, SHA-256
  `754c8ca5d04a30ab4d74c9b0ad166ab26720eb62b2bb4abd052a6b9774de77ab`
- Corrected public runner and command binding:
  `EXP-0008-early-epoch-event-rich-gate-a-runner-correction-binding.json`,
  SHA-256
  `ec27cc702540027c02a6f9bb394a16f880ef550b48eea209072354ed83746a52`
- Phase-observation-corrected public runner and command binding:
  `EXP-0008-early-epoch-event-rich-gate-a-runner-phase-observation-binding.json`,
  SHA-256
  `ca42154a7d0ea9d30f1ec690e133589e36c42bdae71616c139b153bd52412bba`
- Retained first invalid-attempt report:
  `../reports/2026-08-24-exp0008-stage-1-invalid-multi-interval-attempts.{md,json}`;
  machine-report SHA-256
  `23cf2cec23772dfcbd2c974bc0e6d9cad7eed4ac1fcabe8e49c5a49016740e5f`
- Retained second invalid-attempt report:
  `../reports/2026-08-24-exp0008-stage-1-invalid-phase-stability-attempts.{md,json}`;
  machine-report SHA-256
  `111d5600d0841e7fe1481159c1e83798087f76aab56c722c582e7cdc4156d568`
- Retained third invalid-attempt report:
  `../reports/2026-08-24-exp0008-stage-1-invalid-output-parent-attempts.{md,json}`;
  machine-report SHA-256
  `21f78e86eb025e2f0d6e7b32917ec66dc34ca825f741f3fcb327c99290f8d352`
- Stage-1 authorization report:
  `../reports/2026-08-24-exp0008-event-rich-stage-1-authorization.{md,json}`;
  machine-report SHA-256
  `028d7362e86567c3ad72c667448309380c3f934ce0058871724ee7e3253475f3`

## Hypothesis

The exact two-station, five-day Southern California development corpus frozen
here can supply at least 30,000 eligible valid 50 Hz samples for both GSC
strong motion and PASC broadband after the unchanged EXP-0002 edge rule. The
three catalog-selected early-epoch event windows may add natural-arrival
morphology while remaining close in time to the January days on which the
archive directly listed the exact GSC `HN[ZNE]` family.

The hypothesis fails or remains insufficient if exact availability, paired
coverage, morphology, continuity, numerical agreement, or any registered
engineering invariant is absent. A metadata epoch is not archive availability,
and a catalog event is not a phase label or proof of detectability.

This experiment cannot tune or select a detector, score a picker, pass the
ADR-0040 250 ms path, establish transport latency, warning time, warning
capability, or operational qualification.

## Why this is a new lineage

EXP-0005 is closed with 83,700 GSC and 14,300 PASC candidate-valid samples.
Because the frozen paired 30,000-sample authorization was false, Stage 2 was
prohibited and C1 remained `insufficient evidence`.

EXP-0007 then froze 2017-010/011/234/262 before new access. Its exact listing
run found 21 of 27 objects and stopped because every GSC `HN[ZNE]` object on
2017-234/262 was absent. It acquired no object body and ran neither stage.

EXP-0008 does not rewrite either result or substitute an unplanned EXP-0007
key. It applies a predeclared catalog-only selection rule to different early-
epoch days and creates a new exact request before querying their availability.
The sample floor, edge convention, production candidate, reference convention,
metrics, review classes, and claim limits remain unchanged.

## Causal information budget

Before this registration, selection used only:

- the already acquired 2017 annual catalog, SHA-256
  `912c84f31fd062450fc5269293b751edbfbeded15419dcfa5e0359808dfe000d`;
- already acquired GSC/PASC StationXML, with exact hashes and declared epochs;
- the published EXP-0007 listing-metadata result, internal merge `3a5ad2a`;
- the closed value-free EXP-0005 report and existing January engineering
  evidence; and
- deterministic public code at `32f39eb`.

No 2017-041/046/073 waveform body, sample value, continuity result, corrected
or reference value, detector output, scientific result, or new provider/archive
response was requested or inspected before freeze.

After this registration is merged:

1. availability may issue only the 13 exact listing requests derived from the
   frozen request and may observe bounded object metadata and transport facts;
2. acquisition is prohibited unless all 33 exact objects resolve, the manifest
   is transfer-ready, and every source/terms/resource invariant passes;
3. acquisition may retrieve only those 33 exact objects and perform bounded
   structural admission, without producing a scientific verdict;
4. an additive receipt-bound registration must freeze the resolved manifest,
   acquisition receipt, every object hash, execution configuration, commands,
   and package versions before Stage 1 output is inspected;
5. Stage 1 remains value-free and causal through the ADR-0041 watermark path;
6. Stage 2 remains unreachable unless both exact stations meet the frozen floor
   and all Stage-1 invariants pass.

No later record, future sample, complete archive, reference result, catalog
outcome, or alternate object may revise an emitted production window.

## Baselines

- Closed exposure baseline: EXP-0005 version-2 Stage 1, including both invalid
  attempts and the valid 83,700/14,300 paired result.
- Exact availability baseline: EXP-0007, 21/27 objects, six absent GSC event-
  day objects, zero object-payload requests.
- Deadline/recordization baseline: unchanged ADR-0040/EXP-0004 complete-record
  replay at 250,000,000 ns; it is not rerun with a longer deadline.
- Current candidate: unchanged ADR-0041 coverage-watermark staging and shared
  production health/correction/resampling/orientation/coherence chain.
- Conditional independent reference: the exact EXP-0002 ObsPy 1.5.0/evalresp,
  NumPy 2.5.2, and SciPy 1.18.0 convention. It is offline and non-authoritative.

## Data and splits

### Frozen acquire-only request

The exact request is
`EXP-0008-early-epoch-event-rich-gate-a-corpus-request.json`, SHA-256
`32bb77231bdf3b685ab527d4671d48af178e77a96a2def03f42d273eaf878606`,
plan `ci-gate-a-development-2017-010-011-041-046-073-v1`.

The existing public builder deterministically verifies the unresolved request:

| Quantity | Frozen value |
| --- | ---: |
| Stations | 2 |
| UTC days per station | 5 |
| Station-days | 10 |
| Continuous waveform objects | 30 |
| StationXML objects | 2 |
| Annual catalog objects | 1 |
| Total objects | 33 |
| Listing requests | 13 |
| Listing + object operations before retries | 46 / 1,000 |
| Transfer ceiling | 40 GiB |

The exact streams are `CI.GSC..HN[ZNE]` and `CI.PASC.00.HH[ZNE]`, each at
the existing declared 8,393,000 ns station-local phase. Days are 2017-010,
2017-011, 2017-041, 2017-046, and 2017-073. All are development evidence;
no protected holdout is defined or accessed.

At registration the request had no availability snapshot. The later exact
snapshot and receipt are additive, hash-bound observations; they do not rewrite
the frozen request. Any exact-key absence, identity or terms mismatch, provider
stop, or byte/call limit violation would have stopped this lineage. The 96
unplanned EXP-0007 observations and the 138 unplanned EXP-0008 observations are
never substitutes.

### Metadata boundary

The exact StationXML hashes are:

- GSC: `6c07b86f8a9a6f53119b19703eedbcd58b0a54859c36a9c5a3e9ca22024cfbf2`;
- PASC: `8323527c06fb92f082b5fa08f567b09cb6fcc33efb9ec3377008116ae513d158`.

The selected GSC HN epoch is 2015-12-08T17:30:00Z through
2017-09-28T16:30:00Z. The selected PASC location-00 HH epoch is
2015-06-24T00:00:00Z through 2023-08-04T18:30:00Z. Both declare 100 Hz
three-component families across every frozen day. These declarations establish
metadata coverage only; EXP-0007 proved that metadata coverage cannot be used
as a proxy for archive-object availability.

### Catalog-only event selection

The bounded catalog parser admits 16,344 events with zero rejected rows. The
selection window is 2017-01-12T00:00:00Z through 2018-01-01T00:00:00Z. An
eligible event must:

1. be a local earthquake with catalog quality A;
2. have catalog magnitude at least 3.3;
3. place both GSC and PASC within 150 km epicentral distance under the existing
   fixed station coordinates; and
4. occur after the two already-established January days.

For each UTC day retain its highest-magnitude eligible event, breaking a tie by
earlier origin, then select the earliest three distinct days. Nine events on
nine distinct days are eligible; the rule selects exactly:

| Event | Origin UTC | Magnitude | GSC distance | PASC distance | Frozen interval |
| --- | --- | --- | ---: | ---: | --- |
| `37580807` | 2017-02-10 10:10:32.62 | 3.44 `l` | 132.132331 km | 104.933499 km | 10:05–10:20 |
| `37583871` | 2017-02-15 06:15:11.35 | 3.39 `w` | 44.530913 km | 141.395319 km | 06:10–06:25 |
| `37828544` | 2017-03-14 05:06:54.46 | 3.61 `w` | 145.896309 km | 88.354832 km | 05:01–05:16 |

Selection uses catalog identity, origin, magnitude, quality, geometry, and
constant-velocity plausibility only. The arrival bounds are not phase picks,
detectability truth, or impulsive/emergent labels. The catalog is incomplete
below its completeness magnitude, and an unmatched interval is not noise.

### Frozen execution intervals

For every exact station and stream, admit only complete source records whose
sample interval intersects one of these half-open spans. Retain complete-record
availability, but allow only samples inside the scientific span to enter a
comparison denominator:

1. 2017-01-10 00:00:00–00:15:00 — prior continuity/gap/reset and unmatched
   development exposure;
2. 2017-01-11 00:00:00–00:15:00 — prior quiet/noisy candidate exposure, not
   verified noise;
3. 2017-02-10 10:05:00–10:20:00 — event `37580807` context;
4. 2017-02-15 06:10:00–06:25:00 — event `37583871` context;
5. 2017-03-14 05:01:00–05:16:00 — event `37828544` context.

Records outside these spans cannot influence a sample, frontier, eligibility
denominator, selection statistic, or reference metric. The runner must report
records considered, selected, boundary-overlapping, and excluded by interval
for every object.

### Leakage controls

- Before registration, the new event-day waveform objects had not been
  requested or inspected. The later authorized bodies remain private; no sample
  value or scientific output was inspected to revise the frozen configuration.
- January bytes, metadata, the catalog, and prior reports are open development
  evidence and are explicitly not untouched.
- The early-day choice is informed by EXP-0007 availability metadata, not by a
  waveform value or scientific result. The exact chronological selection rule
  was applied before querying any selected day.
- No threshold, model, corrected/reference disagreement, robust-RMS ranking,
  morphology, detector output, or private successor result influenced the
  exact event selection.
- This corpus can never become an untouched protected holdout. A protected
  comparison needs a separately frozen registry, access log, power calculation,
  DSP Gate B, and new evidence.

### Reference-label limitations

The catalog supplies event context, not reviewed phase truth or onset windows.
Physical review can determine whether required development morphologies are
present; it cannot score pick accuracy, recall, precision, false picks, or
calibration.

## Metrics and slices

### Stage 1 — value-free authorization

For each exact station and run, report:

- request, manifest, receipt, execution-registration, object, metadata epoch,
  response, configuration, schedule, decision, summary, and output hashes;
- object bytes and admitted/rejected/considered/selected/overlap/excluded record
  counts;
- complete, unavailable, eligible, degraded, ineligible, startup, reset, gap,
  edge-excluded, and candidate-valid denominators;
- recordization-wait, component-spread, frontier-lag, retained-state, batch, and
  wall-execution distributions as sentinel/component observations;
- every hard failure, unexpected stream, pending state, partial EOF, overload,
  poison state, and output-cap result;
- exact isolated/combined station-summary, replay-group-summary, and output
  equality plus exact combined-order schedule/decision equality.

Each station must retain at least 30,000 candidate-valid 50 Hz samples after
the unchanged `ceil(0.05 × uninterrupted-segment duration) + 60 s` guard at
both ends. Stage 2 is authorized only if both exact stations meet the floor and
every invariant passes. A single-station pass is not authorization.

Required runs are GSC isolated, PASC isolated, GSC then PASC, and PASC then
GSC. Each value-free result is capped at 16 MiB and written atomically without
replacement outside every Git worktree.

### Stage 2 — frozen scientific comparison

Only when Stage 1 authorizes it, reuse the complete EXP-0002 convention without
fitted shifts, outcome-selected exclusions, or changed thresholds. For all six
channels and both canonical station outputs require:

- at least 30,000 exactly timestamp-matched valid 50 Hz samples per station;
- finite values and exact timestamps;
- normalized RMSE `<= 0.02` using reference RMS;
- production/reference RMS ratio in `[0.98, 1.02]`;
- absolute-peak ratio in `[0.95, 1.05]`;
- zero-lag Pearson correlation `>= 0.995`; and
- best normalized cross-correlation over lags `[-2, 2]` at lag zero.

Reference RMS `<= 1e-20`, missing timestamp joins, an absent review class, or
insufficient samples is `insufficient evidence`, never pass. Report response-
grid engine and corrected-transfer metrics under the unchanged limits.

### Gate A review classes

- Quiet/noisy: select the lowest- and highest-robust-RMS eligible 60-second
  interval per station by the frozen rule, reporting catalog context separately.
- Impulsive/emergent: review all three predeclared event intervals blind to
  candidate name; require at least one observed example of each morphology.
- Instrument: report GSC strong motion and PASC broadband separately.
- Continuity: retain the EXP-0005 gap/reset class and review every new observed
  boundary plus its first recovery interval.
- Context: report every registered interval, component, event, unavailable
  reason, and exclusion separately. No bad slice may disappear in an aggregate.

### Protected slices

None. This is development evidence. No protected detector comparison,
calibration corpus, or holdout access is authorized.

## Resource and latency budget

- Hardware/profile: local Windows CPU; record exact OS, processor, logical
  cores, RAM, Rust, conditional reference packages, and commits.
- Acquisition: maximum four concurrent GETs, two new requests per second,
  three transient retries, 46 pre-retry listing-plus-object operations against
  a 1,000-operation cap, and 40 GiB maximum transfer.
- Runner: retain ADR-0041's 100,000-record, seven-day, 200,000-decision limits
  and every tighter group/stream/window/slice bound. The five intervals cannot
  expand after output.
- Stage 1: four value-free JSON results, each `<= 16 MiB`.
- Stage 2: one station/reference segment at a time; all private values, plots,
  and metrics together `<= 256 MiB`.
- Component deadline: ADR-0040 remains exactly 250 ms and unpassed.
- Required fallback: typed unavailable/barrier or typed failure. No partial-day,
  alternate-component, pass-through, ObsPy-runtime, hidden-exclusion, or changed-
  interval fallback.

Historical archive availability is not server receipt time. Wall execution is
diagnostic only; it establishes no live latency, throughput, warning-time, or
operational SLO.

## Calibration and uncertainty test

Neither stage emits detector probability or pick uncertainty. Stage 1 reports
integer denominators and release provenance. Stage 2 reports numerical
differences, reference limitations, sample counts, and every exclusion. Catalog
context has no phase-truth certainty. No detector calibration occurs.

## Failure-mode tests

- request/registration hash mismatch; missing/unplanned key; absent terms;
  manifest, receipt, size/hash, metadata, epoch, response, stream, phase,
  timing-basis, or interval mismatch;
- foreign or duplicate network/station/location/channel/day/event/role/object;
- an out-of-interval record influencing a frontier or denominator;
- boundary off-by-one, future-record exposure, unequal recordization, station
  permutation, equal-release, prefix-append, late-record, gap/overlap/reset,
  partial EOF, and stalled/missing stream;
- record/span/group/stream/decision/pending/fanout/slice/output/memory/time bound
  failure with atomic rollback;
- any Stage-2 execution without Stage-1 authorization or any fitted timestamp,
  interval, edge, or reference convention;
- private path, sample value, provider payload, StationXML/catalog body,
  reconstructive derivative, or protected marker entering Git.

## Promote criteria

Promote the runner/configuration boundary only if exact request and receipt
admission, interval filtering, causal release, denominators, station isolation,
permutations, bounds, no-clobber/privacy, failure regressions, and the complete
local repository gate pass.

DSP Gate A may be `pass` only if both stations pass Stage 1, every Stage-2
numerical and determinism criterion passes, both instrument classes and all
required morphology/continuity classes are physically reviewed, exclusions are
complete, and no result-invalidating defect remains. Missing evidence remains
`insufficient evidence`; a threshold miss is `fail`. Neither selects a detector.

## Continue criteria

Continue only for a concrete implementation, acquisition, or harness defect
that can be corrected without changing station, location, channel, day, event,
interval, phase, floor, edge/reference convention, threshold, evidence class,
or claim boundary. Retain every invalid attempt.

A station/day/event substitution, new provider, degraded representation,
protected corpus, latency model, or material reference change requires another
registration and, where the architecture/rights boundary changes, an ADR.

## Kill criteria

Stop if any exact object is unavailable, the manifest is not transfer-ready, or
the provider/terms/integrity/resource boundary refuses the run. Do not acquire a
partial manifest or substitute an unplanned key.

Kill the lineage if it requires an unregistered provider object, future sample,
silent gap bridge, emitted-window revision, longer post-result deadline,
selected exclusion, fitted phase shift, suppressed disagreement, unbounded
output, private payload in Git, or latency/operational relabeling.

## Provenance and rights

- Code/model/weights: Rust modular-monolith acquisition, archive admission,
  ADR-0041 stager, and shared production analyzers; conditional project-owned
  offline reference; no learned model or weights.
- Data/provider terms: `scedc-aws-direct-grant/2026-08-16`, SCEDC dataset DOI
  `10.7909/C3WD3xH1`, CI network DOI `10.7914/SN/CI`; exact keys and hashes;
  no dataselect polling, credentials, Japan data, or provider mixing.
- Stop rules: authorization, permanent-not-found, integrity, terms, throttling,
  blacklisting, and provider warnings fail closed.
- Publication: waveform, catalog, phase, StationXML, labeled/reconstructive
  derivatives, and public trained-weight redistribution remain prohibited by
  default. Only non-reconstructive hashes, citations, aggregates, and diagnostic
  summaries may enter a repository.
- License: project-authored public code remains `GPL-3.0-only`; private provider
  inputs retain their own terms and are not relicensed.
- Patent/FTO: no method or boundary changes; existing research-only caveat and
  future professional review requirement remain.

## Results

The pre-registered availability run issued 13/13 exact TLS listing requests and
found all 33 planned objects, zero absent objects, and 138 unplanned observations
that were counted but never substituted. The 325,935,849-byte exact object set
was transfer-ready under the 40-GiB cap. Listing issued zero object-body
requests.

The authorized acquisition then retrieved and hash-verified all 33 objects with
zero failures, redirects, retries, proxy uses, or plaintext fallbacks. A second
receipt-bound invocation rehashed all 33 retained objects with zero HTTP
requests and zero transferred bytes. Provider payloads remain outside Git and
are not authorized for public redistribution.

Structural admission parsed all 30 waveform objects: 597,130 records were
admitted and zero rejected, describing 259,054,072 samples. All 193,601 GSC and
403,529 PASC records joined uniquely to the exact StationXML epochs, with zero
unresolved, ambiguous, or sample-rate-mismatched records. The annual catalog
parsed 16,344 events with zero rejected rows and reproduced the three registered
event identities. Raw gap, overlap, coverage, and sample totals are continuity
accounting only, not candidate-valid exposure or a scientific verdict.

The additive receipt binding freezes every exact object key, size, content
hash, private artifact identity, acquisition environment, registered Stage-1
identity/order, and claim limit. It also records that public commit `32f39eb`
does not implement the registered event-rich runner and that no exact Stage-1
command is frozen. The existing EXP-0005 example is incompatible because it
hard-binds a different receipt/plan, limits each channel to 400 records, and has
no registered interval-filtering contract. An exhaustive 82-assertion
reconciliation rehashed every retained object and passed. The exact current
public tree passes all 60 focused `eew-scedc-manifest` tests. Full evidence is in
`../reports/2026-08-24-exp0008-availability-acquisition.{md,json}`.

Public PR 89 adds the separately registered event-rich runner and evaluator at
implementation commit `5237c5a`, merged public commit `0cf77d2`, and exact tree
`03a03eb7c78e0385fc23481e1813a5106987bd8b`. The implementation admits every
complete miniSEED record in each bound object, selects records by intersection
with the five registered half-open intervals, and restricts comparison
denominators to detector windows fully inside each interval. It preserves the
production normalization and coverage-watermark seams, validates receipt,
object, stream, phase, role, rate, configuration, and output boundaries, and
emits only bounded value-free atomic results outside Git. An individual result
cannot authorize Stage 2; only the four-result evaluator can do so.

The exact tree passed `cargo xtask ci` locally: 1,397 tests, 22 EarthScope
libmseed differential cases, 28,107 deterministic fuzz-smoke cases, doctests,
Rustdoc, dependency policy, and repository lints. The 21-test release example
suite and strict focused Clippy also passed. GitHub Actions run `32743782740`
executed zero job steps because all 12 jobs were refused by the existing
account billing/spending-limit condition; it observed no code failure.

The additive path-free run configuration binds 32 scientific inputs from the
33-object receipt: 30 waveform objects and two StationXML objects. The annual
catalog is registration evidence and is deliberately not a scientific-runner
input. All hashes, five interval clocks, six streams, station-local phases,
roles, and four run orders reconcile exactly. GSC's registered empty location
is serialized using the production canonical `--` convention; no semantic
identity or provider key changes. A hash-bound runner preflight accepted the
schema and `GSC_isolated` run identity, then stopped at a deliberately absent
receipt before any payload access.

After that first binding merged, all four exact commands were invoked in frozen
order. Every command failed closed and no result file was emitted, so no partial
result was opened and the evaluator did not run. A bound diagnostic reproduced
a scratch-capture `IdentityConflict`: already receipt-and-hash-verified records
were being re-captured into one scratch ledger, while object-local ordinal zero
restarted when a stream advanced to the next registered day. The conflict is a
runner harness defect, not a corpus, continuity, numerical, or scientific
result. The invalid batch and both diagnostic attempts are retained in the
paired report without local paths or payload values.

Public PR #90 corrects the runner to use the existing verified-archive
normalization seam, avoiding an invented second capture ledger. Its synthetic
four-run fixture now uses two chronological intervals with restarted
object-local ordinals. Corrected implementation commit `5859aa7`, merged public
main `39bda6e`, and exact tree
`95e67e117fc5508923867bc943dda80d5d0d7a33` pass the same complete local
1,397-test/22-libmseed/28,107-fuzz gate and 21/21 release example tests. The
configuration SHA-256, stations, objects, intervals, phases, floor, edge rule,
equalities, schemas, and claim limits remain byte-for-byte unchanged.

After the PR #90 rebind merged, a new four-command batch was invoked in frozen
order. Every command again failed closed and no result file was emitted, so no
partial result was opened and the evaluator did not run. Bound diagnostics
showed that only `observed_phase_nanos` changed when the same static stream
registration advanced between intervals; metadata epoch, response, role, unit,
rate, declared phase, timing quality, and geometry remained stable. Treating a
record-local observed phase as static registration identity was a runner harness
defect, not a corpus or scientific result. The second invalid batch and its
diagnostics are retained in the paired report without local paths or payload
values.

Public PR #91 separates interval-observed record phase from static stream
registration while retaining every observation in
`intervals[].observed_phase_nanos_by_stream` and equality-binding it into the
version-2 station-summary digest domain. Its synthetic two-interval fixture
shifts every second-interval stream by one nanosecond and proves all four runs
and the evaluator. Implementation commit `454d454`, merged public main
`b66c4a9`, exact tree `80bce08af9ece2656d0432c2034cad293b5bec39`, and source
SHA-256 `24655bea9b2c24978b0892fb5e74a8d2339f58d2c2c968d97386f710a0d24f85`
pass the complete local 1,397-test/22-libmseed/28,107-fuzz gate and 21/21
release example tests. The configuration and scientific criteria remain
unchanged. Hosted PR/main runs `32750055826` and `32750107957` executed zero
steps in all 12 jobs because billing refused the runners; no hosted code result
was observed.

The next fresh orchestration attempted to create its no-clobber output parent
with PowerShell `New-Item -LiteralPath`. That parameter is unsupported, and the
nonterminating parameter-binding error was masked when the wrapper subsequently
echoed the intended path and returned zero. A diagnostic-redirection probe did
not launch cargo. The direct retry did invoke all four frozen commands; each
terminated with OS `NotFound` after the nonexistent parent reached the atomic
output boundary. No result file was emitted or opened and the evaluator did not
run. A controlled value-free reproduction returned
`NamedParameterNotFound,Microsoft.PowerShell.Commands.NewItemCommand`; all 33
receipt placements and sizes remained present. This is an orchestration failure,
not a public-runner, corpus, or scientific result, and it changes no binding or
criterion.

After that failure was retained, a new persistent private result directory was
created with terminating error semantics and verified empty from a separate
command invocation. All four unchanged commands then exited zero in frozen
order and emitted bounded atomic results. Nothing was opened until all four
commands and file bounds succeeded. GSC retains 75,950 candidate-valid samples;
PASC retains 39,650. Both exceed the unchanged 30,000-sample floor.

The frozen evaluator passed every isolated/combined station-summary,
replay-group, scientific-output, combined-order schedule, and combined-order
decision equality. Its 2,365-byte result has SHA-256
`406018ef0047edfb724434592aede274ab25f7e43649c85c7c51ec0d1fbdb5cb`
and deterministic summary SHA-256
`408aa595ed0615ba56b934ca755ee179c2facb7bfa1b24a7f7666515b7629eef`.
Only this four-result evaluator reports `stage_two_authorized: true`; each
individual result correctly denies unilateral authorization.

Candidate-valid exposure, waveform morphology, numerical comparison, detector
or picker performance, latency, warning time, and Stage-2 numerical outcomes
remain unobserved. Registered Stage 1 passes and authorizes Stage 2, but Stage 2
has not run; DSP Gate A and C1 remain `insufficient evidence` pending the frozen
comparison and physical review classes.

Public PR #92 implements the separately invoked Stage-2 production exporter
and offline ObsPy/SciPy comparator. Implementation commit `52a9668`, merged
public main `3036e83`, and exact tree
`297dfb4baa6f3815e46a0fb42e2424b861ead354` pass the complete local 1,400-test
Rust gate, 22/22 debug and release example tests, 28,107 deterministic fuzz-smoke
cases, and the pinned Python package's format, lint, strict-type, and 164-test
gate. Its 29 focused synthetic/fault-injection tests do not inspect provider
values and are not a scientific outcome. Hosted run `32763824756` executed zero
steps in all 12 jobs because billing refused the runners; no hosted code result
was observed.

The exact Stage-2 reference convention is serialized before execution in
`EXP-0008-early-epoch-event-rich-gate-a-stage-2-criteria.json`, SHA-256
`3bf06360566b723ab6a5c6c57451b25338c02c68b4c7887cdac7ad7708908a59`.
The paired path-free execution binding freezes the Stage-1 authorization,
public commit/tree and source blobs, Rust/Python lockfiles and runtimes, both
commands, private no-clobber ordering, 256 MiB combined artifact cap, all three
predeclared event reviews, and unchanged claim limits. It merged internally as
`8aa6a89` before the first private Stage-2 exporter invocation.

That exact exporter invocation failed closed with `Stage-2 production stream
design changed between frames`. It emitted no production export, left the new
output parent empty, did not invoke the offline evaluator, and exposed no
Stage-2 value or plot. A value-free diagnostic of the already-authorized
combined Stage-1 result shows 2–3 unique observed phases across the five
intervals for every stream. The exporter had incorrectly included this
interval-specific execution timing in the stream-static correction/resampling
design. The invalid attempt is retained in
`2026-08-24-exp0008-stage-2-invalid-static-phase-attempt.{md,json}`. It is a
harness result, not a scientific pass or fail.

Public PR #93 preserves one exact response-correction/resampling design per
stream while binding output-grid phase and timing precision per stream within
each interval. The offline reference uses each interval's exact basis for its
causal UTC-grid decimation. Unreleased production/evaluation schemas and
identities advance to version 2. Implementation `735f805`, merged public main
`c9ce5e1`, exact tree `6580977b9e4ae2b3b9bc29d800fcd8c172b11f62`, the
complete local 1,400-test gate, 22/22 release example tests, and 164 Python tests
pass. Its two-interval fixture shifts all six streams by one nanosecond. The
criteria and every scientific/claim boundary remain unchanged.

The exact version-2 binding merged internally as `530842b` before a different
fresh output parent was used. That second exporter invocation failed closed
with `Stage-2 stream execution basis changed within an interval`. It emitted no
production export, left the second parent empty, did not invoke the evaluator,
and exposed no Stage-2 value, plot, or partial output. The invalid attempt is
retained in
`2026-08-24-exp0008-stage-2-invalid-interval-phase-attempt.{md,json}`. It proves
that the execution timing basis is frame-scoped rather than interval-scoped; it
is not a scientific pass or fail.

Public PR #94 retains the stream-static response-correction/resampling design,
records output-grid phase and timing precision on every channel frame, and
selects the independently processed causal 100 Hz reference only at exact
production timestamps. It neither interpolates nor fits a shift. Unreleased
production/evaluation schemas and identities advance to version 3.
Implementation `af40827`, merged public main `ad26a22`, exact tree
`ada719ef1ebf0f479c48533278dc0aa37a0a87c8`, the complete local 1,400-test
gate, 22/22 debug and release example tests, and 166 Python tests pass. Its 31
focused Stage-2 tests include frame-scoped timing and exact timestamp-selection
regressions. The criteria and every scientific/claim boundary remain unchanged.
The path-free frame-timing execution binding is
`EXP-0008-early-epoch-event-rich-gate-a-stage-2-frame-timing-binding.json`,
SHA-256 `c4abaf08edc38e6a86d4f0b5a76fe299c8b01f5a794915688cd83ae8ad9c7156`.

That binding merged internally as `a690d1a` before a distinct third output
parent was used. The version-3 exporter completed once and atomically emitted
one sealed 149,659,640-byte private artifact, SHA-256
`0307ccacb45daf8844d8067b501694816d5e379e2d6a97a7d89bdc4772d89618`.
Only its existence, size, and hash were inspected. The exact offline evaluator
then failed closed with `resampling FIR hash must be a nonempty string`, emitted
no aggregate result or diagnostic directory, and exposed no value, plot, or
partial output. The invalid attempt is retained in
`2026-08-24-exp0008-stage-2-invalid-hash-contract-attempt.{md,json}`. It is a
cross-language harness result, not a scientific pass or fail.

Code inspection showed that Rust's generic `ContentHash` tuple serialization
emitted 32 JSON bytes while Python required canonical hexadecimal. Public PR
#95 serializes every nested Stage-2 `*_sha256` identity as 64 lower-case
hexadecimal characters or explicit null. The real Rust synthetic exporter now
recursively checks the complete serialized contract, and Python rejects the
former tuple shape. Unreleased production/evaluation schemas and identities
advance to version 4. Implementation `d1c79ca`, merged public main `238ace5`,
exact tree `a25ef2bf8de5850fc9375300068b0e5d81aeb08a`, the complete local
1,400-test gate, 22/22 debug and release example tests, and 167 Python tests
pass. The frozen corpus, packages, criteria, processing, review, and claim
boundaries remain unchanged. The path-free hexadecimal-contract binding is
`EXP-0008-early-epoch-event-rich-gate-a-stage-2-hex-contract-binding.json`,
SHA-256 `cb3534484237397ac74a12dd4099202e7e058ed128a7dc8b595cc81ae7d85cf1`.

That binding merged internally as `6e26362` before a distinct fourth output
parent was used. The version-4 exporter completed once and atomically emitted
one sealed 149,621,325-byte private artifact, SHA-256
`ca742496d73fcf4d4bb1ba39fb035794a6cccb0901303a8b24f1540a7a8e8d6e`.
Only its existence, size, and hash were inspected. The exact evaluator then
failed closed with `channel output start must be a nonempty string`, emitted no
aggregate or diagnostic directory, and exposed no value, plot, or partial
output. The invalid attempt is retained in
`2026-08-24-exp0008-stage-2-invalid-timestamp-contract-attempt.{md,json}`. It is
a cross-language harness result, not a scientific pass or fail.

Code inspection showed that Rust `UtcTimestamp` intentionally serializes exact
Unix-epoch nanoseconds as an integer, while Python production fixtures had
substituted RFC 3339 text. Public PR #96 binds every Stage-2 production
`*_utc` field as a bounded integer Unix-nanosecond value or explicit null and
keeps registered catalog origin text separate. The real Rust synthetic export
recursively checks the complete timestamp contract, and Python rejects the
former text production shape. Unreleased production/evaluation schemas and
identities advance to version 5. Implementation `37e47a5`, merged public main
`3eae31f`, exact tree `36c5ca997cbda07d4802064312fb01f14fcad7c3`, the complete
local 1,400-test gate, 22/22 debug and release example tests, and 168 Python
tests pass. The frozen corpus, packages, timestamp values, criteria, processing,
review, and claim boundaries remain unchanged. The path-free Unix-nanosecond
binding is
`EXP-0008-early-epoch-event-rich-gate-a-stage-2-unix-nanos-binding.json`,
SHA-256 `e410a57f2f4e9eade56736c06a9144186c1b9f94f6ba9d7a86ce25fedef53680`.

That binding merged internally as `47b7980` before a distinct fifth output
parent was used. The version-5 exporter completed once and atomically emitted
one sealed 149,621,325-byte private artifact, SHA-256
`aaf1b92994d01fb0de156f805eb0cbcd45eda57b5c30f4ee728ffde411b6f43e`.
Only its existence, size, and hash were inspected. The exact evaluator then
failed closed with `reproduced candidate count for GSC/2017_041_1005_1020 is
19900, expected 19850`, emitted no aggregate or diagnostic directory, and
exposed no value, plot, or partial output. The invalid attempt is retained in
`2026-08-24-exp0008-stage-2-invalid-interval-scope-attempt.{md,json}`. It is a
harness result, not a scientific pass or fail.

Code inspection showed that Stage 1 counts only detector windows fully inside
each registered interval, while the Stage-2 exporter serialized every frame
produced from boundary-intersecting miniSEED records. Public PR #97 filters the
export to the already frozen Stage-1 interval scope, equality-checks serialized
per-group frame counts against the embedded Stage-1 summary, and makes Python
independently reject out-of-interval frames and count disagreement. Unreleased
production/evaluation schemas and identities advance to version 6.
Implementation `180ebb7`, merged public main `1de4cb9`, exact tree
`4e77112ae169143a762ae2e8deb64818a05f38cc`, the complete local 1,400-test
gate, 22/22 debug and release example tests, 28,107 deterministic fuzz-smoke
cases, and 168 Python tests pass. The frozen denominator, corpus, packages,
timestamp values, criteria, processing, review, and claim boundaries remain
unchanged. The path-free registered-interval-scope binding is
`EXP-0008-early-epoch-event-rich-gate-a-stage-2-interval-scope-binding.json`,
SHA-256 `2caaeac76a071ca51ff8a223574d6532b72a870c59e7db601d7cf2f3b5ee69d8`.

That binding merged internally as `14b2ea5` before a distinct sixth output
parent was used. The version-6 exporter completed once and atomically emitted
one sealed 149,096,305-byte private artifact, SHA-256
`fb121696537ee62ebd37c16e922828cc0ac0b21d6befd1e3c428cb5c4a001f56`.
Only its existence, size, and hash were inspected. The exact evaluator then
failed closed with `interval observation time must be a nonempty string`,
emitted no aggregate or diagnostic directory, and exposed no value, plot, or
partial output. The invalid attempt is retained in
`2026-08-24-exp0008-stage-2-invalid-observation-time-attempt.{md,json}`. It is
a cross-language harness result, not a scientific pass or fail.

Code inspection showed that the Python StationXML direction lookup remained a
text consumer of the integer production interval `start_utc`. Public PR #98
validates that value as bounded Unix nanoseconds and constructs ObsPy
`UTCDateTime` with its explicit nanosecond parameter. A regression captures the
exact epoch delivered to the inventory. Unreleased production/evaluation
schemas and identities advance to version 7. Implementation `b11a944`, merged
public main `eb39574`, exact tree
`b488fc74c644b1164aa8a71fcac305b4e7033000`, the complete local 1,400-test
gate, 22/22 debug and release example tests, 28,107 deterministic fuzz-smoke
cases, and 169 Python tests pass. The frozen timestamp value, denominator,
corpus, packages, criteria, processing, review, and claim boundaries remain
unchanged. The path-free observation-time binding is
`EXP-0008-early-epoch-event-rich-gate-a-stage-2-observation-time-binding.json`,
SHA-256 `751334a25f9eae6a3a58491ec3ba93f0c784fdcc63db58035439f708710a1cdc`.

That binding merged internally as `17b4eb7` before a distinct seventh output
parent was used. The version-7 exporter and evaluator each completed exactly
once with exit 0. The sealed production artifact is 149,096,305 bytes, SHA-256
`ba5cd197e2da9e919839b467756f3dc314dc44b137aa7f7092e2f88f1dec7fd0`.
The aggregate result is 39,077 bytes, SHA-256
`d4300bd25556599d7f61a80f80cfd61465867cb33f140cfd04b0964adea4d0ca`,
with deterministic summary SHA-256
`55c224130c8827d2561bf718d15b8c48cac27dd2475223baf1446d09965b4e63`.
The complete private artifact set is 149,135,382 bytes under the unchanged 256
MiB cap.

All six response-grid engine and corrected-transfer comparisons pass. The
natural-record path has zero exact timestamp joins for every channel and
canonical axis: 75,950 GSC and 39,650 PASC candidate timestamps are missing
from each corresponding reference stream. The frozen
`exact-no-shift-no-interpolation/1` rule explicitly makes a missing join
`insufficient_evidence`; no fitted shift, interpolation, edge change, or
outcome-selected exclusion was used.

No private review plot exists because every selected slice reports
`unavailable_no_matched_production_reference_samples`. Quiet/noisy has zero
eligible matched 60-second windows at both stations; all three catalog contexts
at both stations are unavailable; all 12 GSC and 8 PASC reset/recovery slices
are retained but unplottable; neither instrument class nor required morphology
can be physically reviewed. The frozen absent-review-class rule is also
`insufficient_evidence`. Full non-reconstructive evidence is in
`2026-08-24-exp0008-stage-2-evaluation.{md,json}`; machine-report SHA-256 is
`bf27df3c4dbdb865933eee3897f91707751956393a8e434b6514c3979c613da0`.

## Decision

Retain the successful Stage-1 authorization, both invalid zero-artifact
exporter attempts, and all four invalid sealed-export/no-aggregate attempts.
Do not reinterpret or reuse any sealed artifact. Retain the completed seventh
result as the registered EXP-0008 outcome. Stage 1 is `pass`, response-grid
comparison is `pass`, natural-record comparison and physical review are
`insufficient_evidence`, and scientific Gate C1 is `insufficient_evidence`.

Close EXP-0008 without selecting a detector or picker. A same-lineage retry is
not authorized. Any changed reference/timestamp convention or new corpus must
be registered as a new experiment before access and must not weaken, fit, or
reinterpret this outcome.
