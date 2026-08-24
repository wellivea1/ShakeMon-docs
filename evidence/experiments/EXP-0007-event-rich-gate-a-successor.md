# EXP-0007 — Event-rich Gate A corpus and coverage-watermark successor

- Status: complete — exact availability request stopped with six GSC event-day
  strong-motion objects absent; no object acquisition, Stage 1, or Stage 2
- Owner: project maintainer
- Date registered: 2026-08-24
- Related iteration/gates/risks: Iterations 1.5 and 3, DSP Gate A, C1,
  ADR-0030, ADR-0031, ADR-0034, ADR-0036, ADR-0038, ADR-0039, ADR-0040,
  ADR-0041, ADR-0044, EXP-0002, EXP-0005, R1, R2, R3, R6, R7, R9, R15,
  SC-RA-07, SC-WN-01, SC-WN-02, SC-WN-03, SC-SP-01, SC-RS-01,
  SC-RS-09
- Evidence class: future historical scientific replay without a latency claim;
  listing/acquisition checks are component/provenance evidence only
- Frozen machine registration:
  `EXP-0007-event-rich-gate-a-execution-registration.json`, SHA-256
  `654721565b4d4f56a60f6303baff2ce8961f52c05361f0ff483ff4875028a033`

## Hypothesis

The exact two-station, four-day Southern California development corpus frozen
here supplies enough bounded, causally replayable broadband and strong-motion
coverage for both stations to retain at least 30,000 eligible valid 50 Hz
samples after the unchanged EXP-0002 edge rule, while three catalog-selected
event windows add natural-arrival morphology absent from the closed EXP-0005
slice.

On that corpus, the unchanged ADR-0041 shared production detector-input chain
will preserve station isolation, exact declared stream identity, causal
availability, all unavailable exposure, and the frozen ObsPy/evalresp
comparison limits. DSP Gate A may pass only if both Stage 1 and Stage 2 pass and
the physical review actually observes the required quiet/noisy, impulsive/
emergent, broadband/strong-motion, and continuity classes. Absence of a class
is `insufficient evidence`; it is not permission to select another interval
after inspecting disagreement.

This experiment cannot select or tune a detector, establish a phase-pick
metric, pass the ADR-0040 250 ms path, or support a live-latency, warning-time,
warning-capability, or operational claim.

## Why this is a new lineage

EXP-0005 is complete and immutable. It froze the first 400 admitted records of
the exact 2017-010 GSC/PASC objects. Its valid Stage 1 retained 83,700 GSC and
14,300 PASC candidate-valid samples; the paired 30,000-sample authorization was
false, so Stage 2 was prohibited and C1 was `insufficient evidence`.

This registration does not weaken that floor, alter its edge convention, reuse
its GSC-only pass as paired authorization, or relabel either invalid predecessor
attempt. It creates a new development lineage with exact additional object keys
and catalog-selected event intervals before any new event-day waveform body is
requested. EXP-0005 remains the baseline and negative result.

## Causal information budget

Before registration, selection may use only the already acquired 2017 SCEDC
catalog, the accepted source/terms records, the existing acquire-only builder,
the closed EXP-0005 value-free report, and prior engineering observations from
2017-010/011. The selection must not use a sample value, corrected waveform,
reference disagreement, detector output, or new event-day object body.

After this registration is committed:

1. the availability stage may issue only the 11 exact bounded listing requests
   derived from the frozen request and may observe object keys, sizes, ETags,
   pagination, provider responses, and request timing;
2. acquisition may retrieve or re-verify only the 27 resolved objects, hash
   their bytes, and perform bounded structural admission without producing a
   scientific verdict;
3. an additive receipt-bound registration must freeze the resolved manifest,
   receipt, every object hash, execution configuration, package versions, and
   commands before Stage 1 output is inspected;
4. Stage 1 may expose a complete normalized record only at its decoded end-
   exclusive UTC and exact fresh monotonic offset, through the ADR-0041
   expected-stream registry, coverage frontiers, station watermark, and shared
   Rust downstream chain;
