# ADR-0114 — A vertical-only station mode across picks, location, magnitude and motion

- Status: accepted
- Date: 2026-11-30 (revised the same day after an independent Gemini 4 Neon XHigh implementation review; accepted by the project maintainer on 2026-11-30)
- Decision owners: project maintainer
- Related iteration/gates/risks: Map + alert milestone, GlobalQuake parity, ADR-0080, ADR-0095, ADR-0098, ADR-0113, SC-SP-05, SC-SP-07, SC-SP-09, SC-SP-12, SC-SP-16
- Supersedes: none

## Context

Every scientific consumer after station health assumes horizontal components:

| Stage | Current input | Vertical-only station |
| --- | --- | --- |
| Native phase picks | vertical and horizontal energy on declared three-component groups | none |
| Association and location | native picks only | none |
| Development ML (ADR-0098) | mean of north/east simulated Wood–Anderson amplitudes | none |
| Direct observed motion | maximum horizontal component and three-component norms | none |

Count-domain candidates (ADR-0080, ADR-0113) are station-local diagnostics isolated from association.

Many regional feeds, and the retained SCEDC 37828544 comparison input, carry verticals only. That input holds 1,602 originals: 1,455 HHZ and 147 HNZ records from six stations. On it the archived GlobalQuake 0.11.0 comparator forms station events at five stations within nine seconds of the nominal P mark, and it derives magnitude and intensity from verticals with its own uncalibrated relations. ShakeMon cannot pick, locate, size or map shaking from the same data. [Six-vertical comparison](../../target/validation/claude-six-vertical-globalquake-ac257f5-20261130/receipt.json)

## Decision drivers

- Scientific effect: use vertical evidence where established practice supports it, and say plainly what it cannot support.
- Critical-path latency: vertical P onsets arrive as early as triplet onsets.
- Reliability/failure containment: vertical-only evidence must never pass as triplet evidence; each product names its component basis.
- Determinism/replay: three-component outputs, journals and refinement code stay unchanged and byte-identical.
- Migration/compatibility: additive optional fields only; released readers keep working.

## Options considered

### Option A — Keep the triplet-only pipeline

No new risk; no location, magnitude or shaking from vertical-only feeds.

### Option B — A staged vertical-only station mode

Declare vertical-only stations explicitly through a `VerticalOnly` component group that shares the existing calibration, metadata and waveform-health path, and route it to dedicated vertical-only consumers. Three-component processing is not branched or edited.

### Option C — Promote count-domain candidates to picks

Rejected. The count lane mixes instrument gains in raw counts, its 0.5–20 Hz squared STA/LTA leaks spikes, its thresholds are unselected placeholders, and its candidates are diagnostics by design.

### Option D — Branch the existing three-component processor

Rejected. A vertical branch inside the triplet refinement risks byte-identity drift in released outputs; a separate consumer behind a shared front end avoids that without duplicating calibration and health.

## Decision

Accepted: Option B, built in this order as explicit development modes. Defaults stay triplet-only until a registered evaluation qualifies the vertical-only mode.

