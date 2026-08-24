# EXP-0006 — Detailed local-context package format and parser-security comparison

- Status: complete with negative result — exact PMTiles/MVT stack failed the
  real-fixture semantic gate; exact GeoPackage stack passed deterministic,
  safety/resource, packaging/license, cold-process, memory, containment, and
  semantic gates but failed steady-query performance beyond the continuation
  allowance; neither format is selected or adopted
- Owner: project maintainer
- Date registered: 2026-08-24
- Related iteration/gates/risks: GIS-3, Iteration 3/4 product-reachability
  boundary, engineering gates E only, SC-UI-05, SC-UI-06, dependency and
  parser-security risk, local-context license/attribution risk
- Evidence class: registered synthetic/fault-injection evidence and component/
  performance evidence; source and dependency inspection is class 7

## Hypothesis

For the immutable, local, read-only detailed-context role, at least one narrow
standard-format stack can provide deterministic scale-selective vector lookup
on the registered fixtures while satisfying every parser, resource, offline,
license, attribution, failure-isolation, and Windows-packaging invariant below.
On the registered Windows profile it must make a process-cold first viewport
ready in at most 250 ms and complete steady local lookup plus bounded geometry
decode at a nearest-rank 95th percentile of at most 4 ms and a maximum of at
most 8 ms.

Passing those criteria qualifies a stack for continued evaluation. It does not
adopt it. Production adoption additionally requires an admitted, rights-cleared
detailed corpus whose declared need is not met by the current exact 417,285-byte
package. If no candidate passes, or no such need exists, retain the current
bounded quantized-JSON package and publish the negative result.

This experiment cannot improve or validate scientific geometry, intensity,
warning time, cartographic accuracy, provider latency, or operational safety.

## Role and candidates

The role is one immutable project-built file installed with the desktop client.
The client performs no runtime network request, editing, geocoding, location
lookup, or provider discovery. A decoded viewport feeds the existing
`eew-viz` scene; no second renderer enters the application.

The frozen comparison has these paths:

1. **Current baseline:** `eew.context.quantized-json/1`, exact whole-package
   verification and bounded decode through `eew-map-context`, followed by the
   existing projected one-entry cache.
2. **PMTiles candidate:** PMTiles v3 containing Mapbox Vector Tile 2.1 payloads,
   read by `pmtiles` 0.24.0 with
   `default-features = false, features = ["iter-async", "write"]`; MVT
   payloads are decoded by `mvt-reader` 2.4.0 with default features disabled.
   `mvt` 0.15.0 is an offline fixture encoder only and is not part of a
   candidate runtime.
3. **GeoPackage candidate:** OGC GeoPackage 1.4.0 vector-feature tables with the
   registered R-tree spatial-index extension, read-only through `geopackage`
   0.9.1 with `default-features = false, features = ["bundled",
   "geo-types"]`, plus a direct `rusqlite` 0.40.2 dependency with
   `default-features = false, features = ["bundled", "functions", "limits"]`
   for pre-open hardening. Arrow, dynamic extension loading, editable writes,
   raster tiles, and WAL are out of scope.

Each standard candidate is measured twice where applicable: its upstream API
under the outer file/tile limits, and the narrow project preflight required to
validate offsets, lengths, decompressed sizes, entry counts, geometry counts,
and schema before the upstream parser sees bytes. A preflight is part of the
candidate if it is required for a pass; results may not attribute its cost or
code surface to somebody else.

The source review completed before dynamic execution is recorded rather than
hidden:

- PMTiles v3 is a single-file tiled archive with a 127-byte header; its root
  directory must be completely within the first 16,384 bytes. The format
  includes header, root directory, JSON metadata, optional leaf directories,
  and tile data.
- `pmtiles` 0.24.0 currently carries an upstream source `FIXME` that conversions
  from attacker-controlled `u64` values to `usize` may crash on a bad file. Its
  mmap backend states that modification or truncation while mapped may abort
  the process, including on Windows. The experiment therefore must not call the
  mmap backend for untrusted bytes; a bounded owned-file/read-at backend is the
  candidate runtime path. The unsafe mmap path is still recorded in packaging
  and attack-surface results.
