# ADR-0099 — Development maximum of submitted motion amplitudes

- Status: accepted development implementation; no operational model selection
- Date: 2026-10-10
- Decision owners: maintainer-authorized M2 implementation campaign
- Related scope: SC-SP-19, planning/12 section 7.4; qualified impact remains open
- Supersedes: none

## Context and decision drivers

The saved-site consumer now has original nominal-surface source and direct-motion
tracks. Source BA08 whole-event GMRotI50 medians and independent causal 0.5–20 Hz
finite-window local envelopes have different temporal, band, statistical and site
meanings. Full Mw scenarios exist as authored references; compatible natural Mw,
regional selection, site response, total uncertainty and covariance are absent.
An actual development consumer needs an explicit baseline without inventing a
posterior, selecting a first source hypothesis, or concealing these conflicts.
Existing Rust operators, private location ownership and bounded replay publication
must remain authoritative. No new data rights or activation authority follows.

## Options considered

1. A weighted posterior: potentially useful after selection, covariance and total
   uncertainty qualification. Current inputs cannot justify its weights or sigma.
2. Withhold all combined output: honest but leaves the requested baseline and its
   failure/recovery integration unimplemented.
3. A named maximum of submitted amplitudes: mechanically testable and expressly
   permitted by planning/12 section 7.4, provided original bases remain visible.
   It cannot resolve their conflicts or bound actual shaking.

## Decision

Choose option 3 only for opt-in historical development sessions using
`station_motion_development.motion_envelope_development`. Require a configured
direct-motion path. Omission preserves released configuration bytes and hashes.

Rust produces `eew.product.nominal-motion-envelope/1`, a separately revisioned
child of the unchanged `nominal-site-motion/1` reference. Policy identity is
`larger-horizontal-heterogeneous-submitted-maximum/1`. For each PGA or PGV measure,
pair every submitted source producer with every direct producer; keep single
tracks when the other path is absent. Never combine PGA with PGV or select a first
hypothesis. Convert source GMRotI50 through the existing named Boore–Kishida
component operator and original full Mw/point-distance context. Refused conversions
do not suppress eligible independent direct motion. Preserve supported zero.

Return the larger submitted SI amplitude, original track indices, source conversion,
direct value, dominance and descriptive `ln(direct)-ln(source)` when both are
positive. Record whole-event/finite-window, band transfer, reference-site/spatial-
envelope and unknown total-uncertainty/covariance conflicts. The log difference is
not a residual or statistically qualified disagreement. Optional separate PGA/PGV
MMI uses the existing Worden relation, retaining its scatter and unknown total
uncertainty. The numerical maximum is not a bound on actual shaking, a calibrated
posterior, qualified site impact or a warning/protective input.

## Consequences and compatibility

The actual saved-site panel consumes backend values and verifies original reference
identity/revision/hash/configuration/pair set. Display withholds held amplitudes
when clocks, site revision, snapshot, original lease or direct sample age are not
current. The child inherits the original reference expiry without renewal. Pair
count is bounded at 128; message pressure or unsupported references withhold values
rather than stall scientific publication. Private coordinates/hashes are not added.
The existing unavailable-impact and nominal-site readers remain supported.

This baseline exposes operator integration and conflicts. Regional/site calibration,
source/direct independent scoring, calibrated fusion and public qualification remain
open; SC-SP-19 is partial. No reduction in those gates or selection claim follows.

## Validation and rollback

Focused checks cover missing/single/equal/ordered inputs, zero, conversion refusal,
all hypotheses, original identities and leases, idempotency, capacity, replay,
reconnect, reader tampering and accessibility withholding. Independent Python
numbers freeze max/log separation and existing GMICE relations. Retained natural
checks reuse the permitted 52-field development subset and independent point
operator reference; no untouched holdout or captured-latency claim is made.
The [compact numerical receipt](../evidence/reports/2026-10-10-submitted-motion-maximum-development-integration.json)
records the completed checks, failures and limits; STATUS owns current delivery. Disable the optional
configuration to stop production; keep readers for already released child bytes.

## Provenance

[Planning/12](../planning/12-live-wavefront-intensity-visualization-contract.md#74-fusion)
owns scientific meaning. [Planning/13](../planning/13-reference-models-and-test-vectors.md)
owns existing BA08, component and GMICE numerical references. The unchanged
[nominal-site integration record](../evidence/reports/2026-10-10-nominal-site-motion-development-integration.md)
records the retained development inputs and independent natural-point reference.
The new frozen scalar vectors live in
`crates/eew-source/tests/fixtures/submitted-motion-maximum-reference.json`.
