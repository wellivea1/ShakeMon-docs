# EXP-0002 — Corrected real-waveform and ObsPy Gate A comparison

- Status: continued — attempt 1 invalidated; attempt 2 causally valid but
  insufficient for the frozen natural-record exposure floor
- Owner: project maintainer
- Date registered: 2026-08-20
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0031,
  ADR-0034, ADR-0036, ADR-0037, ADR-0038, ADR-0040, SC-WN-01, SC-WN-02,
  SC-WN-03, SC-RS-01, SC-RS-09
- Evidence class: historical scientific replay without a latency claim, plus
  component/analytical comparison; no protected or prospective evidence

## Hypothesis

On the exact retained 2017-010 GSC HN and PASC HH development records, public
commit `e2f062815b7392f7f45d637e310b3ee9ae28f025` produces finite, response-
removed, correctly timed detector-input values after every declared startup and
reset boundary. Its complete response and guarded interior natural-record
output agree with an independently configured ObsPy 1.5.0/evalresp reference
under the frozen stored-time-tag convention and the limits below.

This experiment can contribute to DSP Gate A. It closes Gate A only if the
existing corpus also supplies every required natural-record class. The prior
catalog screen found no clearly usable detection target, so an otherwise clean
differential result remains `insufficient evidence` when impulsive and emergent
local-arrival review is absent.

## Causal information budget

The production run receives records only through each emitted record's last
sample, the exact covering StationXML epoch, previously retained state for the
same stream segment, and the frozen pipeline configuration. It has zero future
sample access. The processing clock advances to record start time only; it is a
deterministic replay clock and supports no receipt-latency claim.

The record-start clock sentence above is retained as the attempt-1 registration
defect. ADR-0040/EXP-0004 supersede only the execution seam: complete archive
records become visible at decoded end-exclusive time and use the exact offset
from the earliest end as their fresh monotonic clock. The corpus, 250 ms
deadline, comparison thresholds, and claim boundary are unchanged.

The ObsPy reference is explicitly offline and noncausal. It may use the complete
bounded comparison segment, a time-domain taper, and an FFT response inversion.
It cannot become a runtime fallback, change production validity, or justify a
warning-time claim. Reference-only future context is reported as such.

## Baselines

- Simple baseline: exact scalar sensitivity plus the prior causal passband;
  response removal remains false.
- Production candidate: ADR-0038 bounded causal full-response correction,
  50 Hz causal integer resampling, metadata-derived orientation, and the exact
  detector-input composition at public commit
  `e2f062815b7392f7f45d637e310b3ee9ae28f025`.
- Independent comparator: ObsPy 1.5.0 evalresp response removal, followed by
  independently constructed SciPy 1.18.0 target and resampling filters. It is
  diagnostic and noncausal, not production-equivalent.

## Data and splits

- Corpus/version: acquisition receipt
  `ca47ee5bd161d55163a2fb92400b2b43f9aeff6b86dc77657583a43ac5c5cdc0`,
  manifest `0d6cabdd2bae8144139a6958ba66be8a563c7e00595c428575940303786b8cc1`,
  plan `ci-gate-a-smoke-2017-010-011-v1`.
- Development split: the first 400 admitted records, ordinals 0 through 399,
  from each of these exact 2017-010 channel-day objects:

  | Source | SHA-256 |
  |---|---|
  | `CI.GSC..HNE` | `0a8e9088e4a759f7b7fca892b185f55744ec903fce0d86c48e4138816543a772` |
  | `CI.GSC..HNN` | `e3a105ab9dba0f5f35571a11bed9d24b16da270cff8a2badfab92de34910544e` |
  | `CI.GSC..HNZ` | `7dbd6826eedb840ac63a0a8b2682e14663e8b8c3e8cb251c7a6a9217b91dd787` |
  | `CI.PASC.00.HHE` | `eea9a13aad992e16f0dbc3f70dcf82bab38a70d1463ac7698189eb1067e57728` |
  | `CI.PASC.00.HHN` | `988375d1b736649b18a29fae03517cea0c46d93130db986a0f42441b1ee541cc` |
  | `CI.PASC.00.HHZ` | `c0d089c46f020c47c8b476afd07b5f02e6c612b7541f332665f860e9601d8f48` |