5. Stage 2 remains unreachable unless both exact stations meet the frozen
   Stage-1 floor and every registered invariant passes. The offline reference
   may then use the complete bounded comparison segment under the unchanged
   EXP-0002 convention, but can never enter the production path.

No result may use a later record, future sample, complete archive, reference
value, or catalog outcome to revise an already emitted production window.

## Baselines

- Closed exposure baseline: EXP-0005 version-2 Stage 1, including both invalid
  attempts and the valid GSC/PASC 83,700/14,300 result.
- Deadline/recordization baseline: unchanged ADR-0040/EXP-0004 complete-record
  replay at 250,000,000 ns. It is not rerun with a longer deadline.
- Current candidate: unchanged ADR-0041 coverage-watermark staging and the
  shared production health/correction/resampling/orientation/coherence chain,
  with an additive event-rich runner/configuration boundary.
- Independent scientific reference, conditionally reachable only after Stage
  1: the exact EXP-0002 ObsPy 1.5.0/evalresp, NumPy 2.5.2, and SciPy 1.18.0
  convention. It is offline and non-authoritative.

## Data and splits

### Frozen acquire-only request

The exact request is
`EXP-0007-event-rich-gate-a-corpus-request.json`, SHA-256
`291481bc04b1050a13100b5065c3731f9fa6794688f216185be54d21d2ffc187`,
plan `ci-gate-a-development-2017-010-011-234-262-v1`.

The existing public corpus builder deterministically verifies this unresolved
request as:

| Quantity | Frozen value |
| --- | ---: |
| Stations | 2 |
| UTC days per station | 4 |
| Station-days | 8 |
| Continuous waveform objects | 24 |
| StationXML objects | 2 |
| Annual catalog objects | 1 |
| Total objects | 27 |
| Listing requests | 11 |
| Listing + object operations before retries | 38 / 1,000 |

The exact stream families are `CI.GSC..HN[ZNE]` and
`CI.PASC.00.HH[ZNE]`, each at the existing declared 8,393,000 ns station-local
phase. Days are 2017-010, 2017-011, 2017-234, and 2017-262. All are
development evidence. No protected holdout is defined or accessed.

The request intentionally has no availability snapshot. Missing keys, provider
stop signals, a projected byte/call limit violation, or a source-identity
mismatch stop this acquisition lineage; they do not authorize a station,
channel, location, or day substitution.

### Catalog-only event selection

The already acquired annual catalog SHA-256 is
`912c84f31fd062450fc5269293b751edbfbeded15419dcfa5e0359808dfe000d`.
It parsed 16,344 events with zero rejected rows under the existing bounded
parser. Before this registration, only catalog identity, origin, magnitude,
quality, geometry, and constant-velocity plausibility were used to freeze:

| Event | Origin UTC | Catalog magnitude | Context station | Epicentral distance | Registered interval |
| --- | --- | --- | --- | ---: | --- |
| `37980632` | 2017-08-22 19:51:59.45 | 4.12 `w` | GSC | 67.784800 km | 19:47–20:02 UTC |
| `37766535` | 2017-09-19 06:20:44.37 | 3.61 `l` | PASC | 28.361816 km | 06:16–06:31 UTC |
| `38006496` | 2017-09-19 18:45:43.78 | 3.65 `l` | GSC | 118.106870 km | 18:41–18:56 UTC |

The arrival bounds are not phase picks or proof that a waveform is detectable.
The catalog is incomplete below its completeness magnitude. A catalog-
unmatched interval is not verified noise.

### Frozen execution intervals

For every exact station/stream, admit only complete source records whose sample
interval intersects one of these half-open UTC spans; retain the complete
record and recordization availability, but include only samples inside the
registered scientific span in the comparison denominator:

1. 2017-01-10 00:00:00–00:15:00 — prior continuity/gap/reset and unmatched
   development exposure;
2. 2017-01-11 00:00:00–00:15:00 — complete-coverage quiet/noisy candidate
   exposure, not verified noise;