- GeoPackage 1.4.0 is an SQLite 3 application file with required
  `application_id`, `user_version`, core catalogue tables, GeoPackageBinary/WKB
  geometry, and optional R-tree virtual tables plus maintenance triggers.
- `geopackage` 0.9.1 explicitly records that its `wkb` 0.9.2 dependency can
  preallocate a multi-gigabyte collection from an attacker-declared element
  count without bounding that count against the BLOB. Raw geometry parsing
  therefore cannot pass the registered untrusted-file gate; the spike must
  test whether a complete bounded preflight can reject such input before that
  parser is called.

These observations are risks, not post-hoc verdicts. No benchmark or dynamic
fault result was inspected before this registration.

## Causal information budget

There is no scientific sample or event clock. At an output query the spike may
use only:

- the exact candidate package bytes and declared package byte length;
- the package manifest, format/version, CRS/tile-matrix, style, rights, and
  attribution declared before open;
- the current query's zoom and geographic bounding box;
- bounded directory/index state and the single prior projected-cache entry;
- fixed process, byte, feature, point, label, depth, and time limits.

It may not use a later query, inspect an entire package to answer from an
undeclared cache, contact a network service, infer a CRS, fetch a missing tile,
repair or rewrite a file, load a dynamic SQLite extension, execute provider SQL,
or turn context features into scientific products. Every file is opened
read-only. A missing/corrupt/unsupported package yields typed context
unavailable while scientific rendering continues.

## Baselines

- Simple baseline: the current exact `eew.context.quantized-json/1` reader with
  no spatial index, no tile matrix, and one decoded package/one projected cache
  entry.
- Current package: `assets/map-context/natural-earth-v5.1.2/context-v1.json`,
  SHA-256
  `245164375c795425ec7e439a6377e85f44bba9a7e8deca3b7b6f422fbb2c6bc7`,
  417,285 bytes, 859 features, 14,087 coordinate tuples, and 243 label
  candidates.
- Prior measured application envelope: one Windows release run reported frame
  CPU p50 4.52 ms, p95 5.49 ms, maximum 6.18 ms, 420 ms cold start, and about
  341 MiB total working set. It is historical context only, not a candidate
  comparison and not a disk-cold measurement.

## Data and splits

### Exact real-context fixture

Use only the tracked current Natural Earth-derived package above, its exact
manifest/style/build lineage, and the already reviewed Natural Earth public-
domain terms. It exercises the retained Point, MultiPoint, LineString,
MultiLineString, Polygon, and MultiPolygon shapes and label metadata. Do not
download, update, or substitute an upstream payload.

The baseline consumes the existing bytes unchanged. The two candidate builders
must decode those exact admitted bytes first and derive their files from the
same ordered typed feature sequence. Candidate semantic receipts must retain
the input package hash, feature order/identity, layer/style role, source
inventory hash, and attribution. MVT quantization is compared to its declared
half-tile-unit tolerance; it is not required to reproduce JSON bytes.

### Registered synthetic detailed fixture

`eew.gis3.synthetic-detailed-context/1` is generated without real places or
private coordinates. It uses the Web Mercator tile matrix over the exact child
range of tiles `(x=10..11, y=24..25)` at zoom 6 through zoom 9. At each zoom
the range expands to all exact children of that zoom-6 block. Each of the 340
tiles contains, in stable kind/index order, 32 points, 32 four-vertex
LineStrings, and 32 closed five-coordinate Polygons wholly inside the tile.
Coordinates come from integer tile-local fractions with denominators 257 and
509; IDs are the ASCII tuple `z/x/y/{point|line|polygon}/index`; properties are
only ID, kind, zoom, and one bounded display-class integer. No feature crosses
a tile edge. The logical fixture therefore contains 32,640 features and
108,800 coordinate tuples before any format overhead.

