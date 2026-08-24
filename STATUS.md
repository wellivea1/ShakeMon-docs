# Project status — 2026-08-23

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
Public main:         980f4308bc37b351124466fcf5e9296f303444b9
Public milestone:    01b39d9fb709b13e511128ea58c9e67af4175a3f (PRs #74–#78)
Internal repository: wellivea1/seismic-code-internal
```

The exact public milestone head completed one uninterrupted local aggregate
gate in this environment:

```text
cargo xtask ci: pass
1,358 tests, zero failed
28,107 deterministic offline fuzz-smoke cases
format, check, strict Clippy, doctests, rustdoc, dependency policy,
EarthScope libmseed differential verification, exact bundled-context
verification, and repository lints
x86_64-pc-windows-msvc, Rust 1.97.0
```

This is one maintainer environment, not independent review. The published PR
series through #78 has no independent reviewer approval at this cursor; merge
status cannot substitute for review. Current hosted run `32687124980` and the
earlier GIS-1 runs each terminated all 12 jobs before any step executed. The
recorded GitHub annotation states that recent account payments failed or the
spending limit must be increased. ADR-0045
records the temporary maintainer policy and the evidence still unobserved:
hosted Linux/macOS/additional-Windows execution, hosted sanitizers, coverage,
and a second independent environment.

```text
Current iteration:     Iteration 3/4 product-reachability boundary
Bounded milestone:     GIS-1 interaction/acceptance and UI integration complete
Engineering gate:      pass at 01b39d9fb709b13e511128ea58c9e67af4175a3f
Scientific gate C1:    insufficient evidence — paired floor not met; Stage 2 prohibited
Completion status:     20 implemented / 26 partial / 50 not implemented / 0 blocked
```

Canonical evidence is the exact public tree and tests merged by PR #78, the
earlier package/renderer provenance, and
`evidence/reports/2026-08-23-gis1-interaction-and-ui-integration.{md,json}`.
Planning 15 classifies this as routine engineering; the evidence records
bounded interaction, cache/science invariance, native product topology, exact
regressions, one-host visual/accessibility review, rights, and publication
boundaries without creating a gate-changing benchmark stack.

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
- validated detection-candidate and phase-pick readers in neutral
  `eew-products`, with released schema-1 compatibility and strict schema-2
  provenance requirements;
- dedicated Products and Stations rendering for station detection/pick
  lifecycle, phase, uncertainty, threshold, input, reset, latency, and
  detector/picker/refiner provenance;
- explicit candidate-to-pick joins with no inferred station, event, source, or
  warning, plus payload-refusal and accessibility coverage;
- exact detection/pick markers on schema-2 contributing waveform lanes, with
  observation time separate from causal product-creation availability;
- deterministic lifecycle/uncertainty geometry, visible focus, complete
  per-lane AccessKit equivalents, and explicit unplaced/orphan/ambiguous
  notices;
- a retained client-local `MapCameraState` and pure renderer-independent display
  transform with typed CRS/viewport/DPI/antimeridian/high-latitude refusal;
- one-scale no-basemap fitting, scale-bar ownership, multi-grid alignment, and a
  complete camera-state textual equivalent in AccessKit;
- focused `eew-viz::fields` and `eew-viz::contours` modules for scalar-field
  honesty and deterministic arrival fronts/bands, with direct console/legend/
  golden consumers and a source-compatible `eew-viz::map` facade;
- focused `eew-viz::marks` and `eew-viz::chrome` modules for rupture/station/
  pin geometry and graticule/frame-tick/scale furniture; console scene/label
  placement consumes them directly and `eew-viz::map` is compatibility-only;
- a pure `eew-map-context` boundary for versioned local source/style/package
  manifests, explicit rights/provenance, safe relative paths, hard resource
  ceilings, exact style/package byte verification, and strict bounded
  quantized-JSON decoding with exact identity/count/extent checks;
- an exact Natural Earth Vector `v5.1.2` source inventory and pure admission/
  snapshot-verification contract for five 1:110m GeoJSON layers plus terms,
  with a bounded offline CLI verifier; a deterministic derived 417,285-byte
  local package containing 859 features, 14,087 coordinate tuples, and 243
  label candidates; and no tracked upstream GeoJSON payload;
- a client-owned named background worker that admits/decodes the exact compiled-
  in package once through a capacity-one result channel, one decoded entry,
  cancellation checkpoints, and no runtime file/network I/O;
- a pure bounded context renderer and one-entry projected cache for muted land,
  water, coastline, class-patterned administrative boundaries, and deterministic
  place labels below science, with persistent attribution, accessible identity,
  context-off fallback, and typed failure isolation;
- bounded pointer and keyboard pan/zoom/fit, ordered follow suspension and
  restoration, visible north/zoom/fit controls, and deterministic one-entry
  cache replacement without product/backend/journal mutation;
- a live native scene in which published regular-grid cells remain rectangular
  typed primitives with exact shared edges; the test-only rasterizer binds nine
  binary PPM frames by SHA-256, and cosmetic hex resampling is prohibited;
- a 40 px application bar, complete right-column collapse/restore, grouped
  operational status, compact generated product/scale key, physically reviewed
  field palette/hatches/context, and an exact-package five-label glyph harness;
- live-feed and local-notification presentation seams that remain inert.

Recorded gates:

```text
B0 — pass
U0 — pass
B1 — pass
H1 — pass for historical UI/engineering use
Lane-B station/product slice — pass at public 8dd04c0
Lane-B exact waveform-marker slice — pass at public e01cd6f
GIS-1 bounded loader/renderer slice — pass at public fba6036; a11y final 0d09817
GIS-1 interaction/UI integration — pass at public 01b39d9; merged main 980f430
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
- schema-2 records explicitly retain threshold basis, exact contributing
  sources, and onset-refiner provenance while schema-1 readers remain usable;
- candidate identity is bound to provider, metadata epoch, component state,
  and the complete contributing-source representation;
- historical-session schema 2 declares an exact expected-stream registry while
  schema 1 remains raw-playback compatible;
- verified schema-2 sessions drive ADR-0041 coverage-watermark release and
  schedule detections/picks no earlier than the records and watermark that
  created them.

The detector seam is product-reachable. This does not mean a real baseline has
been selected or validated.

## 3. Current scientific blockers

### 3.1 ADR-0041 is product-reachable and engineering-valid

Public commit `5f51e80580b43e854b653a27ae7ac3c12a6ae1ab` closes the
descriptor/backend integration prerequisite. The schema-2 registry binds full
FDSN identity, required/optional role, exact StationXML snapshot and epoch,
sample grid, phase, and timing basis without channel-suffix inference. Invalid,
missing, legacy, or geometry-inconsistent registries keep raw playback open but
publish no science and state why.

The backend now runs normalized required streams through ADR-0041, publishes
value-free descriptor/core registry hashes, configuration and schedule hashes,
admission/refusal/window/barrier/wait counters, and retains exact observation
time separately from causal product creation time. Optional streams remain
hash-bound raw material and do not drive or appear as unregistered science.

The earlier ADR-0040 private result remains historical negative evidence:

```text
CI.GSC:  0 available frames of 2,742 emitted
CI.PASC: 22 available frames of 1,217 emitted
```

Those counts describe archive recordization under the frozen deadline. They do
not describe the new runner and are not live SeedLink latency evidence.

### 3.2 EXP-0005 closes with insufficient evidence

The synthetic properties and product-path proofs are implemented and green,
including no-early-release, packetization/input/station permutation, gaps,
overlaps, missing streams, EOF, bounds, station isolation, shared-downstream
equivalence, exact-epoch barriers, descriptor permutation, optional raw-only
streams, role/metadata geometry refusal, and the incomplete-window barrier.

Two invalid Stage-1 attempts remain retained in
`evidence/reports/2026-08-22-coverage-watermark-stage-1-attempts.{md,json}`.
Attempt 1 failed atomically before output on a value-free empty-location label
mismatch. Attempt 2 wrote all four bounded value-free files but is invalid: its
wrapper inferred the declared phase from the first record, and global EOF made
the shorter station's denominator depend on the longer station. Its candidate
counts are not a scientific verdict.

Public `9efeed1` makes phase explicit, closes EOF station-locally, counts partial
EOF frames without exposing them as science, advances the affected identities,
and passes the complete local gate. The corrected four-run successor is valid;
its exact value-free result is in
`evidence/reports/2026-08-22-coverage-watermark-stage-1.{md,json}`. Both combined
station orders and every isolated/combined station summary match exactly, with
zero hard failure, poison, overload, pending state, or private-content match.

GSC retains 83,700 candidate-valid 50 Hz samples and passes the frozen 30,000-
sample Stage-1 floor. PASC retains 14,300 and is insufficient evidence. Because
both stations must meet the floor, Stage 2 and ObsPy/evalresp were not run. The
ADR-0041 staging/shared-downstream engineering invariants pass; scientific C1
is `insufficient evidence`, with no detector or picker performance verdict.

### 3.3 Real detector selection remains prohibited

Threshold provenance remains `Unselected`. Before per-stream C1:

- do not tune thresholds on real development data;
- do not compare detector methods on real exposure;
- do not report detection/pick performance;
- do not select a baseline.

## 4. Current UI gaps

The backend publishes `DetectionObservation` and `PhasePick` products through
snapshots/deltas. The console validates and renders them in dedicated Products
cards, candidate-linked Stations history, and exact waveform lanes. A
schema-2 detection reaches only its declared `contributing_sources`; a pick
reaches lanes only through exactly one current candidate identity. Schema-1
detections, orphan picks, and ambiguous joins remain explicit but unplaced.

Detection x position uses `first_crossing_utc`, pick x position uses
`onset_utc`, and replay visibility waits for envelope `created_utc`. Markers are
omitted outside the viewport rather than edge-pinned. Lifecycle, numeric onset
uncertainty, exact count, unselected threshold basis, no-event scope, and
no-warning scope have geometry and complete textual equivalents. Map event
marks remain intentionally absent because station products provide no
authoritative event/source geometry.

Association, event hypotheses, source location, magnitude, arrival fields,
shaking/intensity, and scientific decision products remain absent.

The native map is a strong deterministic scientific-product renderer. GIS-0 is
complete: camera/display-transform, scalar-field, arrival-contour, mark, map-
chrome, scene, and label responsibilities have stable owners. Bounded GIS-1 is
also complete: the exact offline context loads, renders, attributes, caches one
view, fails independently of science, responds to bounded pointer/keyboard
camera controls, and has physical exact-package label-glyph acceptance. It is
still not a complete GIS subsystem:

- only the regional fitted EPSG:4326 profile exists; antimeridian and high-
  latitude extents are typed unsupported states rather than silently wrapped;
- no general CRS transformation or spatial-index layer;
- no monitored-site/location privacy contract;
- no site-impact product.

`planning/16-gis-mapping-location-awareness-integration-plan.md` now owns that
lane.

## 5. Active execution lanes

### Lane A — scientific suitability

```text
A1 descriptor registry                         complete at 5f51e805
→ A2 backend ADR-0041 product path             complete at 5f51e805
→ A3 frozen product-path property proofs       complete at 5f51e805
→ A4 complete corrected local gate             pass at 9efeed1
→ A5 invalid Stage-1 attempts                  retained before successor run
→ A6 registered version-2 Stage-1 summaries    complete and valid
→ A7 independent response comparison           prohibited: paired floor not met
→ A8 C1 disposition                            insufficient evidence
```

Below the sample floor remains `insufficient_evidence`; it is not permission to
change the frozen deadline or floor.

### Lane B — existing scientific products in the UI

```text
decode and validate detections/picks from backend envelopes       complete 8dd04c0
→ show station/product lifecycle, phase, quality, threshold,
  input, reset, refiner, and latency lineage                     complete 8dd04c0
→ align markers with exact waveform viewports and replay clock   complete e01cd6f
→ preserve external-reference versus system-product distinction complete 75ba66a
→ state station products the map cannot place                   complete 84282bd
```

Do not wait for association to make existing products inspectable. Do not imply
that a station candidate is an earthquake event.

### Lane C — GIS and location awareness

```text
extract MapCameraState and renderer-independent display transform complete 1b50480
→ split scalar-field and arrival-contour responsibilities          complete b5f0983
→ split marks/labels/map-chrome responsibilities                    complete 758f67b
→ define GIS-1 source/style manifests and bounded admission        complete e573659
→ pin Natural Earth source/rights/build lineage                    complete bf5f9c5
→ generate, admit, and decode deterministic local context package  complete 07f92e6
→ render deterministic offline context below science with attribution complete fba6036
→ wire bounded pan/zoom/fit/follow and physical label acceptance complete 01b39d9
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

## 6. Dependency order after a future C1 pass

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
- The renderer preserves each product's declared spatial topology; hexagons
  require an explicit versioned hex product and are not a cosmetic grid style.
- Manual location and map selection are first; OS location and geocoding require
  explicit consent and configured providers.
- Exact user locations are excluded from default diagnostics and telemetry.
- The application remains usable with no basemap or network.

## 8. Current risks

- EXP-0005 is closed at `insufficient evidence`; its invalid attempts cannot be
  reused, its frozen floor cannot be weakened, and Stage 2 remains prohibited.
- A future natural-corpus lineage may still expose legitimate barriers or
  insufficient coverage; that requires a new registration, not reopening the
  protected EXP-0005 outcome.
- Archive packetization cannot establish live provider timing.
- Product, station, and waveform views now label unselected station
  observations explicitly; the same scope must survive later association and
  source-product slices.
- Current waveform placement uses only schema-2 exact `contributing_sources`;
  any future schema or aggregation must preserve that no-inference invariant.
- No event association or source authority exists.
- The pure camera, manifest, source-admission, decoder, and renderer boundaries
  cannot revise products. The client loader/cache are bounded, exact, local-
  only, and failure-isolated, but later site/detailed-package work
  could still create a second authority or duplicate science if it escapes plan
  16.
- GIS-0 rendering code now has stable camera, field, contour, mark, chrome,
  scene, and label owners; console `main.rs`, `panels.rs`, and `client.rs`
  remain large review surfaces.
- Hosted cross-platform evidence remains absent.
- H1 has targeted 1440×900 Windows checks for station cards, exact waveform
  markers, and the fitted map camera before/after maximize. The camera retained
  its center, refitted from 0.4472 to 0.3902 km/logical pixel, and exposed the
  profile/scale/DPI/no-basemap/presentation-only text through AccessKit. At
  `b5f0983`, a replay-end T+40 check retained the scalar field, P/S fronts and
  uncertainty, rupture, stations, graticule, scale bar, and the same complete
  camera text. At `758f67b`, the same check additionally confirmed qualification
  hatches, station rings/notch geometry, graticule labels, and pin placement
  after their ownership split. At `fba6036`/`0d09817`, the real 1440×900 console
  additionally confirmed context readiness/identity, context below the T+40
  scientific frame, readable canvas-backed attribution, non-colour legend
  semantics, full retained-place-name textual equivalence, AccessKit status,
  and context-off science continuity. The broad
  exact geometry reference was visually reviewed. At `01b39d9`, the dedicated
  exact-package western-North-America harness physically rendered Vancouver,
  San Francisco, Los Angeles, Denver, and Monterrey; the normal console also
  exercised bounded zoom/fit/follow, complete right-column collapse/restore,
  fixed-domain scale direction, and context-off continuity at approximately
  1442×924. No independent assistive-technology, supported-platform, device, or
  representative-user review exists.

## 9. Standing-lane health and exact next actions

Standing-lane status at this milestone:

- capture/integrity: no capture format, provider, permission, or retained raw
  material changed; immutable readers and the differential verifier remain
  green;
- CI/replay/corpus: all complete-local-gate constituents are green at exact
  public `01b39d9`, including one uninterrupted `cargo xtask ci` with 1,358
  tests and 28,107 fuzz-smoke cases; hosted run `32687124980` started zero
  steps in all 12 jobs, and independent evidence remains absent under ADR-0045;
- security/dependencies: both root and fuzz advisory, ban, license, and source
  policies pass; no third-party dependency, credential, signing, or network
  boundary changed. The exact compiled-in loader has no runtime file/network
  path; the pure decoder/renderer have no I/O or product authority; cancellation,
  command, label, avoidance, frame, camera-input, and one-entry cache bounds are
  explicit;
- publication/privacy: public PRs #74–#78 add code, tests, regenerated project-
  authored render fixtures, and their exact manifests but no second payload or
  new publication exception. The earlier exact context paths remain the only
  deliberate cartographic exception. Upstream GeoJSON/terms, provider payload,
  waveform value, private object name/path, credential, user location, and
  signing material remain absent. The four raw Stage-1 files remain outside Git.

Exact next bounded action after this external-review pause: define GIS-2
monitored-site and location-privacy contracts, then add a bounded backend site
registry and language-neutral commands. Preserve transient inspection versus
explicit save; test persistence, edit/delete, reconnect, uncertainty/source,
and default diagnostic redaction. Keep site impact explicitly unavailable until
authoritative source/arrival/shaking products exist. Do not add a new CRS,
network source, tile cache, geocoder, OS-location permission, or scientific
authority in that package.

After that bounded action:

1. Continue H1 physical user testing.
2. Evaluate one detailed local package only after the registered GIS-3 format
   comparison, licensing, and parser-security spike.
3. Register any broader natural corpus as a separate scientific lineage before
   inspecting it; do not run Stage 2 for EXP-0005.

Do not activate live provider input or local protective notifications.
