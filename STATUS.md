# Project status — 2026-08-22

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
Public milestone:    8dd04c0a0db6e575c512d1541ffe5cc67d269519 (PR #63)
Internal repository: wellivea1/seismic-code-internal
```

The public milestone head was reproduced locally in this environment. The
managed sandbox interrupted the aggregate command only when `cargo deny` could
not take its read-only external advisory-database lock; both dependency graphs
were then run outside that lock and passed, as did every remaining constituent
gate on the identical clean tree:

```text
complete cargo xtask ci constituent sequence
1,243 tests, zero skipped
23,417 deterministic offline fuzz-smoke cases
format, check, strict Clippy, doctests, rustdoc, dependency policy,
EarthScope libmseed differential verification, and repository lints
x86_64-pc-windows-msvc, Rust 1.97.0
```

This is one maintainer environment, not independent review. Public PRs #60,
#61, #62, and #63 remain open and unreviewed. Hosted run `32588497503` for PR
#63 terminated all 12 jobs before steps executed because of the account
billing/spending state. ADR-0045 records the temporary maintainer policy and the
evidence still unobserved: hosted Linux/macOS/additional-Windows execution,
hosted sanitizers, coverage, and a second independent environment.

```text
Current iteration:     Iteration 3/4 product-reachability boundary
Bounded milestone:     Detection/pick Products and Stations slice complete
Engineering gate:      pass at 8dd04c0a0db6e575c512d1541ffe5cc67d269519
Scientific gate C1:    insufficient evidence — paired floor not met; Stage 2 prohibited
Completion status:     20 implemented / 26 partial / 50 not implemented / 0 blocked
```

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
- live-feed and local-notification presentation seams that remain inert.

Recorded gates:

```text
B0 — pass
U0 — pass
B1 — pass
H1 — pass for historical UI/engineering use
Lane-B station/product slice — pass at public 8dd04c0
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
snapshots/deltas. The console now validates and renders them in dedicated
Products cards and candidate-linked Stations history. Persistent chips state
station observation, no event association, development/unselected thresholds,
and no warning capability. Unknown or incomplete current schemas are retained
as refused payloads rather than partially interpreted.

Exact waveform-lane markers remain absent. The schema now carries every
contributing source needed to implement them without channel-suffix inference;
map event marks remain intentionally absent because station products provide no
authoritative event/source geometry.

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
→ align markers with exact waveform viewports and replay clock   next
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
- Product and station views now label unselected station observations
  explicitly; the same scope must survive the next waveform-marker slice.
- A waveform marker could silently imply the wrong channel unless it uses the
  schema-2 exact `contributing_sources` list rather than name inference.
- No event association or source authority exists.
- GIS work could create a second rendering authority or duplicate science if not
  kept behind the plan-16 boundary.
- `eew-viz::map`, console `main.rs`, `panels.rs`, and `client.rs` are already
  large review surfaces.
- Hosted cross-platform evidence remains absent.
- H1 physical-user findings have not yet been consolidated.

## 9. Standing-lane health and exact next actions

Standing-lane status at this milestone:

- capture/integrity: no capture format, provider, permission, or retained raw
  material changed; immutable readers and the differential verifier remain
  green;
- CI/replay/corpus: all complete-local-gate constituents are green at exact
  public `8dd04c0`; the aggregate sandbox invocation's only interruption was
  the read-only external advisory lock, and both policy graphs then passed
  outside that lock; hosted and independent evidence remains absent under
  ADR-0045;
- security/dependencies: both root and fuzz advisory, ban, license, and source
  policies pass; no credential or signing boundary changed;
- publication/privacy: public PR #63 contains only code, tests, and the root
  README; this value-free report contains no provider payload, waveform value,
  private object name, local path, credential, user location, or signing
  material. The four raw Stage-1 files remain outside Git.

Exact next bounded action: after external review of public PR #63 and its
stacked internal evidence, implement one separate public slice that aligns the
decoded detection and pick with exact waveform viewport lanes and replay time
using schema-2 `contributing_sources`. Do not infer a channel, event identity,
source geometry, selected threshold, or warning.

After that bounded action:

1. Preserve the completed station/product scope on exact waveform markers and
   add marker lifecycle/replay tests.
2. Begin GIS-0: split projection/contour/marks/scene responsibilities, introduce
   `MapCameraState`, and preserve every current no-basemap golden frame exactly.
3. Continue H1 physical user testing.
4. Register any broader natural corpus as a separate scientific lineage before
   inspecting it; do not run Stage 2 for EXP-0005.

Do not activate live provider input or local protective notifications.