- Metadata: exact `CI_GSC.xml` hash
  `6c07b86f8a9a6f53119b19703eedbcd58b0a54859c36a9c5a3e9ca22024cfbf2`
  and `CI_PASC.xml` hash
  `8323527c06fb92f082b5fa08f567b09cb6fcc33efb9ec3377008116ae513d158`.
- Catalog context: exact 2017 catalog hash
  `912c84f31fd062450fc5269293b751edbfbeded15419dcfa5e0359808dfe000d`.
- Protected holdout: none defined or accessed. All six streams and the prior
  catalog screen are open development evidence.
- Leakage checks: no threshold, candidate, station, time span, or reference
  convention may change after the first corrected private result. A harness
  defect may be fixed only while retaining the criteria and recording the
  invalid attempt.
- Reference-label limitations: the catalog is incomplete and supplies neither
  analyst onset intervals nor phase truth for this subset. Catalog-context
  windows are not labeled picks, and unmatched exposure is not verified noise.

## Frozen production execution

- Admit the exact original miniSEED and StationXML bytes through production
  readers and the archive-normalization seam; do not build a simplified input
  path.
- Interleave records by start UTC, then canonical source and object ordinal as
  deterministic tie-breakers. Run GSC alone, PASC alone, and both stations
  together in both equal-time station orders. Call `finish` at the end.
- Configuration: one-second coverage windows, 250 ms component deadline,
  component capacities `512/2048/64/32/128/512`, default waveform health,
  0.5–20 Hz correction at 100 Hz, 50 Hz causal resampling, bounded canonical
  orientation, and coherence configuration `2/32/32/4096`.
- Retain, outside every Git worktree, exact inputs, output configuration,
  pipeline statistics, design and value hashes, every unavailable/reset reason,
  per-window validity and time bounds, per-channel resampled values, canonical
  vectors, and aggregate counts. Cap each private output at 256 MiB.
- Do not serialize provider payloads or sample arrays into either repository.

## Frozen independent-response convention

Use an offline environment pinned to Python 3.14, NumPy 2.5.2, SciPy 1.18.0,
and ObsPy 1.5.0. Network access is disabled. Inputs are selected locally with
`read`, `read_inventory`, `Inventory.get_response`, and the exact observation
time. GSC requests native `ACC`; PASC requests native `VEL`.

Evaluate 16,385 endpoint-inclusive frequencies from 0.5 through 20 Hz. Normalize
the complete evalresp transfer by its magnitude at the 1 Hz sensitivity anchor.
Evalresp's default correction-applied convention is primary because stored time
tags already include the declared StationXML correction. Production's direct
coefficient response is reconciled to that convention by multiplying it by
`exp(+j 2 pi f * declared_correction_seconds)`. No fitted or outcome-selected
phase shift is permitted.

For the independently evaluated corrected transfer, multiply the normalized
evalresp response by the exact serialized production SOS/FIR correction, then
divide by the independently constructed fourth-order high-pass/fourth-order
low-pass target and
`exp(-j 2 pi f * known_residual_delay_seconds)`. The known residual is the
production-declared `7 / Fs - declared_correction`; it is not re-estimated from
the comparison.

Primary engine-agreement limits, after the declared correction reconciliation:

- sampled maximum normalized-magnitude difference `<= 1e-6`;
- trapezoidal RMS normalized-magnitude difference `<= 1e-7`;
- absolute mean group-delay difference `<= 5e-6 s`; and
- group-delay-difference spread `<= 5e-6 s`.

