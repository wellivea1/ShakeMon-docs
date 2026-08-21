# GIS, Mapping, and Location-Awareness Integration Plan

_Last reviewed: 2026-08-21._

## 1. Purpose and authority

This document owns the application-level GIS boundary for the native console and
backend:

- cartographic context and basemap sources;
- map camera, display projection, zoom, pan, fit, and follow behavior;
- transformation of declared scientific geometry into screen space;
- spatial indexing and hit testing;
- saved or transient user locations;
- site-specific arrival, shaking, and decision products;
- geocoding, privacy, attribution, caching, and offline behavior;
- the migration from the current fitted product-grid renderer to a location-aware
  historical and live map.

It does **not** own the scientific value of source, rupture, arrival,
ground-motion, intensity, or decision products. `planning/12` owns those
semantics. It does not own general console visual design; `planning/14` does. It
does not own backend/product sequencing; `planning/15` does.

This document supersedes only the implementation assumptions that conflict with
the current Rust-native application:

- `planning/12 §8` mentions a WebGL texture. The authoritative rule is now a
  renderer-neutral scalar-grid product; the current client is Rust-native
  `eew-viz`/egui/wgpu.
- `planning/14 §6.4` remains the correct fallback for a bounded scientific grid,
  but it is not a complete GIS camera or basemap architecture.
- `planning/14 §6.1` still names the retired amber S-wave color. The current
  authoritative S-wave hue is violet `#B287FF`, consistent with §5.3 and the
  implementation.

No basemap, geocoder, or user-location source may become scientific evidence.
Cartographic context may help a person understand where something is; it may not
change what the scientific backend believes happened.

## 2. Review of the current implementation

The current map is a strong scientific-product renderer:

- regular EPSG:4326 grids have explicit bounds, dimensions, and row/column order;
- source, rupture, station, arrival, ground-motion, uncertainty, missing,
  extrapolated, and stale states are distinct;
- the renderer does not invent MMI, arrival times, or source geometry;
- map layers have deterministic golden-frame and accessibility coverage;
- the projection preserves one kilometres-per-pixel scale over a bounded regional
  product grid;
- the backend and console already have a versioned snapshot/delta boundary.

It is not yet a GIS subsystem:

- the projection is derived from one product grid rather than an independent map
  camera;
- no basemap or geographic-context source is represented;
- no declared tile matrix, map-data manifest, attribution, or cache exists;
- no dedicated GIS module owns CRS transforms, antimeridian handling, spatial
  indexes, or feature selection;
- no location-input/privacy contract exists;
- no backend product represents site-specific arrivals, shaking, or decisions;
- `crates/eew-viz/src/map.rs` is already a large review surface and should not
  absorb tile I/O, CRS databases, caching, geocoding, and user-location state.

The next GIS work is therefore architectural integration, not decoration.

## 3. Non-negotiable separation

The runtime keeps four planes distinct.

### 3.1 Scientific plane

Owned by `eew-products` and scientific producers:

```text
stations and channel geometry
source revisions
rupture geometry/progress
P/S arrival fields
ground-motion and intensity fields
direct station observations
site-impact estimates
experimental decision products
```

Every scientific geometry declares a CRS or uses an explicitly versioned
contract whose CRS is fixed.

### 3.2 Cartographic-context plane

Owned by a GIS layer in the client/application boundary:

```text
land and water
coastlines and administrative boundaries
roads and populated places
optional topography
optional mapped faults and other reference overlays
```

Context features carry source, date, license, attribution, and quality. They do
not enter the scientific product ledger as observations.

### 3.3 User-location plane

Owned as private local input plus backend-derived products:

```text
manual or imported locations
optional OS-derived location
optional geocoded search result
saved monitored sites
site-specific arrival/shaking/decision estimates
```

A user location is not a station, event, or observation.

### 3.4 Presentation plane

Owned by the console:

```text
camera and viewport
selected layers
hover/pin state
label visibility
cosmetic interpolation
follow mode
local map preferences
```

Presentation state never authors or revises science.

## 4. Target architecture

