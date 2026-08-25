# Scientific Backend, Historical UI, GIS, Live Detection, and Alert Integration Plan

_Last reviewed: 2026-08-24._

## 1. Purpose and authority

This document owns the sequence by which scientific products become authoritative
backend state, reach the local protocol, enter the native console, and later
support live shadow and opt-in local experimental alerting.

Current ownership boundaries:

- `planning/01` — durable architecture and trust boundaries;
- `planning/02` — clocks, latency, metrics, evidence classes, and claims;
- `planning/08` — detector/picker evidence and selection;
- `planning/10` — independent waveform/DSP review;
- `planning/12` — scientific source/arrival/shaking/intensity semantics;
- `planning/14` — console visual and interaction design;
- `planning/16` — GIS context, map camera, CRS/display transforms, monitored
  sites, location privacy, and site-impact integration;
- this document — product/backend/protocol/console/mode convergence.

Historical playback is the first user-facing real-data mode. It is not the final
product. The same backend and console progress into historical system detection,
live shadow, and local experimental alert delivery.

## 2. Current implemented application

Already delivered:

```text
B0 authoritative headless backend and product store
U0 console authority cutover
B1 verified historical-session backend
H1 user-testable historical playback
```

The native console receives backend snapshots/deltas and no longer owns
scientific time or product state. Verified historical sessions provide real
waveform viewports, metadata, gaps, replay controls, reconnect, diagnostics, and
one-command launch.

The merged scientific tree also contains:

- sample-coverage and coverage-watermark component release;
- shared immutable records and incomplete-window station barriers;
- one downstream DetectorInputPipeline;
- bounded detector/pick contracts and P/S assessment paths;
- a frame adapter in `eew-station`;
- backend publication and replay scheduling of detections and picks;
- historical-session schema 2 with an explicit stream/component-role registry;
- schema-2 scientific replay through ADR-0041 with exact metadata epochs,
  causal product creation, typed barriers, and raw-only legacy fallback;
- Products and Stations inspection of validated station products plus exact
  waveform-lane markers gated by product creation time, with no inferred
  channel, station, event, geometry, or warning;
- the complete GIS-0 responsibility boundary: a retained client-local
  `MapCameraState`, pure renderer-independent regional display transform,
  typed unsupported states, accessible camera status, and separate field,
  contour, mark, and map-chrome rendering modules with unchanged no-basemap
  golden output;
- the complete bounded GIS-1 path: pure, versioned, fail-closed admission of one
  allowlisted local source/style/package profile; a cancellable client loader,
  bounded decoder/renderer, one-entry projected cache, persistent attribution,
  deterministic labels, and bounded camera interaction;
- the complete current GIS-2 value-free site path: strict v1/current v2 local
  protocol readers, a bounded private monitored-site registry, explicit
  persistence, create/replace/delete/select commands, site-state and value-free
  unavailable-impact products, aggregate diagnostics, deletion stream
  rotation, client-local draft/save interaction, typed projection, live marks,
  inspector, and stale/reconnect/accessibility/privacy behavior.

Remaining integration gaps:

