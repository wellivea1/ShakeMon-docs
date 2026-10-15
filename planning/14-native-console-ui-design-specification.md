# Native Console UI Design Specification and UX Guidelines

_Last reviewed: 2026-08-22. Owning stack decision: ADR-0032. Corrected through
five physical/accessibility passes; see §14.1 for what they found._

## 1. Purpose and authority

This document owns the visual design, interaction design, and UX rules for the
Rust-native console (`crates/eew-viz` + `apps/eew-console`). It is the
implementation authority for layout, color, typography, motion, accessibility,
and performance budgets.

`planning/12` owns what the scientific products **mean** and what the UI may
and may not imply. Nothing here overrides it. Where this document assigns a
pixel treatment to a product state, the state's semantics come from
planning/12; where the two appear to conflict, planning/12 wins and this
document is corrected.

The critique this document answers: the prior browser prototype did not read
as good technical software — weak visual separation, poor flow, arbitrary
styling. The remedy is not decoration; it is a small, strict system applied
everywhere.

## 2. Design principles

1. **Instrument, not dashboard.** Every pixel encodes state or is deliberate
   negative space. No decorative gradients, shadows for depth-theater, or
   animation that does not encode time.
2. **The UI never invents science.** Every displayed value is read from a
   product. Rendering may interpolate the *clock* (a continuous quantity), but
   never a scientific value between grid cells or between revisions.
3. **One hue, one meaning.** Each data-plane hue is budgeted to exactly one
   meaning (§5.3). Chrome semantics (ok/warn/fail) never paint scientific
   fields.
4. **Redundant encoding always.** Nothing is distinguished by hue alone:
   pattern, geometry, dash, or label always accompanies color.
5. **Absence is not zero.** Missing, unsupported, and not-yet-observed cells
   are visibly *unpainted*, never rendered as low intensity.
6. **No layout shift.** Data changes never move controls or reflow panels.
   Space is reserved for worst-case content (widest magnitude string, longest
   status word).
7. **Deterministic rendering.** Identical product stream + identical
   interactions ⇒ identical frames. This is enforced by golden tests, not
   aspiration (§14).
8. **State before value, value before lineage.** Reading order in every
   surface: what state is this in → what is the number → how uncertain → where
   did it come from.

## 3. Layout architecture

### 3.1 Regions

```text
┌──────────────────────────────────────────────────────────────────┐
│ disclaimer strip (22 px, always visible, non-interactive)        │
├──────────────────────────────────────────────────────────────────┤
│ app bar (34 px): identity · clock · bounded metrics · Keys       │
├────┬───────────┬──────────────────────────┬──────────────────────┤
│ nav│ status    │                          │ Layers │ Legend      │
│rail│ rail      │       body view          │ (tab pane, 320 px    │
│(62 │ (264 px,  │  (fills remainder,       │  default, draggable) │
│ px)│  min 220) │   min 640×480)           ├──────────────────────┤
│    │           │                          │ inspector            │
│Map │           │  Map: product/scale key, │ (336 px, min 280)    │
│Prod│           │  graticule labels,       │                      │
│Stns│           │  scale bar, watermark    │ target · arrivals ·  │
│Line│           │                          │ products · station · │
│    │           │                          │ provenance · collapse│
├────┴───────────┴──────────────────────────┴──────────────────────┤
│ timeline / transport bar (96 px)                                 │
└──────────────────────────────────────────────────────────────────┘
```

**Navigation rail** (62 px, far left): the body region's destinations —
**Map** (the replay), **Products** (whole surfaces compared across product
kinds), **Stations** (every observation as a table), **Lineage** (product
identities, models, revisions, and what the run is not). Glyphs are *drawn as
geometry*, not typed: the bundled faces are text faces, and a glyph that
renders as a replacement box on one machine is worse than no glyph at all. The
active destination carries both a `surface-2` fill and a 2 px `accent` left
bar, so it is legible without relying on the fill difference alone.

Only destinations that exist are listed. Each of the four is built from the
bundled products; none is a placeholder.

**The right column is split, and the divider is draggable.** Layer control and
legend share a tab pane on top; the inspector holds the remainder and stays
visible while the reader changes layers — behind a tab, hovering the map would
show nothing. Neither list fits one fixed height (the layer control is ten
rows, the full legend is longer), so the reader sizes the split.

The complete Layers/Legend/Sites/Inspector column is also explicitly
collapsible and starts collapsed so the scientific map owns the first frame.
Collapse returns its width to the map and leaves a 76 px rail with a visible
`< Layers` restore tab; restoring recreates the same split and does not alter
camera or product state.

Decision banners (§8.4) insert between app bar and the body region when
active; they push content down once and reserve one row — they do not overlay
the map and are never modal.

### 3.2 Separation system (the fix for "no visual separation")

Visual separation comes from **three cooperating mechanisms**, applied
consistently:

1. **Elevation surfaces.** Four background levels (§5.1). Adjacent regions
   always differ by exactly one level. The map sits on `canvas`; panels on
   `surface-1`; grouped controls and table headers on `surface-2`; popovers on
   `surface-3`.
2. **Hairlines.** Every region boundary carries a 1 px `hairline` border in
   addition to the surface delta. Sections inside a panel are separated by a
   hairline plus the section header.
3. **Rhythm.** 4 px base unit. Panel padding 12 px; section gap 16 px;
   control gap 8 px; related-label-to-value gap 4 px. Section headers are
   11 px uppercase `text-tertiary` with 0.06 em tracking — they label, they do
   not shout.

