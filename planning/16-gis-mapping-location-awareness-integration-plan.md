# GIS, Mapping, and Location-Awareness Integration Plan

_Last reviewed: 2026-08-24._

## 1. Purpose and authority

This document owns the GIS boundary for the native console and backend:

- cartographic context and basemap sources;
- map camera, display projection, pan/zoom/fit/follow behavior;
- CRS transformation of accepted scientific geometry into screen space;
- spatial indexing and feature selection;
- private saved/transient user locations;
- backend site-impact products;
- geocoding, attribution, caching, offline behavior, and location privacy.

It does not own scientific source, rupture, arrival, shaking, intensity, or
decision values; `planning/12` does. It does not own general visual design;
`planning/14` does. It does not own backend/product sequencing; `planning/15`
does.

This document refines those owners rather than silently overriding them. Stale
text discovered in an owning document is corrected in that document. The active
implementation is Rust-native `eew-viz`/egui/wgpu, and the active S-wave hue is
violet `#B287FF`.

A basemap, mapped fault, place name, or user location is context or local input,
not scientific evidence.

## 2. Current state and gap

The current map already has strong scientific behavior:

- explicit EPSG:4326 grid bounds and row/column order;
- one-scale regional projection;
- deterministic source, rupture, arrival, ground-motion, uncertainty, missing,
  extrapolated, stale, and station rendering;
- golden-frame, accessibility, and physical-display review;
- backend/client authority separation.

The completed GIS-0 boundary now provides a retained client-local camera and
pure display transform plus focused scalar-field, arrival-contour, mark, and
map-chrome rendering modules. The current camera is initially fitted to
accepted product geometry, but it owns center, scale, viewport, DPI, profile,
follow state, and interaction order independently of scientific products and
backend state.

It is still not a complete GIS subsystem:

- one exact Natural Earth source/style/package profile is pinned, admitted,
  decoded by a cancellable client worker, and rendered through a pure bounded
  renderer and one-entry cache with fills below the scalar field and geographic
  linework/labels below higher-priority science; attribution, context-off
  fallback, deterministic labels, bounded keyboard/pointer pan/zoom/fit,
  follow suspension/restoration, visible controls, cache invalidation, and
  physical label-glyph acceptance are complete;
- only the regional fitted EPSG:4326 profile exists; there is no general
  CRS/spatial-index layer;
- the bounded backend monitored-site registry, location-privacy contract, local
  protocol commands, value-free unavailable-impact product, and the complete
  client-local transient/save interaction, typed projection, live marks,
  inspector, persistence, and edit/delete/select path exist;
- backend conditional nominal-surface source/direct motion references exist;
  qualified site-impact arrivals, scientific applicability and uncertainty
  propagation remain incomplete.

GIS work should provide geographic comprehension without altering scientific
products or blocking the scientific thread.

### 2.1 GIS-0 camera/display-transform evidence

Public commit `1b50480f55871a508932927d8b6aa65933c4c26b`, stacked as PR
#65, implements the first bounded GIS-0 slice:

- `eew-viz::camera` contains the pure `MapCameraState`, validated regional
  bounds, display transform, follow/interaction state, and typed unsupported
  CRS/viewport/DPI/antimeridian/high-latitude states;
- the console retains camera state across reactive frames, refits only when the
  fitted target/viewport/DPI changes, and exposes profile, center, scale, DPI,
  no-basemap state, and presentation-only authority through AccessKit;
- one camera aligns overlapping grids and owns the scale bar; no product,
  journal, protocol, map-package, cache, network, geocoder, CRS database, or new
  dependency enters the boundary;
- forward/inverse, fit, resize, DPI, one-scale, cell/multi-grid alignment,
  follow suspension, determinism, unsupported-state, and no-science-mutation
  tests pass; all committed no-basemap golden images remain byte-unchanged;
- the uninterrupted local `cargo xtask ci` gate passes 1,267/1,267 tests and
  23,417 deterministic fuzz-smoke cases on Windows/Rust 1.97.0; a physical
  replay-end/maximize check retained center, refitted scale, and exposed the
  complete camera text in the accessibility tree.

This is class-6 component/conformance evidence plus class-7 physical visual and
accessibility inspection. It is not scientific, latency, warning-time,
cross-platform, independent-review, or operational evidence.

### 2.2 GIS-0 scalar-field/arrival-contour evidence

Public commit `b5f0983d962544462225f055e18aecf52ae64bd4`, stacked as PR
#66, implements the next bounded GIS-0 slice:

- `eew-viz::fields` owns `AgeThresholds`, `FieldOptions`, field-honesty
  constants, and ground-motion grid painting, including explicit unpainted,
  unsupported, extrapolated, aging, and stale states;
- `eew-viz::contours` owns arrival fronts and uncertainty bands, phase styles,
  marching-squares extraction, interpolation, and deterministic segment
  chaining;
- the console scene, legend, and golden harness consume the focused modules
  directly, while `eew-viz::map` re-exports the former public symbols so the
  released source API remains compatible;
- all committed no-basemap golden images remain byte-unchanged; focused tests
  pass 167 `eew-viz` unit tests, 82 console tests, and 6 golden-frame tests;
- one uninterrupted local `cargo xtask ci` gate passes 1,267/1,267 tests,
  strict Clippy, doctests, rustdoc, the 22-case EarthScope libmseed verifier,
  both dependency-policy graphs, 23,417 deterministic fuzz-smoke cases, and
  repository lints on Windows/Rust 1.97.0;
- a physical Windows replay-end inspection at T+40 retained the scalar field,
  P/S fronts and uncertainty, rupture, stations, graticule, scale bar, and the
  complete no-basemap camera text in the accessibility tree.

No product, schema, journal, capture, provider, scientific, security, context-
source, package, cache, network, CRS-database, geocoder, or dependency boundary
changed. This is class-6 component/conformance evidence plus class-7 physical
visual and accessibility inspection, not scientific, latency, warning-time,
hosted, cross-platform, independent-review, or operational evidence.

