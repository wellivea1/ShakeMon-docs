# Scientific Backend, Historical UI, Live Detection, and Alert Integration Plan

_Workflow reviewed: 2026-09-05; product and scientific promotion contracts retained._

## 1. Purpose and authority

This document owns the sequence by which scientific products become
authoritative backend state, enter the local protocol and native console, and
later support live shadow and opt-in local experimental alert presentation.

Related owners:

- `planning/01` — durable architecture and trust boundaries;
- `planning/02` — clocks, latency, metrics, evidence classes, and claims;
- `planning/08` — detector/picker evidence and selection;
- `planning/10` — independent waveform/DSP assurance;
- `planning/12` — source, arrival, shaking, intensity, uncertainty, and revision
  semantics;
- `planning/14` — console layout, interaction, accessibility, and performance;
- `planning/16` — GIS context, camera, monitored sites, privacy, and site-impact
  display integration;
- this document — end-to-end product/backend/protocol/console/mode convergence.

Historical playback is the first user-facing real-data mode. It is not the final
product. The same architecture progresses into historical system detection,
live shadow, and local experimental alert presentation.

## 2. Current implemented baseline

Already delivered:

```text
B0 — authoritative backend, product store, journal, snapshots/deltas
U0 — console authority cutover
B1 — verified historical-session backend
H1 — user-testable historical playback
GIS-0 — pure camera/display transform and map-module ownership
GIS-1 — deterministic bounded offline context
GIS-2 — private monitored-site registry and value-free unavailable impact
```

The scientific and client tree also contains:

- sample-coverage and ADR-0041 coverage-watermark component release;
- one downstream DetectorInputPipeline;
- response/filter/resampling/orientation/health/reset lineage;
- two bounded interpretable candidate methods with unselected thresholds;
- AIC refinement and explicit P/S assessment;
- `eew-station` integration and backend publication of station products;
- Products/Stations inspection and current schema-3 waveform markers;
- inert live-feed and local-notification presentation seams.

Do not rebuild these foundations. Extend them with authoritative new products.

## 3. Scientific entry gate

Gate A passes for the declared native 100 Hz observed vertical count development
representation; C1 is not run and Gate B is not assessed. Current scope and
implementation pointers live in STATUS; completed experiment narratives remain
in their canonical reports.

A passing input representation is required before detector tuning and scientific
interpretation. It does not block historical UI use, product-contract work, or
inspection/debugging of designated development inputs under documents 03/09/10.
The current first-detector representation is qualified native counts under
ADR-0080/0082 and explicit development /3. ADR-0081 and document 10 govern new
development checks. Historical frozen experiments keep their original verdicts.

## 4. Target runtime

```text
input adapters
├─ bundled deterministic scenario
├─ verified historical session
└─ bounded live provider profile
          │
          ▼
authoritative scientific backend
├─ admission, normalization, component release, DSP, health
├─ station detections and picks
├─ event hypotheses, association, source, magnitude, arrivals
├─ station ground motion, shaking, intensity, and site impact
├─ event and local-decision lifecycles
├─ replay/live clock and mode
├─ product store and bounded journal
├─ monitored-site registry
└─ diagnostics
          │
          ▼
versioned local protocol
├─ coherent snapshots
├─ ordered idempotent deltas
├─ replay, viewport, site, and diagnostic commands
├─ capabilities and schema negotiation
└─ reconnect, catch-up, and resnapshot
          │
          ▼
native console
├─ map, waveforms, products, stations, lineage
├─ GIS context and client-local presentation state
├─ local notification preferences
└─ no scientific or decision authority
```

No mode-specific scientific implementation or UI-side shortcut is permitted.

## 5. Operating modes

Every snapshot, diagnostic bundle, and visible console state identifies its
mode.

### Offline demo

- project-authored deterministic products;
- complete revision/cancel/expire/fault sequence;
- bundled offline context and demo monitored site;
- no network or private data.

### H1 historical playback

- verified real waveforms and metadata;
- raw/admitted/legitimately available physical representations;
- replay, seek, gaps, station/channel state, provenance, and diagnostics;
- optional external reviewed reference, explicitly identified;
- no implication of system event detection.

### H2 historical system detection

- C1-supported frames drive one selected detector/picker baseline;
- station observations feed association and source revisions;
- external reference and system products remain distinct;
- arrival, shaking, site-impact, and decision products appear only when their
  producers and gates exist.

### L1 live shadow

- one registered live provider profile uses the same backend/store/protocol/UI;
- provider, data, recordization, processing, product, protocol, and rendering
  ages remain separate;
- provider loss, reconnect, stale, restart, cancellation, and expiry are visible;
- no protective notification.

### A1 local experimental alert presentation