3. 2017-08-22 19:47:00–20:02:00 — event `37980632` context;
4. 2017-09-19 06:16:00–06:31:00 — event `37766535` context;
5. 2017-09-19 18:41:00–18:56:00 — event `38006496` context.

Records outside these spans remain source data but cannot contribute a sample,
frontier, eligibility denominator, selection statistic, or reference metric.
The runner must report records considered, selected, boundary-overlapping, and
excluded by interval for every object.

### Leakage controls

- New 2017-234/262 waveform object bodies were not requested, retrieved,
  decoded, or inspected before this registration.
- Existing 2017-010/011 development bytes and prior reports are not untouched
  evidence and are labeled as such.
- No threshold, model, detector output, corrected/reference disagreement,
  robust-RMS ranking, waveform morphology, or private result influenced the
  station/day/event/interval selection.
- This corpus may be inspected and reused for development; it can never become
  an untouched protected holdout.
- A later protected comparison requires a separately frozen station/time/event-
  family registry, access log, power calculation, DSP Gate B, and new untouched
  evidence.

### Reference-label limitations

The annual catalog supplies event context, not reviewed phase truth or onset
intervals. Event-window review can establish whether the representation is
physically plausible and whether impulsive/emergent classes are present. It
cannot score pick accuracy, recall, precision, false picks, or calibration.

## Metrics and slices

### Stage 1 — value-free authorization

For each exact station and run, report:

- request, resolved-manifest, receipt, execution-registration, object, metadata
  snapshot/epoch/response, configuration, schedule, decision, summary, and
  scientific-output hashes;
- object bytes and admitted/rejected/considered/selected/overlap/excluded record
  counts;
- decided, complete, unavailable, eligible, degraded, ineligible, startup,
  reset, gap, edge-excluded, and candidate-valid denominators;
- exact recordization-wait, component-spread, frontier-lag, retained-state,
  batch, and wall-execution distributions as sentinel/component observations;
- every hard failure, poison state, unexpected stream, unregistered record,
  overload, pending record/window/slice, partial EOF, and output-cap result;
- exact station summary, replay-group summary, and scientific-output equality
  between isolated and combined runs, and exact schedule/decision equality
  between combined station orders.

Each station must retain at least 30,000 candidate-valid 50 Hz samples after
the unchanged `ceil(0.05 × uninterrupted-segment duration) + 60 s` guard at
both ends. Stage 2 is authorized only when both exact stations meet that floor
and every Stage-1 invariant passes. A single-station pass is not authorization.

Required runs are GSC isolated, PASC isolated, GSC then PASC, and PASC then
GSC. Stage 1 is value-free and capped at 16 MiB per no-clobber result outside
every Git worktree.

### Stage 2 — frozen scientific comparison

Reuse the complete EXP-0002 reference convention without fitted shifts,
outcome-selected exclusions, or changed thresholds. For all six channels and
both canonical station outputs require:

- at least 30,000 exactly timestamp-matched valid 50 Hz samples per station;
- finite values and exact timestamps;
- normalized RMSE `<= 0.02` using reference RMS;
- production/reference RMS ratio in `[0.98, 1.02]`;
- absolute-peak ratio in `[0.95, 1.05]`;
- zero-lag Pearson correlation `>= 0.995`; and
- best normalized cross-correlation over integer lags `[-2, 2]` at lag zero.

Reference RMS `<= 1e-20`, missing timestamp joins, absent required class, or
insufficient samples is `insufficient evidence`, never pass. Report response-
grid engine agreement and corrected-transfer metrics under the unchanged
EXP-0002 limits as well.

### Gate A review classes

- Quiet/noisy: select the lowest- and highest-robust-RMS eligible 60-second
  interval per station by the frozen rule, while reporting catalog context
  separately. These are development contrast slices, not certified noise.
- Impulsive/emergent: review all three predeclared catalog-event intervals
  without candidate names. Gate A requires at least one observed example of
  each morphology; otherwise the verdict is `insufficient evidence`.