### 2.3 GIS-0 mark/map-chrome evidence

Public commit `758f67b644dba16c1db9eb9bfd4f98a47391e222`, stacked as PR
#67, completes the GIS-0 production-responsibility split:

- `eew-viz::marks` owns rupture patches, station observation symbols and health
  geometry, and pinned-cell brackets;
- `eew-viz::chrome` owns graticules, fitted-frame corner ticks, scale-bar
  geometry, and the shared graticule-line list consumed by console labels;
- console scene assembly and window-layer label placement remain explicitly in
  `eew-console`, but now consume `marks` and `chrome` directly; the legend and
  golden harness likewise consume the owning module;
- `eew-viz::map` contains only source-compatible re-exports plus its existing
  facade-level regression tests, preserving every former public symbol;
- all six committed no-basemap golden images remain byte-exact; focused tests
  pass 167 `eew-viz` unit tests and 82 console tests;
- one uninterrupted local `cargo xtask ci` gate passes 1,267/1,267 tests,
  strict Clippy, doctests, rustdoc, the 22-case EarthScope libmseed verifier,
  both dependency-policy graphs, 23,417 deterministic fuzz-smoke cases, and
  repository lints on Windows/Rust 1.97.0;
- a physical Windows replay-end inspection at T+40 retained the field,
  qualification hatches, rupture, P/S contours and uncertainty, station rings
  and notch geometry, graticule labels, pin, scale bar, and complete no-basemap
  camera text in the accessibility tree.

No product, schema, journal, capture, provider, scientific, security, context-
source, package, cache, network, CRS-database, geocoder, or dependency boundary
changed. This is class-6 component/conformance evidence plus class-7 physical
visual and accessibility inspection, not scientific, latency, warning-time,
hosted, cross-platform, independent-review, or operational evidence.

### 2.4 GIS-1 source/style manifest-admission evidence

Public commit `e5736594be555b5052ac4de219559289ee3f59b9`, stacked as PR
#68, implements the first bounded GIS-1 slice:

- pure `eew-map-context` owns schema `eew.map-context.manifest/1` and admits one
  caller-selected local format/style pair only after exact source, rights,
  attribution, build, spatial, layer, package, and resource validation;
- crate-level hard maxima and tighter caller ceilings bound the 64-KiB manifest,
  512-MiB package, 1-GiB decoded/storage declarations, feature/point/label
  counts, layers, attributes, citations, and limitations; bundled context must
  declare zero network requests and bytes;
- package paths are portable, relative, and non-traversing; redistribution and
  cache must both be explicitly `allowed`; future schema/profile values and
  unknown/duplicate JSON fields fail closed;
- a separate zero-I/O verifier checks actual length before SHA-256 and returns
  only exact bytes paired with their admitted manifest; no geographic format,
  feature, tile, label, or style definition is decoded;
- one 1,995-byte project-authored synthetic conformance vector has SHA-256
  `98e12f0107f25c56efc03027bab8ff0f9a39d8c483c6a8979aab0f5d25d245d2`;
  19 unit tests plus one conformance test cover exact receipts, identity,
  rights, malformed input, every resource family, paths, spatial declarations,
  timestamps, and no-I/O behavior;
- the seventh shared fuzz target adds nine reviewed seeds and 2,087 deterministic
  cases; the complete smoke gate now executes 25,504 cases over 104 files;
- one uninterrupted local `cargo xtask ci` gate passes 1,287/1,287 tests,
  strict Clippy, doctests, rustdoc, the 22-case EarthScope libmseed verifier,
  both dependency-policy graphs, and repository lints on Windows/Rust 1.97.0;
- hosted run `32598772254` started zero of twelve jobs because GitHub reported
  failed account payments or an Actions spending limit. It contributes no code-
  test or cross-platform evidence.

No external GIS data, new third-party dependency, runtime I/O, renderer, cache,
scientific product, journal, protocol, or UI behavior enters this slice. This is
class-5 registered synthetic/fault-input evidence plus class-6 component and
conformance evidence. It is not source-data validation, rendered-context,
scientific, latency, warning-time, hosted, cross-platform, independent-review,
or operational evidence.

### 2.5 GIS-1 Natural Earth source-provenance evidence

Public implementation commit `bf5f9c55cf3cba809349e8f1a17a6e9ac92b6afd`,
with final exact stacked PR #69 head
`333db17aa96675fe943691bf3534ebd11090bb64`, completes the next bounded GIS-1
slice without changing a completion-row state:

- the official Natural Earth Vector `v5.1.2` release is pinned at immutable
  commit `f1890d9f152c896d250a77557a5751a93d494776` with exact release and
  retrieval timestamps;
- the source inventory pins the upstream terms plus land, lakes, coastline,
  administrative boundary lines, and populated-place GeoJSON: six artifacts,
  825,432 bytes, exact per-file SHA-256/Git-blob identities, and framed snapshot
  SHA-256 `5df79026a0156aa7fbef76eeaa920eb9f04d509d3b2b417499e5dc6de0d4e2ee`;
- public-domain disposition, voluntary `Made with Natural Earth.` citation,
  political-boundary caveats, the land theme-version discrepancy, selected
  attributes, coordinate encoding, layer order, and generator/format/style
  identities are explicit and bound by the exact inventory JSON hash;
- pure schema-1 admission has hard and caller limits, deny-unknown-field parsing,
  exact source/build identity, and per-artifact/framed snapshot verification;
- the offline CLI verifier performs no download or fallback, rejects path
  escape/non-files/missing/wrong-size/wrong-hash inputs, caps each opened-file
  read at the declaration plus one byte, and emits a path-free receipt;
- one uninterrupted local `cargo xtask ci` passes 1,302/1,302 tests, the full
  format/check/strict-Clippy/doctest/Rustdoc/dependency-policy/libmseed/lint
  chain, and fuzz smoke schema 7 with eight targets, 115 reviewed files, and
  27,021 cases. The source target contributes 11 synthetic files and 1,517
  cases; it has no sanitizer campaign yet;
