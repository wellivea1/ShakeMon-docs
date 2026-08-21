# Project status — 2026-08-21

This is the current execution cursor. Git history, ADRs, experiment records, and
reports preserve milestone history.

```text
Software complete:          false
Operationally qualified:    false
Warning capability:         absent
Public alert distribution:  absent
Protective automation:      absent
```

## 1. Repository and validation state

```text
Public repository:   wellivea1/seismic-code
Public main:         21b89319e59eca75c161fa3ae7c7784c72c78b3c
Internal repository: wellivea1/seismic-code-internal
```

The public head reports:

```text
cargo xtask ci
1,217 tests
all 14 local stages
x86_64-pc-windows-msvc, Rust 1.97.0
```

That result was not independently reproduced in this review environment. Hosted
GitHub Actions remains unavailable because of the account billing/spending
state. ADR-0045 records the temporary maintainer policy and the evidence still
unobserved: hosted Linux/macOS/additional-Windows execution, hosted sanitizers,
coverage, and a second independent environment.

## 2. Product-reachable application

### Backend and historical UI

The integrated tree contains:

- authoritative headless backend and product store;
- versioned local protocol, bounded journal, snapshots, deltas, commands, and
  reconnect/resnapshot behavior;
- backend-owned deterministic and verified historical replay;
- real archive waveforms and metadata in the native console;
- bounded waveform viewports, replay/seek/step, diagnostics, accessibility, and
  one-command launch;
- live-feed and local-notification presentation seams that remain inert.

Recorded gates:

```text
B0 — pass
U0 — pass
B1 — pass
H1 — pass for historical UI/engineering use
```

H1 physical user testing may continue. It is not detector or warning evidence.

### Scientific frame and detection path

Implemented:

- sample-coverage component windows;
- shared immutable normalized-record ownership;
- honest contributor and representative-record APIs;
- station-local incomplete-coverage barriers;
- ADR-0041 expected-stream frontiers, station watermarks, and coverage-decided
  release policy;
- one shared downstream DetectorInputPipeline for deadline and coverage release;
- two bounded interpretable candidate detectors with unselected thresholds;
- P and S assessment/refinement paths;
- `eew-station` adapter from DetectorInputFrame to detection/pick records;
- detection/pick product envelopes through the backend store and journal;
- verified historical sessions schedule those products at their replay times.

The detector seam is product-reachable. This does not mean a real baseline has
been selected or validated.

## 3. Current scientific blockers

### 3.1 Historical backend still uses the deadline runner

Verified historical session descriptors do not yet declare the complete
expected-stream registry required by ADR-0041:

```text
full stream identity
component role
metadata epoch/snapshot
sample rate and phase
timing basis
```

The backend therefore still uses the ADR-0040 complete-record/deadline runner.
The unchanged private result remains:

```text
CI.GSC:  0 available frames of 2,742 emitted
CI.PASC: 22 available frames of 1,217 emitted
```

These counts describe archive recordization under the frozen deadline. They are
not live SeedLink latency evidence.

### 3.2 ADR-0041 private evidence has not run

The synthetic properties are implemented and green, including no-early-release,
packetization/input/station permutation, gaps, overlaps, missing streams, EOF,
bounds, station isolation, shared-downstream equivalence, and the incomplete-
window barrier.

The registered private Stage-1 summaries have not been executed. C1/DSP Gate A
remains open. ObsPy/evalresp remains prohibited unless both registered stations
meet the frozen minimum of 30,000 matched valid 50 Hz samples.

### 3.3 Real detector selection remains prohibited

Threshold provenance remains `Unselected`. Before per-stream C1:

- do not tune thresholds on real development data;
- do not compare detector methods on real exposure;
- do not report detection/pick performance;
- do not select a baseline.

## 4. Current UI gaps

The backend publishes `DetectionObservation` and `PhasePick` products, and they
reach clients through snapshots/deltas. The console product ledger can retain
all product kinds, but no dedicated detection/pick map, station, waveform, or
product rendering exists yet.

Association, event hypotheses, source location, magnitude, arrival fields,
shaking/intensity, and scientific decision products remain absent.