Primary corrected-transfer limits remain the frozen EXP-0001 component limits:
maximum magnitude error `<= 0.01`, RMS magnitude error `<= 0.005`, absolute
mean delay error `<= 0.0005 s`, and delay spread `<= 0.00025 s`. Fine/coarse
resolution deltas are reported and conservatively added as before.

## Frozen natural-record convention

For each uninterrupted comparison segment, ObsPy 1.5.0 `remove_response` uses:

- the exact local inventory and stored trace identity/time;
- output `ACC` for GSC and `VEL` for PASC;
- `water_level=None`;
- `pre_filt=(0.25, 0.4, 22.0, 25.0)` Hz;
- `zero_mean=True`, `taper=True`, and `taper_fraction=0.05`.

Apply the independent SciPy fourth-order 0.5 Hz high-pass and fourth-order
20 Hz low-pass target, then the production-declared known residual fractional
delay under the stored-time-tag convention. Apply the independent 65-tap
Hamming 20 Hz anti-alias FIR, causally decimate 100 Hz to the exact 50 Hz UTC
grid, and derive `Z(up), N, E` only from StationXML azimuth/dip direction rows.

Compare only samples that are production-valid and lie at least
`ceil(0.05 * segment_duration) + 60 s` from both ends of the uninterrupted
reference segment. This edge rule is frozen before execution and excludes the
entire ObsPy time taper plus additional deconvolution/filter settling. Never
count gaps, unavailable windows, startup, or excluded edges as quiet exposure.

For each of six channels and both canonical station outputs, require:

- at least 30,000 matched valid 50 Hz samples per station overall;
- every compared value finite and every timestamp exactly matched;
- normalized RMSE `<= 0.02`, using reference RMS as denominator;
- production/reference RMS ratio in `[0.98, 1.02]`;
- absolute-peak ratio in `[0.95, 1.05]`;
- zero-lag Pearson correlation `>= 0.995`; and
- the best normalized cross-correlation over integer lags `[-2, 2]` occurs at
  lag zero. A reference RMS at or below `1e-20` is `insufficient evidence`, not
  a pass.

## Natural-record review slices

Select without inspecting corrected/reference disagreement:

1. the lowest-robust-RMS and highest-robust-RMS eligible 60-second interval per
   station, excluding gaps, edge guards, and catalog-context intervals;
2. up to two catalog-context intervals per station ranked first by descending
   catalog magnitude, then ascending epicentral distance, then event time, when
   their fixed constant-velocity plausible-arrival interval intersects the
   retained record span; and
3. every retained real gap/reset boundary plus its first post-reset valid
   interval.

For each selected interval retain a private diagnostic plot and machine metrics
for raw counts, scalar physical values when available, production resampled and
canonical values, independent reference, validity, reset, unit, and explicit
delay. Review finite scale, sign, component identity, visible edge behavior,
phase/morphology, and unexplained impulses. Plots are review aids, not evidence
of detector accuracy.

## Metrics and slices

### Primary

- exact input and output hashes; records admitted/rejected;
- total, complete, incomplete, corrected, resampled, canonical, and valid
  windows/samples with every denominator;
- startup/reset/unavailable exposure and recovery time by source and reason;
- engine and corrected-transfer metrics for all six exact epochs;
- natural-record metrics for all six channels and both canonical stations;
- isolated-versus-combined and equal-time-order deterministic value/hash
  equality; hard failures and poison state.

### Secondary

- design derivations/reuses and construction time, reported without a frozen
  performance claim;
- scalar/passband baseline differences;
- private diagnostic plot hashes and selected interval identities;
- ObsPy warnings, sensitivity discrepancies, preprocessing history, edge
  exclusion, and compared/excluded sample counts.

### Protected slices

None. GSC strong motion and PASC broadband remain separate development slices.
Report each component, quiet/noisy selections, catalog-context selections,
gaps/resets, incomplete windows, and unavailable reasons separately.

## Resource and latency budget

- Hardware/profile: local Windows CPU path; record OS, CPU, logical cores, RAM
  when available, Rust/Python and package versions.