```text
scientific producers                   local GIS sources
        │                                     │
        ▼                                     ▼
 eew-products payloads              map-source/style manifests
        │                                     │
        ├──────────────┐        ┌─────────────┤
        ▼              │        ▼             ▼
 authoritative backend │   bounded GIS loader/cache
 ├─ site registry      │   ├─ offline context
 ├─ site-impact engine │   ├─ optional local PMTiles
 ├─ product store      │   ├─ optional configured online source
 └─ journal/protocol   │   └─ spatial index
        │              │        │
        ▼              └────────┤
 ConsoleClientState             ▼
        │                 display projection
        └──────────────┬────────┘
                       ▼
                 eew-viz scene
                       ▼
                  egui/wgpu map
```

Recommended code ownership:

- `eew-products`: scientific spatial contracts and site-impact products;
- new `eew-gis` crate or equivalently narrow modules: CRS/display transforms,
  camera, tile addressing, vector decoding, spatial index, manifests, and cache;
- `eew-backend`: private monitored-site registry, replay/live clock, and
  site-specific scientific products;
- `eew-protocol`: commands and envelopes for site configuration and resulting
  products, not raw basemap tiles;
- `eew-viz`: transforms accepted science and GIS context into drawing primitives;
- `eew-console`: interaction, preferences, attribution display, and no science.

The map must remain scientifically usable with no basemap loaded. A failed or
missing context package leaves the graticule/scientific layers available and
shows a typed context-unavailable state.

## 5. Coordinate systems and projection

### 5.1 Scientific CRS remains explicit

The initial scientific grids remain bounded regular EPSG:4326 products. Row zero
is north and column zero is west. GIS work must not resample or rewrite a
scientific grid merely to fit a basemap.

Any future non-EPSG:4326 product declares:

```text
CRS identifier and axis order
horizontal datum/reference frame
vertical convention where applicable
coordinate epoch where material
bounds and antimeridian behavior
transformation identity and accuracy
```

### 5.2 Display projection is not product identity

The display projection converts accepted geographic geometry into screen space.
It does not change product values or hashes.

Initial projection profiles:

1. **Regional fitted fallback** — preserve the existing one-scale regional
   projection for deterministic product-grid scenes and no-basemap operation.
2. **Regional GIS camera** — a locally appropriate one-scale projection centered
   on the camera or event, with forward/inverse transforms, panning, zooming, and
   a locally correct scale bar.
3. **World overview** — optional later profile with explicit antimeridian and
   high-latitude limits; it must not silently use a regional approximation.

A narrow implementation spike should compare a small verified in-tree regional
projection with the Rust `geo` ecosystem and PROJ. PROJ is a mature CRS
transformation engine, but adding its native library, datum database, and
packaging surface requires a measured decision. The `geo` crate supplies Rust
geometry, geodesic operations, spatial indexing integration, and optional PROJ
support; adoption still requires dependency, determinism, and packaging review.

### 5.3 Vector tiles do not dictate scientific projection

If Web-Mercator-indexed vector tiles are used, tile addressing may occur in the
tile matrix while decoded features are transformed to geographic coordinates
and then into the selected display projection. Scientific overlays are projected
through the same display transform.

Do not raster-warp the scientific field to match a tile image in the UI. Contours,
cell polygons, stations, sources, and user sites are projected from their
authoritative geometry.

### 5.4 Dateline and polar behavior

Before global use, test and define:

- longitude unwrapping relative to camera center;
- world-copy behavior;
- grids and faults crossing ±180°;
- bounds spanning the antimeridian;
- Web Mercator latitude limits when applicable;
- an explicit unsupported or alternate-projection state near the poles.

The first Southern California alpha may use a regional profile, but global
assumptions must not be embedded in product schemas.

## 6. Map camera and interaction contract

Create a client-local `MapCameraState` containing at least:

```text
center latitude/longitude
zoom or kilometres-per-pixel
viewport width/height and DPI scale
display projection profile
bearing and pitch capability flags
follow mode
last user-interaction time
```

For the first GIS alpha:

- bearing is fixed north-up;
- pitch is fixed at zero;
- zoom is bounded;
- panning and wheel/keyboard zoom are supported;
- double-click or `F` fits the current target;
- fit targets include session extent, station network, selected event/source,
  active monitored site, and current scientific product bounds;