Every representation must decode to the same canonical ordered tuples after
inverse projection and its declared quantization tolerance. GeoPackage stores
EPSG:4326 vector features with an integer `zoom_level` and R-tree. PMTiles stores
MVT 2.1 at the exact tile address with extent 4096 and gzip compression. The
baseline stores the same logical features in the existing quantized package
schema. Builders run twice and must produce byte-identical outputs.

The generator, package manifests, and exact output hashes are results and must
be committed before timing begins. A mismatch between two independent builds
stops timing and is a deterministic-gate failure.

### Query sequence

For each zoom 6 through 9, use the same 64 ordered viewport positions: the 16
equally spaced centres of the registered extent at quarter-tile width and
height, repeated at view widths/heights of 0.75, 1.0, 1.5, and 2.0 tiles.
Clamp only to the registered extent and record the clamp bit. This gives 256
queries. Execute forward, reverse, and the fixed rotation by 97 positions.
No random seed, mouse trace, or data-dependent viewport is allowed.

### Splits and leakage

- Development: exact real-context and synthetic fixtures, all registered
  queries, all registered corruptions.
- Protected holdout: none.
- Leakage checks: source/dependency review above is disclosed; no timing,
  package-size, allocation, crash, or fault-corpus result may be inspected
  before this registration is merged. Criteria, fixtures, query order, caps,
  and candidate versions do not change after the first execution. A library
  update is a new experiment lineage, not an in-place rescue.
- Reference limitations: synthetic detail is resource/security evidence only;
  the Natural Earth fixture is low-detail and cannot prove that a detailed
  corpus is needed or cartographically correct.

## Metrics and slices

### Primary engineering invariants

For every valid representation:

- exact format/version, CRS/tile matrix, source/build/style, rights,
  attribution, feature/point/label counts, package length, and SHA-256 admitted
  before decode;
- exact canonical feature-ID/property set for every query and no feature from
  another zoom or viewport;
- two independently built packages are byte-identical;
- forward/reverse/rotation query semantic hashes are identical;
- missing, unsupported, corrupt, oversized, or over-budget input yields a typed
  error, not a blank-success map;
- zero panic, abort, access violation, uncaught exception, hang, unbounded
  allocation, out-of-scope file write, network attempt, dynamic extension load,
  package rewrite, WAL/SHM/journal sidecar, or scientific product mutation;
- cancellation between bounded read, decompress, index, geometry, projection,
  and label stages leaves no partial cache entry;
- context failure leaves an independently hashed scientific scene unchanged.

### Primary resource/performance metrics

Measure each candidate and fixture separately in release mode:

- installed package bytes and SHA-256;
- release PE bytes, imported DLL list, Cargo package count, direct/transitive
  license inventory, and whether a C compiler/native amalgamation is required;
- process-cold open-only and first-viewport-ready elapsed time over 31 fresh
  subprocesses;
- lookup-only, decompression, geometry decode, canonicalization, and total
  viewport-ready duration for every query over 20 complete sequences in each
  registered order;
- p50, nearest-rank p95, and maximum, plus all run/query denominators;
- peak private bytes and working set for cold open, first viewport, and the
  complete 256-query one-entry-cache sequence;
- bytes read, compressed/decompressed tile bytes, directory/index entries,
  returned/decoded/cull-rejected features and points per query;
- application 240-frame measurement with the candidate integrated behind the
  existing context boundary, if and only if the standalone gates pass.

`process-cold` means a new process with no retained project cache. The Windows
OS page cache is not flushed, so these values are not physical disk-cold
latency and cannot support a storage or startup SLO claim.

### Required performance/resource limits

- package file: at most 64 MiB for either registered fixture;
- one compressed tile/BLOB: at most 4 MiB; decompressed: at most 32 MiB;
- total decompressed/cache ownership: at most 128 MiB;
- candidate process working-set increase over the no-package spike: at most
  128 MiB; integrated console total remains below 400 MB;
- process-cold first viewport: maximum 250 ms for all 31 runs;
- steady lookup plus bounded geometry decode: p95 at most 4 ms and maximum at
  most 8 ms over every registered query/order/repetition;
- integrated frame CPU, if run: p95 and maximum at most 8 ms under the existing
  1280×800 measurement contract;