- Maximum queue/batch wait: production remains causal with the registered
  250 ms component deadline. Offline ObsPy has no latency role.
- Memory/CPU/GPU budget: production caps remain unchanged; reference private
  artifact `<= 256 MiB`; one station or one response grid at a time; CPU only.
- Required fallback: typed unavailable output with original records and prior
  representations retained. No ObsPy, scalar, legacy, or pass-through fallback
  may claim response removal.

No wall-clock result from historical accelerated replay is a transport,
arrival-to-output, warning-time, throughput, or operational SLO claim.

## Calibration and uncertainty test

There is no detector probability or pick uncertainty to calibrate. Numerical
resolution, edge exclusion, matched/excluded counts, reference convention, and
per-slice error distributions are reported. Catalog-context intervals carry no
phase-truth label.

## Failure-mode tests

- corrupt input hash, wrong source/epoch/rate/unit, missing response, and an
  output path inside any Git worktree refuse before private output promotion;
- a gap clears sample state, restarts the 30-second correction validity, and
  does not affect the other station;
- isolated/combined station execution, equal-time order, repeat run, and final
  flush preserve deterministic station outputs;
- any ObsPy parse/evalresp warning or sensitivity mismatch is retained rather
  than suppressed from evidence;
- missing matched timestamps, non-finite output, an unhandled reference edge,
  exceeded artifact cap, or a metric outside its frozen limit fails the
  applicable comparison; and
- no private payload, sample array, plot, or reconstructive derivative appears
  in Git status or a source archive.

## Promote criteria

Promote this Gate A contribution only if every engineering invariant, all six
response comparisons, all channel/canonical natural-record metrics with
sufficient samples, deterministic cross-station cases, and full local CI pass
without changing the criteria. The report must include every exclusion,
unavailable interval, warning, and negative result.

DSP Gate A itself passes only if the selected real-record set also supplies its
required quiet/noisy, impulsive/emergent, broadband/strong-motion, and
gap/transition classes and no unbounded pick-invalidating defect remains. When
the corpus lacks a required class, verdict is `insufficient evidence` even if
this component is promoted.

## Continue criteria

Continue under the same frozen limits when an implementation or harness defect
has a specific causal explanation and can be fixed without changing the
production candidate, corpus slice, reference convention, or metric threshold.
Record every invalidated attempt. A genuinely different reference convention
or production contract requires a successor registration and, when material,
an ADR.

## Kill criteria

Kill or roll back the candidate for this stream class if it needs future
production samples, a looser post-result threshold, a fitted time shift,
provider-specific embedded coefficients, hidden exclusion, silent fallback,
unbounded state/artifact size, or suppressed invalid/unavailable exposure.

## Provenance and rights

- Code/model/weights: Rust production path; project-authored offline Python
  harness; ObsPy/evalresp, NumPy, and SciPy references; no learned model or
  weights.
- Data/provider terms: `scedc-aws-direct-grant/2026-08-16`; SCEDC dataset DOI
  `10.7909/C3WD3xH1`; CI network DOI `10.7914/SN/CI`. Raw and derived sample
  payloads remain outside every Git worktree and are not redistributed.
- License expression: public project code remains `GPL-3.0-only`; reference
  package licenses are recorded before adding a lock or harness. Installing an
  offline comparator does not add it to the production runtime.
- Patent/FTO notes: standard response evaluation, FFT deconvolution,
  Butterworth, FIR, correlation, and coordinate-transform methods; no patent or
  legal-clearance claim.

## Results

### Attempt 1 — invalid causal harness, retained defect observations

The pre-existing `gate_a_spike` example was run after this registration at the
frozen 250 ms deadline. GSC emitted 2,741 frames: 1,860 one-component, 879
two-component, and two complete. PASC emitted 1,214 frames: 946 one-component,
230 two-component, and 38 complete. Both stations reported zero available,
zero hard failures, and no poisoned pipeline. Every complete window shown by
the diagnostic reached a typed resampling refusal on its nonzero instrument
phase.

