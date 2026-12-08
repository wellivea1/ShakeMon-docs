# EXP-0019 — System-level comparison of ShakeMon against archived GlobalQuake 0.11.0

- Status: `proposed` (criteria are **not frozen**; requires maintainer review and
  explicit sign-off before registration freeze, protected-corpus acquisition, or
  any promotion claim)
- Owner: project maintainer
- Date proposed: 2026-12-08
- Date registered / frozen: pending maintainer sign-off
- Related iteration/gates/risks: Map + alert milestone; GlobalQuake parity
  ([operator-parity.md](../../../guide/operator-parity.md)); Iterations 4–10;
  DSP Gate A/B; scientific lanes S1/S2; [ADR-0080](../../decisions/0080-use-qualified-count-domain-passband-for-first-detector-development.md),
  [ADR-0081](../../decisions/0081-proportionate-development-and-bounded-task-completion.md),
  [ADR-0113](../../decisions/0113-development-registration-of-additional-qualified-verticals.md),
  [ADR-0114](../../decisions/0114-vertical-only-station-mode.md); planning docs
  [02](../../planning/02-evaluation-goals.md),
  [03](../../planning/03-iterative-build-plan.md),
  [08](../../planning/08-detection-and-phase-picking-evidence-plan.md),
  [09](../../planning/09-validation-datasets-and-corpus-plan.md), and
  [11](../../planning/11-regional-statistical-power-and-latency-budget.md)
- Evidence class if executed:
  - **Stage A (exposed development comparison):** Class 4 — historical
    scientific replay on previously exposed Southern California inputs under an
    authored packet-availability schedule (no real-world transport or warning
    latency claim; no protected selection claim).
  - **Stage B (protected primary comparison):** Class 4 — historical scientific
    replay on an untouched, access-logged Southern California primary corpus for
    scientific detection, picking, association, source, and ground-motion
    metrics; Class 2 (captured-latency replay) or Class 3 (capture-fitted
    modeled-latency replay) for end-to-end site-alert and warning-opportunity
    timing **only** once recorded provider-arrival timing and a monitored
    synchronized UTC clock exist.

> **Important scope boundary:** This document is a **proposed** comparison plan.
> Every numerical threshold, matching window, and promote/continue/kill rule
> below is `[PROPOSED — UNFROZEN]` until the maintainer reviews and freezes it
> prior to any protected run. This plan does **not** select or modify
> ShakeMon's detector, does **not** authorize protected-corpus access, and
> scopes all parity claims strictly to the pinned archived GlobalQuake
> `0.11.0_pre-2` source — never to proprietary post-1.0 GlobalQuake releases.

## Hypothesis

When fed identical original miniSEED waveform records, matched StationXML
metadata epochs, a declared common station roster, and the same causal packet
availability schedule over continuous Southern California exposure (covering
both cataloged earthquake intervals and adjudicated quiet/noisy intervals), a
frozen ShakeMon scientific candidate can be compared reproducibly against the
archived GlobalQuake `0.11.0_pre-2` comparator across station detection, phase
picking, event association, location, magnitude, ground motion, site-alert
lifecycle, and unavailable/withheld output rates.

Specifically, before any detector or pipeline promotion, the paired evaluation
tests three falsifiable questions:

1. **Station-level sensitivity and specificity:** Whether a frozen ShakeMon
   detector candidate matches or improves upon archived GlobalQuake
   `0.11.0_pre-2` station-event detection recall and onset timing on adjudicated
   real arrivals without exceeding an acceptable adjudicated false-candidate
   rate per station-hour on continuous exposure (closing the observed
   development specificity gap where unselected ShakeMon count lanes emitted
   43–46 candidates — 43 default, 46 with opt-in quiet hold — vs. 8 GlobalQuake
   station events [7 valid, 1 invalid] in the nominal 900 s cut, and 22–24 vs.
   0 in the catalog-unmatched cut).
2. **Event, source, and ground-motion parity:** Where both systems receive
   eligible inputs (three-component triplets for ShakeMon's native path, or
   vertical-only streams once ADR-0114 Stages 2–3 exist), whether ShakeMon
   achieves non-inferior event recall, location/origin accuracy, scale-pure
   magnitude accuracy, and instrumental shaking accuracy while keeping
   duplicate declarations, incorrect merges, catastrophic locations, and
   unexplained withdrawals within frozen limits.
3. **Site-alert lifecycle and explicit unavailability:** Whether ShakeMon
   exposes honest unavailable/withheld states (response refusals, closed
   prefixes, warmup, gaps, poor geometry, unsupported magnitude scale) without
   silent coercion, and delivers revisioned, cancellable, expiring site
   decisions at matched causal clock boundaries.

Any sufficient miss on a frozen primary criterion is `fail`. Missing human
adjudication, unclosed DSP Gate B, missing protected holdout, underpowered
strata, or unimplemented upstream stages (such as ADR-0114 Stages 2–4 on
vertical-only inputs or small-event magnitude scaling below Mw 5) are recorded
explicitly as `insufficient_evidence`, never coerced into a pass.

## Causal information budget

At every output time `t`, both ShakeMon and the archived GlobalQuake
`0.11.0_pre-2` comparator may consume only:

- original miniSEED records whose declared availability timestamp is at or
  before `t`;
- exact StationXML metadata epochs valid at the sample timestamps (pinned before
  the run);
- causal per-station filter, noise, detector, and picker state computed solely
  from samples at or before `t` (plus any explicitly declared finite refinement
  or post-onset observation window, charged directly to observation wait
  `L_pick` per Document 08 §5.3 and Document 11 §4);
- previously emitted causal station observations and hypotheses at or before
  `t`.

Neither system may use future samples beyond its declared causal observation
window, retrospective catalogs, analyst picks, ShakeMaps, post-hoc threshold
tuning, or outcome-selected station/interval exclusions. Lookahead outside
declared refinement wait is zero.

### Clock model and availability schedules

