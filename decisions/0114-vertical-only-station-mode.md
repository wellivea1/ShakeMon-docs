# ADR-0114 — A vertical-only station mode across picks, location, magnitude and motion

- Status: proposed
- Date: 2026-11-30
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
- Determinism/replay: triplet outputs stay byte-identical.
- Migration/compatibility: optional fields only; released readers keep working.

## Options considered

### Option A — Keep the triplet-only pipeline

No new risk; no location, magnitude or shaking from vertical-only feeds.

### Option B — A staged vertical-only station mode

Declare vertical-only stations explicitly, then add each consumer only on a named basis:

1. **P picks.** Run the native onset detector on the vertical channel and emit P picks marked `vertical_only`: no V/H refinement, no S picks, a wider stated timing uncertainty.
2. **Association and location.** Accept vertical-only P picks as P observations with explicit weight. Each source revision records how many of its picks were vertical-only.
3. **Magnitude.** Size events from vertical early-P peak displacement (Pd), the established EEW practice, only through a published regional Pd scaling relation chosen in a separate model decision. Until then vertical stations contribute no magnitude.
4. **Direct motion.** Measure vertical PGA and PGV and label them vertical. Convert to intensity only through a named vertical-component ground-motion or vertical-to-horizontal relation chosen in a separate model decision. Until then vertical motion is displayed as vertical and produces no intensity or site decision.

### Option C — Promote count-domain candidates to picks

Cheapest, but it turns an unselected diagnostic lane into association input and bypasses the native pick contract. Not recommended.

## Decision

Proposed: Option B, built in stage order as explicit development modes. Stages 1 and 2 need no new physical model. Stages 3 and 4 each need their own model decision. Defaults stay triplet-only until a registered evaluation qualifies the vertical-only mode.

## Consequences

### Positive

- The source path can attempt events on vertical-only feeds, enabling an event-level comparison with GlobalQuake on the retained input.
- Magnitude and shaking from vertical stations can follow on named, reviewable bases instead of implicit conversions.

### Negative

- P-only geometry is weaker; location uncertainty must be measured.
- Vertical motion underestimates horizontal shaking without a conversion, and any conversion adds model uncertainty.

### Unknown/residual risk

- Without horizontals, S or local noise onsets may be taken for P. Thresholds remain unselected.

## Validation and rollback

- Registered benchmark/gate: none yet; accuracy claims need a registered evaluation with adjudicated labels.
- Success criterion: triplet outputs byte-identical; every vertical-only product names its component basis; the retained event replays through association with every refusal accounted for.
- Failure/rollback trigger: any change to triplet outputs, an implicit vertical-to-horizontal conversion, or vertical-only output entering a protected evaluation unregistered.
- Compatibility plan: optional fields only; released readers unchanged.

## Provenance

- `eew-station` native station processor; ADR-0080, ADR-0095, ADR-0098, ADR-0113.
- Retained comparison input for SCEDC 37828544 (`records.bin` SHA-256 `a62e3c01dca980ae…`).
- Archived GlobalQuake 0.11.0_pre-2 at `c96985c86d5f`.
- Candidate published bases for stages 3 and 4, to be decided separately: regional Pd–magnitude scaling used in EEW, and NGA-West2 vertical-component ground-motion equations (Stewart et al., [USGS publication](https://pubs.usgs.gov/publication/70185560)).