The attempt is **not a valid EXP-0002 result** for three reasons:

1. it handed an entire record to the pipeline while advancing the replay clock
   only to that record's start, exposing samples later than the declared clock;
2. it sorted records by start rather than their earliest complete-record
   availability/end time; and
3. it did not call the registered final flush.

The incomplete-window counts therefore cannot be interpreted as causal
availability or latency. They are retained so the invalid attempt is not
silently erased.

A secondary five-second diagnostic, which is not substituted for the frozen
250 ms condition, emitted 2,735 GSC frames with 130 incomplete and 2,605
complete, and 1,211 PASC frames with 51 incomplete and 1,160 complete. One
complete window per station was correction-unavailable because of an internal
processing-basis reset. The remaining complete windows still could not produce
a detector-ready frame because the version-1 resampler requires Unix-zero input
and output grids while the admitted exact phases are 8.300–8.394 ms.

That resampling finding is independent of the invalid replay clock: inspection
of the typed predicate proves any complete window at the retained phase is
refused. ADR-0039 and the pre-registered EXP-0003 now own the bounded repair.
The causal archive-clock and component-recordization/deadline question remains
open and will require a successor EXP-0002 attempt without changing this
experiment's primary limits.

No ObsPy environment was installed and no ObsPy/evalresp response or waveform
result was inspected in attempt 1.

ADR-0039/EXP-0003 subsequently removed the independent phase-grid blocker in
public commit `38aa05b157ed3aba6c61e3644aa9cf70d0b0a570`. The same explicitly
noncausal five-second diagnostic now reaches 1,819 available GSC frames and
1,156 available PASC frames with zero hard failures and no poisoned pipeline.
Those counts are retained only as EXP-0003 reachability confirmation. They do
not repair or supersede this experiment's invalid attempt 1.

### Attempt 2 — causal archive execution; insufficient comparison exposure

ADR-0040/EXP-0004 executed the same frozen first 400 records per component no
earlier than each complete record's decoded end-exclusive time, at the unchanged
250 ms deadline, with one explicit final flush. Public implementation commit
`a6ca449f30fcde636e640973aa93d9c4ab3b8ebd` plus validation hardening commit
`6aece2df7fb7d18bfc162f05f785b5862ae98483` pass the complete local gate with
882/882 nextest tests and zero skipped.

GSC emitted 2,742 frames, zero available and 2,742 unavailable. PASC emitted
1,217 frames, 22 available and 1,195 unavailable. Both executions had zero hard
failures, no poisoned pipeline, and exactly one final flush. Combined and
reversed-station executions preserved exact global and station-local scientific
hashes. This is a valid class-4 causal archive-packetization result without a
transport-latency claim; it does not estimate a live completion rate.

The frozen independent comparison requires at least 30,000 matched valid 50 Hz
samples per station. Before validity and edge exclusions, the maximum possible
exposure is zero samples for GSC and 1,100 for PASC (22 one-second frames times
50 samples). The registered minimum therefore cannot be met. No ObsPy output or
natural-waveform disagreement was inspected, and the attempt verdict is
**insufficient evidence**, not fail or pass. Exact value-free hashes, counts,
fault results, and claim limits are recorded in
`../reports/2026-08-20-causal-archive-availability.md` and `.json`.

## Decision

Continue, but do not run ObsPy on exposure that cannot satisfy its frozen
minimum and do not weaken the 250 ms deadline after seeing the counts. Promote
only ADR-0040/EXP-0004's execution boundary. Attempt 1 remains invalidated;
attempt 2 remains insufficient for EXP-0002, DSP Gate A, and C0.

The next attempt requires a pre-registered causal recordization/reorder
successor or new legally permitted evidence source. It must preserve all
unavailable and late exposure and separately justify any per-channel watermark,
supported-stream exclusion, partial-record interface, transport capture, or
modeled-latency boundary.