- follow modes are explicit: none, active event, selected station, monitored
  site, or all active products;
- user interaction suspends automatic follow until explicitly resumed;
- camera changes are presentation state and do not enter the scientific ledger.

The scale bar is calculated at the current view center and identifies the
projection profile. Graticule density changes by zoom without becoming a
scientific product revision.

## 7. GIS context sources

### 7.1 Source manifest

Every context source is admitted through a `MapSourceManifest` containing:

```text
source and style IDs
format and version
local path or configured endpoint
content hash, ETag, or immutable package identity
bounds, minimum/maximum zoom, and tile matrix/CRS
feature layers and supported attributes
data vintage and build provenance
license and required attribution
redistribution and cache permissions
network, request, byte, and storage limits
```

The UI displays all required attribution persistently on a browsable map and in
exports.

### 7.2 Bundled first context: Natural Earth

The deterministic packaged alpha should first use a small project-built vector
context from Natural Earth for land, water, coastlines, major boundaries, and a
bounded set of populated places. Natural Earth publishes its raster and vector
data in the public domain, making it appropriate for a redistributable offline
baseline. The exact source version, transformations, feature filters, hashes,
and optional courtesy attribution remain in the manifest.

This layer is intentionally low-detail. It provides location awareness and
offline determinism, not street navigation.

### 7.3 Optional detailed context: OSM-derived local package

A later user-supplied or separately distributed detailed package may be derived
from OpenStreetMap. OSM data is ODbL and requires attribution and license notice;
the public OSM tile service is not a free third-party application backend.
Therefore:

- do not point the console at `tile.openstreetmap.org` by default;
- do not bundle an OSM-derived database until the extract, produced-work,
  attribution, share-alike, and update policy is reviewed;
- keep OSM attribution visible whenever OSM-derived features are displayed;
- treat the basemap package as a separate data artifact with its own license,
  not as GPL project source.

### 7.4 Offline package candidates

Preferred first spike for immutable vector basemaps: **PMTiles v3**.

Reasons:

- one file;
- fixed header and bounded directory structure;
- supports local or HTTP range access;
- carries bounds, zooms, tile type, compression, metadata, and attribution;
- specification is public-domain/CC0 and reference implementations are
  permissively licensed.

This is a candidate, not an adopted dependency. Validate any Rust reader against
malformed archives, integer/offset overflow, decompression bombs, directory
cycles, tile-size bounds, and deterministic local reads.

**GeoPackage** remains a candidate for editable/imported local feature
collections and interchange. It is an OGC SQLite-based, self-describing format
that can store vector features and tile matrices, but it introduces a database
runtime and broader mutation surface. Do not use two package formats for the
same first-alpha role.

### 7.5 MapLibre disposition

Do not replace the Rust-native renderer with MapLibre Native by default.
MapLibre Native is a mature cross-platform map engine, but its Rust integration
is currently an experimental CXX bridge into a C++/CMake engine. Embedding it
would create a second GPU/rendering authority and substantial packaging surface.
Reconsider only after a measured spike shows that the in-tree vector/GIS path
cannot meet required correctness or performance.

## 8. Style and layer stack

Render bottom to top:

```text
1. canvas / land / water
2. administrative and geographic context
3. roads, places, and optional terrain context
4. seismic reference context such as station network or separately sourced faults
5. scientific scalar field
6. uncertainty/support/stale overlays
7. rupture and source geometry
8. P/S wavefronts
9. observed stations and detections/picks where spatially meaningful
10. monitored sites and user pin
11. selection, hover, labels, and map chrome
```

Rules:

- basemap colors remain muted and cannot use the scientific hue budget;
- scientific layers remain legible with or without the basemap;
- context labels yield to stations, sources, alerts, and monitored sites;
- the context layer never hides missing scientific cells by painting a similar
  value color beneath them;
- mapped fault traces are cartographic/reference features unless a source product
  explicitly adopts a fault geometry;
- tile/style changes do not revise scientific products;
- a context source failure does not stop replay, detection, or alert state.

Label placement must be deterministic for identical source package, camera, DPI,
and product stream. Priority:

