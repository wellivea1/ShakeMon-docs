# ADR-0095 — Development historical source estimates with unknown coverage

- Status: accepted for experimental development implementation
- Date: 2026-10-09
- Decision owners: project implementation under the maintainer campaign
- Related: [planning/15 D1](../planning/15-live-scientific-backend-console-integration-plan.md#d1--historical-eventsource-products-from-external-phase-references),
  [product contract](../planning/12-live-wavefront-intensity-visualization-contract.md),
  SC-SP-05/07/09/10/11; no scientific promotion
- Supersedes: none; released readers and defaults remain

## Context and alternatives

D1 needs actual association/location/arrival products before detector selection.
Retrospective external STP onsets can exercise that consumer, but provider event
grouping, header coordinates and catalogue answers cannot substitute for inference.
Their availability and clock accuracy are unknown. The existing constant-velocity
arrival reference is shared arithmetic, not a selected regional Earth model.

Source schema 1 requires finite origin/location uncertainty. Filling it with zero
would imply precision; arbitrary wide bounds would invent coverage. Changing
schema 1 would break its meaning for released readers. Deferring all integration
until calibration would leave the actual source consumer absent. Select an opt-in
development producer and source schema 2, with explicitly absent calibrated
origin/location bounds. Keep schema 1 readable and unchanged.

## Decision

- Historical-session schema 4 adds optional `source_development`; schemas 1–3
  remain readable and waveform-only schema 2 stays the default. Configuration
  supplies model velocities/sensitivity, geographic search scope, assumed depth,
  residual/support thresholds, modeled availability/retention and work limits.
- Pure Rust association consumes exact onset UTC, phase, full station identity
  and admitted StationXML receiver geometry. Only exact P/S labels are supported.
  Maximize distinct stations, then assigned observations, then minimize RMS;
  extract disjoint hypotheses with deterministic grid search/local refinement.
  Provider quality is not probability. Greedy consensus has no optimality claim.
- Scope: 4–4,096 grid cells, fixed depth 0–80 km, receiver depth −5–10 km,
  declared distance 1–1,000 km, four or more distinct stations, at most eight
  hypotheses and 64 retained observations in this backend consumer. Invalid,
  unsupported, missing/ambiguous metadata and outside-scope inputs are explicit.
  Work/owner capacity and a cooperative 60-second preparation deadline refuse
  the complete timeline before session adoption.
- Source schema 2 retains null calibrated origin/location uncertainty and
  unavailable magnitude. Hypotheses expose support, residuals, azimuthal gap,
  search scale and a null probability; numerical search scale is not a confidence
  interval. A gap of at least 270 degrees or a fit within the final search scale
  of the boundary yields tentative geometry and no new arrivals. These are
  declared development safeguards, not calibrated catastrophic-error criteria.
- Shared arrival arithmetic produces conditional P/S fields. Early/late surfaces
  represent declared velocity sensitivity only, excluding source/clock error.
  The client states these limits and retains each concurrent source/surface.
- Existing lifecycle authority allocates identities/revisions and handles
  overlap-driven split/merge, withdrawal and modeled monotonic leases. Complex
  many-to-many reassociation conservatively cancels parents and births new
  identities. Historical computation is replay preparation, separate from the
  persisted operational bookkeeping lane; it qualifies neither live continuity
  nor warning policy. Prior arrival identities are withdrawn before replacements;
  expired assigned observations cannot silently resurrect the old source.
- Retain original phase-file and metadata snapshot/epoch identities and hash
  actual interpreted configuration bits. Availability is onset plus declared
  delay. This retrospective schedule is not captured latency or measured picking.

## Validation, limitations and rollback

The schema-6 system-onset extension reuses this fitter/lifecycle/publisher under
`eew-backend/system-onset-source`, with a separate authority/configuration and
original pick/candidate product provenance. It requires explicit compensated /5
processing, current immutable unselected station products and exact contributing
metadata epochs. Availability is original pick publication, after its candidate;
the external-reference delay must be zero for this path. The system preparation
shares one cooperative 60-second deadline across admission and fitting.

Indeterminate assessments are excluded by default. Explicit `assume_p` permits
a conditional P interpretation with the original assessment and assumption
retained in each input. S remains S. External and system tracks can coexist;
neither supplies calibrated probability, picking accuracy or warning authority.
Product digests name the original producer JSON representation and do not claim
protocol canonical content. Retain schemas 1–5/default behavior and readers.

Authored tests cover inverse recovery, concurrent events, deterministic assignment,
distinct station support, work refusal, split/merge/cancel/expiry, repeated/backward
seek and framed reconnect. The frozen independent Python arrival vector checks
shared arithmetic and an inverse case. These are engineering/reference evidence,
not regional accuracy, calibrated coverage or a comparison with GlobalQuake.

The existing permitted five-file development input has 477 phase observations;
only two observations at one station resolve against the supplied DJJ StationXML.
The consumer produces no source. Natural multi-station fitting evidence therefore
remains absent; no phase-row coordinates are substituted for missing metadata.
Original raw/receipt pins, provider rights and protected roles remain unchanged.

Omit both `source_development` and `system_source_development` to disable the
development source tracks. Retain source schema 2/session schema 4–6 readers once
published. Regional models/corrections, probabilistic association, calibration,
global fallback, validated system picking, magnitude,
qualified H2, external alerts and protective action remain open. All 96 required
criteria remain; this decision supplies no gate pass or deployment authority.
