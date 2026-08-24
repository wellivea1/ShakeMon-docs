# H1 map legibility and control density — 2026-08-24

## Verdict and scope

Engineering gate **E: pass** for the bounded H1 map-legibility and control-
density revision at public implementation commit
`24a6b39573f9b3076173fc21ae513b161f05adf6`, exact tree
`ce4cf799c71756a34e8e38c82bb63eff0b60c5be`, merged by public PR #88 as
main `32f39ebec1e0cd6579e523dea3a684fbc169072a`.

The pass covers the existing live regular-grid field renderer, readable native
cell boundaries, scalar-ramp separation, scientific/context paint priority, a
34-point application bar, a labelled right-column restore tab, default-
collapsed supporting controls, deterministic goldens, the registered one-host
frame budget, exact accessibility names, and one-machine physical review.

This is evidence class 5 registered synthetic/golden evidence, class 6
component/conformance and one-host performance evidence, and class 7 visual and
accessibility inspection on one maintainer Windows machine. It is not an
intensity-product, ground-motion-model, scientific-resolution, cartographic-
accuracy, latency, warning-time, supported-platform, independent-review, or
operational result. Scientific gate C1 remains `insufficient evidence`; no
software-completion row changes state.

## What the map currently generates and renders

The production client does not download or display a baked intensity image.
The currently reachable demonstration path is:

1. `eew-backend` constructs the deterministic bundled `30 × 30` regular
   EPSG:4326 grid and fills a typed `GroundMotionGrid` with PGA values in
   `cm/s²` from the project-authored, uncalibrated
   `synthetic_reference_attenuation_v1` relation. Missing, extrapolated, stale,
   and support states remain separate fields. This is a synthetic source-
   prediction fixture, not an authoritative regional ground-motion product.
2. The versioned product envelope reaches `eew-console::projection`, which
   strictly decodes `GroundMotionGrid` and retains its declared `Grid` geometry.
   `EnvelopeKind::IntensityGrid` is recognized as a ledger kind but currently
   has no typed decode or map view.
3. `eew-viz::fields::push_ground_motion_grid` projects each reportable regular-
   grid cell to a live `FilledRect` scene command. It adds typed age,
   extrapolation, support, and now scale-dependent topology-boundary commands.
   The fixed PGA display domain remains 0.1–1000 cm/s² on a logarithmic scale;
   no frame auto-scaling or scientific interpolation was added.
4. `eew-console::scene::build_layers` separates the graticule/field surface
   from rupture, arrival, station, site, pin, and scale marks. The native paint
   order is admitted land/water, scientific surface, admitted coastline/
   administrative linework and labels, then higher-priority scientific marks.
   Strict exact-style filtering prevents an unknown future context primitive
   from silently entering the above-field pass.
5. egui's native painter tessellates these typed commands for the WGPU-backed
   window every frame. The P6 software rasterizer is only the deterministic
   offscreen reference for tests and goldens; it is not the production map.

The field is therefore already live, vector-like map geometry rather than a
bitmap or SVG file. Future density optimization should retain the same product-
topology contract while batching cells into a bounded GPU mesh or polygon
layer; it should not replace the product with a pre-rendered image.

## Field fidelity and topology

The implementation increases field alpha from 0.80 to 0.90 and redistributes
the fixed monotonic cool-to-hot ramp anchors so the occupied synthetic replay
range visibly progresses through blue/teal, green, amber, and orange. The
fixed physical domains, clamp behavior, missing-cell omission, uncertainty and
qualification meanings, and monotonic-lightness invariant are unchanged.

Actual regular-grid boundaries are now visible at one logical pixel when the
minimum projected cell dimension is at least 12 logical pixels. They withdraw
below that threshold to avoid screen-door clutter. Only reportable cells
contribute edges; missing or unsupported cells remain unpainted. Shared
horizontal and vertical edges are coalesced into maximal runs: a complete
`4 × 4` grid emits 10 lines rather than 16 closed cell paths, and a complete
`30 × 30` grid emits 62 rather than roughly 900. Declared gaps split only the
runs that actually meet them.

The square boundaries are intentional because the product declares a regular
rectangular grid. A hexagonal display would be valid only for a separately
versioned product that declares stable hex identities, polygons, adjacency,
resolution, CRS, aggregation/resampling method, and provenance. Cosmetic
square-to-hex conversion is prohibited: it would change the implied spatial
support without an upstream scientific product. The live scene can accept
polygon/mesh geometry when such a product exists.

## Chrome and interaction result

The application bar is 34 logical points rather than 40. Its three standing
metrics use 72-point bounded columns and control gaps, retaining the two-line
identity/value layout while returning height to the map.