Controls that operate on one object are grouped in a `surface-2` group box
(3 px radius, 8 px padding). Ungrouped controls floating in panel space are a
spec violation.

### 3.3 Flow

The operator's path is fixed and shallow:

- **Glance** (0 clicks): status rail lights + map + timeline answer "is the
  system healthy, what is happening, when."
- **Investigate** (hover): map hover populates the inspector transiently.
- **Pin** (1 click): click a cell or station to pin it; white corner brackets
  mark the pinned target; the inspector holds it until Esc.
- **Compare** (0 extra navigation): the inspector's product table shows the
  pinned cell across *all* product kinds simultaneously — comparison never
  requires switching the dominant surface.
- **Report** (Ctrl+E): export from current state.

Nothing important lives more than one interaction deep. There are no tabs
inside panels, no hamburger menus, no settings buried past two levels.

## 4. Typography and numeric formatting

Bundled faces (OFL-1.1, license texts shipped):

- **Inter** — labels, prose, headings.
- **JetBrains Mono** — every numeric readout, identifier, hash, coordinate,
  and table column of numbers. Tabular figures are mandatory; numeric columns
  are right-aligned.

**Neither face is an icon font, and the console owns no third.** A caption
reaching for a pictographic codepoint renders as a replacement box: the
transport bar shipped `U+23EE`/`U+23ED` for its jump controls and displayed
`? Reset` and `? End`. Any glyph the interface prints must resolve in one of
the two bundled faces.

This is enforced rather than remembered. `glyphs::tests` scans the console
crate's own source for every non-ASCII character *and* every `\u{…}` escape in
it, adds the strings other crates generate (the disclaimer, the keymap, layer
labels, a fully generated legend), and resolves each against the embedded font
files. Where a mark is wanted and no face has one, the mark is drawn as
geometry (§3.1's rail glyphs, §6.3's station notch).

**No value may overflow its column.** A value wider than its reserved width
truncates with its full text on hover; it does not push the row wider, because
it cannot — it draws over the label beside it, which is how
`synthetic_reference_attenuation_v1` came to sit on top of the word "Model".

Scale (px): 11 section-label caps · 12 dense body · 13 body · 15 subtitle ·
18 panel title · 22 hero numeric (clock, magnitude). Line height 1.4.

Formats are fixed, not context-dependent:

| Quantity | Format | Example |
| --- | --- | --- |
| Replay clock | `T+SS.ss s`, mono, hero | `T+07.50 s` |
| UTC | `YYYY-MM-DD HH:MM:SS.ssZ` | `2019-07-06 03:19:53.04Z` |
| Magnitude | value ±σ, state always adjacent | `M 6.6 ±0.3 · provisional_uncalibrated` |
| PGA | 1 decimal, unit always | `123.4 cm/s²` |
| PGV | 1 decimal | `9.6 cm/s` |
| MMI | roman + decimal | `VII (7.2)` |
| Distance | 1 decimal km | `12.3 km` |
| Lat/Lon | 4 decimals, signed degrees | `35.7700°, −117.6000°` |
| Countdown | never negative; state switch | `P in 3.2 ±0.4 s` → `P arrived` |
| Hash | first 8 hex + expand affordance | `9faaeccc…` |
| Ages | 1 decimal s under 60, then `m`/`h` | `2.4 s`, `3.2 m` |

An unavailable value renders as `—` in `text-tertiary` with its state word
(`unavailable`), never as 0, never blank.

## 5. Color system

Single committed dark theme for the console ("Console"). Reports use a
separate print palette (§12). All pairs below are enforced by a unit test that
computes WCAG contrast from these tokens (§14).

### 5.1 Neutrals

| Token | Hex | Use |
| --- | --- | --- |
| `canvas` | `#0C0F14` | app background, map base, stroke casing |
| `surface-1` | `#12161D` | panels |
| `surface-2` | `#1A202B` | group boxes, inputs, table headers |
| `surface-3` | `#242C3A` | popovers, menus, tooltips |
| `hairline` | `#2A323F` | separators |
| `border-strong` | `#3D4757` | interactive control borders |
| `grid-line` | `#1E252F` | map graticule |
| `text-primary` | `#E9EDF2` | values, body |
| `text-secondary` | `#A8B2BF` | labels |
| `text-tertiary` | `#6C7684` | section headers, de-emphasis |
| `text-disabled` | `#49525F` | disabled only |
| `accent` | `#6CB6FF` | focus ring, selection in chrome, links |
| `selection-bg` | `#173252` | selected rows |

Contrast floors: `text-primary` ≥ 10:1 on `surface-1`; `text-secondary`
≥ 5.5:1; `text-tertiary` is never used for information the operator must read
to act.

### 5.2 Semantic status (chrome only — never on the map data plane)

| State | Fg | Dim bg | Use |
| --- | --- | --- | --- |
| ok | `#41BE84` | `#0F241B` | pipeline stage healthy |
| warn | `#E3BE6A` | `#292112` | degraded, stale, disclaimer strip |
| fail | `#EF6270` | `#2B151A` | stage failure, clipped, decision issue |
| info | `#6CB6FF` | `#14263C` | updates, neutral notices |