- any one malformed-input subprocess: typed exit within 2 s and no more than
  256 MiB working set; dangerous allocation cases run only under a verified
  process/job memory cap. If this environment cannot prove that cap, record the
  dynamic case as unexecuted and apply the source-inspection kill criterion.

These are engineering budgets for one maintainer machine, not operational or
supported-platform SLOs.

### Secondary and sentinel metrics

- package build time and peak build memory;
- page/tile/index amplification and duplicate feature bytes;
- compiler time, incremental compiler time, and release binary delta;
- number of `unsafe` sites and native/runtime subsystems in the selected feature
  graph;
- exact attribution and license strings surfaced by the existing UI;
- visual frame digest and perceptual comparison against current context for the
  exact real-context fixture;
- resize/pan/zoom/cancel cache-hit and replacement counts.

No confidence interval is invented for deterministic invariants. Timing
distributions report all observations and the clock source. Hardware,
background-load limitations, and run order are explicit.

### Protected slices

None. Report separately: exact real versus synthetic detailed fixture; point,
line, polygon, and label layers; zooms 6/7/8/9; within-tile versus cross-tile
viewports; first/middle/last and clamped queries; baseline, raw upstream API,
and bounded-preflight API; and every fault family below.

## Resource and latency budget

- Hardware/profile: one local `x86_64-pc-windows-msvc` maintainer machine,
  release profile, Rust 1.97.0 unless the exact execution report records an
  unavoidable newer pinned toolchain. Record Windows build, CPU/logical cores,
  RAM, storage volume type when known, power mode, compiler, SQLite, and exact
  dependency commits.
- Maximum queue/batch wait: none. Queries are synchronous at the experiment
  boundary; background loading may be cancelled only at declared checkpoints.
- CPU/GPU budget: package open/lookup/decode is CPU only. Rendering continues
  through the existing egui/wgpu scene and the existing 8 ms frame budget.
- Required fallback: current exact package or typed no-basemap context with
  science unchanged. Never runtime network, a public tile service, silent CRS
  fallback, another renderer, or a format selected from file extension alone.

## Calibration and uncertainty test

There is no probability or scientific calibration. Geometry comparison uses
exact integer identity/properties and declared format quantization bounds.
Timing reports distributions and run counts without converting one machine
into a supported-platform claim. MVT clipping/quantization, GeoPackage envelope
precision, and any excluded or duplicated feature are reported separately; no
tolerance may be enlarged after a mismatch is seen.

## Failure-mode tests

The fault corpus is deterministic and hash-inventoried. Each mutation targets
one valid fixture and is executed in a fresh bounded subprocess.

### Common

- empty, prefix-truncated, suffix-truncated, appended, bit-flipped, wrong magic,
  wrong version, oversized file, count mismatch, extent mismatch, duplicate
  identity, invalid UTF-8/property text, NaN/infinite coordinates, unsupported
  CRS/tile matrix, path traversal, cancellation at each checkpoint, and
  replacement while open;
- file-open race, delete/rename after open, read-only enforcement, no-clobber,
  out-of-disk/write refusal, and context-worker disconnect;
- decompression bomb, truncated stream, invalid checksum, trailing compressed
  members, unsupported compression, and exact decompressed ceiling.

### PMTiles and MVT

- every header offset/length at zero, before header, at EOF, beyond EOF,
  overlapping another section, `u64::MAX`, and addition overflow;
- root outside the first 16,384 bytes, declared root longer than available,
  unknown/internal/tile compression, invalid bounds/zoom/tile type, and
  inconsistent header counts;
- empty/unterminated/overlong varints, entry-count allocation bomb, tile-ID
  delta overflow, unsorted/duplicate IDs, run-length overflow, zero/oversized
  tile length, leaf cycle/depth, and leaf/data range escape;
- protobuf length/count bombs, duplicate layer names, unsupported layer
  version, missing name/type/geometry, invalid tag pairs/indices, unknown
  geometry command, parameter underflow, coordinate overflow, degenerate or
  unclosed rings, and per-tile feature/point/property ceilings;
