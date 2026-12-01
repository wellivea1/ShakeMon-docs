# ADR-0114 — Phase picks from vertical-only stations

- Status: proposed
- Date: 2026-11-30
- Decision owners: project maintainer
- Related iteration/gates/risks: Map + alert milestone, GlobalQuake parity, ADR-0080, ADR-0095, ADR-0113, SC-SP-05, SC-SP-07, SC-SP-09
- Supersedes: none

## Context

Native phase picks are produced by the `eew-station` station processor from physical detector-input frames. Refinement compares vertical and horizontal energy, and component assembly works on declared three-component groups. The regional source path is fed only by these native picks. Count-domain candidates (ADR-0080, ADR-0113) are diagnostics isolated from association.

Many regional feeds, and the retained SCEDC 37828544 comparison input, carry verticals only. That input holds 1,602 originals: 1,455 HHZ and 147 HNZ records from six stations. On it the archived GlobalQuake 0.11.0 comparator forms station events at five stations within nine seconds of the nominal P mark. ShakeMon's source path cannot start, because no station has a declared triplet. Event-location parity with GlobalQuake on vertical-only feeds is therefore blocked by design, not by thresholds. [Six-vertical comparison](../../target/validation/claude-six-vertical-globalquake-ac257f5-20261130/receipt.json)

## Decision drivers

- Scientific effect: allow P-only association from vertical stations without inventing horizontal evidence or S identity.
- Critical-path latency: vertical-only P onsets are available as early as triplet onsets.
- Reliability/failure containment: a vertical-only pick must never pass as a triplet pick; phase identity and uncertainty must stay explicit.
- Determinism/replay: existing triplet journals, picks and sources must remain byte-identical.
- Migration/compatibility: pick and source schemas must keep released readers.

## Options considered

### Option A — Keep triplet-only picks

No change and no new risk. ShakeMon cannot locate events from vertical-only feeds, which GlobalQuake can.

### Option B — A vertical-only native pick path

Declare vertical-only component groups explicitly. Run the native onset detector on the vertical channel and emit P picks marked `vertical_only`, with no V/H refinement, no S picks and a wider timing uncertainty. Association and the source fitter accept them as P-only observations with explicit weight, and every source revision records how many of its picks were vertical-only.

### Option C — Promote count-domain candidates to picks

Reuse the qualified count lane. Cheapest, but it conflates an unselected diagnostic lane with association input and would bypass the native pick contract. Not recommended.

## Decision

Proposed: Option B, as an explicit development mode. Defaults stay triplet-only until a registered evaluation qualifies vertical-only picks.

## Consequences

### Positive

- The source path could attempt events on vertical-only feeds, enabling an event-level comparison with GlobalQuake on the retained input.

### Negative

- P-only geometry is weaker; source uncertainty and error rates must be measured, not assumed.
- More review load for unadjudicated vertical-only picks.

### Unknown/residual risk

- Without horizontals, S-wave or local noise onsets may be misidentified as P. Thresholds remain unselected.

## Validation and rollback

- Registered benchmark/gate: none yet; any accuracy claim needs a registered evaluation with adjudicated labels.
- Success criterion: triplet outputs byte-identical; vertical-only picks journaled with explicit identity; the retained event replays through association with every refusal accounted for.
- Failure/rollback trigger: any change to triplet outputs, or vertical-only picks entering a protected evaluation unregistered.
- Compatibility plan: optional fields only; released readers unchanged.

## Provenance

- `eew-station` native station processor and refinement; ADR-0080, ADR-0095, ADR-0113.
- Retained comparison input for SCEDC 37828544 (`records.bin` SHA-256 `a62e3c01dca980ae…`).
- Archived GlobalQuake 0.11.0_pre-2 at `c96985c86d5f`.
