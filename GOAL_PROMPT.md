# `/goal` — Establish real DSP suitability, render existing detections, and add GIS/location awareness without duplicating science

You are the principal implementation agent for this experimental earthquake
early-warning repository.

Inspect the actual repositories before acting. Preserve newer validated work. A
bounded milestone is a reviewable implementation unit, not a stopping rule;
after one validated merge, continue to the next unblocked dependency.

## 1. Orient

Inspect public and internal repositories separately:

```text
git status --short --branch
git branch --show-current
git rev-parse HEAD
git log --oneline --decorate -20
git remote -v
git fetch --all --prune
cargo xtask completion-status --json
```

Expected state when this prompt was written:

```text
Public repository:   wellivea1/seismic-code
Public main:         21b89319e59eca75c161fa3ae7c7784c72c78b3c
Internal repository: wellivea1/seismic-code-internal
```

Read the minimum set:

1. public `README.md` and `AGENTS.md`;
2. internal `STATUS.md`;
3. internal `planning/00-planning-map.md`;
4. internal `planning/10-independent-streaming-dsp-review-plan.md`;
5. internal `planning/12-live-wavefront-intensity-visualization-contract.md`;
6. internal `planning/14-native-console-ui-design-specification.md`;
7. internal `planning/15-live-scientific-backend-console-integration-plan.md`;
8. internal `planning/16-gis-mapping-location-awareness-integration-plan.md`;
9. ADR-0040, ADR-0041, ADR-0044, and ADR-0045;
10. frozen EXP-0005 before private coverage-watermark execution;
11. current source/tests for archive sessions, coverage-watermark replay,
    `eew-station`, `eew-detect`, backend product publication, console projection,
    waveform view, `eew-products`, and `eew-viz::map`.

Use the planning map for any further task-specific reading. Do not reread the
entire historical record library.

Reconcile source, tests, product reachability, status, and the completion matrix
before claiming a capability. Do not rewrite frozen reports to make old results
look current.

## 2. Current implemented boundary

Do not rebuild work already delivered:

- B0 authoritative backend and protocol;
- U0 console authority cutover;
- B1/H1 verified historical playback;
- sample-coverage component windows;
- shared immutable record ownership and honest contributor APIs;
- station-local incomplete-window barriers;
- ADR-0041 expected-stream frontiers, watermarks, and coverage release;
- one downstream DetectorInputPipeline for deadline and coverage release;
- bounded detector/pick contracts, two candidate detectors, AIC refinement, and
  P/S assessment paths with unselected thresholds;
- `eew-station` frame adapter and product envelopes;
- backend scheduling of detection and pick products in verified historical
  sessions;
- historical-session schema 2's explicit expected-stream registry, with schema
  1 and invalid registries retained as raw-only playback;
- backend scientific replay through ADR-0041 using exact declared metadata
  epochs, causal creation times, and value-free run summaries;
- live-feed and local-notification presentation seams, still inert.

Public milestone `9efeed1ab640112e382328aee6d02cfe7911691e` passed one
uninterrupted local `cargo xtask ci` run: 1,231 tests with zero skipped, 23,417
offline fuzz-smoke cases, both dependency-policy graphs, the 22-case libmseed
verifier, rustdoc, and repository lints on Windows/Rust 1.97.0. Hosted and
independent evidence remains unobserved under ADR-0045.

## 3. Current gaps

1. Two ADR-0041 Stage-1 attempts are retained as invalid harness; the corrected
   version-2 successor is valid, but PASC is below the frozen sample floor, so
   Stage 2 was prohibited and C1 is insufficient evidence.
2. Thresholds remain `Unselected`; real-data detector comparison, tuning, and
   baseline selection remain prohibited without a C1-passing stream class.
3. Detection and pick products reach the client but have no dedicated console
   rendering.
4. Association, source location, magnitude, arrival fields, shaking/intensity,
   and scientific decision products remain absent.
5. The native map has strong scientific rendering but no GIS context source,
   map-camera/CRS layer, monitored-site privacy contract, or site-impact product.

## 4. Mission and parallel dependency order

Run four lanes without contaminating evidence:

### Lane A — real scientific suitability