```text
active decision / monitored site
selected source or station
other scientific labels
major geographic labels
minor context labels
```

## 9. Location awareness and monitored sites

### 9.1 Local input contract

A `LocationInput` or equivalent records:

```text
local identity and optional user label
latitude, longitude, and optional elevation
horizontal uncertainty radius
source: manual / imported / OS / geocoder / demo
acquired time and source/provider identity
persistence and privacy policy
```

Manual coordinate entry and map-click selection are the default. No network or
OS location request occurs automatically.

### 9.2 Saved monitored sites

The backend maintains a bounded local registry of monitored sites so site impact
and decision products are authoritative and survive UI reconnects.

A monitored site contains:

```text
stable local site ID
label
coordinate and uncertainty
optional site-condition metadata with provenance
active/inactive state
which local decision profile may consider it
created/updated time
```

Multiple sites are supported, but the first alpha may designate one active
focus site. The console owns display preferences, not the scientific site-impact
calculation.

### 9.3 Site-impact products

For every applicable source/arrival/shaking revision, the backend may publish a
versioned `SiteImpactEstimate` containing:

```text
site and source/product IDs
distance metric and value
P and S earliest/nominal/latest arrival states
source-predicted physical measures and intensity, when available
direct-observed or observation-updated values, when available
uncertainty, support, data age, and stale state
model/configuration/input hashes
generated/effective/expiry times
experimental/no-warning qualification
```

The UI does not sample a rendered texture to estimate site shaking. The backend
evaluates or extracts the authoritative product at the site and publishes the
result.

### 9.4 Privacy

Exact user locations are sensitive local data.

Requirements:

- no automatic external transmission;
- no inclusion in default diagnostics, telemetry, screenshots, or issue reports;
- redacted diagnostics use an explicit coarse region, omitted value, or
  per-bundle random identifier rather than a stable hash vulnerable to lookup;
- OS location requires explicit per-use or clearly scoped persistent consent;
- deleting a site removes its local configuration and future derived products;
- imports and exports clearly state whether exact coordinates are included;
- live alerting remains opt-in and does not require a cloud account.

### 9.5 Geocoding

Geocoding is optional, user-initiated, and behind a provider interface.

The public OSMF Nominatim service must not be treated as an embedded general
search backend. Its current policy limits heavy use, requires application
identification and attribution, prohibits client-side autocomplete, requires
caching, and warns against sending personal/confidential data. Therefore the
first alpha should support manual coordinates and map selection without a
geocoder. A later geocoder requires an explicit configured provider or a
project-operated/self-hosted service, bounded requests, cache policy, and
privacy notice.

## 10. Spatial indexing and selection

A dedicated spatial index supports client-side display queries without scanning
all features each frame.

Index separately:

- static context features;
- stations;
- source/fault geometries;
- monitored sites;
- product grid bounds and rendered contour segments.

Candidate implementation: `rstar` through the Rust geospatial ecosystem, after a
narrow benchmark and dependency review.

Hit testing returns typed references:

```text
source ID and layer
feature/product/site/station ID
geometry kind
screen and geographic coordinate
selection distance in pixels and geographic units
```

The inspector opens authoritative product or source data by ID. It does not copy
context attributes into scientific products.

## 11. Bounded tile and feature pipeline

Requirements:

- bounded visible-tile set plus small prefetch margin;
- bounded request queue, decompression size, feature count, geometry points, and
  label candidates per tile;
- cancellation of obsolete requests during pan/zoom;
- separate memory and disk-cache caps;
- no blocking file/network I/O on the UI or scientific thread;
- checksum/manifest verification for bundled and user-selected local packages;
- typed missing/corrupt/unsupported/permission failures;
- stale online context is visible but does not mark scientific products stale;
- context package updates are atomic and cannot silently change an active replay
  without a new source/style identity;
- diagnostics retain source/style IDs and hashes, not private paths by default.

Remote context is disabled by default for deterministic replay packages. The
console must remain fully operable offline.

## 12. Integration by application mode

### 12.1 Offline demo

- bundled Natural Earth-derived context;
- fixed source/style hashes;
- project-authored monitored demo site;
- deterministic camera keyframes where golden tests require them;
- no geocoder or network.