Status lights are 8 px circles **always accompanied by the state word** —
color is never the only carrier.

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
| Missing / unsupported cell | **unpainted** (`canvas` shows); only an adjacent reportable cell may contribute the shared product-grid edge |
| Extrapolated | painted + hatch H1: 45° lines, 1 px, **14 px** pitch, `canvas` @ **18%** |
| Stale (age > threshold) | chroma **−55%** + hatch H2: 135° lines, 1 px, **13 px** pitch, `canvas` @ **20%** |
| Aging (mid threshold) | chroma **−30%**, no hatch |
| Zero support (layer on) | 45% `canvas` veil |
| Above/below scale | clamped + legend flag |

Age thresholds (defaults, configurable): fresh < 3 s · aging 3–10 s · stale
> 10 s. Distinct hatch angles keep combinations (stale **and** extrapolated)
readable.

**Corrected after rendering.** The original values in this table (6 px and 5 px
pitch, 45% and 50% opacity, −70% chroma) were written on paper. On screen a
cell that was both extrapolated and stale carried two crossing families roughly
four pixels apart, which filled the cell, destroyed the field colour underneath,
and read as noise rather than as a qualified measurement. The pitches are now
wider, unequal so the two families beat rather than aligning into a denser
grid, and the opacities and chroma reduction are lower. A later reference-design
review widened them again from 10/9 px and reduced them from 30/32% so broad
qualified regions no longer read as a screen-door texture. Hatching must say
"this cell is qualified", not obliterate the value it qualifies. Any future
change to these numbers is reviewed on a rendered frame, not in this table
alone.

Cell rendering is exact: the grid is the product; nearest-neighbor ownership,
no smoothing. A future "smooth display" toggle is deferred; if implemented it
must default off and be labeled *cosmetic* — planning/12 §9.3.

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

- **Authoritative input** is the arrival-time field (planning/12 §4). The
  front drawn at clock `t` is the isochrone `nominal_s = t` extracted from the
  fixed field revision. Rendering at 60 fps evaluates the same fixed field at
  a continuously interpolated clock — clock interpolation is exact, not
  scientific invention.
- P: 2 px solid `#41C6F2`, cased. S: 2 px dashed 7–4 `#B287FF`, cased. The
  dash is the CVD-independent discriminator; the casing invariant (§5.3)
  guarantees legibility over any field.
- **Uncertainty band**: the region `earliest_s ≤ t ≤ latest_s` fills at 15%
  of the phase hue; optional 1 px 40% contours on the early/late edges. Bands
  render under fronts, fronts under stations.
- **Already arrived** is a state, not a shading: the inspector and station
  chips flip from `P in 3.2 ±0.4 s` to `P arrived`. No negative number can be
  rendered — the formatter has no such branch.
- A stale or expired source revision freezes its fronts and drops them to 40%
  opacity with the stale hatch on the band; the timeline shows why. Fronts
  never animate from a revision the system has withdrawn.
- Point-source fields carry the persistent tag `provisional fallback` in the
  legend; finite-fault fronts are expected to be noncircular, and the
  controlling patch is inspectable per cell.

### 6.2 Rupture and source

- Ruptured patch: 5×5 px filled `#F0454F` square, cased. Unruptured: same
  geometry at 18% fill + 40% outline — geometry identical, state legible.
- Rupture is *area on the fault trace*; wavefronts are *cased curves*. The
  geometric class difference is deliberate and must be preserved: the rupture
  front and the wavefront are never visually conflatable (planning/12 §2).
- Hypocenter: white 10 px four-point star, cased. Line-source: white 1.5 px
  cased polyline between endpoints. Revision transitions (point → line →
  finite) cut at the revision boundary — a ≤120 ms opacity cross-fade is
  permitted as display polish; morphing geometry is prohibited (it would
  imply scientific continuity).

### 6.3 Stations

- Marker: 12 px circle. Fill = observed value through the **same mapping as
  the dominant surface** when measures match, so observed-vs-modeled reads
  directly. If the dominant surface is a different measure, fills fall back to
  `surface-3` and the value renders as text — cross-measure false comparison
  is structurally prevented.
- Ring encodes health, and health is a property of the *record*, not of the
  ground — which is why it is carried by the ring and never by the fill:
  2 px `text-primary` = reporting · hollow (canvas fill) `text-tertiary` =
  stale/silent · `text-primary` **+ notch** = clipped. A stale marker withholds
  its fill entirely rather than offering a colour to be read off the scale.
- **Clipped is geometry, not a hue.** This section previously specified a
  `fail`-red ring. `status::fail` (`#EF6270`) sits a few ΔE from
  `map::rupture` (`#F0454F`), so a red ring on the data plane would have been
  confusable with rupture and would have broken §5.3's one-hue-one-meaning
  rule. A gap in the ring is unambiguous and costs no hue at all.
- Labels: 10 px mono, right-offset 9 px, collision-culled by priority
  (pinned > clipped > highest value > rest).
- Station symbols always render above modeled fields (planning/12 §9.1).

### 6.4 Map chrome

**Projection: one scale, both axes.** The grid is fitted into the viewport at a
single kilometres-per-pixel, and the leftover width or height is left blank.

This began as an independent stretch of the degree extent onto each axis, which
put roughly 4.6 px/km east-west against 2.6 px/km north-south on a wide window.
Every wavefront rendered as an ellipse of about 1.8 : 1, the scale bar was true
only horizontally, and how far away a front looked depended on which direction
the reader happened to check. **A map with two scales has no scale.** East-west
distance is measured along the grid's centre parallel; away from it a linear
longitude mapping compresses under a percent over a region this size, which is
the accepted cost of a rectilinear grid.