- Instrument: report GSC strong motion and PASC broadband separately.
- Continuity: retain the valid EXP-0005 gap/reset class and review every new
  observed gap/reset/metadata boundary plus its first recovery interval.
- Context: report every registered interval, component, station, catalog event,
  unavailable reason, and exclusion separately. No bad slice may disappear
  into an aggregate.

### Protected slices

None. This is development evidence. No protected detector comparison, power
freeze, calibration corpus, or holdout access is authorized.

## Resource and latency budget

- Hardware/profile: local Windows CPU; record OS, processor, logical cores,
  RAM, Rust, conditional Python/reference packages, and exact commits.
- Runner limits: retain ADR-0041's 100,000-record, seven-day, 200,000-decision
  hard ceilings and every tighter group/stream/window/slice bound. The five
  registered intervals cannot be expanded after output.
- Stage-1 artifacts: four value-free JSON results, each `<= 16 MiB`, written
  atomically without replacement outside every Git worktree.
- Stage-2 artifacts: one station/reference segment at a time; private values,
  plots, and metrics together `<= 256 MiB`; no provider payload or reconstructive
  derivative in either repository.
- Component deadline: ADR-0040 remains exactly 250 ms and unpassed. The
  coverage-watermark successor does not reapply, lengthen, or relabel it.
- Required fallback: typed unavailable/barrier or typed run failure. No all-day
  substitution, one-component fallback, scalar correction, pass-through,
  ObsPy runtime fallback, hidden stream exclusion, or changed interval.

Historical release availability is not a server receipt. Wall execution time
is diagnostic only. No transport, live completion, throughput, warning-time,
or operational SLO follows.

## Calibration and uncertainty test

Neither stage emits detector probability or pick uncertainty. Stage 1 reports
exact integer denominators and release provenance. Stage 2 reports numerical
differences, reference limitations, sample counts, and all exclusions. Catalog
event context carries no phase-truth certainty. No detector calibration occurs.

## Failure-mode tests

- request or execution-registration hash mismatch; unavailable/unplanned key;
  absent terms/citation; resolved-manifest, receipt, object-size/hash, metadata,
  epoch, response, stream, phase, timing-basis, or interval mismatch;
- missing vertical/horizontal role; foreign network, station, location, channel,
  day, or event; duplicate/ambiguous role or object;
- record outside every interval influencing any frontier or denominator;
  boundary-overlap off-by-one, future-record exposure, unequal recordization,
  input/station permutation, equal release, prefix append, late-after-decision,
  gap, overlap, reset, partial EOF, and stalled/missing stream;
- record, span, group, stream, decision, pending-state, fanout/slice,
  serialization, private-output, memory, and time-limit failure atomicity;
- any Stage-2 execution while Stage 1 is unauthorized; missing/non-finite/
  shifted timestamps; outcome-selected interval, edge, or reference convention;
- private path, sample value, StationXML body, provider payload, reconstructive
  derivative, unredacted object diagnostic, or protected-result marker in Git or
  public source archive.

## Promote criteria

Promote the event-rich runner/configuration boundary only if exact configuration
and receipt admission, interval filtering, causal release, all denominators,
station isolation, permutations, bounds, no-clobber/privacy, synthetic/fault
regressions, and the complete local repository gate pass.

Promote this contribution as DSP Gate A **pass** only if:

1. both exact stations meet the unchanged Stage-1 floor;
2. Stage 2 passes every response-grid, corrected-transfer, six-channel,
   canonical-station, exact-timestamp, and determinism criterion;
3. quiet and noisy development contrasts, at least one impulsive and one
   emergent event morphology, both instrument classes, and a continuity/
   reset case are physically reviewed;
4. unsupported cases and all exclusions remain explicit; and
5. no known defect capable of invalidating a development pick remains
   unbounded.

Any missing class or insufficient denominator makes Gate A `insufficient
evidence`. A numerical threshold miss makes the applicable research/component
criterion `fail`. Neither result selects a detector baseline.

## Continue criteria