- the EXP-0008 persistent Stage-1 batch and evaluator pass every engineering
  invariant and the paired exposure floor, so Stage 2 is authorized. Its first
  exporter attempt emitted no artifact after a static/interval timing-basis
  harness refusal. The version-2 interval binding was merged before a fresh
  attempt, which also emitted no artifact because timing changes between frames
  in one interval. The publicly merged version-3 correction binds timing per
  channel frame. Its replacement-bound exporter emitted one sealed private
  artifact, but the evaluator failed before an aggregate result because the
  Rust/Python hash representation disagreed. The replacement-bound version-4
  exporter emitted another sealed artifact, but its evaluator failed before an
  aggregate because production timestamp representation disagreed. The
  replacement-bound version-5 correction binds exact integer Unix nanoseconds;
  its exporter emitted a third sealed artifact, but the evaluator rejected a
  boundary-overlap frame outside the frozen Stage-1 denominator. The publicly
  merged version-6 correction binds both sides to complete detector windows
  inside each registered interval. Its replacement-bound exporter emitted a
  fourth sealed artifact, but the evaluator rejected a remaining text consumer
  of the integer interval observation time. The publicly merged version-7
  correction uses ObsPy's exact nanosecond constructor and is rebound before a
  seventh attempt. That exporter/evaluator completes: all six response grids
  pass, but both stations have zero exact natural-record timestamp joins under
  the frozen no-shift/no-interpolation rule. No physical-review artifact can be
  produced. EXP-0008 closes at `insufficient_evidence`; continuous detector/
  picker selection remains gated on a future registered C1-passing stream
  class. ADR-0047 and EXP-0009 register bounded, value-independent semantic
  sample identity while retaining both timestamps and their precision residual.
  The first exact-bound attempt fails before metrics because semantic targets
  cross station candidate sets; its sealed export is nonreusable. Public PR
  #100 corrects station isolation and frozen valid-suffix selection. A
  replacement binding must merge before a fresh corrected attempt. The lineage
  authorizes no interpolation, fitted shift, timestamp relabeling, new object,
  protected access, or reuse of an EXP-0008 or invalid EXP-0009 artifact;
- no event association/source/arrival/shaking/decision producers exist;
- the map still has no general CRS/spatial-index layer;
- no available site-impact product exists because authoritative source/arrival/
  shaking inputs and uncertainty propagation remain absent.