Map furniture that marks where the data stops — corner ticks, scale bar,
graticule labels — is placed against the *fitted content*, not the viewport
edge. Guarded by `map::tests::the_projection_uses_one_scale_on_both_axes` and
`contours::tests::a_circular_wavefront_renders_circular`.

- **Product identity and scale key** (top-right, persistent): kind + measure +
  qualification, e.g. `OBSERVATION-UPDATED · PGA · DEV-UNQUALIFIED`. The
  dominant surface is never ambiguous. The compact key carries the generated
  fixed-domain ramp and endpoints in the same backed card. A fixed width at the
  top right is kept clear of graticule labels, which are skipped rather than
  drawn behind it.
- **Map controls** (top-left, persistent): north-up mark, zoom in/out, current
  zoom-from-fit, and fit/follow-all. They dispatch the same declared actions as
  the keyboard and own no camera or scientific state.
- **Layer control** (inspector column, `Layers` tab — *not* a toolbar inside
  the map): one row per layer, each carrying the layer's **evidential basis**
  as a subtitle — `Model estimated`, `Measured at stations`,
  `Model revised by observations`, `Display aid` — plus its budgeted hue as a
  leading mark and its shortcut key.

  Moved out of the map deliberately. An in-map toolbar occludes the data it
  controls, and has no room for the subtitle. The subtitle is the point: a
  control reading only "P-wave field" invites the reader to treat a modelled
  curve and a measured value as the same class of claim, and they are not. The
  field layer reports the *dominant product's* basis rather than a fixed one,
  so switching from a prediction to an assimilated grid changes what the
  control says.
- **Legend** (inspector column, `Legend` tab): generated from the same
  constants that paint the map — ramp stops from `ramp::field_colour`, phase
  strokes from `contours::phase_colour`/`phase_dash`, hatch pitches and
  opacities from the `fields` constants, rupture/station geometry from the
  `marks` constants, and intensity steps from `ramp::mmi_legend`. It cannot
  drift, because there is nowhere else those values are written down.

  Only enabled layers contribute a section. A continuous ramp is drawn at
  **full panel width** with its domain endpoints beneath it, not as a swatch
  chip: at chip width its thirty-two stops were one pixel each and read as a
  smear. Every surface names the **unpainted** state explicitly
  (`No value — unpainted, not zero`), since that is the state a reader is
  most likely to misread as a measurement of zero.
- **Scale bar** bottom-right of the content, drawn cased in the scene with its
  length label added by the windowing layer; length chosen from a round set
  (1, 2, 5 × 10ⁿ km). Graticule `hairline` at 0.5° is drawn below the field.
  The 90%-opaque field is painted above admitted land/water. Admitted coastline,
  boundary linework, and labels are then restored below every higher-priority
  scientific mark, keeping both value colour and geographic reference legible.
- Corner watermark `EXPERIMENTAL` 10 px, on a translucent `canvas` backing.
  Bare `text-tertiary` over a hot field falls under every contrast floor in
  §5.1, and a claim boundary that cannot be read is not a claim boundary.

## 7. Timeline and transport (bottom bar)

- Left cluster: `⏮ Reset · ⏯ Play/Pause · ⏪ −1 s · ◀ −0.1 s · ▶ +0.1 s ·
  ⏩ +1 s`, then speed segmented control `×0.25 ×0.5 ×1 ×2 ×4 ×8`.
- Hero clock `T+SS.ss s` (22 px mono) with UTC beneath (12 px
  `text-secondary`).
- Scrubber: 8 px `surface-2` track, `accent` progress, 14 px handle. Marks on
  the track: `▲` source revisions (colored by lifecycle: growing=info,
  stable=ok, final=text-secondary, cancelled=fail with ✕), `◆` local
  decisions, `│` cancellations. Hover a mark → `surface-3` tooltip naming it;
  click → seek.
- Replay stops at the end; it never wraps (a silent restart would read as new
  activity).
- Scrubbing pauses playback; releasing does not auto-resume.

## 8. Panels

### 8.1 Status rail (left)

Top-to-bottom grouped cards: **Run State** (mode, replay state, clock) ·
**Input** (session/source and observation health) · **Science Pipeline**
(Acquisition, Admission, Continuity, DSP, Detection, Association, Products;
unimplemented stages honestly say `not implemented`) · **Event Hypotheses**
(empty until association exists) · **Geographic Products** (published/missing
spatial families) · **Dominant Surface** (kind, measure, qualification). The
cards keep unlike claims separate and use fixed numeric columns so changing
values do not reflow the rail.

### 8.2 Inspector (right)

Sections, in the reading order of §2.8:

1. **Target** — lat/lon, cell id, distance & azimuth to hypocenter.
2. **Arrivals** — P and S state lines with interval and controlling patch:
   `P in 3.2 ±0.4 s · patch p003-014` / `S arrived`.
3. **Products table** — the pinned cell across *all* kinds: value, σln,
   support, age, flags (kinds as rows; the dominant kind's row `selection-bg`
   with an `on map` chip). This is the comparison mechanism — planning/12
   §9.1's persistent distinctions without dual dominant maps.

   **Every kind is a row, including the kinds that produced nothing.** An
   absent row would hide the fact that no observation-updated grid exists; the
   empty row, reading `not produced`, is the evidence. A cell a product covers
   but declines to report renders as `—` with the reason (`no value at this
   cell`, `outside the model's supported region`) — never as a number. The type
   carries no number to print: `CellValue::Withheld` has no value field, so no
   formatting path can turn a missing cell into a zero.

   Whole-surface comparison across kinds lives in the **Products** destination
   (§3.1) rather than here. The two questions have different answers: a
   prediction and an assimilated grid can agree at the one cell a reader
   happens to pin while disagreeing everywhere else.