```text
A1. complete — session descriptor declares expected stream/component roles
A2. complete — backend historical scientific path uses ADR-0041
A3. complete — frozen product-path properties are re-proved
A4. pass — complete corrected local gate at 9efeed1
A5. complete — retain invalid Stage-1 attempts before successor execution
A6. complete — registered version-2 Stage-1 summaries are valid
A7. not run — independent comparison prohibited because paired floor was not met
A8. complete — C1 insufficient evidence; no stream class promoted
```

### Lane B — render products that already exist

```text
B1. decode DetectionObservation and PhasePick in ConsoleClientState
B2. add Products/Stations/Waveform rendering
B3. add map marks only where station geometry is authoritative
B4. preserve unselected threshold, no-event, no-warning, and external-reference distinctions
B5. golden/accessibility/physical-display review
```

### Lane C — GIS and location-awareness foundation

```text
C1. split stable map responsibilities without visual change
C2. MapCameraState + display-transform interface
C3. deterministic offline Natural Earth-derived context and attribution
C4. monitored-site/privacy contracts and backend site registry
C5. site-impact products when source/arrival/shaking producers exist
C6. one detailed local map-package spike
```

### Lane D — H1 user testing

Continue physical historical-playback testing and small high-impact fixes.

Lane C does not block scientific C1. Lane A does not block a deterministic GIS
context layer. Do not add a basemap as a prerequisite for science.

## 5. Lane A — coverage-watermark historical science

### 5.1 Descriptor contract

Historical-session schema 2 now contains the explicit bounded registry for
every declared required or optional station stream:

```text
provider/session-independent FDSN stream identity
component group and declared role
metadata snapshot and epoch
sample rate and phase
timing basis
required/optional status
```

Dependencies are not inferred from channel suffix or arrival order. Exact
metadata basis disagreement creates a typed barrier; declared role/metadata
geometry disagreement disables science while preserving raw playback.

Schema 1 remains readable for H1 raw playback but cannot authorize science.
Compatibility, deterministic registry hashing, descriptor/file permutation,
optional-stream, and private-path-redaction tests are present at `5f51e805`;
explicit-phase, station-local EOF, and partial-EOF denominator proofs are green
at `9efeed1`.

### 5.2 Backend integration

The backend uses the existing ADR-0041 coverage-watermark runner for schema-2
science while retaining the raw-count waveform viewport service.

Publish value-free run state including:

```text
records admitted/refused
windows decided
complete/unavailable decisions
frames emitted/available
barrier reasons
recordization wait and component spread
runner/configuration/registry hashes
```

A session with invalid or missing registry may still support admitted raw
waveforms, but it publishes no scientific detections and states why.

### 5.3 Frozen execution boundary

The corrected complete local gate passed at `9efeed1`. Two invalid attempts are
retained in the EXP-0005 ledger and supply no floor verdict. The four registered
version-2 private summaries then completed once with the predeclared 8,393,000
ns station-local phase and new no-clobber outputs. Station isolation and both
combined orders match exactly; GSC retains 83,700 candidate-valid 50 Hz samples,
while PASC retains 14,300.

The frozen ObsPy/evalresp authorization required both registered stations to
meet:

```text
30,000 matched valid 50 Hz samples per station
```

PASC is below that floor, so Stage 2 was not run and C1 is
`insufficient_evidence`. Do not increase the frozen deadline, reduce the floor,
fit archive recordization as live latency, or inspect prohibited Stage-2 output.
Any broader natural corpus requires a separately registered lineage.

ADR-0041 may support C1 historical DSP suitability. It cannot establish live
provider readiness, warning time, or operational latency.

### 5.4 C1

If the floor is met, compare per supported stream class:

- decoded values and timestamps;
- StationXML epoch and response;
- physical units;
- response correction/passband;
- resampling values, grid, and delay;
- orientation, validity, reset, and barrier behavior;
- complete detector-input frame semantics;
- observation accumulation and processing time.

Use frozen tolerances and issue per-stream:

```text
pass
fail
insufficient_evidence
excluded_with_reason
```

Only C1-passing classes may support real detector tuning or performance claims.

## 6. Lane B — detection and pick UI

The backend already publishes these products. Make them inspectable without
calling a station candidate an earthquake event.

### 6.1 Product decoding and client state