- applicable C3-qualified decision products may drive opt-in in-app, desktop,
  and audio presentation for configured monitored sites;
- issue/update/escalate/downgrade/cancel/expire/restart semantics are retained;
- public distribution and protective automation remain absent.

## 6. Software-completion critical path

### S1 — Validate the consumed development path

Finish the existing product/reference contract, inspect the small development
set, and validate identity, timing, units/epochs, causal state, validity and
independent numerical agreement for the representation actually consumed.
Reuse the current count-domain station seam and offline reference.

Diagnose failures through intermediate development values and focused tests.
Record pass, fail, insufficient evidence and explicit exclusions honestly.
A tooling/resource failure permits an engineering correction and development
repeat; a substantive scientific mismatch blocks promotion until resolved or
bounded. Do not drop a bad slice, fit away a timing error, or alter a protected
threshold to obtain a pass.

Named frozen registrations remain intact. Future engineering checks follow
ADR-0081 instead of repeating old private-execution binding protocols.

### S2 — transparent detector/picker selection

For each Gate-A-passing development representation, following document 08:

- run both existing interpretable methods on continuous chronological
  development exposure;
- retain unmatched detections for review;
- measure false picks per station-hour, precision, recall, AUPRC, pick error,
  uncertainty coverage, accumulation wait, compute time, memory, and CPU;
- preserve health/reset/units/timing/lineage;
- tune only on development data;
- freeze a chronological protected partition;
- select one baseline only if the evidence supports selection.

Protected comparison and production selection require Gate B and frozen criteria.
Candidate evaluation does not qualify P/S picking or physical representations.

Until then, `ThresholdBasis::Unselected` remains visible throughout the backend
and UI.

### S3 — first revisioned event/source vertical slice

Build the minimum useful event path:

```text
station detections and P picks
→ bounded multi-hypothesis association
→ point-source origin time and location
→ explicit depth and magnitude state
→ uncertainty and geometry diagnostics
→ P/S arrival fields
→ backend revisions
→ historical console replay
```

Required behavior:

- multiple hypotheses may coexist;
- stable event IDs and monotonic revisions;
- pick assignment may revise, reject, split, merge, supersede, cancel, and
  expire;
- no silent one-cluster event authority;
- fixed-depth, magnitude-unavailable, and out-of-region states are explicit;
- source uncertainty and catastrophic-error sentinels are retained;
- external reviewed reference remains separate;
- the console renders products but computes none of them.

This is the next substantive application milestone after C1.

### S4 — ground motion, intensity, and monitored-site impact

After an authoritative source exists:

```text
causal station PGA/PGV observations
→ source-based regional prediction
→ direct observed-motion nowcast
→ transparent observation update
→ explicit product disagreement
→ intensity products
→ monitored-site impact
```

Rules:

- observed, predicted, updated, fused, and finalized products remain distinct;
- no silent maximum or average;
- a fused product requires a named, accepted rule;
- uncertainty, support, age, extrapolation, and stale state remain visible;
- the backend evaluates site impact from authoritative products;
- the renderer never samples pixels or map colors to create science.

### S5 — event and local-decision lifecycles

Implement separate state machines:

```text
event hypothesis:
  birth / update / split / merge / supersede / cancel / finalize / expire

local experimental decision:
  issue / update / escalate / downgrade / cancel / expire
```

The notification router consumes decision products. It cannot issue or alter a
decision.

### S6 — live shadow

Register one exact live stream profile and measure actual provider behavior:

- receipt timing;
- recordization and component spread;
- metadata refresh/version selection;
- provider loss and reconnect;
- observation accumulation;
- DSP, detector, association, product, protocol, and render latency;
- stale, restart, cancellation, and expiry behavior.

Archive recordization is not live timing evidence. L1 uses the same product path
as H2 and keeps protective notification disabled.

### S7 — experimental software-complete release

After the scientific vertical slice exists, complete the remaining software
rows:

- overload, chaos, restart, recovery, and degraded-mode behavior;
- complete age, queue, latency, version, and divergence observability;
- signed config/model artifacts and key rotation;
- SBOM, notices, Corresponding Source, provenance, and secret scanning;
- reproducible builds;
- installers/services, upgrade, rollback, integrity, and uninstall;
- Windows, macOS, and Linux packaging smoke tests;
- sanitizers, JUnit, coverage, and a second execution environment;
- independent review.

The completion command remains nonzero until every required software criterion
is implemented.

## 7. Console integration by product stage

### Existing station detections and picks

Already implemented:

- Products and Stations views;
- exact schema-2 waveform markers;
- threshold, quality, reset, timing, detector/refiner, and source lineage;
- explicit station-local/no-event/no-warning scope;
- orphan, ambiguous, and unplaced notices.

The map may emphasize an authoritative station location. It may not create an
event marker or source geometry from unassociated station products.