4. **Station** (when a station is pinned) — channels, health, last values.
5. **Provenance** — product ids, source revision chain, model id, hashes
   (truncated, expandable), qualification chip.

Hover shows the same panel transiently with a `text-tertiary` header
`(hovering)`; a pinned target holds with white brackets on the map until Esc.

### 8.3 App bar

Forty logical pixels, with event identity (or scenario name) left; center: dual
clock (replay + UTC); right: bounded caption-over-value metrics and global
status chips (`REPLAY` in info colors — a live-mode badge would be
`fail`-colored and cannot exist until live mode exists). Two-line stacks and
fixed metric columns preserve legibility while returning vertical space to the
map.

### 8.4 Decision banners

Full-width rows under the app bar; never modal; the map stays operable.

- Issue: `fail-dim` bg, 3 px `fail` left border, mono caps:
  `DECISION ISSUED · LOCAL EXPERIMENTAL · M 6.6 rev 3 · EXPIRES T+120 s`
  with `[Details]` → inspector provenance.
- Update: `info` treatment. Cancel: `warn` with reference to the issued
  decision. Expire: row collapses to the event log.
- New-banner pulse: one 120 ms opacity dip. Under reduced motion: none.

### 8.5 Disclaimer strip

22 px, `warn-dim` bg, `warn` 11 px caps text, centered, non-interactive,
never dismissable:
`EXPERIMENTAL REPLAY / RESEARCH SOFTWARE — NOT AN OFFICIAL EARTHQUAKE WARNING
SOURCE — DO NOT USE FOR PROTECTIVE ACTION`. Repeated in every export footer
and the About dialog.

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

Full keyboard operability. Focus ring: 2 px `accent`, 2 px offset, always
visible on keyboard focus.

The map is declared once, in `keymap::BINDINGS`. The dispatcher matches on that
table and the F1 overlay renders the same table, so **a key that is shown works
and a key that works is shown**. A binding the console cannot yet honour is
absent rather than listed as inert; an overlay advertising an export that does
not exist is the same failure as a map painting a value it does not have.
`keymap::tests::every_action_has_a_binding` closes the loop in one direction and
`no_action_is_bound_twice` in the other.

Bound today:

| Key | Action |
| --- | --- |
| Space | play/pause |
| ← / → | step ±0.1 s |
| Shift+← / → | step ±1 s |
| Home / End | start / end of replay |
| Ctrl+↑ / ↓ / ← / → | pan map north / south / west / east |
| + / − | zoom map in / out around its center |
| F | fit and follow all current map products |
| P / S / R / U / O | toggle P front / S front / rupture / uncertainty / observations |
| M | switch measure (PGA ⇄ PGV) |
| L | switch Layers ⇄ Legend tab |
| I | inspector show/hide |
| Esc | clear pin |
| F1 | shortcut overlay |

Canvas/global bindings run after widgets handle input and yield to focused text
fields and controls. Space on a focused navigation item activates that destination
without also issuing Play/Pause; the map canvas retains its bindings and F1 help
remains available. Custom navigation items use the same visible focus treatment
as other keyboard controls.

Deferred until the feature exists, and therefore not shown in the overlay:
`1–6` (speed presets — playback has one speed), `G` (cycle dominant kind — one
kind is produced), `Ctrl+E` / `Ctrl+D` (exports — §12 is not built).

Layer shortcuts are declared on the layer *and* in the keymap, because the
layer owns its key and the keymap owns the dispatch. They are checked against
each other by `keymap::tests::layer_shortcuts_agree_with_the_keymap` rather
than trusted to stay aligned.

Mouse: hover=transient inspect, click=pin, drag=pan, wheel=zoom (map zoom is
display-only; cell geometry is authoritative), double-click=fit.

## 10. Accessibility baseline

- Contrast floors of §5.1 enforced by unit test.
- Every hue encoding paired with pattern/dash/shape/label (§2.4); the
  console is fully readable in grayscale — a golden-frame variant renders
  desaturated and is human-reviewed at acceptance.
- Complete keyboard map (§9); visible focus everywhere.
- UI scale ×1.0 / ×1.25 / ×1.5 without layout breakage (reserved-space rule
  makes this testable).
- Reduced-motion setting: no pulses, no cross-fades, front position updates
  at product cadence instead of interpolated clock. State changes are never
  motion-only.
- AccessKit (egui integration) for chrome widgets. The map canvas is pixels;
  the inspector is its complete textual equivalent, and any map-only
  information is a spec bug.

**Coverage is asserted, not assumed.** `a11y.rs` runs the real panel code in a
headless `egui::Context` with AccessKit enabled and reads the tree that comes
out. Building `eframe` with the `accesskit` feature is necessary and nowhere
near sufficient: three parts of this console emitted nothing while looking
entirely correct on screen.

| Defect | Why it happened |
| --- | --- |
| The navigation rail produced **no accessible nodes at all** — four destinations invisible | drawn with the painter, which emits no node |
| All nine layer rows announced as anonymous checkboxes | the name was drawn *beside* an unlabelled box |
| **Every state chip** was unreachable — `DEVELOPMENT UNQUALIFIED`, `NO WARNING CAPABILITY`, `not produced`, `review only`, `extrapolated`, `clipped` | chips are painted galleys, not widgets |