- owned read-at backend versus the excluded unsafe mmap path, with default
  features proven off and no HTTP/S3/object-store dependency in the candidate
  graph.

### GeoPackage, SQLite, and GeoPackageBinary/WKB

- wrong SQLite header/application ID/user version/extension, missing or
  malformed required catalogue tables, unknown content/extension rows,
  catalogue-to-table mismatch, invalid SRS, and wrong/missing geometry column;
- corrupt/truncated pages, page-size/freelist/schema anomalies, failed
  `quick_check`/`integrity_check`/`foreign_key_check`, and stale or inconsistent
  R-tree rows;
- malicious views/triggers/check/default/generated expressions, ATTACH,
  writable schema, journal/WAL changes, query-only writes, extension loading,
  unexpected virtual tables, identifier injection, and locked/busy database;
- invalid GeoPackageBinary magic/version/flags/SRS/envelope, WKB byte order/type,
  impossible element/ring/collection counts, nesting depth, count-to-BLOB
  mismatch, allocation bomb, NaN/infinite values, invalid ring closure, and
  envelope/geometry mismatch;
- the read-only hardening profile must set trusted schema off, defensive mode
  on, query-only on, mmap size zero, extension loading unavailable, ATTACH
  limit zero, reduced SQLite limits, bounded busy/progress handling, and no
  trigger/view execution unless conformance requires and audits it. Any
  required exception is reported as attack surface, not silently enabled.

## Promote criteria

A candidate stack qualifies for continued detailed-context evaluation only if:

1. every primary engineering invariant and every required resource/performance
   limit passes on both registered fixtures;
2. all executed faults reject within bounds, and source inspection identifies
   no reachable unbounded or process-aborting path left outside the tested
   preflight;
3. package bytes, semantic receipts, query hashes, and two builds are exact;
4. the narrow Windows feature graph has complete acceptable licenses,
   attribution, static/dynamic packaging, rollback, and update provenance;
5. it uses the existing renderer and adds no runtime network or scientific
   authority;
6. its standard encoding is role-aligned: PMTiles uses standard MVT rather than
   an opaque project payload; GeoPackage uses vector features rather than
   pretending its core raster-tile option is vector tiling.

Promotion means `continued candidate`, not `adopted`. Adoption requires a
separate ADR and an admitted rights-cleared detailed corpus showing that the
current baseline cannot satisfy a declared requirement. The synthetic stress
fixture alone can never satisfy that need gate.

If both qualify for the same immutable role, prefer the one with fewer
reachable parser/runtime subsystems and no native/dynamic runtime dependency;
then compare first-viewport p95, steady p95, package bytes, peak memory, and PE
delta in that order. A difference smaller than 10% is a tie, not an advantage.
GeoPackage's editable-feature capability carries no credit in this immutable
role.

## Continue criteria

- A format remains `continued` but unadopted if all safety/determinism gates
  pass and only the admitted-detailed-corpus need gate is absent.
- A raw upstream stack that fails but has a complete, small, independently
  tested project preflight may continue only as the combined bounded stack;
  report preflight code size and cost.
- A performance limit missed by at most 10%, with all safety gates passing and
  a predeclared identifiable bottleneck, permits one separately registered
  optimization experiment. Do not tune the present thresholds or fixtures.
- If dangerous allocation tests cannot be run under a verified process cap,
  retain the source-inspection verdict and continue only after containment is
  available; do not call absence of a crash a pass.

## Kill criteria

Kill the exact candidate stack for this role on any of:

- reachable panic, abort, access violation, hang, unbounded allocation,
  integer/range overflow, parser recursion/decompression escape, or over-budget
  malformed input;
- incomplete preflight that allows the known PMTiles offset/count risks or
  GeoPackage/WKB allocation-count risk to reach the upstream parser;
- write, WAL/SHM/journal, dynamic-extension, runtime-network, public-tile,
  geocoder, OS-location, or second-renderer requirement;
- nondeterministic package bytes/semantics, silent feature loss/duplication,
  inferred CRS, missing attribution/rights, unacceptable or unidentified
  license, or Windows packaging ambiguity;