### 12.2 H1 historical playback

- station extent and session region drive initial fit;
- real waveforms and metadata remain usable without system detections;
- optional external reviewed source can drive event fit and reference arrivals;
- user may add a private site for distance and, when products exist, site impact;
- no claim that a basemap feature or external reference was system-detected.

### 12.3 H2 historical system detection

- detections and picks become inspectable products;
- association/source revisions drive event fit and arrival fields;
- external reference and system source remain separately selectable;
- GIS context supports comparison but does not score the detector.

### 12.4 L1 live shadow

- camera may follow the active source while preserving manual override;
- provider, product, and location ages remain distinct;
- context network failure cannot interrupt the scientific backend;
- live sites receive backend site-impact products;
- no protective notification is enabled.

### 12.5 A1 local experimental alerting

- decision products name the affected monitored site(s);
- map and alert panel show the same site/product revision and expiry;
- site edit or deletion cannot silently mutate an active decision—backend emits
  explicit supersession/cancellation/unavailable state;
- local notification presentation remains a consumer, not decision authority.

## 13. Implementation packages

### GIS-0 — module and contract preparation

- split stable projection, contours, raster field, station/source marks, and map
  scene construction out of the large `eew-viz::map` review surface;
- add source/style manifest types;
- add `MapCameraState` and a renderer-independent transform interface;
- keep all current golden output exact under the fallback projection;
- add plan/source references and dependency spike criteria;
- correct the stale S-wave hue statement in the active implementation/spec path.

### GIS-1 — deterministic offline geographic context

- generate a small Natural Earth-derived vector package and manifest;
- draw land, water, boundaries, and selected place labels below science;
- display attribution/data identity;
- implement pan, zoom, fit, follow suspension, and deterministic labels;
- retain a no-basemap fallback;
- add golden frames with context on/off and several UI scales.

### GIS-2 — monitored-site and location privacy path

- add bounded backend site registry and protocol commands;
- implement manual coordinate/map-click input first;
- publish site state and site-impact unavailable/available states;
- render monitored-site pins and site inspector;
- redact exact locations from diagnostics by construction;
- add persistence, deletion, restart, and reconnect tests.

### GIS-3 — local detailed package spike

- compare PMTiles v3 and GeoPackage against actual requirements;
- prefer one format for immutable detailed basemap context;
- fuzz parser/framing/decompression boundaries;
- measure cold open, tile lookup, pan/zoom latency, memory, and package size;
- review license/attribution of one candidate dataset;
- adopt through a narrow ADR only if alternatives and packaging consequences are
  material.

### GIS-4 — source, detection, and impact integration

- render current detection/pick products in Products/Stations/Waveform views and
  on-map only where the product has valid station geometry;
- add association/source and arrival products as C2 becomes available;
- add source, direct-observed, observation-updated, and intensity surfaces only
  when their producers exist;
- publish and render site-impact estimates;
- test external-reference versus system-source separation.

### GIS-5 — live and alert readiness

- attach live feed state through the existing backend;
- measure context/rendering latency separately from scientific latency;
- validate follow, stale, reconnect, and provider-loss behavior;
- activate local site alert presentation only after L1/C3/A1 gates.

GIS-0 and a bounded GIS-1 spike may proceed in parallel with C1 scientific work.
GIS-4 cannot invent products that C2/C3 have not produced.

## 14. Acceptance tests

### 14.1 Geometry and projection

- forward/inverse round trip within a declared tolerance;
- one scale in both screen axes for the regional profile;
- locally correct scale bar at several latitudes and zooms;
- grid corners, centers, contours, stations, source, and sites align;
- antimeridian crossing and longitude unwrapping;
- high-latitude unsupported/alternate state;
- resize and DPI changes preserve the selected geographic target;
- camera changes do not alter scientific hashes.

### 14.2 Context packages

- manifest/hash/license/attribution required before admission;
- malformed header, offsets, directories, compression, tile geometry, and
  metadata fail closed;
- bounded cache and request cancellation;
- missing/corrupt context leaves science visible;
- deterministic rendering from one immutable local package;
- no unapproved network request in demo or historical offline mode.

### 14.3 Location awareness