The third is the one that mattered most: the chips carry the console's entire
set of qualifications, so the states a reader must not miss were exactly the
states a screen reader could not reach.

Rules that follow:

1. **Any painted control declares its own node.** A `Response` from
   `allocate_exact_size` carries no name until `widget_info` gives it one.
2. **A control's name is its `label`; static text is its `value`.** egui puts a
   label's content in the node's value, so a test reading only `label` will miss
   every non-interactive readout — and did.
3. **A chip's accessible name includes its tone word** (`warning: development
   unqualified`). The tone is carried by colour, and colour alone is not an
   encoding (§2.4) — this is the same rule that makes the S front dashed.
4. **A widget's accessible name is not sourced from a visible caption added for
   the purpose.** The scrubber briefly used `Slider::text`, which named the node
   by *drawing* a caption that then overflowed the transport bar. Name the node.

Known limitation, recorded rather than fixed: section headers are displayed in
caps and reach the tree in caps, and some screen readers spell out runs of
capitals. The information is present. The alternative is a second copy of every
heading maintained only for the tree, which would drift.

UI scale ×1.0 / ×1.25 / ×1.5 is checked by counting named controls at each
scale: the reserved-space rule means a scale that overflowed would drop a
widget and lose its node.

## 11. Performance and determinism budgets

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

The system is an analysis **and reporting** system; exports are first-class.

- **Event report** (Ctrl+E): natively rendered vector output (shared
  primitives with `eew-viz`; PDF via a pure-Rust writer chosen at
  implementation under the same `cargo deny` gate). Contents: event summary
  and revision timeline; map snapshots at declared times; per-station table;
  product provenance with hashes and qualification; the disclaimer in the
  footer of every page. Deterministic: same inputs ⇒ byte-identical output
  where the format allows.
- **Print palette**: white ground, dark text, and the ShakeMap-conventional
  MMI colors (verify exact values against the published USGS table at
  implementation) — community familiarity on paper, Console ramp on screen;
  never mixed on one surface.
- **Diagnostic bundle** (Ctrl+D): per campaign-prompt §37 — build/commit,
  schema versions, config/model hashes, ledger summaries, revisions, health;
  excludes raw private waveforms, private StationXML, credentials, usernames,
  home paths, tokens, signing secrets by default.

## 13. Component specifications

| Component | Spec |
| --- | --- |
| Button | 26 px height (22 dense), 3 px radius, 1 px `border-strong`, 10 px x-padding; primary = `accent` border + text; ghost = borderless `text-secondary` |
| Segmented control | 26 px, `surface-2` track, selected segment `surface-3` + `text-primary` + 2 px `accent` underline |
| Toggle/checkbox | 14 px box, 2 px radius; checked = `accent` fill + `canvas` check |
| Slider | 8 px track `surface-2`, filled `accent`, 14 px handle |
| Chip/badge | 18 px height, 9 px radius, 11 px caps, 1 px border; kind chips use `surface-2` + `text-secondary` |
| Table | 24 px rows (dense 20), header `surface-2` 11 px caps, hairline row separators, numeric columns right-aligned mono |
| Tooltip/popover | `surface-3`, 1 px `border-strong`, 8 px padding, 250 ms hover delay, no animation |
| Empty state | icon-free: one `text-secondary` sentence + one action, centered |

Radii are small (3 px) everywhere — this is an instrument, not a consumer
app. Iconography: 16 px grid, 1.5 px stroke, drawn via the painter; text
labels accompany icons in toolbars until an icon is proven unambiguous.

## 14. Verification

All of these are gates, not intentions:

0. **Run it and look.** Every visual change is inspected on a real display
   before it is called done. Three defects reached a passing test suite and
   were only caught this way: the console started with no fonts at all and
   every label rendered blank; the hatching values above filled their cells;
   and arrival fronts were drawn as disconnected axis-aligned stubs because
   crossings joined cell centres instead of being interpolated along the edge
   between them. Headless tests remain necessary and are listed below, but they
   are not sufficient.
1. **Golden frames.** `eew-viz` renders the frozen scene offscreen
   (1280×800) at T ∈ {1.0, 3.0, 5.0, 7.5, 20.0} across four layer
   configurations, plus one desaturated variant. Committed references;
   comparison tolerance mean ΔE ≤ 1.0, max per-channel Δ ≤ 3. Reference
   hashes recorded beside the fixture manifest, and every committed binary PPM
   is recomputed and checked against that manifest before acceptance.
2. **Ramp law tests.** Monotonic L* for the continuous ramp; stepped MMI
   classes distinct by ΔE ≥ 8 between neighbors.
3. **Contrast tests.** WCAG ratios computed from §5.1 tokens; the build fails
   if a floor is violated.
4. **Formatter tests.** Every rule in §4's table, including the impossibility
   of a negative countdown and the `—`/state rendering of unavailable.
5. **§21 early-viewer acceptance** (campaign prompt) demonstrated on the
   native console, at which point `apps/eew-viewer` is deleted (ADR-0032).

### 14.1 What running it on a display has found

Six passes so far. Each found defects that the unit suite had passed, which is
why step 0 exists.

**First pass** (704 tests green): no wgpu backend declared, so the console did
not start; `default_fonts` off with no replacement, so every label rendered
blank; hatch pitches taken from this document filled their cells instead of
qualifying them; arrival fronts drew as disconnected stubs because the
isochrone joined cell centres rather than interpolating along edges.

**Second pass** (this one, 160 tests green in `eew-viz` before it began):

| Found by looking | Class |
| --- | --- |
| Wavefronts rendered as 1.8 : 1 ellipses; the scale bar was true in one direction only | projection had two scales (§6.4) |
| The *solid* P front rendered broken, removing the solid-vs-dashed discriminator | casing interleaved per mark (§5.3) |
| The S dash vanished at small scale | dash phase reset at every isochrone segment (§6.4) |
| No rupture appeared painted in the first second | overlapping patches' casings erased each other (§5.3) |
| The S front was indistinguishable from the field it crossed | S amber measured 3.05 ΔE from the ramp (§5.3) |
| Stations were unreadable dark rings | the §6.3 health ring was never implemented |
| `? Reset` and `? End` in the transport bar | glyphs absent from both bundled faces (§4) |
| A model identifier drawn on top of its own label | no truncation in the value column (§4) |
| The graticule was invisible | drawn under an opaque field (§6.4) |
| The scale bar ran through the watermark | both placed bottom-left (§6.4) |
| A regular lattice of unpainted squares reading as a rendering fault | coverage gap modelled with `index % 5` rather than as a region |
| A 32-stop ramp legend one pixel per stop | ramp drawn at swatch width (§6.4) |
| Product cards' rows flowing sideways | child ui inherited the parent's horizontal layout |

**Third pass**, driving the accessibility tree rather than the pixels: the
navigation rail, the nine layer rows, and every state chip reached assistive
technology with no name or no node at all (§10). The station health states of
§6.3 were implemented and no fixture exercised them, so campaign §21's
"observe packet/station faults" could not be checked by looking — a drawn state
no fixture reaches is a state nobody has seen. The bundled scenario now carries
a clipped station and a silent one.

**Fourth pass**, using the real Windows console at 1440×900 and the
project-authored three-component detector fixture: exact detection and P-pick
markers, compact status text, and every lane's full AccessKit equivalent were
legible at replay end. Clicking a lane selected it but did not move UIA focus,
so keyboard users could not reliably continue from the selection. The lane now
requests focus explicitly; a second physical pass showed the complete focus
rectangle, Tab moved to the next exact lane, and UIA reported that lane's full
textual equivalent. A focus-state regression test now guards the repair.

**Fifth pass**, after the bounded Natural Earth context renderer, used the real
Windows console at 1440×900 at T+0 and T+40. The first attribution line was too
long, had no contrast-stable backing over a hot scientific field, and context-
off repeated its state in the generic hidden-layer notice. The final pass uses
a compact canvas-backed attribution/status strip and reserves exactly one
context-off message. Context remained below science, its full identity and non-
colour boundary semantics reached UIA, and turning it off left science intact.
The final textual-equivalent audit then found that retained place names were
counted but not named; the follow-up now lists every bounded placement in
deterministic order and states that it sits beneath science. The real zero-label
view reports that absence explicitly.
The broad exact context frame showed ocean, land, coastline, and boundaries,
but the bundled regional replay retained zero place labels; real-window label-
glyph acceptance therefore remains explicitly open rather than inferred from
the deterministic layout hash.

**Sixth pass**, after GIS-1 camera interaction and the reference-design polish
review, used the real Windows console at approximately 1442×924 plus the exact
western-North-America context-glyph harness. It exercised camera pan/zoom
paths, visible zoom controls, fit/follow restoration, and complete right-
column collapse/restore. Vancouver, San Francisco, Los Angeles, Denver, and
Monterrey were visibly rendered from the exact admitted package. The first
polish frame exposed a compressed upper-domain gradient, over-dense hatch
texture, false dark seams between translucent cells, a tall app bar, a clipped
scale, and excessive panel chrome. The final frame uses the current palette,
14/13 px low-opacity hatches, shared half-open cell edges, a 40 px app bar,
functional map furniture, a compact backed product/scale key, grouped status
cards, and the 36 px restore rail. Context-off still leaves science legible.
Waveform detection, pick, withdrawal, and uncertainty glyphs were also
reviewed through the deterministic marker-output path.

**Seventh pass**, after the bounded H1 legibility/control-density revision,
used the native Windows console at 1440×900 at T+0 and replay end T+40. It
confirmed the 34 px application bar, default-collapsed right column, labelled
76 px `< Layers` restore rail, exact collapse/restore accessibility names, and
the complete layer pane when opened. The scientific field retained blue/teal,
green, amber, and orange separation at its unchanged fixed domain; one-pixel
coalesced boundaries exposed the actual regular cells without hex resampling;
and admitted coastline/boundary detail remained above the 90%-opaque field but
below rupture, arrival, station, site, pin, and scale marks. The admitted 1:110m
package still supplies little inland detail at the bundled Ridgecrest extent;
no road, local-label, or detailed-context completeness is inferred. The first
one-path-per-cell boundary attempt exceeded the 8 ms maximum frame budget and
was rejected. The coalesced exact tree measured p50 4.6741 ms, p95 5.5081 ms,
maximum 6.6334 ms, and 356.1045 ms cold start over 240 release frames after 60
warm-up frames.

Every fixed defect from all seven passes is now covered by a regression test
that fails against it. The fifth through seventh passes also have exact
geometry/golden plus AccessKit/physical evidence; the label-glyph gap left by
the fifth pass is closed by the sixth pass. Where an earlier test existed
and passed anyway,
it was rewritten rather than left: the
grayscale-distinctness test compared total painted pixels, which stayed valid
while the front was visibly broken because casing pixels count as painted, and
now measures the run-length structure a reader without colour actually uses.

### 14.2 Current integration direction and consultation

On 2026-10-12 the maintainer requested native UI integration and further image
concepts using the original Desktop/EEW UI plan references. The selected
[concepts and prompts](../design/ui-20261012/README.md) guide density, hierarchy
and affordance; they are authored illustrations, not product or physical UI
evidence. Combine clear selection with compact panels. Preserve original native
grids, independent source/motion tracks, accessible controls and privacy.

Read-only Claude CLI 2.1.296 consultation used `claude-opus-5-5`, effort `max`,
and Read/Grep/Glob, completing successfully in 703.64 seconds. The actual model
was verified from output. The [raw review](../../target/validation/claude-opus-5-5-ui-review-20261012.txt)
has SHA-256 `9a77d404f3f0d9b151465e195284217ab9e18d4725713b1640e02698a4419de2`;
[execution metadata](../../target/validation/claude-opus-5-5-ui-review-20261012-execution.json)
retains the prompt, CLI arguments and result. It is an implementation advisory,
not independent scientific, security or accessibility qualification.

The first slice addresses actual consumer defects: idle live-lease expiry
schedules a repaint; absence of a replay clock renders reference-only arrival
text and suppresses time-dependent fronts/bands/rupture; mode/provenance and
pipeline text distinguish finite live shadow from replay; independent motion
windows count as original observations. Modelled source points have cased stars
and a matching generated legend/control, distinct from private site diamonds.
Camera refits/resizes resynchronize held cells, and explicit map selection opens
the inspector. Frame-report collection accepts a populated live view without
issuing a replay seek. This does not establish a new performance result.

Sites has a navigation destination using the existing private workflow. Its
Overview, Arrivals, Motion, Policy, Review and Details tabs keep original bases
separate. Edit/delete actions precede detail content; exact coordinates are
limited to Details rather than the default overview. Original clocks/identities
remain inspectable. Backend state and leases still decide value availability.

The next draft increment adds a compact independent-track inventory. Connection
identities and processing/product detail are expandable; connection, clock
qualification, known loss, discarded batches and failure remain in the default
rail. Counts describe projected original windows/fields, never coverage or
agreement. Withheld products are separate from kinds with no implemented view.

Independent station motion /2 uses its original payload position, without joining
current receiver health or constructing a v1 observation with inferred sigma/age.
Neutral circular markers preserve source/site geometry distinctions; hollow means
both measures unavailable, clipping is a notch, and selection adds a ring. Exact
observation IDs join map, keyboard-accessible Stations selection and the inspector.
Original units, unknown uncertainty, missing values, epochs and component inputs
remain inspectable; waveform links require an explicit canonical input choice.
Idle repaint and withholding use original processing completion plus the original
lease duration on the same monotonic clock. Disconnect, missing/malformed clocks,
a future completion or expiry suppress values without changing native bodies.

Motion-only maps now fit the original admitted receiver positions when no native
field extent is present. Existing camera/display/interaction and graticule paths
accept validated presentation bounds; no synthetic scientific grid is made.
Camera whitespace uses a minimum 0.05-degree padding on each axis or 5 percent of
its span, bounded by the existing regional/domain profile. Points are unchanged;
padding is neither position uncertainty nor spatial shaking support. Single and
collinear observations remain usable. Unsupported high-latitude/antimeridian
extents have typed refusals; original windows remain inspectable in Stations.
An existing field retains its exact native extent, cell reader and golden frame.
Pan, zoom, fit, resize, scale, context and original-ID selection work on the
point-only path. Withholding the last original live lease removes that extent.
Explicit original-field inspection now selects arrivals, direct motion, source
prediction, separate source MMI and historical motion by product identity. Each
uses its own native grid/cell/index; the painted surface keeps its original scale.
Keyboard row/column controls and held-cell outlines use the selected native grid.
Missing products retain their selection and withhold values. Original source,
clock/lease and uncertainty bases remain; live arrivals are reference-only.
Broader source/hypothesis selection and live arrival geometry remain open. Projection memoization
waits for measured need. Devices/platforms, packaging, qualification and all-96
software completion remain unchanged. Focused console/viz checks and strict
Clippy cover each increment; the integrated motion-only slice passed full
`cargo xtask ci` at `a8a38df`, with 2202 Rust and 406 Python passes;
[bound validation](../../target/validation/ui-motion-only-map-validation-20261012.json).

Use existing scene, AccessKit and product regressions for focused increments;
run one aggregate at the integrated slice exit. Record physical review and
remaining visual gaps in its commit/PR rather than adding a pass chronology
here. No new verifier, ledger, schema, ADR or scientific evaluation is needed
for routine presentation changes. A bounded [actual Windows screenshot review](../design/ui-20261012/README.md#actual-native-screenshot-review)
covers overview, native held-cell and unavailable-selection states at 1280×800
and 1440×900. It found and fixed clipped app-bar/track states and inspector density.
Other workspaces, devices/scales and independent assistive-technology review remain
open; these authored-replay frames are inspection/demo evidence.

## 15. Explicitly deferred

Docking/multi-window, qualified warning presentation pending its applicable
gates, waveform annotation editing/export and advanced trace controls, i18n,
theming beyond Console + print.
