# GIS-1 interaction and console UI integration — 2026-08-23

## Verdict and scope

Engineering gate **E: pass** for the bounded GIS-1 interaction/acceptance and
console-legibility integration at public implementation commit
`01b39d9fb709b13e511128ea58c9e67af4175a3f`, exact tree
`66d229502352a359cda7d48ba7f4c31eecbd6911`, merged by PR #78 as public main
`980f4308bc37b351124466fcf5e9296f303444b9`.

The pass covers presentation-only camera input, visible map controls, follow
suspension/restoration, deterministic one-entry context-cache replacement,
physical exact-package place-label glyph review, a slimmer/collapsible console,
field legibility and scene-order corrections, deterministic scientific/context
goldens, and complete local validation.

This is evidence class 5 registered synthetic/golden evidence, class 6
component and conformance evidence, and class 7 physical visual/accessibility
inspection on one maintainer Windows machine. It is not scientific,
cartographic-accuracy, official-boundary, latency, warning-time, supported-
platform, independent-review, or operational evidence. Scientific gate C1
remains `insufficient evidence`; no completion-matrix row changes state.

## Exact public lineage

PR #78 integrated the following review heads in dependency order:

| PR | Head | Integration merge | Scope |
| --- | --- | --- | --- |
| #74 | `1950d24` | `823b92a` | bounded camera interaction |
| #75 | `75ba66a` | `17089df` | external-reference/system-product claim consistency |
| #76 | `84282bd` | `d9e6c29` | explicit unplaceable station products |
| #77 | `d339ea6` | `62ec0fd` | compact application-bar alignment |
| #78 | `01b39d9` | `980f430` | integration, map legibility, and UI polish |

GitHub marks PRs #74–#78 merged, and every listed head is an ancestor of public
main `980f430`.

No product, protocol, journal, capture, provider, scientific, signing,
credential, dependency, context-source, package, tile, geocoder, CRS-database,
or user-location boundary changed.

## Current intensity/ground-motion rendering path

The production map is already live scene geometry rather than a baked raster or
SVG:

1. the backend publishes a typed `GroundMotionGrid` with regular-grid identity,
   values, quality, support, and age;
2. `eew-viz::fields::push_ground_motion_grid` projects every reportable cell to
   an ordered `FilledRect` command, then adds typed support, extrapolation, and
   stale overlays;
3. `eew-console::scene` composes context, graticule, field, uncertainty,
   rupture, fronts, stations, selection, and chrome without changing a product;
4. `eew-console::paint::paint_scene` sends those commands to the native
   egui/wgpu painter every frame;
5. `eew-viz::raster::rasterize` is the deterministic offscreen reference path
   for tests and goldens, not the production map authority.

The field uses 80% alpha so admitted cartographic context remains legible.
Adjacent cells share exact half-open edges; the native painter and reference
rasterizer therefore give every pixel center one translucent owner and do not
manufacture a dark lattice.

Rectangular cells preserve the topology the published product declares. A
hexagonal UI is appropriate only for a separately versioned product geometry
that declares stable hex identity, polygons, adjacency, resolution, CRS,
aggregation/resampling method, and provenance. That product can be drawn live
through polygon commands in the same scene pipeline. Cosmetic rectangular-to-
hex conversion is rejected because it would imply an unversioned scientific
aggregation and different spatial support.

## Interaction and UI integration

The keymap declares Ctrl+arrow pan, plus/minus zoom, and F fit/follow-all. The
pointer path supports bounded drag pan, wheel zoom about the pointer, and
double-click fit. The visible north/zoom/fit stack dispatches the same actions.
Map furniture consumes its own pointer region, so using a control cannot also
pin, drag, or zoom the scientific canvas beneath it.

Manual pan or zoom records ordered client-local interaction and suspends follow.
Fit restores all-products follow. Camera changes replace the single projected
context-cache entry; they do not send a backend command, revise a product, or
write the journal. Tests cover ordering, finite/clamped input, follow state,
resize, input exclusion, and unchanged scientific state.

The reference-design review also produced:

- a 40-logical-pixel two-line application bar with bounded metric columns;
- a complete Layers/Legend/Inspector column that collapses to a named 36 px
  restore rail and returns width to the map;
- grouped Run State, Input, Science Pipeline, Event Hypotheses, Geographic
  Products, and Dominant Surface cards;
- an always-visible compact dominant-product/fixed-domain scale key;
- a monotonic cool-to-hot palette whose representative upper-domain values
  remain at least 15 ΔE apart under the registered test;