Layers, Legend, Sites, and Inspector now start collapsed. A persistent
76-point edge rail contains the visible `< Layers` restore tab; the expanded
state exposes `Hide >`. Their exact accessible names remain `Show layers and
inspector` and `Collapse layers and inspector`, and the existing keyboard
action reaches the same client-local visibility state. No product, backend,
journal, site, or camera state is changed by collapse/restore.

## Rejected and accepted frame measurements

The first cell-boundary implementation emitted a closed polyline for every
cell. Its release replay-end/context-on run at 1280×800 measured frame CPU p50
5.6928 ms, p95 6.8821 ms, and maximum 8.0147 ms, with 378.474 ms cold start.
The maximum exceeded the existing 8 ms frame budget, so that implementation was
rejected and not committed.

After shared-edge coalescing, the exact committed tree's 240 measured frames,
following 60 discarded warm-up frames, reported:

```text
frame CPU p50:                 4.67410683631897 ms
frame CPU p95:                 5.508095026016235 ms
frame CPU maximum:             6.633399985730648 ms
cold start to first frame:     356.1045 ms
viewport/state:                1280×800, bundled replay end, context on
```

The final result passes the 8 ms frame and 1.5 s cold-start component budgets.
This is one Windows-host CPU-frame observation, not a general GPU, device,
input-to-photon, or live-product-rate claim.

## Deterministic, physical, and accessibility review

Nine 320×200 binary PPM frames remain exact-SHA-256 inventoried. Eight frames
changed for the deliberate ramp, alpha, and boundary revision; the fronts-only
frame remained byte-identical. The 2,305-byte manifest SHA-256 is
`1b27e96289227d08a32017ad9403b1054b63d14d5a319f496dd8e0316e29396b`.
Exact digest equality remains mandatory in addition to the perceptual limits.

The real native console was reviewed at 1440×900 at T+0 and replay end T+40.
The final frame retained a distinct blue/teal exterior, green/amber centre,
intentional square support boundaries, qualification hatches, phase fronts,
rupture, stations, context linework, and the scale key. The top bar was visibly
slimmer. The right column was physically opened and collapsed; the access tree
reported the exact restore/collapse names and the layer content when open.

The review used the user-supplied reference designs as visual direction:
map-dominant composition, quiet chrome, collapsible supporting controls, crisp
field boundaries, and subdued context. No reference image or third-party
design asset was copied into either repository. The admitted Natural Earth
1:110m package still provides little inland detail at the bundled Ridgecrest
extent; this revision improves layer order and field readability but does not
invent roads, local labels, or a detailed basemap.

## Complete local and hosted gates

On the exact public tree, focused checks passed:

- 191 `eew-viz` library tests;
- 122 `eew-console` tests;
- seven console golden-frame tests;
- strict targeted Clippy;
- fixed-domain, ramp-monotonicity, adjacent-MMI separation, and phase/ramp
  separation invariants.

One uninterrupted final `cargo xtask ci` passed on
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,397/1,397 nextest cases and the compile-fail doctest;
- formatting, all-feature workspace/fuzz checks, strict Clippy, and warning-
  free Rustdoc;
- root and fuzz dependency advisory/license/source policy;
- the 22-case EarthScope libmseed differential verifier and exact bundled-
  context verification;
- fuzz-smoke schema 8 with 28,107 deterministic cases;
- typos, actionlint, and Taplo formatting.

An earlier aggregate attempt reached the fuzz dependency-policy stage after the
root policy passed, then the RustSec advisory-database fetch was reset by the
network. The standalone fuzz `cargo deny` rerun passed after the database
refresh, and the complete uninterrupted aggregate command was then rerun and
passed. The transient fetch is not represented as a code failure or omitted.

PR run `32724738935` and main run `32724909588` each completed all 12 configured
jobs with zero steps. GitHub's annotation states that recent account payments
failed or the Actions spending limit must be increased. They provide no hosted
Linux, macOS, additional-Windows, sanitizer, coverage, or independent evidence.
Merge followed ADR-0045 and the user's instruction not to wait on billing.

## Rights, privacy, claims, and next action

No provider access, waveform value, user location, product/protocol/schema,
scientific model, context package, external dataset, runtime network, CRS,
tile, geocoder, credential, signing, dependency, or publication-policy boundary
changed. The existing Natural Earth identity, rights, attribution, exact
package, and limitations remain unchanged.

This closes the bounded H1 legibility/control-density revision, not H1
representative-user review. The next executable scientific action remains a
separately registered broader natural-corpus lineage before inspecting new
private evidence; the closed EXP-0005 thresholds and protected outcome must not
be reopened. Any future detailed-context candidate likewise requires a new need
registration and ADR rather than revival of either killed EXP-0006 stack.
