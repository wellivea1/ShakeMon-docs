# GIS-1 bounded offline context renderer — 2026-08-22

## Verdict and scope

Engineering gate **E: pass** for the bounded GIS-1 loader/rendering milestone at
public implementation commit
`fba6036a9aae0d1a7186669eb254d9739eb9d762`, finalized by textual-equivalent
follow-up `0d09817d52f5b4753528f129ef3f146cbe40d0cb`, exact final tree
`24f563206d379fde7b8914d56dd83d944cfb49a2`. Public PRs #72/#73 are merged
through main `ef00f5e32e5c03a20e7fc997371937cf826d2dd6`.

The pass covers one exact compiled-in Natural Earth package, a cancellable
background decoder, a pure bounded renderer, a client-owned one-entry projected
cache, context below science, persistent attribution, typed failure isolation,
deterministic label layout, exact on/off regressions, and one-machine physical
integration/performance review.

This is evidence class 5 registered fault/golden evidence, class 6 component
and conformance evidence, and class 7 visual inspection on one maintainer
machine. It is not cartographic-accuracy, official-boundary, scientific,
warning-time, live-latency, supported-platform, independent-review, or
operational evidence. C1 remains `insufficient evidence`; no completion-matrix
row changes state.

The adjacent machine report has SHA-256
`fd16a297c9a53c2c80648db6b0a08cc74431a352c44722476fcbb28326801bcd`.
The fresh 528-record provenance inventory has SHA-256
`8d4ca8a8bdfb9d841bf8b324a038c7da973dd56c13a90cebaf7824aa1cd4217d`.

## Exact lineage and loader boundary

The loader admits only package SHA-256
`245164375c795425ec7e439a6377e85f44bba9a7e8deca3b7b6f422fbb2c6bc7`,
manifest `natural-earth-110m-v5.1.2-context-v1`, and semantic style
`eew.context.muted/1` whose bytes have SHA-256
`d4abec7a09b4772b4eac7b683b19efe296415eed3e4c6c06b0230b606f28baab`.
That lineage is Natural Earth Vector `v5.1.2` at immutable commit
`f1890d9f152c896d250a77557a5751a93d494776`.

`eew-console` compiles the manifest, style, and 417,285-byte package into the
binary. One named `eew-map-context-loader` worker owns admission and decode. It
publishes at most one result through a capacity-one channel and retains exactly
one decoded package. Atomic checkpoints surround policy, manifest, style,
package, and decode stages; cancellation immediately makes a late result
unreachable. Worker-start, disconnect, cancellation, and admission failures are
typed presentation states.

The loader contains no runtime file or network operation. Diagnostics retain
the exact source/style/package identity and attribution but no local path.
Tests prove exact bundled loading, cancellation before admission, explicit
late-result cancellation, style substitution refusal, and asynchronous one-
result publication.

## Pure renderer and failure behavior

`eew-viz::context` accepts only the fully decoded exact package. It performs no
I/O and cannot author or mutate a scientific product or scene. It returns a
complete context scene plus labels or a typed error; a command-budget failure
cannot leak a partial render into the scientific scene.

Default caller ceilings are 65,536 commands, 64 visible labels, and 1,024
scientific avoidance rectangles. Compiled hard ceilings are 262,144 commands,
243 labels, 4,096 avoidance rectangles, and 16,384 pixels per frame dimension.
The package is independently constrained to 859 features, 14,087 coordinate
tuples, and 243 label candidates.

Paint order is:

1. ocean/inland-water background;
2. land and lake scan-converted fills;
3. clipped coastlines;
4. class-preserving administrative boundaries;
5. collision-culled place labels;
6. every scientific layer;
7. map chrome.

International boundaries are solid. Claim/disputed boundaries are dashed,
indefinite/indeterminant boundaries are dotted, and lines of control are
dash-dot. Unknown source classes fail instead of being silently relabeled.
Muted blue-grey tokens are tested not to equal any scientific phase, rupture,
measurement, or status token.

Place candidates sort by source scale rank, minimum zoom, and immutable source
feature index. Fixed boxes reject content-edge, prior-label, station, rupture,
hypocentre, and pin collisions. The one-entry projected cache key contains the
exact package hash, display transform, frame dimensions, avoidance rectangles,
and limits; a new camera or selection atomically replaces the old view rather
than accumulating historical tiles.

Renderer failure leaves the independently built scientific scene available.
The UI exposes loading, ready, off, and unavailable states, exact source/hash,
voluntary `Made with Natural Earth.` attribution, display-only authority, and
no-network status through visible text and AccessKit.

## Exact regressions

The broad 480×320 review extent is 25–55° N and 135–95° W. The exact
context-off PPM is 460,815 bytes, SHA-256
`53eb566e330e56d1ffbe0b5e705a6443a576f6d2f8d51170cc882f97ff590497`,
with FNV-1a64 frame digest `c049d8e8436d0895`.

The exact context-on render has:

- 528 commands and 12 visible geometry parts;
- effective zoom 3.909;
- six eligible place candidates and four retained labels;
- label-layout SHA-256
  `a90a7ea779264179fbc04341851e04ce2cbfc1432685bf3801ef51280bebbeb1`;