- scientific product/ledger mutation or context failure changing the
  scientific scene;
- failure of any required performance/resource limit beyond the narrow
  continue allowance.

Killing a library stack does not claim that the underlying public format is
unsafe in all implementations. Retain negative evidence and name exact
versions/commits.

## Provenance and rights

- PMTiles format: [PMTiles v3 specification](https://github.com/protomaps/PMTiles/blob/main/spec/v3/spec.md),
  specification CC0/public domain; reference implementation repository BSD-3-
  Clause. Candidate Rust crate `pmtiles` 0.24.0, tag commit
  `e28666d2faa8fb5d4997ec6e7f596cb5ba6ec36a`, `MIT OR Apache-2.0`.
- MVT: [Mapbox Vector Tile 2.1 specification](https://github.com/mapbox/vector-tile-spec/tree/master/2.1),
  specification text CC-BY-3.0-US with free product/code use stated by the
  project. Runtime decoder `mvt-reader` 2.4.0, tag commit
  `b0d05680fd87e5bc1544681a6efec8a0a74421d2`, MIT. Offline-only encoder `mvt`
  0.15.0, tag commit `b502c1f0c7304a818dad4a276d8382516bb8ce25`,
  `MIT OR Apache-2.0`.
- GeoPackage format: [OGC GeoPackage 1.4.0, OGC 12-128r19](https://docs.ogc.org/is/12-128r19/12-128r19.html),
  royalty-free OGC standard. Candidate `geopackage` 0.9.1, tag commit
  `f621219c43f3b39c38d8641e918ff2d5c7186034`, `MIT OR Apache-2.0`.
  `rusqlite` 0.40.2, tag commit
  `e88f112bef7899234a497baed5cc3c3d553deeb8`, MIT, with bundled SQLite exact
  version recorded at execution; SQLite is public domain.
- Security basis: SQLite's official
  [Defense Against The Dark Arts](https://www.sqlite.org/security.html),
  [database connection configuration](https://www.sqlite.org/c3ref/c_dbconfig_defensive.html),
  and [PRAGMA documentation](https://www.sqlite.org/pragma.html).
- Data/provider terms: only the already admitted Natural Earth v5.1.2-derived
  project package and a project-authored synthetic fixture. No OSM/provider
  payload, tile service, private location, or upstream source archive enters
  this experiment.
- Patent/FTO notes: no new patent clearance is inferred from open specifications
  or dependency licenses. Record any codec/format patent notice discovered in
  the exact graph; use gzip only in this spike and add no proprietary codec.

## Results

The preregistered package-inventory stage executed only after the registration
merge. Public implementation `8fc563e`, merged by PR #82 as main `6996b23`,
builds the exact real and registered synthetic fixtures twice per
representation, requires byte identity, reopens them through bounded candidate
paths, and publishes exact hashes/provenance/semantic receipts before timing.

Deterministic package-size/provenance gates pass for all representations. Both
standard candidates retain exact feature identities/properties and both match
all 256 synthetic query receipts. GeoPackage retains the exact real and
synthetic coordinate sequences. PMTiles/MVT retains 108,800/108,800 synthetic
tuples within 0.500001 tile unit but only 13,920/14,087 real tuples. That exact
stack therefore fails the registered real-fixture semantic invariant. Per the
frozen stop rule, no PMTiles timing was run and none may be added to this
lineage.

At that intermediate cursor, GeoPackage was permitted to continue to its
fresh-subprocess malformed-input/resource, packaging/license-inventory, and
timing gates. No candidate-wide pass or format adoption existed, and the
rights-cleared detailed-corpus need gate remained absent. The package-stage
evidence is in
`../reports/2026-08-24-gis3-package-inventory.{md,json}` and the public
`tools/gis-format-spike/evidence/package-inventory.json`.

The registered GeoPackage-only malformed-input/resource stage then executed at
public implementation `cfde1f2`, merged by PR #83 as main `3d0ee48`. Its 89
independently deterministic fresh-subprocess cases all passed under a one-child
Windows Job Object, 268,435,456-byte hard committed-memory cap, 2,000 ms wall
limit, and 1 ms resident sampler. The deterministic corpus SHA-256 is
`65ff96cc11fecef562404efb6a2e83aebf59386267eb34b8c928983f16722f40`;
the 96,638-byte public machine report SHA-256 is
`8d1340bc1f7df6051e8c241393849e0808d15a8ee31b9e11fa3b7091fe9d67c2`.

The maximum case wall time was 500,729 microseconds, maximum sampled working
set was 74,637,312 bytes, and maximum Job Object committed memory was
69,537,792 bytes. The suite exercised three dangerous WKB allocation-count
mutations, all 11 registered cancellation checkpoints, five prohibited SQLite
policy actions, lock/busy, path traversal, and a replacement that was actually
performed and ended in a typed rejection. There were no timeouts, unexpected
writes, or sidecars. Requirement coverage is 37 pass, one insufficient evidence
for application-cache/scientific-scene invariance, and one not applicable for a
tile matrix absent from the registered vector-feature role.

The isolated fault-harness graph adds exactly 16 locked packages with declared
licenses recorded in the public report; its advisory, ban, license, and source
policy gates pass. The feature and dependencies remain outside both the default
candidate graph and production workspace graph, the production lock is
unchanged, and all 11 default package outputs rebuilt byte-identically. The
exact tree also passes 10/10 default and 14/14 all-feature release tests, strict
all-feature Clippy, the minimal feature check, and a complete `cargo xtask ci`
with 1,392/1,392 nextest and 28,107 fuzz-smoke cases. Hosted run `32709285456`
executed zero steps in all 12 jobs and contributes no hosted evidence.

The GeoPackage Windows packaging/license gate then passed on the exact isolated
release graph: 128 packages, complete acceptable license/source policy, bundled
SQLite 3.53.2 compiled by the recorded MSVC 19.51.36256 executable, and a
3,393,024-byte PE whose 12 imports all resolve to Windows API-set/System32/
VCRuntime locations with no dynamic SQLite DLL. The real and synthetic
GeoPackages remain 491,520 and 8,527,872 bytes, both below the 67,108,864-byte
limit.

After a parent-runtime defect failed before packaging or candidate measurement
and wrote no report, public PR #85 added the missing Tokio timer driver and a
regression test. A new-path complete run retained 279 cold-process and 240
complete-sequence receipts: all 519 child processes passed containment and all
61,440 query observations retained exact semantics/cache receipts. Candidate
cold-first-viewport maximum was 240,970 microseconds against 250,000 and maximum
working-set increase was 12,021,760 bytes against 134,217,728, so those gates
pass.

The combined GeoPackage steady-query nearest-rank P95 was 31,627 microseconds
against 4,000 and maximum was 167,996 microseconds against 8,000. Both exceed
even the frozen 10% continuation bounds of 4,400 and 8,800 microseconds. The
failure occurs across every query order and is concentrated in the registered
synthetic/cross-tile/clamped/low-zoom slices. The real low-detail fixture's 681-
microsecond P95 cannot override the candidate-wide gate.

The 39,502,093-byte public machine report SHA-256 is
`d5bff4692693d31b321b8c6097f3f06fe11acb2c069e5752be37444ff03d451c`.
Full evidence is in
`../reports/2026-08-24-gis3-geopackage-fault-resource.{md,json}`,
`../reports/2026-08-24-gis3-geopackage-packaging-timing.{md,json}`, and the
corresponding public machine reports.

## Decision

Final disposition: kill the exact registered PMTiles-0.24.0 plus
MVT-reader-2.4.0 representation for its semantic failure, and kill the exact
GeoPackage-0.9.1/rusqlite-0.40.2/bundled-SQLite-3.53.2 representation for its
steady-query failure beyond the continuation allowance. Do not time PMTiles,
optimize or application-integrate GeoPackage, or rewrite this lineage after the
result. Retain the current bounded quantized-JSON Natural Earth package; no
detailed format is selected or adopted. A future attempt requires a separately
admitted rights-cleared detailed-context need, new registration/candidate
lineage, and ADR.