0. **Basis and gate.** Add the `VerticalOnly` group and component-basis fields as additive schema changes. Gate every later stage on byte-identical three-component journals and passing released readers.
1. **Vertical observed motion.** Publish causal vertical PGA and PGV labelled `vertical_only`. No intensity and no site decision from them. This checks HHZ and HNZ calibration and units on natural data without any new physical model.
2. **Vertical P picks.** A dedicated picker on the vertical channel: causal onset backtracking on a bounded pre-trigger window (AIC or Baer–Kradolfer style), P only, marked `vertical_only` and `p_tentative`, with an SNR- and rise-time-scaled timing uncertainty floored above the triplet P uncertainty. Safeguards: a band and long-term average that reject spikes and coda (for example a band near 1–10 Hz and a long-term average frozen while the short-term average is high), spike masking that holds state without resetting, masking of the filter-settling tail after a masked spike (the authored hold regression showed that tail can trigger), a post-pick refractory period, and an S-suspect flag for emergent or low-frequency onsets. These are unselected starting values; none may be tuned on the retained replay.
3. **P-only association and location.** Keep the four-station minimum. With exactly four vertical-only picks, hold depth fixed; a free depth needs at least five picks and a bounded azimuthal gap. Use robust weighting (Huber or iteratively reweighted least squares) with vertical picks down-weighted, leave-one-out pruning, moveout and cluster consistency checks, per-station rate limits and bounded queues with explicit degradation, and a penalty when healthy stations inside the predicted footprint stay quiet. Each source revision records its vertical-only pick count and depth constraint.
4. **Magnitude and intensity, each behind its own model decision.** Magnitude from vertical early-P peak displacement (Pd: causal 0.075 Hz high-pass displacement, single integration for HHZ and stabilized double integration for HNZ, windows growing from about one second and always ending before the expected S) through a separately chosen regional Pd scaling relation, published with its window, distance validity and saturation flags (about Mw 6.5–7 for multi-second windows). Nothing saturated or unconverted reaches the BA08 forecast. Observed vertical intensity only through a separately chosen direct vertical relation, with wider uncertainty. Vertical-to-horizontal ratios are rejected in the source-independent observed-motion lane; any later use is opt-in, source-conditioned and labelled `inferred_horizontal_from_vertical`.

## Consequences

### Positive

- The source path can attempt events on vertical-only feeds, enabling an event-level comparison with GlobalQuake on the retained input.
- Each vertical product has a named basis, so no consumer can mistake it for horizontal or triplet evidence.

### Negative

- P-only geometry is weaker; depth often stays constrained, and location uncertainty must be measured.
- Vertical motion understates horizontal shaking; observed intensity stays unavailable until a vertical relation is chosen.

### Unknown/residual risk

- Without horizontals, S or local noise onsets may be taken for P.
- Station clip limits, noise spectra and the associator's velocity and depth model on the retained replay.

## Validation and rollback

- Registered benchmark/gate: none yet; accuracy claims need a registered multi-event evaluation with adjudicated labels.
- Per-stage checks on the retained replay, treated as an N=1 regression only: stage 0, zero three-component diffs and legacy readers pass; stage 1, HHZ/HNZ unit sanity and release latency against the record-end schedule; stage 2, fewer than the current 22–24 catalog-unmatched candidates and event-window onsets compared with the nominal P mark and GlobalQuake, without tuning; stage 3, zero associations on the catalog-unmatched cut, first-revision latency, stability with four or five stations and queue peaks; stage 4, bounds and plumbing only.
- Failure/rollback trigger: any three-component change, an implicit vertical-to-horizontal conversion, or vertical-only output entering a protected evaluation unregistered.
- Compatibility plan: additive optional fields only; released readers unchanged.

## Provenance

- `eew-station` native station processor; ADR-0080, ADR-0095, ADR-0098, ADR-0113.
- Retained comparison input for SCEDC 37828544 (`records.bin` SHA-256 `a62e3c01dca980ae…`).
- Archived GlobalQuake 0.11.0_pre-2 at `c96985c86d5f`.
- Independent implementation review: Gemini 4 Neon XHigh through the Antigravity CLI, sanitized synopsis, no repository access; adopted where it agreed with project evidence, with one addition (filter-tail masking) from the authored hold regression. [Review](../../target/validation/claude-vertical-only-neon-xhigh-20261130/review.md) · [Execution](../../target/validation/claude-vertical-only-neon-xhigh-20261130/execution.json)
- Candidate published bases for stage 4, to be decided separately: regional Pd–magnitude scaling used in EEW, and NGA-West2 vertical-component ground-motion equations (Stewart et al., [USGS publication](https://pubs.usgs.gov/publication/70185560)).