## 3. Target runtime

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
├─ association, source, magnitude, arrival products
├─ ground-motion, intensity, site-impact, and decision products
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
├─ GIS context and local presentation state
├─ local alert presentation preferences
└─ no scientific or decision authority
```

The GIS loader/cache may run beside the console, but it cannot become a second
scientific or lifecycle authority.

## 4. Operating modes

Every snapshot, diagnostic bundle, and visible console state identifies its
mode.

### 4.1 Offline demo

- project-authored deterministic products;
- bundled offline geographic context;
- demo monitored site;
- full revision/cancel/expire/fault sequence;
- no network or private data.

### 4.2 H1 historical playback

- verified real waveforms and metadata;
- raw/admitted/legitimately available physical representations;
- replay, seek, gaps, station/channel state, diagnostics;
- optional external reviewed source, explicitly identified;
- no implication of system event detection.

### 4.3 H2 historical system detection

- C1-supported station frames drive selected detector/picker baselines;
- association/source products remain distinct from external reviewed reference;
- arrival, shaking, and site-impact products appear only when their producers
  and gates exist.

### 4.4 L1 live shadow

- bounded live input uses the same backend/store/protocol/UI/GIS path;
- provider, data, processing, product, and rendering ages are separate;
- detections and revisions remain experimental;
- no protective notification.

### 4.5 A1 local experimental alerting

- C3-qualified decision products may drive opt-in in-app, desktop, and audio
  presentation for explicitly configured monitored sites;
- issue/update/downgrade/cancel/expire/stale/restart semantics are preserved;
- public distribution and protective automation remain absent.

## 5. Current scientific integration sequence

### 5.1 Historical descriptor and ADR-0041

Historical-session schema 2 contains the explicit bounded registry required by
ADR-0041:

```text
full stream identity
component group and role
metadata snapshot/epoch
sample rate and phase
timing basis
required/optional status
```

Do not infer the registry from channel suffix or arrival order.

The backend now runs:

```text
verified session records
→ normalization
→ ADR-0041 coverage-watermark release
→ DetectorInputPipeline
→ eew-station
→ DetectionObservation / PhasePick envelopes
→ product store / journal / console
```

Raw-count viewport playback remains available even if the scientific registry is
missing or invalid. In that case the backend publishes an explicit scientific-
path unavailable reason.

### 5.2 C1

EXP-0005 remains closed with GSC at 83,700 candidate-valid 50 Hz samples and
PASC at 14,300. EXP-0008 separately passes its four-run Stage-1 evaluator with
GSC at 75,950 and PASC at 39,650. Both exact stations meet the frozen 30,000-
sample floor and all registered equalities pass. Its completed Stage-2
ObsPy/evalresp comparison passes all six response grids but obtains zero exact
natural-record timestamp joins, so physical review is unavailable and C1 is
`insufficient_evidence` under its frozen convention.

ADR-0047 and EXP-0009 create a new pre-access development lineage. Production
science, corpus, floor, edges, numerical limits, and review classes are
unchanged. The new reference pairing must be built from exact stream/window/
sample identity and timing precision before amplitudes are available, retain
both timestamps and their signed residual, and fail closed on every nonunique
or outside-precision mapping. Public PR #99 and its exact additive execution
binding merged before a first private attempt. That exporter emitted one sealed
artifact, but the evaluator rejected a stale cross-station target set before
metrics, aggregate output, or diagnostics. No private value was inspected.

Public PR #100 is merged at
`6c5d663d939edc496e641828f83bf1c276d218be`, tree
`673f220f9fee791c284cdaa5e8c2feab63511cf9`, after direct station-isolation and
valid-suffix regressions, all 193 Python tests, and the complete local gate
passed. The exact replacement binding is frozen at SHA-256
`2152585c2b80f867449365adfbb62e12352001028ded6cd7dab15238e5c4cb24` and
merges before corrected private reaccess. The first post-binding Cargo capture
wrapper then stops on normal native stderr before an exporter-binary start is
observed and leaves its distinct parent empty. Retain that orchestration miss
and use a different verified-empty parent for the unchanged bound command. The
first sealed EXP-0009 artifact is not reusable.

Issue per-stream `pass`, `fail`, `insufficient_evidence`, or
`excluded_with_reason` after the bound Stage 2 and physical review. Only C1-
passing stream classes support real detector selection/tuning. Do not promote
EXP-0008 or EXP-0009 from Stage-1, response-grid, or synthetic evidence alone.

### 5.3 Detector/picker display before selection

Synthetic or explicitly unselected station products may be displayed without a
C1 pass when the UI retains:

- `ThresholdBasis::Unselected`;
- no-event-association meaning;
- experimental/no-warning state;
- station, source/epoch, eligibility, reset, and latency lineage.

The UI may not aggregate station candidates into an event.

### 5.4 Event and shaking continuation

After a future C1 pass:

```text
continuous detector/picker evaluation and calibration
→ bounded multi-hypothesis association
→ point-source origin/location and explicit magnitude state
→ P/S arrival fields
→ station ground-motion observations
→ source prediction and direct observed nowcast
→ observation update and explicit fusion comparison
→ intensity, site impact, and decision products
```

Every stage publishes through the existing store/journal/protocol. No mode-
specific UI science path is permitted.

## 6. GIS and location integration

Planning 16 owns details. Integration requirements here are:

### 6.1 GIS context is client-side context

- basemap/context features are not scientific products;
- source/style identity and attribution are visible;
- context failure does not stop backend science;
- the application works with no basemap;
- the client cannot revise science because a tile or label changed.

### 6.2 Map camera is presentation state

The console owns center, zoom, viewport, fit/follow mode, and selected layers.
Scientific geometry is transformed into the same display projection but retains
its product CRS and identity.

### 6.3 Monitored sites are backend configuration

A user may create private monitored sites through bounded commands. The backend
owns their stable identity and derived site-impact products so reconnecting
clients see coherent state.

Exact locations are excluded from default diagnostics and external requests.
Manual coordinates/map selection precede OS location or geocoding.

### 6.4 Site-impact products

The backend, not the renderer, evaluates accepted source/arrival/shaking products
at a monitored site and publishes:

```text
site/source/product identity
distance basis
P/S arrival interval and state
available predicted/observed/updated shaking or intensity
uncertainty, support, age, stale state
model/configuration/input lineage
revision and expiry
```

The console never samples a rendered texture to create a scientific site value.

## 7. Console product sequence

### 7.1 Existing detections and picks

Implemented through exact public commit
`e01cd6f60a362e12f9435eaf79adf611ac920869`:

- Products view details;
- station history;
- waveform markers;
- map station marks only with authoritative geometry;
- unselected/no-event/no-warning labels;
- revision, expiry, unknown-schema, and reconnect behavior.

Waveform placement uses schema-2 `contributing_sources` exactly. Detection
position uses `first_crossing_utc`, pick position uses `onset_utc`, and neither
is visible before its envelope `created_utc`. A schema-1 detection has no exact
source set and therefore remains inspectable but unplaced. A pick is placed
only through exactly one current candidate identity; orphaned and ambiguous
joins remain explicit notices. These station products create no event, source,
map geometry, alert, or warning.

### 7.2 Sources and arrivals

When association/location products exist:

- hypothesis/source revision history;
- external reference versus system source;
- P/S arrival fields and uncertainty;
- point-source fallback labels;
- monitored-site arrivals.

### 7.3 Shaking and decisions

When products exist:

- station observations;
- predicted, direct-observed, observation-updated, fused, and finalized surfaces;
- site-impact cards;
- local experimental decision lifecycle.

The renderer creates none of these values.

## 8. GIS implementation sequence

### GIS-0 — map module and camera foundation

- complete at public `1b50480`: split projection/camera geometry into a pure
  renderer-independent display transform and retained client-local camera;
- complete at public `1b50480`: preserve every current no-basemap golden,
  retain the one-scale regional fallback, and add fit/round-trip/resize/DPI/
  alignment/unsupported-state tests;
- complete at public `b5f0983`: split scalar-field painting and arrival-front/
  uncertainty-contour extraction into focused `eew-viz` modules, move direct
  consumers to those modules, and retain the former `eew-viz::map` API as a
  compatibility facade without changing output;
- complete at public `758f67b`: split rupture/station/pin marks and graticule/
  frame-tick/scale chrome into focused `eew-viz` modules; keep scene assembly
  and graticule/scale label placement in the console while moving them to the
  owning module APIs; retain the former `eew-viz::map` API as a compatibility
  facade without changing output.

### GIS-1 — deterministic offline context

- complete at public `e573659`: define schema-1 source/style/package manifests,
  local-only allowlist admission, explicit redistribution/cache permission,
  hard resource ceilings, and exact package-size/hash verification in pure
  `eew-map-context`, with no file/network I/O or decoder;
- complete at public `bf5f9c5`: pin Natural Earth Vector `v5.1.2` at immutable
  commit `f1890d9f152c896d250a77557a5751a93d494776`, exact inventory and six-file
  snapshot hashes, public-domain terms/citation, retained attributes, build
  profile, resource ceilings, and a bounded no-download offline verifier; at
  that source-provenance cursor no upstream payload or derived package was
  committed;
- complete at public `07f92e6`, with the final claim correction at `9a552bc`:
  build, admit, and strictly decode one exact Natural Earth-derived package and
  manifest under exact resource ceilings without runtime file/network I/O;
- render land/water/boundaries/place labels below science;
- display attribution and source/style identity;
- keep context optional/offline;
- add context on/off goldens.

### GIS-2 — monitored sites

- complete at public `2355f13` (merged by PR #79 as main `e654c63`):
  canonical local protocol v2 with retained strict v1 readers, bounded backend
  registry and create/replace/delete/select commands, explicit session/local-
  file persistence, site-state and value-free site-impact-unavailable products,
  aggregate-only diagnostics, and reconnect/restart/stale-edit/deletion stream-
  rotation tests;
- complete at public `9f1e67f` plus corrective `3991edd` (merged by PRs #80/#81
  as final main `8c46fea`): client-local transient manual/map-click draft and
  explicit save, typed site/unavailable-impact projection, live non-colour
  marks and backend-ID selection, inspector, persistence/edit/delete/select UI,
  stale/reconnect refusal, accessibility, and two-pass physical acceptance;
- available site impact remains deferred until authoritative source/arrival/
  shaking products and uncertainty propagation exist.

### GIS-3 — detailed package spike

Compare PMTiles v3 with one alternative such as GeoPackage. Adopt one only after
parser security, resource, determinism, license, attribution, performance, and
Windows packaging review.

Final execution: the post-registration inventory kills the exact PMTiles/MVT
stack on its real-fixture coordinate-sequence invariant. GeoPackage passes its
89-case fresh-subprocess safety/resource stage and its exact Windows packaging,
license, package-byte, cold-process, memory, containment, and semantic gates,
but its candidate-wide steady-query P95 is 31,627 microseconds against 4,000
and maximum is 167,996 against 8,000. Both exceed the continuation allowance,
so the exact GeoPackage stack is also killed and application integration is not
run. EXP-0006 is complete with no selected or adopted format; the detailed-
corpus need remains insufficient evidence. See
`../evidence/reports/2026-08-24-gis3-package-inventory.{md,json}` and
`../evidence/reports/2026-08-24-gis3-geopackage-fault-resource.{md,json}` and
`../evidence/reports/2026-08-24-gis3-geopackage-packaging-timing.{md,json}`.

### GIS-4/GIS-5 — scientific and live integration

Attach source/arrival/shaking/site-impact products as C2/C3 advance, then use the
same map in L1/A1. No live-only map or reducer.

## 9. Backend and protocol requirements

- one product revision per stable ID;
- monotonic journal sequence and explicit stream epoch;
- coherent snapshot and idempotent delta application;
- bounded history and resnapshot outside retention;
- typed unsupported schemas;
- commands cannot author scientific products;
- viewport responses remain bounded and separate from the journal;
- monitored-site commands are authenticated by the local transport boundary and
  validated by expected service/stream identity;
- slow GIS/tile/client work cannot backpressure science;
- diagnostics exclude raw private data, paths, credentials, and exact user
  locations by default.

## 10. Testing and acceptance

### 10.1 Scientific/backend

- descriptor compatibility and explicit stream registry;
- ADR-0041 deterministic and barrier properties;
- Stage-1 registered evidence and C1 disposition;
- detector/pick product timing and lineage;
- snapshot/delta/reconnect/restart;
- no UI-side science.

### 10.2 Detection/pick UI

- unknown schema, revisions, expiry, disconnect;
- station/waveform/map synchronization;
- persistent scope and threshold labels;
- golden, grayscale, AccessKit, keyboard, and physical-display checks.

### 10.3 GIS/location

- projection round trip, one-scale regional view, scale bar, antimeridian and
  high-latitude state;
- bounded context parsing/cache/cancellation;
- attribution and source identity;
- context unavailable with science still visible;
- monitored-site privacy, persistence, edit, deletion, and reconnect;
- site-impact product IDs agree with source/arrival/shaking revisions;
- UI cannot derive site science from pixels;
- context on/off does not change scientific products.

### 10.4 Live and alerting

Measure separately:

```text
provider receipt → admitted record
record → detector-ready frame
frame → detection/pick
picks → hypothesis/source
source/observation → shaking/site impact/decision
product commit → protocol availability
protocol receipt → rendered frame
alert decision → desktop/audio start
cancel → presentation stop
```

Archive timing cannot substitute for live measurements.

## 11. Churn controls

- one primary concern per PR;
- normally below about 2,500 changed non-generated source lines;
- split large map/UI/DSP modules before adding another major responsibility;
- generated context is a versioned artifact with build script and manifest;
- routine engineering uses code/tests, not an ADR/report stack;
- one ADR only for a material format/dependency/architecture choice;
- one frozen registration and one consolidated report per gate-changing
  scientific comparison;
- `STATUS.md` remains one current cursor.

## 12. Current parallel packages

```text
A. EXP-0008 complete insufficient; EXP-0009 bound, wrapper miss retained, fresh execution pending
B. detection/pick console rendering and exact waveform alignment — complete
C. GIS-1/2 complete at their current boundaries; GIS-3 complete negative, no adoption
D. H1 map-legibility and control-density physical review/focused fixes — complete
```

None waits for the other except where an explicit product or gate dependency is
stated.

## 13. Claim boundary

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

Historical playback is not live warning. A station candidate is not an event. A
basemap is not evidence. A monitored site is not a sensor. A fixture-tested
notification seam is not alert capability.