### S3 event/source products

Add:

- event-hypothesis list and lifecycle;
- pick assignment and disagreement inspection;
- source revision history;
- point-source location and uncertainty;
- external-reference versus system-source comparison;
- P/S arrival fields and monitored-site arrival intervals;
- cancellation, supersession, finalization, and expiry.

### S4 shaking/site products

Add:

- station ground-motion observations;
- predicted, direct-observed, observation-updated, fused, and finalized layers;
- uncertainty/support/age/extrapolation views;
- available monitored-site impact;
- explicit product disagreement.

### S5 decision products

Add:

- issue/update/escalate/downgrade/cancel/expire timeline;
- evidence and policy provenance;
- monitored-site applicability;
- notification delivery state separate from decision state.

No display product changes scientific or lifecycle authority.

## 8. GIS and location lane

GIS-0, GIS-1, and the current value-free GIS-2 path are complete.

The registered GIS-3 PMTiles/MVT candidate fails semantic preservation; the
registered GeoPackage candidate passes semantics and containment but fails its
steady-query performance gate. Both exact stacks are killed for that role.

Until S3 advances, GIS work is limited to:

- concrete regressions;
- accessibility or H1 user-testing fixes;
- product views required by source, arrival, shaking, site-impact, or decision
  products;
- a new detailed-context lineage only after a demonstrated requirement and new
  registration.

A basemap remains context, not evidence. A monitored site remains private local
input, not a station. Site impact remains explicitly unavailable until
scientific producers exist.

## 9. H1 user testing as a standing lane

Continue bounded physical testing of:

- session opening/refusal;
- map/table/waveform synchronization;
- component and unit comprehension;
- gaps and unavailable spans;
- replay, seek, speed, reconnect, and stale states;
- provenance and diagnostics;
- monitored-site privacy and deletion;
- accessibility, scaling, and performance.

User observations are engineering and UX evidence, not scientific validation.

## 10. Gate semantics

A gate controls evidence use and promotion, not unrelated implementation.

- C1 blocks real detector tuning and natural-record performance claims.
- A C1 failure does not invalidate H1 playback or deterministic UI testing.
- Detector-selection evidence does not create association or source authority.
- Association evidence does not create shaking or decision authority.
- Live shadow requires measured live provider behavior.
- Alert presentation remains inert until authoritative decision products exist.
- Operational qualification remains separate from software completion.

## 11. Cross-language and evaluation discipline

For development, test actual producer output against the independent reference,
use identified permitted development inputs, and keep original artifacts
immutable. Fresh output directories prevent accidental replacement. Inspect
local intermediate values and correct ordinary compatibility/tooling failures
under documents 03/09/10. Keep provider data and private diagnostics out of Git.

For protected or explicitly registered execution, freeze the code/configuration,
inputs, metrics, thresholds, limits and access sequence before access. Follow
the exact registration and record every outcome. Do not inspect or repurpose a
protected artifact merely by calling the run development.

Separate implementation integration from evaluation release: routine engineering
can finish with its tests. An additional exact binding/merge is needed only when
the chosen frozen registration requires it.

## 12. Review and churn controls

- one primary failure domain per PR;
- normally stay below about 2,500 changed non-generated source lines;
- routine engineering uses code, tests, and a PR;
- one ADR only for a durable decision with material alternatives;
- one registration and consolidated report per protected/promotion comparison;
  routine development checks retain compact versioned results;
- preserve negative evidence;
- do not duplicate experiment history in current status or goal documents;
- update the completion matrix only when a criterion changes state;
- no new map-format or broad UI campaign before S3 unless a concrete regression
  requires it;
- hosted CI is unobserved until jobs execute;
- merge status and local test count do not substitute for independent review.

## 13. Application milestones

```text
H1 — historical playback application                 passed
H2 — historical system-detection application         pending S2/S3
L1 — live-shadow application                         pending S6
A1 — opt-in local experimental alert presentation    pending S5/S6
SC — private experimental software-complete candidate pending S7
```

These milestones do not imply operational qualification.

## 14. Claim boundary

Until later gates explicitly pass:

```text
software_complete = false
operationally_qualified = false
warning_capability = absent
public_alert_distribution = absent
protective_automation = absent
```

The persistent console boundary remains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

## 15. Immediate action

Use STATUS for the current bounded task. Finish the existing count-domain
production/reference engineering contract, then inspect and validate the
consumed development path. Fix concrete failures through ordinary development
iterations. Preserve old experiment results and protected evaluation rules.

After Gate A passes, evaluate the transparent detector/picker on continuous
development data, then perform the frozen protected comparison.

The first major product milestone after C1 is the revisioned association,
point-source, and P/S-arrival vertical slice.