- use the existing versioned payload schemas;
- retain producer, revision, lifecycle, source/epoch, threshold basis, eligibility,
  reset lineage, and latency decomposition;
- reject unknown schema versions rather than partially decoding;
- preserve products in the existing ledger whether or not a view exists;
- no console-to-`eew-core` or console-to-`eew-detect` shortcut.

### 6.2 Views

Products view:

- candidate/pick identity, station/channel, phase, state, revision;
- first/latest evidence and replay time;
- detector/refiner identity and `ThresholdBasis`;
- eligibility, clipping/saturation, reset, uncertainty, and reason;
- persistent `station observation — no event association` and
  `development thresholds — no warning capability` labels.

Stations view:

- recent candidate/pick history by station;
- no synthetic station coordinates or geometry.

Waveform view:

- markers aligned to the authoritative viewport time axis;
- preliminary/refined/retracted/expired distinctions;
- no marker on a representation whose time basis is incompatible.

Map:

- a station-local mark may appear only when station geometry is authoritative;
- it cannot use event-source, rupture, intensity, or alert symbology;
- multiple station candidates are not clustered into an event in the UI.

### 6.3 Tests

- snapshot/delta/reconnect/revision/cancel/expire;
- unknown payload schema;
- station and waveform synchronization;
- unselected threshold and no-event labels always present;
- golden frames, grayscale, AccessKit, keyboard navigation;
- physical-display review;
- renderer never computes a pick or detection value.

This work may use deterministic synthetic fixture products without a C1 pass.
Do not run real detector comparisons or report performance.

## 7. Lane C — GIS and mapping

Follow planning 16. Do not turn `eew-viz/src/map.rs` into a tile engine.

### 7.1 GIS-0

First PR:

- split projection, contours, raster field, station/source marks, labels, and
  scene construction into stable modules without behavior change;
- introduce renderer-independent `MapCameraState` and forward/inverse display
  transform;
- preserve every existing no-basemap golden frame and scientific hash;
- retain the current regional one-scale projection as a fallback;
- add tests for camera target preservation across resize/DPI;
- correct any active stale S-wave color reference to violet `#B287FF`.

No new GIS dependency is required merely to split modules.

### 7.2 GIS-1 offline context

Build a small deterministic context artifact from a pinned Natural Earth
version:

- land, water, coastline, major boundaries, and a bounded place-label set;
- source/style manifest with hashes, bounds, data vintage, transformations,
  public-domain status, and attribution text;
- admitted through bounded parsing and resource limits;
- rendered below science with muted non-scientific colors;
- context on/off goldens and a no-basemap fallback;
- persistent source identity/attribution;
- no network dependency.

Do not bundle OSM-derived data until ODbL, attribution, extract, produced-work,
and update policy are reviewed.

### 7.3 Location awareness

Manual coordinate entry and map click first. No automatic OS location or
geocoding.

Add bounded private local contracts for:

```text
LocationInput
MonitoredSite
MonitoredSiteState
SiteImpactEstimate
```

The backend owns the monitored-site registry and publishes derived site products.
The console owns labels, selection, and presentation preferences.

Exact location is excluded from default diagnostics, telemetry, and issue
reports. Do not use a stable coordinate hash as redaction.

The UI never samples a rendered field to infer site intensity or arrival. The
backend evaluates the authoritative scientific product at the site.

### 7.4 Detailed map package spike

After GIS-1, compare one immutable local vector package format:

- preferred first candidate: PMTiles v3;
- alternate for editable/interchange features: GeoPackage;
- evaluate parser security, deterministic reads, package size, cache, cold open,
  pan/zoom latency, licensing, attribution, and Windows packaging;
- adopt through one narrow ADR only when alternatives/consequences are material.

Do not embed MapLibre Native by default; its current Rust path is an experimental
bridge into a second C++/CMake renderer.

### 7.5 GIS constraints

- scientific products retain their declared CRS and are not rewritten for the
  basemap;
- vector context may be transformed into the display projection;
- the application works offline and with context unavailable;
- tile/context failure cannot block backend science;
- context colors cannot consume scientific phase/intensity/status meanings;
- attribution and source/license identity are always visible where required;
- remote tiles/geocoding are disabled by default;
- all queues, caches, geometry counts, decompression, and I/O are bounded.

