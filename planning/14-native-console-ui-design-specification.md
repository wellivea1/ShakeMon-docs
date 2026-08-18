# Native Console UI Design Specification and UX Guidelines

_Last reviewed: 2026-08-18. Owning stack decision: ADR-0032._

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
┌──────────────────────────────────────────────────────────────┐
│ disclaimer strip (22 px, always visible, non-interactive)    │
├──────────────────────────────────────────────────────────────┤
│ app bar (36 px): event id · clock readouts · global status   │
├────────────┬────────────────────────────────┬────────────────┤
│ status     │                                │ inspector      │
│ rail       │            map                 │ (336 px,       │
│ (264 px,   │        (fills remainder,       │  min 280,      │
│  min 220,  │         min 640×480)           │  collapsible)  │
│  collapses │                                │                │
│  to 44 px  │  [layer toolbar]   [legend]    │                │
│  icon rail)│                                │                │
├────────────┴────────────────────────────────┴────────────────┤
│ timeline / transport bar (96 px)                             │
└──────────────────────────────────────────────────────────────┘
```

Decision banners (§8.4) insert between app bar and the three-column region
when active; they push content down once and reserve one row — they do not
overlay the map and are never modal.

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
| Amber | `#FFB454` | S phase | ✔ |
| Red | `#F0454F` | rupture (fault patches) | ✔ |
| White | `#FFFFFF` | hypocenter marker; pin brackets | ✔ |
| Inferno ramp | §5.4 | field magnitude only | ✔ |

The chrome `warn` amber and the S-phase amber are different tokens on
different planes; the rule that keeps them unambiguous is planar: semantic
colors never paint the map, phase colors never appear in chrome.

**Casing invariant.** Every phase-front stroke is drawn in two passes: a 4 px
`canvas` under-stroke beneath a 2 px hue stroke. This guarantees local edge
contrast against *any* field color beneath, which is what licenses the ramp
and the S amber to coexist. Front legibility must never depend on what the
field happens to be.

### 5.4 Field magnitude ramp (continuous, physical measures)

Perceptually ordered, monotonic in L*, dark-native (low end sits just above
`canvas`, high end is the brightest thing on the map — on a dark instrument,
**brightness is intensity**). Linear interpolation in sRGB between anchors:

| t | Hex | ~L* |
| --- | --- | --- |
| 0.00 | `#150F27` | 7 |
| 0.20 | `#48196B` | 22 |
| 0.40 | `#94235E` | 38 |
| 0.60 | `#D24A43` | 53 |
| 0.80 | `#F5904B` | 69 |
| 1.00 | `#F8DE5C` | 88 |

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
classes sampled from the same inferno family so physical and intensity
surfaces feel like one instrument:

| MMI | Console hex | | MMI | Console hex |
| --- | --- | --- | --- | --- |
| I | `#150F27` | | VI | `#B93452` |
| II | `#2A1348` | | VII | `#D24A43` |
| III | `#48196B` | | VIII | `#E76D43` |
| IV | `#6C1D6C` | | IX | `#F5904B` |
| V | `#94235E` | | X+ | `#F8DE5C` |

Reports on white paper instead use the ShakeMap-conventional palette (§12)
for community familiarity; the two are never mixed on one surface.

### 5.6 Overlays: honesty encodings

| State | Encoding |
| --- | --- |
| Missing / unsupported cell | **unpainted** (`canvas` shows) + 1 px dotted `border-strong` cell outline |
| Extrapolated | painted + hatch H1: 45° lines, 1 px, **10 px** pitch, `canvas` @ **30%** |
| Stale (age > threshold) | chroma **−55%** + hatch H2: 135° lines, 1 px, **9 px** pitch, `canvas` @ **32%** |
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
grid, and the opacities and chroma reduction are lower. Hatching must say "this
cell is qualified", not obliterate the value it qualifies. Any future change to
these numbers is reviewed on a rendered frame, not in this table alone.

Cell rendering is exact by default: the grid is the product; nearest-neighbor
texture sampling, no smoothing. A "smooth display" toggle exists, is off by
default, and is labeled *cosmetic* — planning/12 §9.3.

## 6. Map rendering specification

### 6.1 Wavefronts

- **Authoritative input** is the arrival-time field (planning/12 §4). The
  front drawn at clock `t` is the isochrone `nominal_s = t` extracted from the
  fixed field revision. Rendering at 60 fps evaluates the same fixed field at
  a continuously interpolated clock — clock interpolation is exact, not
  scientific invention.
- P: 2 px solid `#41C6F2`, cased. S: 2 px dashed 7–4 `#FFB454`, cased. The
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
- Ring encodes health: 2 px `text-primary` = reporting · hollow
  `text-tertiary` = stale/silent (+ age text) · `fail` red + notch = clipped.
- Labels: 10 px mono, right-offset 9 px, collision-culled by priority
  (pinned > clipped > highest value > rest).
- Station symbols always render above modeled fields (planning/12 §9.1).