- manual location, map click, import, edit, deletion, and restart;
- uncertainty radius preserved;
- backend and UI agree on active site identity;
- site-impact products reference exact source/arrival/shaking revisions;
- UI cannot compute a scientific site value from pixels;
- exact location absent from default diagnostics;
- OS/geocoder path requires explicit consent and configured provider;
- site deletion during active replay/live state yields explicit product changes.

### 14.4 UI and accessibility

- keyboard pan/zoom/fit and target cycling;
- screen-reader equivalent for map target, site, source, station, arrivals, and
  context-unavailable state;
- labels remain legible at supported scales;
- basemap never consumes scientific phase or status hues;
- science remains understandable in grayscale and with context disabled;
- physical-display review at 1280×800 and larger sizes;
- frame-time, tile lookup, and cache budgets measured, not inferred.

### 14.5 Mode integration

- identical scientific products render identically with context on or off except
  for underlying context pixels;
- historical replay, seek, and reconnect preserve camera/pin preferences without
  changing backend products;
- live follow stops on stale/expired source and resumes only by explicit rule;
- alert site, map site, and decision product IDs agree;
- UI or tile-loader failure cannot stop backend science.

## 15. Churn and module controls

GIS work is likely to create bloat unless boundaries are enforced.

- do not put tile I/O, cache, CRS transforms, and geocoding into
  `eew-viz/src/map.rs`;
- split behavior-preserving map responsibilities before adding major features;
- one PR per package or failure domain, normally below about 2,500 changed
  non-generated source lines;
- generated map data lives as a versioned artifact with a manifest and build
  script, not thousands of hand-reviewed source lines;
- one dependency/format ADR only after the GIS-3 comparison, not one per parser;
- do not add GIS context features to the scientific product ledger merely to
  reuse protocol code;
- keep `STATUS.md` to current capability, active packages, blockers, and next
  actions.

## 16. Initial dependency disposition

Candidates for measured spikes, not automatic adoption:

| Need | Candidate | Initial disposition |
| --- | --- | --- |
| Geometry/geodesy/spatial index | Rust `geo` + `rstar` ecosystem | Evaluate; likely useful, no native runtime required for core features |
| General CRS/datum transformations | PROJ / Rust binding | Defer until a nontrivial CRS requires it; review native packaging and datum data |
| Immutable local vector tiles | PMTiles v3 + bounded Rust reader | Preferred GIS-3 spike |
| Editable/imported feature store | OGC GeoPackage | Secondary candidate, not first basemap format |
| Full external map engine | MapLibre Native | Not default; experimental Rust bridge and duplicate renderer/package surface |
| Bundled low-detail context | Natural Earth-derived package | Preferred GIS-1 source |
| Detailed world context | OSM-derived package | Optional after ODbL/attribution/distribution review |
| Geocoding | Manual first; configured provider later | No public Nominatim autocomplete or automatic queries |

## 17. References

Primary technical and data references:

- [PROJ documentation](https://proj.org/en/stable/)
- [Rust `geo` crate documentation](https://docs.rs/geo/)
- [PMTiles v3 specification](https://github.com/protomaps/PMTiles/blob/main/spec/v3/spec.md)
- [OGC GeoPackage standard](https://www.ogc.org/standards/geopackage/)
- [OGC API — Tiles](https://www.ogc.org/standards/ogcapi-tiles/)
- [Natural Earth terms of use](https://www.naturalearthdata.com/about/terms-of-use/)
- [OpenStreetMap copyright and license](https://www.openstreetmap.org/copyright)
- [OSMF Nominatim usage policy](https://operations.osmfoundation.org/policies/nominatim/)
- [MapLibre Native Rust integration status](https://maplibre.org/maplibre-native/docs/book/rust.html)

## 18. Immediate planning action

Do not block C1 or detection work on a basemap.

Begin GIS work with one review-only implementation package:

```text
split eew-viz map responsibilities
→ add MapCameraState and display-transform contract
→ preserve current no-basemap golden frames exactly
→ produce one tiny Natural Earth-derived context package and manifest
→ render it below the scientific scene with attribution
```

In parallel, define the monitored-site and site-impact product contracts without
activating live alerting or external geocoding.