The native map is a strong deterministic scientific-product renderer, but it is
not yet a GIS subsystem:

- no admitted basemap/context source or attribution manifest;
- no independent map-camera/display-projection abstraction;
- no dedicated CRS transformation or spatial-index layer;
- no monitored-site/location privacy contract;
- no site-impact product;
- map responsibilities remain concentrated in a large `eew-viz::map` module.

`planning/16-gis-mapping-location-awareness-integration-plan.md` now owns that
lane.

## 5. Active execution lanes

### Lane A — scientific suitability

```text
extend historical descriptor with explicit expected stream/component roles
→ run backend archive path through ADR-0041
→ re-run complete local gate
→ execute only registered value-free Stage-1 summaries
→ run per-stream independent comparison if the exposure floor is met
→ issue C1 verdicts
```

Below the sample floor remains `insufficient_evidence`; it is not permission to
change the frozen deadline or floor.

### Lane B — existing scientific products in the UI

```text
render detections and picks from backend envelopes
→ show station/time/phase/quality/threshold/reset lineage
→ align markers with waveform viewports and replay clock
→ preserve external-reference versus system-product distinction
```

Do not wait for association to make existing products inspectable. Do not imply
that a station candidate is an earthquake event.

### Lane C — GIS and location awareness

```text
split stable map responsibilities without changing current output
→ add MapCameraState and renderer-independent display transform
→ add deterministic offline Natural Earth-derived context and attribution
→ add monitored-site/privacy contracts and backend site registry
→ add site-impact products when source/arrival/shaking products exist
→ evaluate one detailed local map package format
```

GIS context does not block C1. Scientific work does not wait for a basemap.

### Lane D — historical user testing

Continue the H1 script and collect engineering/UX findings about:

- session opening and refusal messages;
- map/table/waveform synchronization;
- component and unit comprehension;
- gaps and unavailable spans;
- replay, seek, rate, reconnect, and stale states;
- provenance and diagnostics;
- accessibility and scaling.

User observations are not scientific validation.

## 6. Dependency order after C1

```text
continuous historical detector/picker evaluation
→ transparent baseline selection and calibration
→ bounded multi-hypothesis association
→ point-source origin/location and explicit magnitude state
→ P/S arrival fields
→ historical system-detection replay through backend and console
→ station ground-motion observations
→ source prediction and direct observed nowcast
→ observation update and explicit fusion comparison
→ intensity and experimental decision products
→ measured live stream profile
→ B2/L1 live shadow
→ qualified opt-in A1 local experimental alerting
```

Historical playback remains the first UI mode, not the terminal architecture.

## 7. GIS/location claim boundary

- A basemap is cartographic context, not evidence.
- A mapped fault is a reference feature unless adopted by a source product.
- A user location is private local input, not a station or observation.
- The backend, not the renderer, computes site arrival/shaking/decision values.
- Manual location and map selection are first; OS location and geocoding require
  explicit consent and configured providers.
- Exact user locations are excluded from default diagnostics and telemetry.
- The application remains usable with no basemap or network.

## 8. Current risks

- ADR-0041 may still fail the frozen exposure floor.
- Archive packetization cannot establish live provider timing.
- Unselected detector outputs may be misread as earthquake detections unless the
  UI labels their scope explicitly.
- No event association or source authority exists.
- GIS work could create a second rendering authority or duplicate science if not
  kept behind the plan-16 boundary.
- `eew-viz::map`, console `main.rs`, `panels.rs`, and `client.rs` are already
  large review surfaces.
- Hosted cross-platform evidence remains absent.
- H1 physical-user findings have not yet been consolidated.

## 9. Exact next actions

1. Extend the historical-session descriptor with an explicit ADR-0041 expected-
   stream/component-role registry and switch the backend archive scientific path
   to the coverage-watermark runner without suffix inference.
2. In a separate UI PR, render existing detection and pick products without
   calling them event hypotheses or warnings.
3. Begin GIS-0: split projection/contour/marks/scene responsibilities, introduce
   `MapCameraState`, and preserve every current no-basemap golden frame exactly.
4. Continue H1 physical user testing.

Do not activate live provider input or local protective notifications.