### 6.4 Map chrome

- **Product identity chip** (top-right, persistent): kind + measure +
  qualification, e.g. `OBSERVATION-UPDATED · PGA · DEV-UNQUALIFIED`. The
  dominant surface is never ambiguous.
- **Layer toolbar** (top-left, inside map): icon+label toggle buttons —
  P front, S front, uncertainty bands, rupture, stations, extrapolation,
  support veil, age fade. Grouped in a `surface-2` strip.
- **Legend** (bottom-left, collapsible, default open): ramp bar with domain
  endpoints and units, MMI steps when MMI is dominant, hatch swatches with
  names, phase line samples, station ring key. The legend is generated from
  the same tokens that paint the map — it cannot drift.
- **Scale bar + graticule** bottom-right; graticule `grid-line` at 0.5°.
- Corner watermark `EXPERIMENTAL` 10 px `text-tertiary` — persistent even in
  screenshots.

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

Top-to-bottom: **Pipeline** (one row per stage — Acquisition, Admission,
Continuity, DSP, Detection, Association, Products — light + name + last-event
age; unimplemented stages honestly show `not implemented`, `text-tertiary`,
no light) · **Events** (id, magnitude with state, lifecycle badge, age;
selected row `selection-bg`) · **Products** (kind chip, revision, age) ·
**Scenario** (replay mode: name, canonical hash 8-hex, fault-ledger count).

### 8.2 Inspector (right)

Sections, in the reading order of §2.8:

1. **Target** — lat/lon, cell id, distance & azimuth to hypocenter.
2. **Arrivals** — P and S state lines with interval and controlling patch:
   `P in 3.2 ±0.4 s · patch p003-014` / `S arrived`.
3. **Products table** — the pinned cell across *all* kinds: value, σln,
   support, age, flags (columns fixed; kinds as rows; the dominant kind's row
   subtly `selection-bg`). This is the comparison mechanism — planning/12
   §9.1's persistent distinctions without dual dominant maps.
4. **Station** (when a station is pinned) — channels, health, last values.
5. **Provenance** — product ids, source revision chain, model id, hashes
   (truncated, expandable), qualification chip.

Hover shows the same panel transiently with a `text-tertiary` header
`(hovering)`; a pinned target holds with white brackets on the map until Esc.

### 8.3 App bar

Event identity (or scenario name) left; center: dual clock (replay + UTC);
right: global status chips (pipeline summary, decision count, `REPLAY` badge
in info colors — a live-mode badge would be `fail`-colored and cannot exist
until live mode exists).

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

## 9. Interaction and keyboard

Full keyboard operability. Focus ring: 2 px `accent`, 2 px offset, always
visible on keyboard focus.

| Key | Action |
| --- | --- |
| Space | play/pause |
| ← / → | step ±0.1 s |
| Shift+← / → | step ±1 s |
| Ctrl+← / → | previous / next timeline mark |
| Home / End | start / end |
| 1–6 | speed presets ×0.25…×8 |
| P / S / R / U | toggle P front / S front / rupture / uncertainty |
| G | cycle dominant product kind |
| L | legend toggle |
| I | inspector collapse toggle |
| Esc | clear pin |
| F | fit map to grid |
| F1 | shortcut overlay |
| Ctrl+E | export event report |
| Ctrl+D | export diagnostic bundle |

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

## 11. Performance and determinism budgets

| Budget | Value |
| --- | --- |
| Frame time | ≤ 8 ms at 1280×800 on integrated GPU |
| Input → photon | < 50 ms |
| Paused repaint | on input only (reactive; no idle burn) |
| Field texture upload | on revision change only |
| New revision → on-screen | ≤ 250 ms |
| Cold start → first frame (bundled scenario) | < 1.5 s |
| RSS with bundled scenario | < 400 MB |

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
1. **Golden frames.** `eew-viz` renders the frozen vector offscreen
   (1280×800) at T ∈ {1.0, 3.0, 5.0, 7.5, 20.0} across four layer
   configurations, plus one desaturated variant. Committed references;
   comparison tolerance mean ΔE ≤ 1.0, max per-channel Δ ≤ 3. Reference
   hashes recorded beside the fixture manifest.
2. **Ramp law tests.** Monotonic L* for the continuous ramp; stepped MMI
   classes distinct by ΔE ≥ 8 between neighbors.
3. **Contrast tests.** WCAG ratios computed from §5.1 tokens; the build fails
   if a floor is violated.
4. **Formatter tests.** Every rule in §4's table, including the impossibility
   of a negative countdown and the `—`/state rendering of unavailable.
5. **§21 early-viewer acceptance** (campaign prompt) demonstrated on the
   native console, at which point `apps/eew-viewer` is deleted (ADR-0032).

## 15. Explicitly deferred

Docking/multi-window, live-mode chrome (blocked by claim boundary until its
gates), waveform trace viewport typography (specified when the trace panel is
implemented), i18n, theming beyond Console + print.