- 14/13 px qualification hatches at 18/20% opacity;
- a subdued graticule below the translucent field;
- exact shared cell edges with no false seam;
- a deterministic review-output path for waveform detection, pick, withdrawal,
  uncertainty, and trace glyphs.

These are display and interaction changes only. No accuracy, warning-time, or
scientific-resolution improvement is inferred.

## Exact regressions

Nine 320×200 binary PPM scientific frames are bound by manifest SHA-256
`0df742c6fa01101468c3240eb45ae32d033d33951215c8e89805a6127a771441`.
The test recomputes every declared file's byte count and SHA-256 before the
existing exact-digest and perceptual comparisons, so a refreshed bitmap cannot
silently drift from its inventory.

The 480×320 context manifest has SHA-256
`78b5caa8eb81541bfd04429a209a13da22c4eb00a11b84acd12e6e64a673d222`.
The context-off reference remains FNV-1a64 `c049d8e8436d0895` and SHA-256
`53eb566e330e56d1ffbe0b5e705a6443a576f6d2f8d51170cc882f97ff590497`.
The reviewed context-on reference is FNV-1a64 `bd42117a0d79396a` and SHA-256
`fbd5a879ba82cad1b63c29afeb4b6e565e66cebe5f074c3015b4f39dea4f8323`,
with 528 commands, 12 visible geometry parts, four retained labels, and the
unchanged separately bound label-layout SHA-256
`a90a7ea779264179fbc04341851e04ce2cbfc1432685bf3801ef51280bebbeb1`.

The deterministic waveform-marker review digest is
`15528547110244159359`. Its physical output distinguishes the cyan detection
triangle, violet pick diamond, grey marker, red withdrawal cross, uncertainty
washes, and white trace.

## Physical display and accessibility

A real Windows console was reviewed at approximately 1442×924. The final pass
physically exercised zoom from 1.00× to 1.25×, confirmed manual/follow-off
state, restored 1.00× and Follow All with Fit, collapsed the full right column
to its restore rail, restored it, and kept the map and fixed-domain key legible.
Context-off retained scientific comprehension.

The dedicated `--context-glyph-review` window uses the exact compiled-in,
admitted Natural Earth package over western North America. Vancouver, San
Francisco, Los Angeles, Denver, and Monterrey were visible with the bundled
monospace face. This closes the prior zero-visible-label physical gap without
claiming label completeness, cartographic accuracy, or official naming.

Named accessibility coverage includes map furniture, collapse/restore, the
bounded application metrics, current camera/follow state, context identity, and
the station products that cannot be geographically placed. No independent
assistive-technology, supported-platform, device, or representative-user review
occurred.

## Complete local and hosted gates

One uninterrupted `cargo xtask ci` on the exact tree later committed as
`01b39d9` passed on `x86_64-pc-windows-msvc` with Rust 1.97.0:

- 1,358/1,358 nextest cases, zero failed;
- one compile-fail doctest;
- formatting, all-feature workspace/fuzz checks, and strict Clippy;
- warning-free Rustdoc;
- both dependency advisory/license/source policy graphs;
- the 22-case EarthScope libmseed differential verifier;
- exact bundled-context verification;
- fuzz-smoke schema 8 with nine targets, 125 reviewed files, and 28,107 cases;
- typos, actionlint, and Taplo.

Focused pre-gate checks also passed 187 `eew-viz` unit tests, 106 console tests,
two context-golden tests, and seven map-golden tests. The physical review is not
counted as an automated test.

GitHub Actions run `32687124980` rejected all 12 configured jobs before any
step executed. The annotation states that recent account payments failed or the
Actions spending limit must be increased. The run contributes no hosted Linux,
macOS, additional-Windows, sanitizer, coverage, or independent evidence and is
not represented as either a code failure or a pass. Merge followed ADR-0045 and
the user's instruction to use the complete local gate rather than wait for the
billing change.

No new representative release-performance measurement was run in this phase;
the earlier one-host context measurement remains historical and is not silently
reused as a new verdict.

## Rights, privacy, publication, and next action

The exact Natural Earth package, source/version/hash, public-domain disposition,
voluntary attribution, limitations, and no-network behavior are unchanged. No
upstream GeoJSON, new external dataset, provider payload, waveform value,
private object/path, user location, credential, signing material, or new
publication-policy exception entered this work.

GIS-1 interaction and acceptance are complete. The next bounded package is
GIS-2: define monitored-site and location-privacy contracts, then add a bounded
backend site registry and language-neutral commands. Transient inspection must
remain distinct from explicit save, exact locations must be redacted from
default diagnostics, and unavailable site impact must remain explicit until
authoritative source/arrival/shaking products exist.