- hosted run `32602083396` started zero steps in all twelve jobs because GitHub
  reported failed account payments or an Actions spending limit. It supplies no
  hosted or cross-platform evidence.

At that source-provenance cursor, the public repository contained source
metadata, verifier code, and synthetic tests only; it contained no Natural
Earth source payload or derived package. The
curated dataset record and complete limitations are preserved in
`evidence/reports/2026-08-22-natural-earth-source-provenance.md`. This remains
class-5/6 engineering evidence, not rendered-context, scientific, latency,
warning-time, independent-review, or operational evidence.

### 2.6 GIS-1 deterministic package and decoder evidence

Public implementation commit `07f92e696b547306aa4ece1c1d9045c31406429e`
(PR #70), followed by the exact claim correction at
`9a552bc1858e2b05c755bfb1377817f5dabc7b2d` (PR #71), completes the generator
milestone without changing a completion-row state:

- recipe SHA-256
  `82ae8a25b5dcbbbbda5bb6b73e16378fc1c81ec68e9a7bc83fcbe0931862c6c5`
  fixes source/style identities, filtering, ordering, signed-microdegree
  quantization, serialization, timestamp, refusal policy, and exact expected
  counts; the offline generator accepts only the verified six-artifact snapshot,
  performs no fetch/fallback, refuses existing outputs, and compares two exact
  in-memory rebuilds before writing;
- the 417,285-byte package has SHA-256
  `245164375c795425ec7e439a6377e85f44bba9a7e8deca3b7b6f422fbb2c6bc7`
  and contains 859 features, 14,087 coordinate tuples, and 243 label candidates
  across land, lakes, coastline, administrative-boundary, and place layers;
- manifest resource ceilings equal the exact package/decompressed/storage bytes
  and decoded feature/point/label counts, while network request/byte ceilings are
  zero; exact decoded bounds are −180/−90 to 180/83.645130 degrees;
- the style and package byte gates, strict quantized-JSON decoder, conformance
  tests, and rehashed semantic-corruption tests refuse substitution, unknown
  schemas/fields, count or identity drift, unsupported layer geometry, skipped
  source indices, third/out-of-range coordinates, malformed rings, and resource
  overruns without library file/network I/O;
- all six observed boundary classes and retained place attributes survive the
  transformation; unknown boundary classes are refused. This preserves context
  disagreement and does not endorse any political claim;
- exact final tree `64cefca47e1d2a608abb147d5942e30ea8855819`
  passes one uninterrupted local `cargo xtask ci`: 1,311/1,311 tests, zero
  skipped, the full format/check/strict-Clippy/doctest/Rustdoc/dependency-policy/
  libmseed/lint chain, and fuzz smoke schema 8 with nine targets, 125 files, and
  28,107 cases. The new package lane contributes 1,086 finite smoke cases and
  has no sanitizer campaign yet;
- hosted runs `32604826740` and `32605352758` each executed zero steps in all 12
  jobs because GitHub reported failed payments or an Actions spending limit;
  they contribute no hosted, cross-platform, sanitizer, or coverage evidence;
- root `NOTICE`, the curated source/generated-artifact records, the public
  provenance assertion, and `policies/PUBLISHING.md` now explicitly admit the
  exact public-domain derived package while excluding upstream GeoJSON and all
  other unreviewed external datasets.

No renderer, cache, context toggle, attribution display, UI package loader,
context-on/off golden, physical review, scientific product, or protocol change
enters this slice. The exact no-basemap rendering path is unchanged. Full
evidence and limitations are in
`evidence/reports/2026-08-22-natural-earth-package.{md,json}`.

### 2.7 GIS-1 bounded client loader and renderer evidence

Public implementation commit `fba6036a9aae0d1a7186669eb254d9739eb9d762`
(PR #72), followed by the exact textual-equivalent correction at
`0d09817d52f5b4753528f129ef3f146cbe40d0cb` (PR #73), exact final tree
`24f563206d379fde7b8914d56dd83d944cfb49a2`, completes the bounded loader/
rendering milestone without changing a completion-row state:

- `eew-console` compiles in the exact manifest/style/package and admits/decodes
  it once on named background worker `eew-map-context-loader`; a capacity-one
  result channel, one decoded entry, cancellation checkpoints, and late-result
  refusal keep UI work nonblocking and bounded with no runtime file/network I/O;
- pure `eew-viz::context` supports only the exact package/style identity and
  atomically returns a complete context scene or typed error under caller and
  compiled command/label/avoidance/frame ceilings;
- ocean, land, lakes, coastlines, and all six retained administrative classes
  render below deterministic collision-culled place labels and every scientific
  layer; solid/dashed/dotted/dash-dot patterns retain boundary disagreement
  without consuming scientific or status hues;
- a client-owned one-entry cache is keyed by package, transform, dimensions,
  scientific avoidance rectangles, and limits; a changed view replaces rather
  than accumulates context geometry;
- loading/off/unavailable/ready states, full source/version/package identity,
  voluntary attribution, display-only authority, and no-network behavior are
  visible and exposed through AccessKit; every retained place name is listed in
  deterministic order as a placement beneath science, and any context failure
  leaves the independently built scientific scene usable;
- exact 480×320 on/off references bind geometry and label layout separately:
  the on case has 528 commands, 12 visible geometry parts, and four retained
  labels; all six earlier scientific/no-basemap goldens remain byte-exact;
- one uninterrupted local `cargo xtask ci` passes 1,330/1,330 tests, zero
  skipped, the full differential/policy/documentation/lint chain, and 28,107
  fuzz-smoke cases on Windows/Rust 1.97.0;
- a corrected representative replay-end/context-on release run at 1280×800
  measured frame CPU p50 4.52 ms, p95 5.49 ms, max 6.18 ms, 420 ms cold start,
  and 357,376,000-byte peak console working set, passing document 14's one-host
  component budgets;
- a real 1440×900 Windows pass confirms context below science, readable backed
  attribution, non-colour legend semantics, accessibility text, and context-off
  science continuity. The bundled regional extent retained zero labels, so
  actual label glyphs remain physically unobserved;
- hosted runs `32608392939`/`32609422360` each executed zero steps in all 12
  jobs under the recorded GitHub billing/spending refusal and contribute no
  hosted evidence.

No provider, protocol, product, scientific, user-location, CRS-database, tile,
geocoder, signing, or credential boundary changes. This is class-5/6 engineering
plus class-7 one-machine visual evidence, not cartographic accuracy, official-
boundary, scientific, latency, warning-time, supported-platform, independent-
review, or operational evidence. Full evidence and limitations are in
`evidence/reports/2026-08-22-offline-context-renderer.{md,json}`.

### 2.8 GIS-1 interaction and console-integration evidence

Public implementation heads `1950d24`, `75ba66a`, `84282bd`, `d339ea6`, and
`01b39d9`, integrated and merged through PR #78 as public main `980f430`, close
the remaining GIS-1 interaction/acceptance slice and its bounded UI integration:

- the declared keymap, pointer drag/wheel/double-click path, and visible
  north/zoom/fit controls dispatch the same bounded presentation-only camera
  commands; manual pan/zoom suspends follow and fit restores all-products
  follow without writing a product, backend command, or journal entry;
- camera changes deterministically replace the one-entry projected context
  cache; exact tests cover interaction ordering, bounds, viewport exclusion,
  resize, and science-state invariance;
- the exact admitted package is physically exercised in a dedicated western-
  North-America glyph harness, where Vancouver, San Francisco, Los Angeles,
  Denver, and Monterrey render with the bundled face;
- the field remains a live ordered scene of native regular-grid rectangles,
  qualification primitives, contours, marks, and chrome. It is not a baked
  image and is not cosmetically converted to another spatial topology;
- the reference-design pass reduces chrome, adds a 40 px application bar and a
  complete collapsible/restorable right column, keeps product identity and the
  fixed-domain ramp together, restores visible map furniture, increases
  upper-domain field separation, reduces hatch density, and removes
  manufactured translucent-cell seams;
- nine binary PPM scientific goldens are exact-SHA-256 checked, the context-on
  geometry reference is refreshed while its label-layout hash remains exact,
  and the waveform marker review output remains deterministic;
- one uninterrupted local `cargo xtask ci` passes 1,358/1,358 tests, strict
  Clippy, doctests, Rustdoc, both dependency-policy graphs, the 22-case
  EarthScope libmseed verifier, 28,107 deterministic fuzz-smoke cases, and all
  repository lints on Windows/Rust 1.97.0;
- hosted run `32687124980` started zero steps in all 12 configured jobs because
  GitHub reported failed recent payments or an Actions spending limit. It is no
  code-test, sanitizer, coverage, hosted-platform, or independent evidence.

This is class-6 component/conformance evidence plus class-7 physical visual and
accessibility inspection on one maintainer machine. It closes the bounded GIS-1
interaction/acceptance package, not the complete GIS subsystem. General CRS and
spatial indexing, monitored sites/privacy, detailed local context, supported-
platform review, independent assistive-technology review, cartographic
accuracy, and every scientific/operational claim remain open. Full evidence is
in `evidence/reports/2026-08-23-gis1-interaction-and-ui-integration.{md,json}`.

### 2.9 H1 map-legibility and control-density evidence

Public implementation `24a6b39573f9b3076173fc21ae513b161f05adf6`, exact
tree `ce4cf799c71756a34e8e38c82bb63eff0b60c5be`, merged by PR #88 as
public main `32f39ebec1e0cd6579e523dea3a684fbc169072a`, completes the
bounded follow-up without changing any product topology or completion-row
state:

- the field remains live typed regular-grid geometry; readable cells gain
  coalesced one-pixel boundaries at a 12-logical-pixel minimum dimension, while
  missing cells remain unpainted and smaller cells withdraw the boundary layer;
- the fixed-domain monotonic ramp redistributes perceptual anchors and the field
  becomes 90% opaque. Admitted land/water remains below it; admitted coastline,
  boundary linework, and labels paint above it but below rupture, arrival,
  station, site, pin, and scale marks;
- the application bar is 34 logical pixels, and the supporting Layers/Legend/
  Sites/Inspector column starts collapsed behind a visible named 76 px restore
  tab without changing product, camera, backend, or journal state;
- the first one-path-per-cell version was rejected when its maximum frame CPU
  reached 8.0147 ms. Shared-edge coalescing passes the exact one-host release
  gate over 240 measured frames after 60 warm-up frames: p50 4.6741 ms, p95
  5.5081 ms, maximum 6.6334 ms, and 356.1045 ms cold start;
- focused tests pass 191 `eew-viz`, 122 console, and seven golden cases. One
  uninterrupted exact-tree `cargo xtask ci` passes 1,397/1,397 nextest, the
  complete policy/differential/documentation/lint chain, and 28,107 fuzz-smoke
  cases on Windows/Rust 1.97.0;
- a native 1440×900 T+0/T+40 pass physically confirms field separation, actual
  rectangular-cell boundaries, context/science priority, slim chrome, and
  collapse/restore plus exact accessibility names. The admitted 1:110m package
  still provides little inland detail at the bundled extent;
- PR run `32724738935` and main run `32724909588` each start zero steps in all
  12 jobs under the GitHub billing/spending refusal and add no hosted evidence.

This is class-5/6 engineering plus class-7 one-machine visual evidence, not an
intensity product, calibrated ground-motion producer, cartographic accuracy,
scientific resolution, supported-platform, independent-review, or operational
result. Full evidence is in
`evidence/reports/2026-08-24-h1-map-legibility-control-density.{md,json}`.

## 3. Required separation

### Scientific plane

Owned by `eew-products` and backend producers:

```text
station geometry
source and rupture revisions
P/S arrival fields
ground-motion and intensity grids
direct station observations
site-impact estimates
decision products
```

### Cartographic plane

Owned by bounded GIS components:

```text
land/water/coastlines
administrative boundaries
roads and populated places
optional terrain and mapped-fault context
```

Every source carries date, license, attribution, and quality. Context features
never become observations.

### User-location plane

Private local input plus backend-derived products:

```text
manual/imported/optional OS or geocoded locations
saved monitored sites
site-specific arrival/shaking/decision estimates
```

A user location is not a station.

### Presentation plane

Client-local state:

```text
camera and viewport
selected layers
hover/pin state
labels and follow mode
cosmetic interpolation
```

It never authors science.

## 4. Target code boundary

```text
scientific products                 context packages
        │                                │
        ▼                                ▼
 authoritative backend          admitted loader/cache/index
 ├─ site registry                      │
 ├─ site-impact engine                 │
 └─ product store/journal              │
        │                              │
        └──────────────┬───────────────┘
                       ▼
             pure camera/display transform
                       │
                       ▼
                  eew-viz scene
                       ▼
                  egui/wgpu map
```

Recommended ownership:

- `eew-products`: scientific spatial and site-impact contracts;
- a pure `eew-map`/`eew-gis-core` boundary: camera state, display transforms,
  CRS and feature identities, fit calculations, and spatial-index interfaces;
  no file/network I/O, cache, package decoder, or platform location API;
- `eew-map-context`: current source/style/package manifests, exact-byte
  admission, and strict bounded package decoding; later narrow extensions may
  own attribution metadata, a bounded cache, and optional configured remote
  access;
- `eew-backend`: monitored-site registry and derived site products;
- `eew-protocol`: site commands and product envelopes, not basemap tile streams;
- `eew-viz`: accepted GIS/scientific geometry to drawing primitives;
- `eew-console`: interaction, presentation preferences, and attribution; no
  scientific calculation.

Keeping pure display geometry separate from untrusted map-package I/O makes the
camera deterministic, testable, and reusable by the no-basemap path. It also
prevents a tile/cache dependency from entering every scientific-rendering test.

The application remains usable with no basemap. Context failure leaves the
scientific map and graticule available with a typed context-unavailable state.

## 5. CRS and display projection

### 5.1 Scientific geometry remains authoritative

Initial scientific grids remain bounded regular EPSG:4326 products. GIS work
must not rewrite or resample them merely to fit a basemap.

The production renderer draws their declared cells live through typed scene
primitives and preserves their native topology. A hex display requires a
separately versioned product contract with stable hex identity, polygon,
adjacency, resolution, CRS, aggregation/resampling method, and provenance; a
rectangular grid must not be cosmetically repainted as hexagons.

Any later CRS declares identifier, axis order, datum/reference frame, bounds,
antimeridian behavior, and transformation identity/accuracy.

### 5.2 Display profiles

1. **Regional fitted fallback** — retain the existing one-scale projection for
   deterministic no-basemap scenes.
2. **Regional GIS camera** — independent center/zoom with forward/inverse
   transforms and a locally correct scale bar.
3. **World overview** — later profile with explicit antimeridian and high-
   latitude limits.

A narrow spike should compare a verified in-tree regional projection with the
Rust `geo` ecosystem. PROJ is mature but adds a native library, datum database,
and packaging surface. No general CRS dependency is needed until a real
nontrivial CRS requires it.

### 5.3 Tiles do not dictate science

Web-Mercator-indexed vector tiles may be addressed in their tile matrix, decoded
to geographic geometry, and transformed into the selected display projection.
Scientific cells, contours, stations, sources, and sites use the same display
transform from their authoritative geometry.

Do not raster-warp a scientific field to match a basemap image in the UI.

Before global support, define longitude unwrapping, ±180° crossings, world
copies, Web Mercator latitude limits, and explicit unsupported/alternate polar
states.

## 6. Camera and interaction

Create a client-local `MapCameraState` containing:

```text
center latitude/longitude
zoom or kilometres per pixel
viewport and DPI scale
display projection profile
follow mode
last user interaction
```

First GIS alpha:

- north-up, zero pitch;
- bounded pan and zoom;
- fit session, network, selected source, station, monitored site, or product;
- explicit follow modes: none, active event, station, site, all products;
- manual interaction suspends follow until resumed;
- scale bar computed at view center;
- camera changes never alter product hashes or the scientific journal.

A map click initially creates a transient, unsaved location. The backend site
registry changes only after an explicit save command. Panning, pinning, and
inspection must never create or alter a monitored site as a side effect.

## 7. Map-source contract

Every context package or endpoint is admitted through a manifest containing:

```text
source/style IDs
format/version and local path or configured endpoint
hash, ETag, or immutable package identity
bounds, zooms, tile matrix/CRS
layers and attributes
data vintage/build provenance
license and attribution
redistribution/cache permissions
network, byte, request, and storage limits
```

Required attribution is persistent on the browsable map and in exports.

### Bundled offline context

Use a small project-built Natural Earth-derived package for land, water,
coastlines, major boundaries, and a bounded place-label set. Natural Earth data
is public domain, making it suitable for a deterministic redistributable
baseline. Pin source version, filters, transformations, and hashes.

### Optional detailed context

OSM-derived data is ODbL and requires attribution/license handling. Do not point
the application at the public OSM tile service by default and do not bundle an
OSM extract until the produced-work/share-alike/update policy is reviewed.

Preferred immutable local vector-package spike: PMTiles v3. It is a single-file
format with bounded header/directory metadata and local/range access. Treat this
as a candidate, not an adopted dependency; fuzz offsets, sizes, compression,
directories, and geometry.

GeoPackage was registered as the alternative for editable/imported local
features; its terminal GIS-3 disposition is recorded below. Do not use two
formats for the same first-alpha role.

Do not replace the current renderer with MapLibre Native by default. Its Rust
integration is an experimental bridge into a second C++/CMake renderer and would
substantially enlarge packaging and GPU ownership.

## 8. Layer stack and visual rules

Bottom to top:

```text
canvas / land / water
boundaries, roads, places, optional terrain
seismic reference context
scientific scalar field
uncertainty/support/stale overlays
rupture/source geometry
P/S wavefronts
observed stations and station-local detections/picks
monitored sites
selection, labels, map chrome
```

Rules:

- context colors remain muted and do not use scientific phase, rupture,
  intensity, or status colors;
- context labels yield to sites, stations, sources, and active decisions;
- mapped fault traces remain reference context unless adopted by a source
  product;
- context source/style changes do not revise scientific products;
- missing context never stops replay, detection, or alert state;
- deterministic labels for identical source, camera, DPI, and product stream.

## 9. Location awareness and site products

### 9.1 Location input

Record:

```text
local ID and label
latitude/longitude and optional elevation
horizontal uncertainty radius
source: manual / imported / OS / geocoder / demo
acquired time and provider identity
persistence/privacy policy
```

Manual coordinates and map click are first. No automatic OS-location or network
request.

### 9.2 Monitored sites

The backend owns a bounded registry:

```text
stable site ID and label
coordinate and uncertainty
optional site-condition metadata with provenance
active state and applicable local decision profile
created/updated time
```

Multiple sites are supported; one may be the active focus site. The console owns
presentation preferences, not site science.

### 9.3 Site-impact estimate

For applicable source/arrival/shaking revisions, the backend may publish:

```text
site/source/product IDs
distance metric
P/S earliest/nominal/latest states
available predicted/observed/updated motion or intensity
site-coordinate uncertainty contribution or explicit exclusion basis
uncertainty, support, age, stale state
model/configuration/input lineage
revision and expiry
```

A site-impact producer must propagate location uncertainty when it is material,
or state why the location term was excluded. The UI never samples a rendered
texture to estimate site shaking.

The current private-site inspector separately references original source-motion,
source-MMI and direct-motion cells containing the saved nominal coordinate. Each
lookup uses that product's own native EPSG:4326 grid and identifies its cell
centre, distance from the coordinate, original revision/configuration/parent
identity, component/window basis, publication/sample age and lease. It performs
no interpolation, model call, resampling or fusion. A shared native-cell lookup
also serves map inspection; differing resolutions are retained. These values
remain cell-centre references, while the released value-free site-impact statement
remains unchanged. Horizontal coordinate uncertainty is explicitly not propagated
into the reference lookup; source-clock accuracy and total uncertainty stay
unknown. Missing clocks, non-current snapshots, inactive sites, future/withdrawn/
expired inputs and stale contributors withhold values. Zero and unsupported cells
remain distinct. Authored and retained natural-field checks cover this consumer;
qualified site-impact claims still require applicable location and scientific
uncertainty evidence.

Historical replay now has a backend nominal-surface reference producer in
`eew-backend::site::motion`, consumed by the saved-site panel through
`eew.product.nominal-site-motion/1`. It evaluates the shared Rust source,
component/GMICE and direct-motion operators at the actual nominal coordinate
using original parent inputs. It does not sample the native grid. One product
per site keeps up to 64 separate current parent tracks, their raw payload hashes,
configurations, measures, support and original leases. Own product revision is
distinct from site and parent revisions; retry, rewind, edit and deletion follow
the existing store/stream. Expired or withdrawn parents leave the current set;
unsupported and stale samples have no value. Input validation/capacity and
message-budget refusals remain explicit where a refusal fits. When no reference
fits the remaining byte/change budget, scientific publication continues and
the client withholds obsolete references by site/parent revisions and leases.

Exact coordinates and coordinate hashes are omitted from this reference payload;
the private site-state contract remains the sole coordinate-bearing owner.
The exclusion basis is conditional evaluation at a fixed nominal surface point:
horizontal radius, elevation, measured site response, source/model applicability
and total uncertainty are not propagated. Component/model/GMICE scatter remains
separate and cannot be treated as total uncertainty. The original unavailable
site-impact reader remains supported; this reference does not feed qualified
impact, fusion or protective policy. The reader binds current site revision and
original parent hashes/schema/configuration/measure/lease, and withholds values
for missing clocks, stale snapshots, future evaluations and expired/stale inputs.

Saved-site conditional P/S references now have a separate bounded backend
[producer and reader](../../schemas/nominal-site-arrivals/v1/README.md) for
historical sources /2 and finite live sources /3. The shared constant-velocity
operator evaluates the actual saved nominal surface point using the original
source epoch and literal model/configuration identity, rather than sampling an
arrival grid. Original source and P/S envelope hashes/revisions are retained;
live completion/publication clocks and the minimum original monotonic lease
govern display withholding. Fast/nominal/slow model sensitivities exclude
source/clock/location-radius/elevation uncertainty and are not calibrated
coverage or a countdown. No-current-source, inactive, input/byte refusal and
expired/mismatched-parent states remain explicit. Private deletion rebuilds the
stream while retaining original live native science. The value-free site-impact
reader is unchanged; live motion-site/policy clocks and qualified impact remain
open. The native Sites workspace separates these references from Motion, Policy,
Review and private Details; [presentation owner](14-native-console-ui-design-specification.md#142-current-integration-direction-and-consultation).

An opt-in separately revisioned `eew.product.nominal-motion-envelope/1` child now
serves the same saved-site inspector. [ADR-0099](../decisions/0099-development-submitted-motion-maximum.md)
fixes the named submitted-amplitude maximum and its explicit conflicts. Original
reference hash/configuration/pair set and inherited expiry are checked; held
values also lose availability at the original direct sample-age deadline. This
adds no coordinates, posterior, qualified impact or alert-policy input.



### 9.4 Privacy

- no automatic external transmission;
- exact coordinates excluded from default diagnostics, telemetry, screenshots,
  and issue reports;
- redaction uses omission/coarse region/per-bundle random ID, not a stable
  coordinate hash;
- OS location requires explicit consent;
- deletion removes local configuration and future derived products;
- exports state whether exact coordinates are included;
- live local alerting does not require a cloud account.

### 9.5 Geocoding

Geocoding is optional and user initiated. The public OSMF Nominatim service is
not a generic embedded backend: its policy limits requests, requires application
identification/attribution/caching, prohibits client autocomplete, and warns
against personal/confidential queries. The first alpha therefore ships without
network geocoding. Later use requires an explicitly configured provider or a
project-operated/self-hosted service.

## 10. Spatial indexing and bounded I/O

Index static context, stations, source/fault geometry, sites, and product bounds
separately. A candidate is `rstar` through the Rust geospatial ecosystem after a
small benchmark.

Hit tests return typed source/layer/feature/product/site/station IDs plus screen
and geographic coordinates. The inspector opens authoritative data by ID.

Resource requirements:

- bounded visible tiles plus small prefetch margin;
- bounded requests, decompressed bytes, features, points, and label candidates;
- cancellation during pan/zoom;
- separate memory and disk-cache caps;
- no blocking I/O on UI or scientific threads;
- atomic context updates with new source/style identity;
- remote context disabled by default;
- diagnostics retain IDs/hashes, not private paths.

## 11. Integration by mode

### Demo

Bundled offline context, project-authored site, deterministic camera/goldens, no
network.

### H1 historical playback

Initial fit from session/station extent; real waveforms usable without system
detections; optional external reviewed source remains distinct; private site may
be added.

### H2 historical system detection

Station detections/picks, association/source revisions, arrivals, and site impact
enter through the same backend and map; external reference remains separately
selectable.

### L1 live shadow

Follow active source with manual override; provider/product/location ages remain
distinct; context failure cannot interrupt science; no protective notification.

### A1 local experimental alerting

Decision products name affected site IDs. Editing/deleting a site cannot silently
rewrite an active decision; the backend emits explicit supersession,
cancellation, or unavailable state.

## 12. Implementation packages

### GIS-0 — pure module and camera foundation

- complete at `1b50480`: projection/camera geometry is split into the pure
  camera/display-transform boundary and retained `MapCameraState`;
- complete at `1b50480`: current no-basemap goldens are exactly preserved;
- complete at `1b50480`: forward/inverse, fit, resize, DPI, one-scale,
  alignment, antimeridian, unsupported-high-latitude, follow, and determinism
  tests exist;
- complete at `1b50480`: no map package, cache, network, tile decoder, CRS
  database, geocoder, or new context dependency was added;
- complete at `b5f0983`: scalar-field painting and arrival-front/uncertainty-
  contour extraction are focused modules, direct consumers use those modules,
  and `eew-viz::map` preserves the former source API as a compatibility facade;
- complete at `758f67b`: rupture/station/pin marks and graticule/frame-tick/
  scale chrome are focused modules; console scene/label placement consumes the
  owning APIs; `eew-viz::map` is a source-compatible facade; output is exact.

### GIS-1 — deterministic offline context

- complete at `e573659`: define versioned source/style/package manifests,
  bounded caller/hard admission, explicit rights/provenance, safe bundled paths,
  and exact package-size/hash verification without file/network I/O or decoding;
- complete at `bf5f9c5`: pin the exact Natural Earth `v5.1.2` source/rights/build
  inventory and verify separately supplied source bytes through a bounded,
  no-download offline command; at that cursor no payload or derived package was
  tracked;
- complete at `07f92e6`: generate the exact Natural Earth-derived package and
  manifest from verified source bytes, bind the semantic style and recipe,
  admit/decode under exact resource limits, and register deterministic failure
  and fuzz evidence without adding renderer behavior;
- complete at `fba6036`: load/decode once on a bounded cancellable client worker
  and render context plus deterministic bounded labels below science through a
  pure renderer and one-entry cache with persistent attribution and isolated
  failure;
- complete at `fba6036`: retain the byte-exact no-basemap fallback and add exact
  context-on/off geometry plus label-layout references and one-machine physical
  integration/performance review;
- complete at `01b39d9` (integrated PR #78, main `980f430`): expose bounded
  pointer/keyboard pan, zoom, fit, and follow suspension/restoration through the
  retained camera; prove deterministic cache invalidation and science
  invariance; physically review exact admitted-package label glyphs; and finish
  the bounded console-legibility integration without changing product topology;
- complete at `24a6b39` (PR #88, main `32f39eb`): complete the follow-up H1
  legibility/control-density revision with coalesced native grid boundaries,
  stronger fixed-domain separation, context/science paint priority, 34 px app
  bar, default-collapsed labelled right column, exact goldens, one-host frame
  budget, complete local gate, and physical/accessibility review.

### GIS-2 — monitored-site/privacy path

- complete at public `2355f13` (PR #79, main `e654c63`): strict v1/current
  v2 protocol contracts, bounded backend registry, backend-owned IDs and
  optimistic revisions, create/replace/delete/select commands, explicit
  session/local-file persistence, site-state and value-free site-impact-
  unavailable products, aggregate-only diagnostics, and restart/reconnect/
  stale-edit/privacy-deletion tests;
- complete at public `9f1e67f` plus precision/provenance correction `3991edd`
  (PRs #80/#81, final main `8c46fea`): transient manual/map-click console
  draft followed by visibly explicit save, typed site/unavailable-impact
  projection, live deterministic non-colour site marks, backend-ID hit testing,
  inspector, persistence choice, edit/delete/select controls, stale/reconnect
  refusal, selection-gated exact accessibility, and two-pass physical review;
- available site impact remains deferred until authoritative scientific inputs
  and uncertainty propagation exist.

### GIS-3 — detailed package spike

Compare PMTiles and GeoPackage against actual requirements; measure parser
security, cold open, tile lookup, memory, package size, pan/zoom latency,
licensing, attribution, and Windows packaging. Adopt one only if needed.

Final execution: public PR #82 kills the exact PMTiles/MVT representation after
it loses 167 real-fixture coordinate tuples and fails the frozen semantic gate.
GeoPackage preserves both fixtures and passes its 89-case fresh-subprocess
safety/resource stage in PR #83. PRs #84-#87 then retain its exact Windows
packaging/license and complete timing result: package, cold-first-viewport,
memory, containment, and semantics pass, but steady-query P95 is 31,627
microseconds against 4,000 and maximum is 167,996 against 8,000. Both exceed
the continuation allowance, so the exact GeoPackage stack is killed and the
application 240-frame gate is not run. EXP-0006 is complete with no selected or
adopted detailed format; the need gate remains insufficient evidence. Evidence
is in
`../evidence/reports/2026-08-24-gis3-package-inventory.{md,json}` and
`../evidence/reports/2026-08-24-gis3-geopackage-fault-resource.{md,json}` and
`../evidence/reports/2026-08-24-gis3-geopackage-packaging-timing.{md,json}`.

### GIS-4/5 — science and live integration

Render detections/picks now; attach association/source/arrival/shaking/site
products as C2/C3 advance; use the same map in live shadow and local alerting.

GIS-0 and a bounded GIS-1 spike may proceed without a C1 pass. They may not
invent missing C2/C3 products.

## 13. Acceptance

### Geometry and camera

- forward/inverse round trip;
- one scale in both axes for regional profile;
- locally correct scale bar;
- grid/station/source/site alignment;
- antimeridian and high-latitude states;
- resize/DPI preserve geographic target;
- camera changes do not alter science.

### Context

- manifest/hash/license/attribution required;
- malformed or oversized input fails closed;
- bounded cache and cancellation;
- context unavailable leaves science visible;
- deterministic local rendering;
- no unapproved network request.

### Location

- transient inspection differs from explicit site creation;
- manual input, map click, save, edit, delete, and restart;
- uncertainty and source retained;
- backend/UI site identity agrees;
- site impact names exact scientific revisions and location-uncertainty handling;
- exact location absent from default diagnostics;
- OS/geocoder requires explicit consent/configuration.

### UI

- keyboard pan/zoom/fit;
- textual accessibility equivalent for map/site/source/station state;
- basemap does not consume scientific hues;
- science understandable with context off and in grayscale;
- performance and physical-display review.

## 14. Churn controls

- do not add tile I/O, cache, CRS databases, and geocoding to `map.rs`;
- do not add those I/O concerns to the pure camera/transform boundary;
- split behavior-preserving responsibilities first;
- one PR per package/failure domain, normally below about 2,500 changed non-
  generated source lines;
- generated context is an artifact with build script and manifest;
- one format/dependency ADR only after a real comparison;
- do not put context features in the scientific ledger to reuse protocol code;
- keep `STATUS.md` concise.

## 15. Initial dependency disposition

| Need | Candidate | Initial disposition |
| --- | --- | --- |
| Regional camera/display transform | Small in-tree pure implementation | Preferred GIS-0 boundary |
| Geometry/geodesy/index | Rust `geo`/`rstar` | Evaluate through a narrow spike |
| General CRS/datum transforms | PROJ | Defer until needed; review native packaging |
| Immutable local vector tiles | PMTiles v3 | Exact registered stack failed real-fixture semantic gate and is killed for this role |
| Editable/imported features | GeoPackage | Exact registered stack passes preceding standalone gates but fails steady-query performance beyond allowance and is killed for the immutable read-only role |
| Full external map engine | MapLibre Native | Not default; duplicate renderer and experimental Rust bridge |
| Bundled low-detail context | Natural Earth-derived artifact | Preferred GIS-1 source |
| Detailed world context | OSM-derived artifact | Optional after ODbL review |
| Geocoding | Manual first | Configured/self-hosted provider later |

## 16. Primary references

- [PROJ](https://proj.org/en/stable/)
- [Rust `geo`](https://docs.rs/geo/)
- [PMTiles v3](https://github.com/protomaps/PMTiles/blob/main/spec/v3/spec.md)
- [OGC GeoPackage](https://www.ogc.org/standards/geopackage/)
- [OGC API — Tiles](https://www.ogc.org/standards/ogcapi-tiles/)
- [Natural Earth Vector v5.1.2](https://github.com/nvkelso/natural-earth-vector/releases/tag/v5.1.2)
- [Natural Earth terms](https://www.naturalearthdata.com/about/terms-of-use/)
- [OpenStreetMap license](https://www.openstreetmap.org/copyright)
- [Nominatim policy](https://operations.osmfoundation.org/policies/nominatim/)
- [MapLibre Native Rust status](https://maplibre.org/maplibre-native/docs/book/rust.html)

## 17. Immediate action

Do not block C1 or detection work on a basemap.

GIS-2 is complete for the current value-free site-impact boundary at public
`2355f13`, `9f1e67f`, and corrective `3991edd`, merged through PRs #79–#81 as
final main `8c46fea`. Evidence is in
`evidence/reports/2026-08-24-gis2-site-registry-and-protocol.{md,json}` and
`evidence/reports/2026-08-24-gis2-site-console.{md,json}`. Available site impact
remains absent until authoritative source/arrival/shaking inputs and uncertainty
propagation exist.

GIS-3 is complete with no selected format. The exact PMTiles/MVT stack is killed
by its real-fixture semantic failure. The exact GeoPackage stack passes the
preceding deterministic, safety/resource, packaging/license, cold-process,
memory, containment, and semantic gates but is killed because its steady-query
P95/maximum exceed the registered limits beyond the continuation allowance.
See `evidence/reports/2026-08-24-gis3-package-inventory.{md,json}`,
`evidence/reports/2026-08-24-gis3-geopackage-fault-resource.{md,json}`, and
`evidence/reports/2026-08-24-gis3-geopackage-packaging-timing.{md,json}`.

The H1 map-legibility/control-density revision is complete at public `24a6b39`,
PR #88, main `32f39eb`; evidence is in
`evidence/reports/2026-08-24-h1-map-legibility-control-density.{md,json}`.
Keep the admitted low-detail context and existing renderer. Any future detailed-
context attempt requires a new need/candidate lineage and ADR; do not revive
either killed stack, add runtime network access, a public tile service,
geocoding, OS-location permission, a second renderer, or invented scientific
topology. The next scientific action is a separately registered broader natural-
corpus lineage before inspecting new private evidence; do not reopen EXP-0005.