## 8. H1 user testing

Continue the existing physical-user script. Focus on:

- opening/refusing sessions;
- map/table/waveform synchronization;
- units, metadata, gaps, and provenance;
- replay, seek, speed, reconnect, and stale states;
- detection/pick scope comprehension as Lane B lands;
- map context on/off comprehension as GIS-1 lands;
- monitored-site privacy and deletion as the location path lands;
- diagnostics, accessibility, scaling, and performance.

User feedback is UX evidence, not scientific validation.

## 9. Scientific continuation after a future C1 pass

```text
continuous historical detector/picker evaluation
→ interpretable baseline selection and calibration
→ bounded multi-hypothesis association
→ point-source origin/location and explicit magnitude state
→ P/S arrival fields
→ historical system-detection replay through backend/console/GIS map
→ station ground-motion observations
→ source prediction and direct observed-motion nowcast
→ observation update and explicit fusion comparison
→ intensity and site-impact products
→ experimental decision products
→ measured live provider profile
→ B2/L1 live shadow
→ qualified opt-in A1 local experimental alerting
```

Keep external reviewed source, system source, basemap context, mapped faults,
monitored sites, and scientific observations distinct.

## 10. Live and alert boundary

Historical playback is not the terminal architecture.

Live work requires captured provider receipts and a registered supported stream
profile. Archive recordization is not live timing evidence.

During L1:

- use the same backend, protocol, product store, client state, GIS map, and site
  registry;
- expose provider/data/processing/product ages and clock quality separately;
- retain stale, reconnect, cancel, expire, and supersede behavior;
- no protective notification.

A1 local notification delivery requires applicable C3 decision evidence. The
existing router is presentation only; it may not issue or cancel a scientific
decision.

## 11. Quality and review gates

For every Rust merge candidate:

```text
cargo fmt --all -- --check
cargo xtask ci
cargo xtask completion-status --json
```

Also run boundary-specific:

- property, replay, and private registered scientific tests;
- schema/protocol compatibility;
- golden-frame and AccessKit tests;
- parser/fuzz/resource tests for GIS packages;
- deterministic map/context/source hashes;
- physical-display review for visual changes;
- performance measurements for map camera, context loading, labels, and cache.

Do not report a gate as passing unless it ran. Hosted CI remains unobserved until
it actually executes.

## 12. Churn and record discipline

- one primary failure domain per PR;
- normally stay below about 2,500 changed non-generated source lines;
- split large map/UI/scientific modules before adding another major concern;
- generated context data is a versioned artifact with build script and manifest,
  not hand-reviewed source lines;
- routine engineering uses code and tests;
- one ADR only for a durable alternative/consequence decision;
- one frozen registration and one consolidated report per scientific comparison;
- one concise status update per material package;
- do not create one internal record commit per public code commit.

## 13. Claim limits

Throughout:

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

Every user-visible surface retains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

A basemap does not improve scientific accuracy. A detector candidate is not an
earthquake event. A historical result is not live latency. A location pin is not
a sensor. A fixture-tested alert seam is not warning capability.

## 14. Continuous execution loop

Repeat:

```text
inspect actual state
select highest-priority unblocked work in Lanes A–D
implement one product-reachable slice
add bounds, tests, observability, and failure behavior
run applicable gates
fix failures
commit and merge a coherent review unit
update only current records whose content changed
continue immediately
```

Do not stop because one PR, issue, gate, experiment, UI panel, or GIS layer
completed; a result failed; evidence was insufficient; or the worktree is clean.

## 15. Current minimum campaign endpoint

```text
historical descriptor drives ADR-0041
+ registered Stage-1 result and honest C1 disposition (complete: insufficient evidence)
+ existing detection/pick products visible and correctly scoped in console
+ GIS-0 camera/transform foundation
+ one deterministic offline geographic context package
+ H1 user testing continued
```

Then continue into association/source/arrival/site-impact and live shadow as
execution capacity permits.

Begin with the detection/pick UI and start GIS-0 independently. Preserve the
closed EXP-0005 insufficient-evidence verdict; do not block product inspection
on a new corpus or basemap, and do not let the UI or map invent science.