Continue only for a specific implementation, acquisition, or harness defect
that can be corrected without changing station, location, channel, day, event,
interval, phase, sample floor, edge/reference convention, metric threshold,
evidence class, or claim boundary. Retain every invalid attempt.

A new provider, station/day/event substitution, degraded representation,
partial-record interface, capture-fitted latency model, protected corpus, or
material reference convention requires another registration and, when the
architecture/rights boundary changes, an ADR.

## Kill criteria

Kill or stop this lineage if it requires an unregistered provider object,
future sample, arrival-inferred dependency, silent gap/barrier bridge, emitted-
window revision, longer post-result deadline, selected exclusion, fitted phase
shift, suppressed disagreement, unbounded resource/output, private payload in
Git, or latency/operational relabeling.

An unavailable exact key or provider stop signal kills acquisition for this
exact request. It does not authorize a nearby day or channel replacement.

## Provenance and rights

- Code/model/weights: Rust modular-monolith acquisition, archive admission,
  ADR-0041 stager, and shared production analyzers; conditional project-owned
  offline Python reference; no learned model or weights.
- Data/provider terms: `scedc-aws-direct-grant/2026-08-16`, SCEDC dataset DOI
  `10.7909/C3WD3xH1`, CI network DOI `10.7914/SN/CI`; exact S3 keys and hashes;
  no dataselect polling, credentials, Japan data, or provider mixing.
- Retrieval caps: ADR-0031 Gate-A-development limits, maximum four concurrent
  GETs, two new requests/s, three transient retries, stop on authorization,
  permanent-not-found, integrity, terms, throttling, blacklisting, or provider
  warning.
- Publication: raw waveform, catalog, phase, StationXML, labeled window,
  reconstructive derivative, and public trained-weight redistribution remain
  prohibited by default. Only non-reconstructive manifests, hashes, citations,
  aggregate results, and diagnostic summaries may enter the public boundary.
- License expression: project-authored public code remains `GPL-3.0-only`;
  provider data are not relicensed. Conditional offline reference packages must
  be locked and inventoried before Stage 2 and do not enter production runtime.
- Patent/FTO: standard archive listing, hashing, bounded buffering, watermarks,
  response evaluation, filters, resampling, correlation, and coordinate
  transforms; no patent, FTO, provider-service, or legal-clearance claim.

## Results

Internal PR #49 merged this registration as
`564516a3de81c13af71da4c07cac388db55a3712` before the listing request.
At `2026-08-24T12:38:10Z`, the exact current public tree issued all 11 bounded
listing requests over TLS 1.3. Every response was HTTP 200 XML; zero redirects,
retries, proxy use, plaintext fallback, or object-payload requests occurred.

Reconciliation found 21 of 27 planned objects and 96 unplanned observations.
The six absent objects are GSC empty-location `HNE`, `HNN`, and `HNZ` on both
2017-234 and 2017-262. PASC resolves on all four days; GSC resolves only on the
two already acquired January days. The 21 resolved objects total 225,213,673
bytes, but exact-key completeness is required, so the deterministic manifest
retains six unresolved objects and `transfer_ready: false`.

The implementation did not treat the 96 unplanned observations as substitutes.
`acquire` was not invoked and no new waveform, StationXML, or catalog body was
requested. Stage 1 and Stage 2 remain unrun. Full hashes, transport evidence,
per-day denominators, claim limits, and the focused 60/60 corpus-tool result are
retained in `../reports/2026-08-24-exp0007-availability.{md,json}`.

## Decision

EXP-0007 stops at availability under its frozen kill rule. Retain the private
listing evidence and exact negative result. Do not acquire the partial manifest,
substitute an unplanned key, or reuse the event-rich PASC-only availability as
paired Stage-1 authorization. DSP Gate A and C1 remain `insufficient evidence`.

Any replacement event-rich strong-motion station/day request requires a
separate registration before another listing query. It may use this result as
development availability evidence, but it cannot rewrite EXP-0007's station,
channel, day, event, interval, or verdict.
