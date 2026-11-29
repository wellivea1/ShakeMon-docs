# Native console presentation contract

## 1. Purpose and authority

The native desktop uses the same backend state in three starting layouts. The first delivery target is **Map + alert**. The published design language owns layout, palette, typography, placement and station symbols. This contract owns the behavior to verify when implementing those designs. Scientific meaning belongs to planning/12, geography and site privacy to planning/16, and service integration to planning/15. [Desktop design language](../../guide/design-language.md) · [Operator parity](../../guide/operator-parity.md) · [Stack decision](../decisions/0032-rust-native-visualization-stack.md)

## 2. Design principles

Show what the service knows, when it knew it, and where the estimate applies. Make missing data, degraded inputs and terminal revisions legible in text. Context, input and model failure must be distinguishable. The user chooses when to open more information. UI preferences have no scientific or delivery authority.

## 3. Layout architecture

### 3.1 Regions

| Starting layout | Persistent surface | Deliberate actions |
| --- | --- | --- |
| Map + alert | Geography and one lower-left card. Include the operating mode, local alert state and Details in the card. | Inspect the service, read or acknowledge a local presentation, try a labelled display example, or disclose stations, shaking layers and workspaces. An alert can update in place. |
| Station explorer | Station array with a shared sample window and per-channel units and scales. The compact layout gives space to traces. | Select an instrument or component, inspect gaps, open its original channel or load a permitted recording. |
| Network monitor | Analysis map with linked station traces, beside a wide map or below a narrower one. Show observations if that is all the service publishes. | Open an original field from Events, inspect a site or station, or trace a product to its parent and revision. |