- 460,815-byte PPM SHA-256
  `8936c1f695fabcc373e898f0cec5f651e9f7f5a0cc86811e92893cb55d00068f`;
- FNV-1a64 frame digest `a9dea9965e423f36`.

The pixel reference intentionally covers geometry; label layout is separately
hash-bound because `eew-viz` does not own the window font rasterizer. All six
pre-existing scientific/no-basemap golden tests remain byte-exact. This avoids
silently replacing the fallback with a new image.

## Representative release measurement

The prior `--frame-report` harness began at the empty T+0 canvas. This milestone
corrects it to issue one backend-owned seek and wait for the bundled replay-end
field with context ready before spending its 60-frame warmup or recording CPU
samples. The JSON names the representative state, preventing a future empty-
canvas number from being presented as populated-map evidence.

One release run on this Windows x86_64 host at 1280×800 measured 240 frames:

| Budget | Measured | Verdict |
| --- | ---: | --- |
| Frame CPU ≤ 8 ms | p50 4.52 ms; p95 5.49 ms; max 6.18 ms | pass |
| Cold start < 1.5 s | 420 ms | pass |
| Console working set < 400 MB | 357,376,000 bytes, about 341 MiB | pass |
| Daemon working set | 11,780,096 bytes | observed, no separate budget |

These are component measurements on one developer machine, not a hardware-
population benchmark, input-to-photon measurement, or live product-latency
claim.

## Physical display and accessibility

A real Windows console at the specified 1440×900 inner size was checked at T+0
and T+40. The package loaded without blocking the UI. At replay end the context
plane was active beneath the scalar field, P/S fronts, uncertainty, rupture,
stations, graticule, and map chrome. Turning context off left the scientific
frame visible and changed the camera text to `no basemap` without altering the
science.

The first pass found a long low-contrast attribution line over the hot field
and a duplicated hidden-layer message when context was off. The final pass
confirmed a compact canvas-backed attribution strip and exactly one off-state
line. The layer control, source/version/hash/attribution status, display-only
scope, no-network statement, and non-colour boundary legend were all present in
the accessibility tree. A subsequent exact-tree audit found that retained label
placements were counted but not named. Follow-up `0d09817` now lists every
retained place name in deterministic render order as a placement beneath
science and explicitly reports when the view contains no deterministic label
placements. The replay-end physical recheck confirmed that explicit zero-label
state.

The exact broad reference was visually inspected for ocean, land, coastline,
and boundary geometry. The bundled Ridgecrest replay extent retained zero
place labels, so actual place-label glyphs were not physically observed in the
real console. Their selection/collision geometry is deterministic and exact,
but real-window glyph/overlap acceptance remains explicitly `insufficient
evidence` for the next GIS-1 interaction/acceptance milestone.

No independent assistive-technology, supported-platform, cartographic, device,
or representative-user review occurred.

## Complete local and hosted gates

One uninterrupted `cargo xtask ci` at exact final tested commit `0d09817` passed
on Windows x64/MSVC with Rust 1.97.0:

- 1,330/1,330 nextest cases, zero failed or skipped;
- 175 `eew-viz` unit tests, two context golden tests, six existing scientific
  golden tests, and 91 console tests within that aggregate;
- formatting, all-feature workspace/fuzz checks, and strict Clippy;
- one compile-fail doctest and warning-free Rustdoc;
- both dependency advisory/license/source policy graphs;
- the 22-case EarthScope libmseed differential verifier;
- exact bundled-context verification;
- fuzz-smoke schema 8 with nine targets, 125 reviewed files, and 28,107 cases,
  including 1,086 context-package cases;
- typos, actionlint, and Taplo.

Hosted implementation run `32608392939` and final-head run `32609422360` each
rejected all 12 jobs before any step executed. GitHub's annotation says recent
account payments failed or the Actions spending limit must be increased. They
contribute no Linux, macOS, additional-Windows, sanitizer, coverage, or
independent evidence. Under ADR-0045 and the user's instruction not to wait for
that external billing change, both merges used complete exact-tree local gates
and record the hosted gap rather than calling either run a code failure or a
pass.

## Rights, privacy, and claim limits

The fresh provenance inventory contains 15 workspace components, 504 locked
Cargo packages, 18 curated records, and six internal references: 528 records
total. Dependency edges changed only among existing workspace crates; there is
no new third-party dependency. The Natural Earth record now states the exact
renderer profile and its limitations instead of the obsolete claim that no
renderer exists.

Natural Earth describes the source as public domain; the project continues to
retain its suggested citation voluntarily. No upstream GeoJSON, provider data,
waveform value, private object name/path, user location, credential, or signing
material entered the change. The already reviewed publication exception needed
no expansion: only code/tests and a compact external-data-aware hash manifest
were added beside the previously admitted derived package.

The context is schematic display aid only. It does not establish an official
shoreline or boundary, distance, station observation, source, event, magnitude,
ground motion, arrival, alert decision, warning time, live latency, or
protective-action capability.

## Next bounded action

Continue GIS-1 interaction and acceptance: wire bounded keyboard and pointer
pan/zoom/fit/follow suspension into the retained client camera, prove
deterministic cache invalidation and unchanged science, and physically review
visible place-label glyphs. Do not add a new CRS, network source, tile cache,
geocoder, monitored site, or scientific authority in that interaction slice.
