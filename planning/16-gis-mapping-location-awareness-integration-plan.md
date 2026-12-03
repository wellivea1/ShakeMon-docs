# GIS, Mapping, and Location-Awareness Integration Plan

_Cartography and installer acceptance reviewed December 3, 2026._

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

## 2. Current map and remaining work

The native console projects offline terrain, coastlines, water, roads and labels with the same camera as station positions and scientific fields. The atlas has global context and selected regional detail. Keep the map usable when the client loses its connection or when a field has no supported cells. Station explorer and Network monitor reuse the geography, time and product identities shown on the personal map. [Atlas coverage and sources](../../assets/map-context/operator/README.md) · [Native cartography](../../guide/design-language.md#cartography)

The offline atlas now separates continuous relief from geographic water boundaries. The native GPU samples area-reduced levels according to physical display pixels and reconstructs magnified relief with bounded Catmull–Rom bicubic. A two-lobe elliptical Jinc reconstruction remains available for comparison. Southern California and the South Bay use 3DEP. The western US, France, Japan and Ogasawara use regional Mapzen elevation. WorldCover supplies regional water in California and France, TIGER/Line the South Bay, and MLIT the Ogasawara coast. Outside supported detail the terrain contrast tapers into the map background. Preserve station coordinates and original scientific cell geometry independently. [Actual viewport comparison](../../target/validation/basemap-sampling-20261203/basemap-comparison.jpg) · [GPU comparison](../../target/validation/basemap-sampling-20261203/gpu-filters.json)

For the installer, verify offline operation with the packaged map at regional, city and island scales, standard and high DPI, and both palettes. Check a lake, small island, real inlet and a relief-tile junction throughout a zoom. Compare the station marks and linked traces against the same retained recording. Reuse the package’s notice and make map credits available in Watch Details and Tools. [Installer acceptance](../../guide/windows-gui-installer.md#verify-the-installed-map)

| Geographic input | What the map can draw | What limits it |
| --- | --- | --- |
| Instrument or station report | An admitted location, its observations and sample/receipt state. Reviewed JMA intensities are discrete reports. | Position requires a valid metadata epoch or the original report. A position alone supplies no physical motion. |
| Direct motion | A native field derived from eligible station windows. | Station response, units, valid components, age, geometry and the configured support rule. A source association is optional. |
| Source forecast | The published grid and revision-specific model footprint. | Source identity, magnitude type, model domain and site assumptions. An explicit fixed scenario may retain its configured grid. Withhold unsupported cells and models. |
| Private site | A deliberately disclosed local position with original available arrival or motion references. | Consumer-facing location, supplied radius, clock, model and uncertainty follow the site contract in section 9.3. |

The delivery gap is tying current geography, field and site decision together across the full event lifecycle in **Map + alert**. Station response and timing defects that withhold a required observation take precedence over additional basemap work. Exercise independent observations when a source changes or a feed drops. The map extent, the data extent and the model's scientific support can all differ. [Delivery sequence](03-iterative-build-plan.md#6-near-term-sequence) · [Source coverage](../../guide/reference/source-models.md#inspect-conditional-ground-motion-scenarios)

The earlier GIS work established the camera, offline-context boundaries, site privacy path and the measured disposition of two package candidates. The original results and scoped limitations remain in their reports. [Context interaction](../evidence/reports/2026-08-23-gis1-interaction-and-ui-integration.md) · [Site registry and protocol](../evidence/reports/2026-08-24-gis2-site-registry-and-protocol.md) · [Package inventory](../evidence/reports/2026-08-24-gis3-package-inventory.md) · [Package timing](../evidence/reports/2026-08-24-gis3-geopackage-packaging-timing.md) · [Historical layout review](../evidence/reports/2026-08-24-h1-map-legibility-control-density.md)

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

These are target behaviors for each mode. The [operator parity assessment](../../guide/operator-parity.md) records the workflows demonstrated by the current desktop.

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

The dated package notes below describe the original GIS qualification work. Current desktop composition follows the [native design language](../../guide/design-language.md). Current geographic acceptance is in section 13.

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

## 17. Current implementation priority

Follow one supported station input through observation or source estimate to its native map cell and any private-site assessment that consumes it. Check the Watch display at the same revision and after loss, replacement or expiry. Keep original UTC and release clocks distinct. Test an unsupported neighboring location and verify that the offline map stays visible there. The current bounded task and recordings are in STATUS. [Parity acceptance](../../guide/operator-parity.md#how-to-test-the-milestone) · [Status](../STATUS.md)