The first-run sheet reserves space for the actual card. The personal shortcut saves a quiet home in one action. The other presets can choose any workspace as home. Closing setup discards a draft. Temporary visits do not change the saved home. The watch view has no persistent rail, separate disclaimer strip, transport or trace dock. Expanded workspaces provide a direct return to the watch map. [First launch](../../guide/design-language.md#first-launch-and-startup-layout) · [Setup implementation](../../apps/eew-console/src/setup.rs)

## 4. Typography and numeric formatting

Use the bundled Inter and JetBrains Mono faces and native vector marks. Show units beside values, full channel identity on inspection, and the correct time basis for every clock. Render an unavailable quantity with its reason. A producer's monotonic expiry or a conditional P/S reference cannot supply a personal countdown. Keep focused controls and long identifiers usable at larger text scales. [Formatting](../../crates/eew-viz/src/format.rs) · [Design controls](../../guide/design-language.md#controls-and-typography)

## 5. Color system

### 5.1 Neutrals

Use the native day and night palettes for window surfaces, legible text, selection and keyboard focus. The shared renderer's base tokens also serve deterministic scene tests. The desktop maps those tokens to its active theme. [Running palettes](../../guide/design-language.md#palette-in-the-running-client) · [Native theme](../../apps/eew-console/src/theme.rs)

### 5.2 Semantic status

Pair each status color with its state word or symbol. Connection health, alert severity, intensity class and station sample coverage have different meanings. In the watch card identify the experimental mode even when fullscreen. Preserve the scientific geometry and scale when switching theme.

### 5.3 Map hue budget (data plane)

Each hue has exactly one meaning on the map:

| Hue | Hex | Meaning | Nothing else may use it on the map |
| --- | --- | --- | --- |
| Cyan | `#41C6F2` | P phase (front, band, labels) | ✔ |
| Violet | `#B287FF` | S phase | ✔ |
| Red | `#F0454F` | rupture (fault patches) | ✔ |
| White | `#FFFFFF` | hypocenter marker; pin brackets | ✔ |
| Cool-to-hot ramp | §5.4 | field magnitude only | ✔ |

**The ramp is in the budget.** The budget originally listed only the four mark
hues, and the ramp was treated as a separate plane. It is not: it covers most
of the map, and a mark the same color as the surface beneath it identifies
nothing. Tests sample the complete current ramp and every stepped MMI class
against all four mark hues; a palette edit cannot rely on anchor-only review.

Two floors, because two classes of mark are at stake:

- **Stroked marks** (fronts, marker, pin) must clear the ramp *and* the
  stepped MMI classes by **≥ 25 ΔE**. A stroke is 2 px wide and its identity
  *is* its color.
- **Cased area marks** (rupture patches) must clear by **≥ 10 ΔE**. Such a
  mark carries a dark boundary on every side and is placed by geometry the
  ramp never produces, so geometry carries its identity and color need only
  avoid being the same.

Enforced by `tokens::tests::budgeted_hues_clear_the_field_ramp` and
`…_clear_the_intensity_classes`.

**S was amber, and that was a defect.** `#FFB454` measured **3.05 ΔE** from
the former ramp at t = 0.88 — below any noticeable difference. An S front
crossing a strongly shaken region kept its dash but ceased to be identifiable
as a color, and the casing was the only thing keeping it visible at all. Violet
replaces it. The current cool-to-hot ramp and every intensity class are checked
against violet at sampled points, so future anchor edits cannot silently
recreate the collision. Violet also sits on the blue-violet axis, which
protanopia and deuteranopia preserve.

Red for rupture is held to the cased-area floor rather than the stroked-mark
floor. This is a deliberate, stated position: a rupture patch's fill can
approach the field color beneath it, and its legibility rests on its casing and
on being small squares on a fault trace rather than on hue.

The chrome `warn` amber and the map hues are different tokens on different
planes; the rule that keeps them unambiguous is planar: semantic colors never
paint the map, phase colors never appear in chrome.

**Casing invariant.** Every phase-front stroke is drawn in two passes: a 4 px
`canvas` under-stroke beneath a 2 px hue stroke. This guarantees local edge
contrast against *any* field color beneath. Front legibility must never depend
on what the field happens to be.

**Casing is drawn per layer, not per mark.** All casings for a layer are
emitted before any of that layer's colored strokes. Interleaving them —
casing, stroke, casing, stroke — lets one mark's 4 px under-stroke overdraw its
neighbour's 2 px color wherever the two meet, and marching-squares segments
meet at every cell edge. That defect made the *solid* P front render broken,
which silently removed the solid-versus-dashed discriminator §6.1 depends on;
it also made rupture patches on a dipping fault erase each other so that no
rupture appeared painted at all in the first second. Both are guarded by tests
that assert the block order and by raster measurements of run length.

### 5.4 Field magnitude ramp (continuous, physical measures)

Perceptually ordered, monotonic in L*, dark-native (low end sits just above
`canvas`, high end is the brightest thing on the map — on a dark instrument,
**brightness is intensity**). The cool-to-hot progression retains blue and
teal through the lower half of the fixed domain before moving through green,
amber, orange, and pale yellow. This separates the range occupied by the frozen
reference replay without changing the domain or auto-scaling a frame. Linear
interpolation in sRGB between anchors:

| t | Hex |
| --- | --- |
| 0.00 | `#071B38` |
| 0.20 | `#0E3F6E` |
| 0.40 | `#125276` |
| 0.60 | `#126A84` |
| 0.70 | `#19836F` |
| 0.78 | `#3F9760` |
| 0.84 | `#8AA34F` |
| 0.90 | `#C9A441` |
| 0.96 | `#EF9C3D` |
| 1.00 | `#FFE9B0` |

Monotonic-L* is an enforced property: a unit test asserts strictly increasing
L* across 32 samples with tolerance −0.5 (§14).

**Fixed display domains — never auto-scaled.** Auto-scaling per frame (as the
browser prototype did) destroys comparability across time and events and is
prohibited:

| Measure | Domain | Mapping |
| --- | --- | --- |
| PGA | 0.1 – 1000 cm/s² | `t = (log10 v − log10 0.1) / 4` |
| PGV | 0.01 – 100 cm/s | `t = (log10 v − log10 0.01) / 4` |
| σln (uncertainty view) | 0 – 1.2 | linear, grayscale `canvas→text-primary` |

Values below the domain clamp to t=0 and above to t=1; clamping is flagged in
the legend (`▲ 3 cells above scale`).

### 5.5 MMI (discrete, ordinal)

MMI is ordinal, so it renders **stepped**, never smoothly interpolated. Ten
classes sampled from the same cool-to-hot family so physical and intensity
surfaces feel like one instrument:

| MMI | Console hex | | MMI | Console hex |
| --- | --- | --- | --- | --- |
| I | `#071B38` | | VI | `#3F9760` |
| II | `#0E3F6E` | | VII | `#8AA34F` |
| III | `#125276` | | VIII | `#C9A441` |
| IV | `#126A84` | | IX | `#EF9C3D` |
| V | `#19836F` | | X+ | `#FFE9B0` |

Reports on white paper instead use the ShakeMap-conventional palette (§12)
for community familiarity; the two are never mixed on one surface.

### 5.6 Overlays: honesty encodings

| State | Encoding |
| --- | --- |
| Missing / unsupported cell | **unpainted**. Geographic context remains visible. Only a reportable neighbor may contribute a shared native edge |
| Extrapolated | painted + hatch H1: 45° lines, 1 px, **14 px** pitch, `canvas` @ **18%** |
| Stale (age > threshold) | chroma **−55%** + hatch H2: 135° lines, 1 px, **13 px** pitch, `canvas` @ **20%** |
| Aging (mid threshold) | chroma **−30%**, no hatch |
| Zero support (layer on) | 45% `canvas` veil |
| Above/below scale | clamped + legend flag |

Age thresholds (defaults, configurable): fresh < 3 s · aging 3–10 s · stale
> 10 s. Distinct hatch angles keep combinations (stale **and** extrapolated)
readable.

Hatching must leave the field readable in areas with both age and extrapolation qualifications. On a published grid, the fill and optional boundaries belong to each native cell. Missing cells expose the geographic background. Point observations retain their reported positions. Rendering a broader basemap does not extend scientific support.

**Rendering model and topology.** A published `GroundMotionGrid` cell is
projected into an ordered live `eew-viz` scene as a filled rectangle plus any
qualification overlays. The native egui/wgpu painter tessellates those typed
commands every frame; no baked map bitmap or SVG is the production authority.
The separate P6 rasterizer exists for deterministic goldens and comparisons.
Adjacent cells share an exact half-open edge so translucent neighbours have one
owner and cannot manufacture dark seams.

Rectangles are not a stylistic choice: they preserve the regular grid topology
the product publishes. At readable scale, one-pixel boundaries expose those
actual cells; shared edges are coalesced into runs and the boundaries withdraw
when the smaller projected cell dimension falls below 12 logical pixels. A
hexagonal display is valid only for a separately versioned product whose
contract declares stable hex identities, boundaries, adjacency, aggregation/
resampling method, CRS, resolution, and provenance. The renderer may then emit
live polygon or mesh commands through the same scene pipeline. It must not
cosmetically turn a rectangular scientific grid into hexagons.

## 6. Map rendering specification

### 6.1 Wavefronts

Use the producing source revision's original arrival field, validity and clock. In a replay with usable time, evaluate the P and S isochrones and the published uncertainty or sensitivity bounds in that field. The cased P line is solid cyan and the S line is dashed violet. Repaint may interpolate a qualified display clock. A stale or absent time basis withholds time-dependent fronts. In live shadow, label conditional arrival references and respect revision and lease boundaries. [Native contours](../../crates/eew-viz/src/contours.rs) · [Scientific visualization contract](12-live-wavefront-intensity-visualization-contract.md)

### 6.2 Rupture and source

Draw the geometry that the selected product supplies. Distinguish a modelled source, rupture, external catalogue origin and station observation by geometry and label. When a source is superseded or withdrawn, update the corresponding field, selection, legend and inspector. Check unrelated observations against their own validity.

### 6.3 Stations

Draw instrument locations as triangles. Fill, half-fill, a bar and an outline identify the supported coverage states at the selected time. The separate clock marks receipt freshness and brackets show selection. Keep any motion observation's measure, units and quality attached to its own mark or record. Hover previews and linked traces must preserve original components and gaps. Absent or conflicting station positions cannot acquire a convenient point on the map. [Symbol key](../../guide/design-language.md#symbols-and-station-inspection) · [Station implementation](../../apps/eew-console/src/station_array.rs)

### 6.4 Map chrome

Use the same geographic transform for fields, station positions, roads and labels. Fit supported geometry with a consistent regional scale. Dragging or zooming the camera changes the view alone. Offline terrain and labels remain visible outside a field. On the analysis map provide the relevant field scale, map scale and optional layer controls. On the quiet map keep these secondary controls behind Details. [GIS owner](16-gis-mapping-location-awareness-integration-plan.md) · [Camera](../../crates/eew-viz/src/camera.rs)

## 7. Timeline and transport

In an expanded replay workspace, the service owns play, pause, step, seek and reset. Use original product availability for the displayed state. A stale running clock becomes last-observed. A live-shadow station's sample window and receipt status are separate. Replay controls belong to replay mode. [Replay guide](../../guide/historical-replay.md#playback-and-seeking)

## 8. Panels

### 8.1 Status

The personal card and its Details carry connection, source and local output. Deeper health and processing diagnostics live under Connection and alerts. Show which station, clock or route failed.

### 8.2 Inspector

The optional inspector retains field identity, original cell, model, units, data age, support and revision. Expose other fields and private-site references separately. Preserve a held selection as unavailable if its product is withdrawn. A cell from another field cannot silently replace it. Keep original identities and long qualification text reachable in a compact window.

### 8.3 Commands

Expanded workspaces have a workspace chooser, Map + alert return command and Tools. Inspectors, layers, trace docks and the transport have their own areas. Their placements follow the current design language.

### 8.4 Decision card

With a coherent service state, the quiet card can show **No active alert**. The milestone requires a distinct state when the service cannot evaluate a site. Today a connected run with no applicable policy can reach the quiet headline. Disconnected, ambiguous-owner and faulted-owner paths already show unavailable status. The card identifies recorded decisions and local previews. Preserve the producing authority, identity, revision, cancellation and expiry. A stale waveform, acknowledgement or display test cannot create a new issue. The user can remain in Map + alert through the entire lifecycle. [Current watch states and remaining parity work](../../guide/operator-parity.md#where-each-starting-layout-stands)

### 8.5 Source and delivery status

The card and expanded chrome identify the experimental source. Setup reports in-app output. Reserve site-specific shaking and arrival information for a compatible original assessment, with its uncertainty and validity visible. A locally rendered example or an authenticated test receiver provides evidence only at its own boundary.

### 8.6 Detection and phase-pick waveform markers

Station-product markers are overlays on existing waveform lanes, not event or
source marks. Placement follows these non-negotiable rules:

- a schema-2 detection is copied only to the lanes named by its exact
  `contributing_sources`; station, channel suffix, component order, or display
  order is never used to infer another lane;
- a pick reaches a lane only through exactly one current `candidate_id`; an
  orphan or ambiguous candidate identity remains a visible notice;
- the x position is `first_crossing_utc` for a detection and `onset_utc` for a
  pick, while replay visibility waits for envelope `created_utc`; observation,
  effective, publication, replay, and rendering clocks are not substituted for
  one another;
- a marker outside the visible time window is omitted, never pinned to an edge;
- a detection is a dashed vertical line, P is a triangle, S is a diamond,
  indeterminate phase is a bar, and retracted/expired state adds an X; identity
  never depends on hue alone;
- numeric onset uncertainty renders as a bounded band and bracket; categorical
  or unavailable uncertainty remains point-only and is stated in text;
- the persistent status states exact marker count, threshold basis, no event,
  and no warning. Schema-1 detections remain inspectable but unplaced because
  they do not carry exact contributors.

Each rendered lane is one selectable AccessKit node whose complete textual
equivalent includes exact product/candidate/pick identity, crossing/onset and
availability times, threshold basis, lifecycle, no-event scope, and no-warning
scope. Click and keyboard traversal place focus on that lane, and the focus
ring defined in §9 must remain visible at every supported UI scale.

## 9. Interaction and keyboard

F1 lists the current bindings. Focused controls receive input before canvas commands. Space on a control must not also start replay. Escape closes an open setup or transient inspection. Maintain keyboard selection, visible focus and access to legend, original waveform lanes, site disclosures and the full inspection text. [Key map](../../crates/eew-viz/src/keymap.rs)

## 10. Accessibility baseline

Expose the name and state of each interactive control in AccessKit. The inspector provides a textual route to the scientific information on the map. Pair color with geometry, pattern or a state word. Respect reduced motion and preserve visible focus. Check compact geometry and UI scales of 1.0, 1.25 and 1.5. Automated tree coverage and rendered frames are evidence for those controls and sizes. Physical assistive technology and platform qualification require separate checks. [Accessibility tests](../../apps/eew-console/src/a11y.rs)

## 11. Performance and determinism budgets

These are design targets. A scoped frame-CPU result covers only the build, mode, hardware and measured boundary named in its receipt.

| Budget | Value |
| --- | --- |
| Frame time | ≤ 8 ms at 1280×800 on integrated GPU |
| Input → photon | < 50 ms |
| Paused repaint | on input only (reactive; no idle burn) |
| Field paint authority | live typed scene commands; no baked texture upload |
| Context projection cache | one entry, replaced on package/camera/frame/avoidance/limit change |
| New revision → on-screen | ≤ 250 ms |
| Cold start → first frame (bundled scenario) | < 1.5 s |
| RSS with bundled scenario | < 400 MB |

Native `--frame-report` evidence must name its backend mode, original service/epoch,
clock/sequence span, build and measurement boundary. Active runs request backend
seek/play through ordinary admission and completion; they cannot advance scientific
time from rendering. Pair CPU samples with the previous coherent frame, reject
interrupted windows and bound incomplete setup. Report-driven continuous repaint
does not test reactive scheduling. A replaced product buffer alone does not prove
a new scientific publication; retain sequence and product-count observations too.
Keep actual screenshots and source/binary identities with the private evidence.
CPU results do not qualify GPU completion, input-to-photon, RSS, other devices/scales
or independent assistive technology. These scopes follow the
[Opus 5.5 Max tooling consultation](../../target/validation/claude-opus-5-5-active-ui-v2-20261015.json);
it reviewed the proposal and supplied excerpts, not the complete sampler module.

Determinism: identical products + interactions ⇒ identical frames (§14
golden tests). Rendering state carries no wall-clock dependence except the
explicit UTC readout.

## 12. Reporting and export

Native screenshot and frame-report options provide scoped implementation evidence. Shareable captures omit private-site decision data by default. Keep mode, scope, build and measurement boundary with each result. PDF event reporting, diagnostic export and device notification are separate product work. [Capture reference](../../guide/reference/ui-capture.md)

## 13. Component specifications

The design language owns the current brand, station glyphs, trace lanes, alert card, controls and their day/night treatments. A compact empty state should explain the limitation and offer the relevant available action. Avoid adding status bars to the personal map to solve a detailed-workspace problem. [Desktop components](../../guide/design-language.md) · [Vector assets](../../assets/brand/mark.svg)

## 14. Verification

Golden scenes exercise the field and contour renderer on frozen products. Preserve the golden-frame bounds of mean CIE76 difference ≤ 1.0 and maximum channel difference ≤ 3. Keep the contrast, intensity-class separation and glyph tests with their fixtures. A native review exercises the actual map and card at the supported compact size and on a wide viewport. Inspect issue, update, cancellation, expiry, unavailable state, disconnection, recovery and a failed or missing station input. Match values to the source or station product and decision record at that time. [Golden scenes](../../crates/eew-viz/tests/golden_frames.rs) · [Context scenes](../../crates/eew-viz/tests/context_golden_frames.rs) · [Parity exercises](../../guide/operator-parity.md#how-to-test-the-milestone)

### 14.1 Earlier display reviews

Original screenshots, measurements and review findings remain in their dated records. They describe the build they inspected. [October native reviews](../design/ui-20261012/README.md) · [November map review](../design/2026-11-18-native-ui-and-map-review.md)

### 14.2 Current integration direction and consultation

The November operator design brought the quiet map, station previews, synchronized array and linked network view into one client. The next integration check is the original station-to-map-and-decision path. A static sketch, waveform display or display test cannot satisfy the end-to-end alert milestone. [Desktop design](../../guide/design-language.md) · [Delivery order](03-iterative-build-plan.md#6-near-term-sequence)

## 15. Deferred capabilities

Report export, waveform annotation editing, multi-window layouts and broader device and language coverage follow concrete user needs. Qualified audible, desktop and external warning delivery retain their existing scientific, reliability and device gates.