Results must keep all clock domains separate per
[Document 02 §3](../../planning/02-evaluation-goals.md#3-exact-clocks-and-latency-decomposition)
(`t_0`, `t_P1`, `t_I,x`, `t_rxP`, `t_norm`, `t_pick`, `t_hyp`, `t_source`,
`t_observed`, `t_gm`, `t_policy`, `t_pub`, `t_client`, `t_visual`, `t_audio`,
`t_action`, and evidence age `A_evidence`).

Two distinct availability schedules are defined and may never be conflated:

1. **Authored record-end availability schedule (Stage A and Class 4 Stage B):**
   - Each original miniSEED record becomes available at `ceil(corrected_record_end)`
     in integral Unix milliseconds, advancing on deterministic 100 ms schedule
     ticks (matching the pinned harness in
     [globalquake-paired-event-37829048-20261128.json](../../../target/validation/globalquake-paired-event-37829048-20261128.json)).
   - Preserves original corrected sample UTC, record byte order, and per-station
     sequence order.
   - Measures **scientific accuracy and relative internal/observation timing
     under identical availability only**. Supplies **no** claim of real-world
     transport latency (`L_transport`), absolute warning time (`W_x`), or live
     provider delay.
2. **Captured-latency or capture-fitted modeled-latency schedule (optional
   Class 2/3 Stage B extension):**
   - Uses original recorded provider packet-arrival timestamps (`t_rxP`) from a
     monitored-clock capture (Class 2), or a versioned packetization/transport
     model fitted to monitored-clock capture data (Class 3).
   - Required before reporting absolute warning lead (`W_x`), retained warning
     opportunity (`R_x,r`), or live delivery parity.
   - Blocked until the host UTC synchronization/clock-offset policy is decided
     and clock uncertainty is recorded on every capture.

### Known comparator clock and routing differences (must be logged per run)

Prior matched controls
([2026-11-28 report](../reports/2026-11-28-manhattan-beach-live-and-archive.md#globalquake-parity-decisions))
documented three structural behaviors of archived GlobalQuake `0.11.0_pre-2`
that every paired run must record explicitly rather than silently hiding:

- **Decoder timestamp offset:** Legacy `seisFile` header UTC ran 91–97 µs
  earlier than corrected miniSEED sample times (`header_start_delta_ns` and
  `header_end_delta_ns` in `[-97_000, -91_000]` ns), and `BetterAnalysis`
  millisecond flooring ran 391–397 µs earlier (`analysis_floor_delta_ns` in
  `[-397_000, -391_000]` ns).
- **Cross-station fanout order:** GlobalQuake's periodic receiver fanout
  preserved per-station record order while reordering cross-station delivery
  (92 positions in event `37829048`, 100 positions in the catalog-unmatched
  cut). Cross-station reordering counts must be emitted in every paired receipt.
- **Single-channel-per-station routing:** `SeedlinkNetworksReader` routes by
  `network` + `station` only. Every matched run must pass
  `eewctl replay globalquake-input`
  ([historical-replay.md](../../../guide/historical-replay.md#archived-globalquake-input-inspection))
  before execution to declare the exact single-channel selection fed to
  GlobalQuake alongside the channel roster fed to ShakeMon.
- **Historical wall-clock gate:** Normal `GlobalStation` checks miniSEED times
  against `currentTimeMillis`; historical runs must use the pinned controlled
  replay adapter (`seismic-corpus-private/globalquake-0.11.0-comparator`) with
  an explicit monotonic/authored observation clock.

## Baselines

All parameters listed below are **comparison facts, not selected values**.
EXP-0019 does not pre-select GlobalQuake's detector settings or ShakeMon's
unselected placeholders.

### External comparator baseline — Archived GlobalQuake `0.11.0_pre-2`

- **Pinned source:** `https://github.com/xspanger3770/GlobalQuake`, commit
  `c96985c86d5fb10c05d46054b0efc27d9cab7f53`, tree
  `ee80cb84a41cb19b7e71358dd3f8c3eba5f8b504`, build `0.11.0_pre-2`, API
  `0.9.0` (compatibility version 9).
- **Verified offline build artifacts**
  ([globalquake-archived-build-20261128.json](../../../target/validation/globalquake-archived-build-20261128.json),
  stored privately under `seismic-corpus-private/globalquake-0.11.0-comparator`):
  - `GlobalQuakeCore-0.11.0_pre-2.jar` SHA-256
    `522a4f234420f61c8b487cf4dc26623f57b3138d1957e1cd6b1fd1f838e526ed`
  - `GlobalQuakeServer-0.11.0_pre-2-jar-with-dependencies.jar` SHA-256
    `49f3d3aaa8826dd9b130767213ac44d364c48674f436855917ea709eb665789f`
  - Bundled travel-time table SHA-256
    `8c0e24ea24d746cf4a7c33212614b3228908b1760bae4375460a4ab3cd4dd762`
  - Cached `seisFile-2.1.0-SNAPSHOT.jar` SHA-256
    `3d1f43401095c200c599fe0afe043580a1cbf232e4ceea83f8190dc7fc0e6f83`
- **Station detector (`BetterAnalysis`):**
  - 2–5 Hz band-pass filter;
  - absolute-amplitude characteristic (`|x|`);
  - 0.5 s short average against a 200 s long average, with the long average
    frozen while `short / long >= 4`;
  - event opening requires `ratio >= 6.18` held for 200 ms, or `ratio >= 9.74`
    held for 100 ms, **plus** a short-to-30 s ratio `> 3`.
- **Downstream stages:** `ClusterAnalysis` (station-event clustering),
  `EarthquakeAnalysis` (single-channel vertical location and magnitude),
  `ShakemapService`, and `AlertManager`.

### ShakeMon baselines and candidates

ShakeMon currently separates three processing paths; EXP-0019 must score each
path strictly on the stages it supports and never blur diagnostic lanes into
alert-producing lanes:

1. **Count-domain vertical diagnostic baseline (`ADR-0080` + `ADR-0113`):**
   - Causal 0.5–20 Hz Butterworth (second-order high-pass + second-order
     low-pass) on qualified digital counts (`150`-sample filter warmup).
   - Recursive STA/LTA (`crates/eew-detect/src/recursive_sta_lta.rs`,
     `unselected/1`, `ThresholdBasis::Unselected`): squared characteristic,
     0.5 s STA / 10.0 s LTA, opening trigger `4.0` held `0.05 s`, detrigger
     `2.0`, debounce `1.0 s`, `10.0 s` (1,000-sample) startup.
   - Two variants already measured in development: (a) default strict health
     reset, and (b) opt-in research quiet-hold (`87bd9546`, preserves quiet
     detector state across confirmed short-spike health exclusions).
   - **Scope limit:** Station-local diagnostic candidates only; isolated from
     native picks, source association, magnitude, intensity, and site alerts.
     (Must also record the effect of component assembly deadline — 250 ms
     default vs. 7 s precision-aligned release — because 250 ms closes prefixes
     before the 1,000-sample startup is reached on multi-second miniSEED
     packets.)
2. **Native three-component station and system baseline (`eew-station/frame-to-pick/5`):**
   - Declared three-component triplets through compensated `/5` or
     Nyquist-regularized `/6` physical response profiles, 0.5–20 Hz causal
     band, 50 Hz canonical Z/N/E, and station health.
   - Unselected recursive STA/LTA (`4.0 / 2.0 / 0.05 s`, `0.5 s / 10.0 s`) or
     unselected Baer–Kradolfer (`10.0 s` noise, `0.05 s` envelope, trigger
     `8.0`, freeze `6.0`, `0.05 s` min duration, `0.2 s` max dropout, `1.0 s`
     debounce, `10.0 s` warmup, `unselected/1`), bounded AR-AIC onset
     refinement, three-component P/S assessment (plus opt-in secondary S
     proposals), four-station association/location, direct observed PGA/PGV,
     and observed-motion site-decision policy.
   - **Scope limit:** Requires three-component waveform records (cannot start
     on vertical-only recordings). Source-based site shaking for small events
     also remains blocked below Mw 5 until a small-event magnitude basis and
     ground-motion model ADR is accepted (`internal/STATUS.md` item 4).
3. **Staged vertical-only station mode (`ADR-0114`, partially implemented):**
   - Stages 0–1 (basis gate + vertical PGA/PGV labelled `vertical_only`) are
     implemented; Stages 2–4 (dedicated vertical P picker, P-only association
     and location, Pd magnitude, and vertical intensity) are **not yet
     implemented**.
   - **Scope limit:** Cannot enter event-level comparison until Stages 2–3 are
     implemented and locally gated; any vertical-only event comparison before
     then is explicitly `insufficient_evidence`.
4. **Future candidate detector arm (Stage A development selection -> Stage B
   freeze):**
   - Any tuned classical detector configuration (for example, alternative band,
     characteristic, long-average hold, or threshold set selected cleanly on
     Stage A development data after human adjudication — or a separate learned
     challenger under Document 08 §5.2) must be versioned, hashed, and frozen
     **before** Stage B protected evaluation. No parameter from GlobalQuake's
     `BetterAnalysis` may be copied into ShakeMon source without following the
     clean-room protocol in [Document 05 §4](../../planning/05-licensing-and-governance.md#4-clean-room-implementation-protocol).

## Data and splits

### Exposed development split (Stage A — already inspected, NOT a holdout)

All currently retained Southern California recordings are **exposed development
data** under [Document 09 §8.2](../../planning/09-validation-datasets-and-corpus-plan.md#82-development-corpus)
and [ADR-0081](../../decisions/0081-proportionate-development-and-bounded-task-completion.md).
They may be inspected, debugged, and reused for Stage A harness verification,
adjudication, and candidate development, and **may never be counted as
untouched protected holdout evidence**:

| Retained development dataset | Roster & components | Span / records / samples | Role & limits |
| --- | --- | --- | --- |
| SCEDC `37828544` nominal vertical cut (2017-03-14) | 6 verticals: `CI.DJJ..HHZ`, `CI.GR2..HHZ`, `CI.GSC..HNZ`, `CI.PASC.00.HHZ`, `CI.SPF..HHZ`, `CI.WSS..HHZ` | 900 s (~04:58–05:13 UTC); 1,602 records (1,455 HHZ, 147 HNZ); 540,203 samples; `records.bin` SHA-256 `a62e3c01dca980aefa037cb849ac7d684a56651ff5e0ee164a541b93cf8ca6d7` | Exposed Stage A vertical-only comparator cut; 5 valid GlobalQuake station events; ShakeMon 6-vertical count lanes only (native triplets cannot start). |
| SCEDC `37829048` event vertical cut (2017-03-14) | Same 6 verticals | 900 s (`16:32:00`–`16:47:00 UTC`); 1,583 records; 540,194 samples | Exposed Stage A paired event cut ([receipt](../../../target/validation/globalquake-paired-event-37829048-20261128.json)). |
| SCEDC catalog-unmatched vertical control (2017-03-14) | Same 6 verticals | 900 s (`16:15:00`–`16:30:00 UTC`); 1,588 records; 540,795 samples | Exposed Stage A catalog-unmatched control ([receipt](../../../target/validation/globalquake-paired-catalog-unmatched-20261128.json)); 0 GlobalQuake events vs. 22–24 ShakeMon count candidates (unadjudicated). |
| SCEDC 18-channel triplet development cuts (2017-03-14) | Same 6 stations, full 3-component triplets (18 channels) | Two 900 s intervals (`04:58–05:13 UTC`, 4,937 records; `17:08–17:23 UTC`, 4,805 records); 5 catalog origins (`37828544`, `37829088`, plus 3 without exact-channel P/S marks) | Exposed Stage A native 3-component development corpus ([2026-11-19 report](../reports/2026-11-19-native-development-event-and-unmatched-exposure.md)); can support paired 3-component ShakeMon vs. 1-vertical GlobalQuake runs on the same stations. |
| Manhattan Beach 2026-11-28 live capture & `ci41581136` M5.0 archive | Live: `CI.RPV`, `CI.USC`, `CI.FMP` HN triplets (9 ch). Archive: `CI.LAF`, `CI.PDR`, `CI.RPV` HH triplets (9 ch) | Live: ~5 min, 305 records, 156,726 samples (0 catalog events, 93.07 s gap, unqualified host UTC). Archive: 4 min (`17:28:30–17:32:30 UTC`), 135 records, 216,000 samples | Exposed Stage A acquisition, response-eligibility, and ground-motion diagnostic cases ([2026-11-28 report](../reports/2026-11-28-manhattan-beach-live-and-archive.md)); too short and sparse (3 stations) for event-association parity. |

### Protected holdout (Stage B — **does not yet exist**)

No untouched protected holdout corpus currently exists in private storage.
Before Stage B can freeze or execute, the project must acquire, verify, and
access-log a new Southern California primary protected corpus obeying
[Document 09 §3, §8.4, §10, and §13.2](../../planning/09-validation-datasets-and-corpus-plan.md)
and [Document 11 §3](../../planning/11-regional-statistical-power-and-latency-budget.md):

- **Population & provider:** Southern California (`SCEDC` / EarthScope `CI`
  waveforms + exact StationXML epochs + versioned SCEDC event/phase catalog),
  under recorded DOI and data-use terms.
- **Chronological and spatial separation:** Strictly disjoint chronological time
  blocks (different dates/years from 2017-03-14 and 2026-11-28), keeping
  complete event families/aftershock sequences together in one split, plus a
  held-out station subset (stations absent from Stage A tuning). Random trace
  splitting is prohibited.
- **Component completeness:** Three-component (`HH*` and `HN*`) continuous
  recordings across an expanded primary roster (provisionally 8–16 stations per
  Document 09 §3.2, exact count sized by Document 11 power calculation after
  Stage A yield is measured). ShakeMon's native path consumes the full triplets;
  GlobalQuake `0.11.0_pre-2` consumes the predeclared single vertical channel
  per station selected via `eewctl replay globalquake-input` (and an optional
  vertical-only ShakeMon arm consumes those exact same verticals once ADR-0114
  Stages 2–3 exist).
- **Continuous exposure & event diversity:** Complete chronological multi-hour
  or multi-day blocks with gaps, downtime, maintenance, storms/cultural noise,
  quarry blasts, and teleseisms retained — **not** event-centered snippets —
  spanning ordinary M3.0–5.0 in-network events, M≥5.0 events where available,
  edge/offshore geometry, dense sequences/aftershocks, and quiet/noisy negative
  exposure sized for the target false-candidate/false-event confidence interval.
- **Prerequisites before Stage B freeze:**
  1. DSP Gate B passes for every consumed ShakeMon representation (Document 08
     §4, Document 09 §13.2).
  2. Stage A human adjudication completes and Stage A candidate yield is
     measured so statistical power and manual unmatched-review capacity can be
     registered in [Document 11 §7](../../planning/11-regional-statistical-power-and-latency-budget.md#7-one-protected-comparison-registration).
  3. Access logging and immutability controls are active on the protected
     directory before any candidate runs on it.

### Separate transfer corpora (not prerequisites for primary Stage B)

- **Japan large-event transfer (NIED/JMA):** Separate transfer population for
  high amplitude, clipping/saturation, strong motion, and long ruptures;
  strictly non-redistributable (`10.17598/NIED.0004`). Predeclared
  `insufficient_evidence` until acquired under its own transfer registration.
- **Metropolitan France low-seismicity / provider transfer (EPOS-France /
  BCSF-RéNaSS):** Separate transfer population for long quiet exposure,
  anthropogenic negatives, and provider generalization. Predeclared
  `insufficient_evidence` until acquired.

### Leakage checks

- SHA-256 manifest verification that zero raw records, event IDs, event
  families, or continuous time blocks overlap between Stage A development data
  and Stage B protected data.
- Frozen ShakeMon binary hash, configuration digest, model/threshold digest,
  and pinned GlobalQuake JAR SHA-256 recorded in an immutable execution binding
  before protected access.
- Single-pass protected evaluation: once Stage B outcomes are inspected, that
  protected block can no longer serve as untouched validation for any revised
  candidate lineage (Document 02 §16, Document 09 §8.4).

### Reference-label limitations

- Catalog origins, magnitudes, and analyst phase picks are uncertain, versioned
  observations — never exact physical ground truth (Document 02 §14, Document
  08 §6, Document 09 §2.3).
- Catalog-excluded intervals are **`unmatched exposure`**, never automatically
  verified noise. Unmatched candidates must be stratified via blinded human
  adjudication into: (a) confirmed false candidates, (b) confirmed or likely
  uncataloged seismic arrivals, and (c) unresolved candidates, reporting the
  review sampling fraction and uncertainty (Document 11 §5).
- Preserve original catalog event/origin IDs, revisions, detailed phase codes,
  manual vs. automatic mode, quality weights, magnitude scales (`ML`, `Mw`,
  `Md`, etc.), and retrieval timestamps.

## Metrics and slices

Every metric carries a gate class (`E` engineering invariant, `R` research
target, `C` public-candidate gate, `S` sentinel metric) from
[Document 02 §1](../../planning/02-evaluation-goals.md#1-gate-classes).
All numeric targets below are **`[PROPOSED — UNFROZEN]`**.

### Primary metrics (paired ShakeMon vs. GlobalQuake `0.11.0_pre-2`)

| Layer | ID & Class | Metric | Pairing / matching rule `[PROPOSED]` | Statistical uncertainty method |
| --- | --- | --- | --- | --- |
| **1. Station detection & pick timing** | `GQ-P1` (`R`) | Station-level arrival recall & precision against analyst P picks (and broad P/S families where supported), stratified by SNR | Greedy one-to-one matching within `[-1.0, +5.0] s` of analyst P pick (matching existing development census) with sensitivity check at `[-0.5, +2.0] s`; duplicates counted separately | Event-clustered 95% bootstrap CI for recall/precision and paired ShakeMon − GlobalQuake differences (never treating stations within an event as independent) |
| **1. Station detection & pick timing** | `GQ-P2` (`R`) | Station detection / first-causal-pick timing error (`t_onset - t_P_ref`) and causal detection delay (`t_detect_available - t_P_ref`) on the declared schedule | Paired on mutually detected analyst-picked station arrivals; report median, P90, P95, and tail distribution | Event-clustered 95% bootstrap CI on median and P90 paired differences |
| **1. Station detection & pick timing** | `GQ-P3` (`R`) | Adjudicated false station-candidate rate per station-hour and total unmatched candidate rate per station-hour on continuous exposure | Continuous chronological exposure excluding verified downtime; blinded human adjudication (100% in Stage A; registered stratified sample in Stage B) separates confirmed false vs. uncataloged seismic vs. unresolved | Continuous-time-block bootstrap CI + exact Poisson/Garwood 95% upper bound (`3/T` when count = 0 over exposure `T`), propagating adjudication sampling variance |
| **2. Event association & catalog parity** | `GQ-P4` (`R`) | In-network event recall (`M >= 3.5` and `M >= 4.5` strata; `M >= 5.0` as `S` sentinel), alert-eligible event precision, duplicate rate, and merge rate | Strict one-to-one catalog matching: origin within `±15 s` and epicenter within `≤100 km` (predeclared from the 2026-11-29 review); extra matched hypotheses scored as duplicates | Exact Clopper–Pearson 95% CI for rare proportions; paired McNemar / event-bootstrap CI for ShakeMon vs. GlobalQuake differences |
| **2. Event association & catalog parity** | `GQ-P5` (`R`) | False event declarations per continuous network-day (and per network-year equivalent) after adjudication | Any alert-eligible event hypothesis with no corresponding cataloged or adjudicated seismic event | Exposure-based Poisson/Garwood 95% upper confidence bound with downtime reported separately |
| **3. Source & magnitude accuracy** | `GQ-P6` (`R`) | Epicentral error (median, P90, P95), origin-time absolute error (median, P95), constrained-depth MAE, and catastrophic error (`>100 km`, `S` sentinel) | Scored at first valid source, `+5 s`, `+10 s`, `+20 s`, `+60 s` after first accepted pick, and final revision; fixed/constrained depths flagged explicitly | Event-clustered 95% bootstrap CI on paired quantiles and MAE |
| **3. Source & magnitude accuracy** | `GQ-P7` (`R`) | Magnitude MAE and bias by declared scale (`Mw`, `ML` kept separate — no silent `ML -> Mw` coercion) | Scored at `+3 s`, `+5 s`, `+10 s`, `+30 s`, and final where both systems publish a compatible scale; saturation/clipping flagged | Event-clustered 95% bootstrap CI on MAE and bias; exact counts for `M >= 6.5` sentinel cases |
| **4. Ground motion & site-alert timing** | `GQ-P8` (`R`/`S`) | Site-alert revision timing on the declared clock (`t_policy - t_0`, `t_policy - t_P1`, evidence age `A_evidence`), plus instrumental PGA/PGV/MMI MAE at eligible stations where models and scales match | Compare ShakeMon's signed published policy cut (issue/update/cancel/expiry/withheld) against GlobalQuake `AlertManager` outputs at matched causal times; report all-site and opportunity-conditioned `W_x` / `R_x,r` **only** in Class 2/3 runs | Event-clustered 95% bootstrap CI on paired timing and MMI/log10(PGA/PGV) residuals; never clip `R_x,r > 1` |
| **5. Explicit unavailability** | `GQ-P9` (`E`/`S`) | Withheld / unavailable output rate by explicit cause (response refusal, closed prefix, warmup, gap, health exclusion, azimuthal gap `>270°`, unsupported magnitude scale, missing component) | Counted over 100% of eligible station-windows and event opportunities for both systems; zero silent coercion or dropped windows | Exact counts and proportions per station-hour and per event, with explicit cause breakdown |

### Secondary metrics

- **Detection & picking detail:** AUPRC where continuous scores are emitted;
  station-candidate duplicate rate; P/S phase confusion matrix; indeterminate
  and retraction rates; quality-stratified pick error; probability/uncertainty
  calibration (reliability, Brier/log score, 90% interval coverage and
  sharpness).
- **Source & alert stability:** Hypothesis churn (birth/split/merge/cancel per
  event and per quiet network-day); revision jump magnitude (location km and
  magnitude units, separating alert-impacting jumps); direct-motion vs.
  source-forecast disagreement (`GM-9`).
- **Operational & computational parity:** Wall-clock processing time per
  replay hour, peak RSS memory, CPU utilization, queue depth / pending-bytes
  high-water mark, backlog, and overload/shedding counts on identical hardware.
- **Determinism:** Pinned-platform byte-identical canonical replay (`D1`) for
  ShakeMon; exact output reproducibility across repeated runs for GlobalQuake
  (noting any cross-station fanout variance).

### Protected and diagnostic slices

A report omitting any registered slice is invalid (Document 02 §18). Underpowered
strata must be predeclared `insufficient_evidence` with exact sample counts, not
collapsed into an aggregate:

1. **Instrument and component class:** Broadband (`HH*`) vs. strong-motion
   (`HN*`); vertical-only common roster vs. three-component ShakeMon against
   single-vertical GlobalQuake.
2. **Site noise regime:** Quiet interior stations vs. culturally noisy urban
   stations (e.g., `PASC`, `SPF` class).
3. **Geometry:** In-network (`azimuthal gap <= 270°`) vs. network-edge,
   offshore, and poor-azimuth (`> 270°`) events — explicitly comparing
   GlobalQuake's point estimate against ShakeMon's geometry withholding.
4. **Magnitude & SNR bands:** Small local (`M < 3.5`), moderate
   (`3.5 <= M < 5.0`), strong (`5.0 <= M < 6.5`), large (`M >= 6.5` sentinel),
   and low-SNR / emergent vs. impulsive onsets (SNR ≥ 5 vs. SNR < 5 under a
   frozen SNR definition).
5. **Stress & negative regimes:** Dense aftershock / near-simultaneous event
   pairs (second-event recall); teleseismic arrivals; quarry/anthropogenic
   blasts; telemetry gaps, overlaps, ±1–2 µs Blockette 1001 timing-correction
   transitions, spikes, and clipped waveforms.
6. **Holdout generalization (Stage B only):** Chronological future holdout and
   held-out stations absent from Stage A.
7. **Transfer slices (separate, non-blocking):** Japan large-event transfer and
   Metropolitan France low-seismicity transfer (`insufficient_evidence` until
   acquired).

## Resource and latency budget

- **Hardware / software profile:** Local Windows x86-64 host (record exact CPU,
  RAM, Rust toolchain, locked Python environment, and Eclipse Temurin OpenJDK
  17.0.21.1+2 for archived GlobalQuake); offline execution with network
  disabled during replay and scoring.
- **Stage A / Stage B provisional latency decomposition (Document 11 §4):**
  - Separate and log every available component: `L_transport` (authored =
    record length only; captured/modeled in Class 2/3), `L_normalize` (including
    component-assembly wait — 250 ms vs. 7 s precision-aligned vs. 8 s/15 s
    installed triplet wait), `L_pick` (observation/refinement wait + compute),
    `L_associate`, `L_source`, `L_ground`, `L_policy`, and `A_evidence`.
  - **Provisional internal-budget targets `[PROPOSED — UNFROZEN]`** (from
    Document 02 §5–§7 & §11, subject to maintainer freeze):
    - `L_normalize`: P95 ≤ 30 ms, P99 ≤ 100 ms once record coverage completes
      (assembly wait reported separately);
    - `L_pick` causal arrival-to-accepted-pick delay: median ≤ 0.25 s,
      P95 ≤ 0.75 s for SNR ≥ 5;
    - `L_associate` newest required pick to first hypothesis: P95 ≤ 200 ms;
    - Exceeding the frozen observation/latency budget records a latency failure
      for the first-alert role even if onset accuracy is higher (Document 11
      §4.3).
- **Memory / CPU / storage caps:** Bounded queues and finite journal/output
  budgets; record peak RSS and wall time for both ShakeMon and GlobalQuake. Any
  ShakeMon direct-motion pending-byte overflow or policy publication-epoch
  exhaustion is logged as an operational failure.
- **Required fallback:** Unsupported response, missing component, unqualified
  profile, poor geometry, or incompatible magnitude scale must surface as
  explicit unavailability — never silent substitution.

## Calibration and uncertainty test

- Evaluate reliability, Brier/log score, and 90% interval empirical coverage
  and sharpness for every ShakeMon candidate that emits calibrated onset
  uncertainty, location regions, magnitude bounds, or site shaking
  probabilities (target 85–95% coverage with reported width/area, Document 02
  §6–§10).
- Where GlobalQuake `0.11.0_pre-2` emits point estimates without calibrated
  intervals, compare point accuracy directly and report ShakeMon's interval
  calibration separately rather than imputing synthetic GlobalQuake intervals.
- Evaluate decision-boundary stability (`Document 02 §15.3`) by counting site
  decisions near threshold and verifying that small numerical/reordering
  perturbations do not cause unacknowledged alert churn.

## Failure-mode tests

Required engineering invariants (`E` class) that must pass before any protected
Stage B binding:

1. **Shared-input parity verification:** Byte-for-byte raw miniSEED record and
   integer sample-count agreement between ShakeMon and GlobalQuake on every
   interval, plus verified StationXML epoch hashes and `eewctl replay
   globalquake-input` channel-collision clearance.
2. **Causal prefix invariance:** Appending samples beyond the declared causal
   window cannot alter earlier emitted station detections, picks, hypotheses,
   or site decisions (`Document 08 §9.1`).
3. **Chunking and repacketization invariance:** Splitting/merging equivalent
   samples across record boundaries preserves ShakeMon outputs within frozen
   tolerances (`Document 08 §9.2`).
4. **Station-order and cross-station fanout isolation:** Single-station
   ShakeMon detections/picks are invariant to unrelated-station ordering;
   GlobalQuake's cross-station fanout reordering count is logged and verified
   not to violate per-station order.
5. **Discontinuity, spike, and metadata-change controls:** Gaps, overlaps,
   duplicate packets, ±1–2 µs Blockette 1001 timing-correction transitions,
   single-sample/short spikes (including filter-tail residual after a held
   spike), clipped streams, missing components, and StationXML epoch changes
   must either reset cleanly or surface explicit unavailability with zero
   silent corruption.
6. **Clock-skew isolation:** Confirm that replaying historical 2017 (or future
   protected) waveforms against a 2026 host clock introduces zero wall-clock
   leakage into either ShakeMon or the GlobalQuake replay adapter.
7. **Determinism & negative-control checks:** Repeated ShakeMon runs produce
   byte-identical canonical journals (`D1`); mutating an input record or
   metadata hash causes fail-closed refusal before scoring.

## Promote criteria `[PROPOSED — UNFROZEN, REQUIRES MAINTAINER SIGN-OFF]`

> **Notice:** These criteria are **proposals only**. No candidate may be
> promoted on Stage A exposed development data. Promotion applies only after
> the maintainer reviews and freezes these numbers in a formal registration
> prior to executing Stage B on an untouched protected corpus.

A frozen ShakeMon candidate may be **promoted** as achieving parity with (or
improving on) archived GlobalQuake `0.11.0_pre-2` within the evaluated Southern
California scope **only if all of the following hold on Stage B protected
exposure**:

1. **Prerequisites and invariants:** DSP Gate B passes for every consumed
   representation; all `E`-class failure-mode tests pass; protected split
   integrity and zero-leakage checks pass; blinded human adjudication of
   unmatched candidates meets the registered sampling plan.
2. **Station detection & timing (`GQ-P1`–`GQ-P3`):**
   - On the analyst-picked SNR ≥ 5 stratum, the conservative 95% lower bound on
     ShakeMon recall is non-inferior to archived GlobalQuake within a frozen
     margin (proposed: ≥ 95% absolute or within −2 percentage points of
     GlobalQuake, with Document 02 `PK-3` 98% as the long-term target), and
     median causal arrival-to-pick delay does not exceed GlobalQuake by more
     than a frozen margin (proposed: ≤ +0.25 s on matched picks) while meeting
     the frozen observation latency budget.
   - The 95% upper bound on ShakeMon's **adjudicated false-candidate rate** per
     station-hour is at or below a frozen ceiling (proposed: no higher than
     GlobalQuake's adjudicated rate plus a small fixed margin, or ≤ a
     maintainer-selected ceiling once Stage A adjudication establishes the
     empirical baseline — closing the current 22–24 vs. 0 excess).
3. **Event association, source, and magnitude (`GQ-P4`–`GQ-P7`, for the
   evaluated pipeline scope):**
   - Zero missed `M >= 5.0` in-network reference events (`AS-3` sentinel) and
     zero catastrophic `>100 km` alert-eligible in-network location errors
     (`LO-9` sentinel).
   - In-network event recall (`M >= 3.5` and `M >= 4.5`), epicentral/origin
     error quantiles, duplicate rate (`< 1%`), and merge rate (`< 1%`) are
     non-inferior to GlobalQuake on matched events within frozen margins, or
     every shortfall is explained by an explicitly verified safety refusal
     (e.g., withholding poor-azimuth `>270°` geometry rather than publishing a
     misplaced point).
   - Adjudicated false alert-eligible event declarations meet the frozen
     exposure ceiling (with exact 95% Poisson upper bound reported; never
     claimed as "zero false-alert rate").
   - Where both systems publish compatible magnitude scales or instrumental
     PGA/PGV/MMI, ShakeMon meets frozen MAE/bias bounds without silent scale
     coercion or unflagged clipping.
4. **Honest scope and claims:** Any stratum with insufficient statistical power,
   unimplemented stage (e.g., ADR-0114 vertical-only stages if deferred, or
   small-event Mw conversion), or missing transfer population (Japan, France)
   is reported explicitly as `insufficient_evidence` and excluded from the
   parity claim. Public warnings and automated protective action remain
   disabled (requiring separate C-gate prospective and operational evidence).

## Continue criteria `[PROPOSED — UNFROZEN, REQUIRES MAINTAINER SIGN-OFF]`

Continue development (without promoting to default) if:

- Stage A exposed development runs uncover concrete engineering, routing,
  adjudication, or tuning defects (e.g., excessive false candidates on noisy
  sites, spike-tail triggers under quiet hold, missing ADR-0114 vertical P
  picker / P-only associator, or unclosed small-event magnitude basis); fix on
  Stage A development data, add focused regressions, and repeat Stage A before
  freezing Stage B.
- On Stage B, a candidate meets all `E`-class invariants and safety sentinels
  but misses a research target (`R`) on a named slice (such as emergent low-SNR
  onsets or dense aftershock separation) or returns `insufficient_evidence`
  due to underpowered strata: retain the Stage B result unchanged, record the
  exact failure/limitation, and open a **distinct** successor experiment with
  newly acquired untouched protected data if further development modifies the
  candidate lineage.
- An engineering/tooling failure (wrapper error, disk cap, or harness crash)
  occurs before scientific outcomes are inspected: preserve the failed attempt
  record, fix the tooling defect, add a regression, and repeat cleanly under
  [ADR-0081](../../decisions/0081-proportionate-development-and-bounded-task-completion.md).

## Kill criteria `[PROPOSED — UNFROZEN, REQUIRES MAINTAINER SIGN-OFF]`

Reject (`kill`) a candidate configuration or invalidate a run if any of the
following occurs:

- Any causal leakage (future sample access, catalog/reference leakage,
  post-hoc threshold tuning on Stage B, or reuse of Stage A exposed data
  claimed as protected holdout).
- Any unflagged silent unit/scale coercion (e.g., treating `ML` as `Mw`,
  mixing digital counts with physical motion, or promoting vertical-only
  outputs as three-component triplets).
- Any `E`-class invariant failure (input mismatch, prefix violation,
  nondeterminism, silent record loss, or unhandled overload).
- On Stage B protected evaluation: any missed in-network `M >= 5.0` event with
  eligible station coverage, any alert-eligible catastrophic location error
  `> 100 km`, a statistically significant regression in adjudicated false-event
  or false-candidate burden without compensating recall/lead gain under the
  frozen utility rule, or systematic violation of the frozen observation
  latency budget for the first-alert role.
- Any attempt to relax frozen thresholds, drop a failing registered slice, or
  claim parity with proprietary post-1.0 GlobalQuake releases.

## Human adjudication and maintainer sign-off required before freeze

The following items **cannot be closed by an agent** and explicitly gate
freezing or executing EXP-0019:

### 1. Human waveform adjudication (open dependency)

- **Existing Stage A specificity packet:** Independent human review of the
  quiet-hold candidate changes on `PASC` (nominal `22 -> 24`, catalog-unmatched
  `11 -> 13`), the six-vertical catalog-unmatched excess (`22–24` ShakeMon
  count candidates vs. `0` GlobalQuake station events), and the frozen
  background packet at
  `seismic-corpus-private/retained-waveform-first-pass-20261129/packet-01/custody/handoff.md`
  ([internal/STATUS.md](../../STATUS.md#globalquake-parity-backlog) item 1).
  Without these labels, unmatched candidates cannot be converted into a
  false-alarm rate, and no ShakeMon detector default may change.
- **Stage B unmatched-candidate adjudication plan:** Reviewer capacity and
  blinded sampling fraction for catalog-unmatched candidates on the future
  protected continuous exposure must be committed before Stage B freezes.

### 2. Maintainer decisions required before freezing criteria

1. **Comparison scope for the first frozen registration:** Confirm whether
   EXP-0019 freezes as:
   - **(a) Station-detector comparison only** (comparing ShakeMon's candidate
     detector(s) against `BetterAnalysis` on common verticals after Stage A
     adjudication);
   - **(b) Full three-component system comparison** (acquiring a new
     three-component Southern California protected corpus so native ShakeMon
     triplets are scored end-to-end against single-vertical GlobalQuake
     `0.11.0_pre-2` on the same stations); or
   - **(c) Both (a) and (b)**, plus an optional vertical-only event arm gated
     on completing ADR-0114 Stages 2–3.
2. **Freeze of metrics, matching tolerances, and margins:** Approve or adjust
   the proposed event-matching window (`±15 s`, `≤100 km`), pick-matching
   window (`[-1, +5] s` with `[-0.5, +2] s` sensitivity), observation latency
   allowances, and non-inferiority / false-candidate ceilings before locking
   the machine-readable registration.
3. **Protected corpus budget and power targets:** Approve acquisition of a new,
   untouched Southern California continuous corpus (station count, duration,
   storage budget, and minimum per-stratum event counts per Document 11 §3)
   once Stage A yields are measured.
4. **Small-event magnitude basis (`STATUS.md` item 4):** Decide whether
   source-based site-shaking comparison below `Mw 5` is included in EXP-0019
   (which requires a prior magnitude-basis and GMPE ADR) or deferred as
   explicit `insufficient_evidence` in the first comparison.
5. **Clock / NTP policy (for optional Class 2/3 latency runs):** Decide the
   host clock handling rule (warn and retry vs. synchronize via NTP) before
   any captured-latency or modeled-latency warning-lead claim is added to
   Stage B.

## Provenance and rights

- **Code / comparator:**
  - ShakeMon public Rust/Python implementation: `GPL-3.0-only`
    ([Document 05 §1](../../planning/05-licensing-and-governance.md#1-adopted-licensing-strategy-gpl-30-only)).
  - Archived GlobalQuake `0.11.0_pre-2` (`c96985c86d5fb10c05d46054b0efc27d9cab7f53`,
    offline-rebuilt JARs in
    `seismic-corpus-private/globalquake-0.11.0-comparator`, verified in
    [globalquake-archived-build-20261128.json](../../../target/validation/globalquake-archived-build-20261128.json)):
    invoked strictly as an external offline subprocess comparator and
    behavioral reference. **No GlobalQuake source code may be copied into
    ShakeMon**; any detector concept inspired by public literature or observed
    behavior must follow [Document 05 §4](../../planning/05-licensing-and-governance.md#4-clean-room-implementation-protocol).
    Historical open-source GlobalQuake 0.11.0 behavior does not represent
    proprietary post-1.0 GlobalQuake releases.
- **Data / provider terms:**
  - Stage A exposed inputs: SCEDC DOI `10.7909/C3WD3xH1`, CI network DOI
    `10.7914/SN/CI`, and the retained development-only provider grant
    (`scedc-aws-direct-grant/2026-08-16` plus recorded 2026-11-28 SCEDC and
    EarthScope retrievals); no redistribution authorization is inferred.
  - Stage B protected inputs: require a versioned retrieval manifest, exact
    query/checksum record, and verified provider terms before acquisition.
  - Transfer corpora (NIED K-NET/KiK-net DOI `10.17598/NIED.0004`, EPOS-France,
    BCSF-RéNaSS): governed by their own stricter per-asset terms in
    [Document 09 §4–§5](../../planning/09-validation-datasets-and-corpus-plan.md).
- **Repository boundary:** Private comparator binaries, raw waveforms,
  provider-derived response coefficients, StationXML payloads, and private
  adjudication packets remain under `seismic-corpus-private/` outside Git.
  Only manifests, checksums, scripts, configuration digests, and permitted
  aggregate results enter the repository.
- **License expression:** `GPL-3.0-only` for project-authored harness,
  evaluation scripts, and documentation; third-party data and comparator
  binaries retain their own terms.
- **Patent / FTO notes:** Classical STA/LTA, Baer–Kradolfer, AR-AIC, and
  standard regional association/ground-motion methods are established
  seismological research techniques; this plan makes no formal legal or FTO
  determination ([Document 05](../../planning/05-licensing-and-governance.md)).

## Results

Not executed. Status is `proposed`; no criteria are frozen, no new replay has
been run under EXP-0019, and no protected holdout corpus has been acquired or
accessed.

Prior Stage A exploratory comparator results that motivate this plan remain
unchanged in their original canonical records:

- Archived comparator offline build verification:
  [globalquake-archived-build-20261128.json](../../../target/validation/globalquake-archived-build-20261128.json)
- Paired 900 s event (`37829048`) and catalog-unmatched baseline controls:
  [globalquake-paired-event-37829048-20261128.json](../../../target/validation/globalquake-paired-event-37829048-20261128.json) ·
  [globalquake-paired-catalog-unmatched-20261128.json](../../../target/validation/globalquake-paired-catalog-unmatched-20261128.json) ·
  [2026-11-28 report](../reports/2026-11-28-manhattan-beach-live-and-archive.md#globalquake-parity-decisions)
- Six-vertical profile gate, quiet-hold conformance, and six-vertical
  GlobalQuake development comparison (`ac257f5`):
  [profile gate](../../../target/validation/claude-six-vertical-profile-gate-20261130/receipt.json) ·
  [quiet-hold conformance](../../../target/validation/claude-quiet-hold-87bd954-20261130/receipt.json) ·
  [six-vertical comparison](../../../target/validation/claude-six-vertical-globalquake-ac257f5-20261130/receipt.json)
- Three-component native development event and unmatched exposure census:
  [2026-11-19 report](../reports/2026-11-19-native-development-event-and-unmatched-exposure.md)
- Independent architecture/comparison review:
  [2026-11-29 review](../../../target/validation/shakemon-globalquake-antigravity-neon-xhigh-20261129-000732-review.md)

## Decision

Pending. Do not freeze criteria, modify detector defaults, or acquire/access a
protected holdout under EXP-0019 until:

1. the open Stage A human adjudication packet is completed; and
2. the maintainer reviews and explicitly signs off on the comparison scope,
   proposed criteria, and protected-corpus plan above, after which a frozen
   machine-readable registration and execution binding may be created.
