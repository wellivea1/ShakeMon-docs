# ADR-0033: The map projection uses one scale on both axes

- Status: accepted
- Date: 2026-08-18
- Supersedes: nothing. Corrects the projection introduced in PR #29.
- Owning specification: `planning/14` §6.4.

## Context

`Projection::for_grid` mapped a grid's latitude and longitude extent onto the
viewport rectangle by scaling each axis independently to fill it. That is the
simplest possible mapping and it is what the map renderer shipped with.

It is also wrong in a way that only rendering revealed.

On the bundled scenario — a 3° × 3° region centred at 35.80°N, drawn into a
1255 × 860 px body region — the two axes ended up at different scales:

| Axis | Ground extent | Pixels | Scale |
| --- | --- | --- | --- |
| East-west | 271 km | 1255 | 4.63 px/km |
| North-south | 333 km | 860 | 2.58 px/km |

A factor of 1.79 between them. The visible consequences:

- Every wavefront rendered as an ellipse of roughly 1.8 : 1. A constant-velocity
  arrival field's isochrone is a circle on the ground; the map drew it as an
  ellipse and gave no indication that it had.
- The scale bar — a single bar, of a single length — was true horizontally and
  wrong vertically by that factor.
- Any judgement of the form "how far away is the front" depended on which
  direction the reader happened to look.

A map with two scales has no scale. This is not a matter of polish: distance is
the quantity an early-warning display exists to communicate, and the display was
misreporting it by nearly a factor of two in a direction-dependent way.

## Decision

The grid is fitted into the viewport at a **single** kilometres-per-pixel,
computed as the smaller of the two axis fits, and centred. The leftover width or
height is left unpainted.

`Projection` therefore distinguishes two rectangles:

- `content()` — where the grid is drawn. All cell geometry, isochrones, station
  markers, pin brackets, corner ticks, the scale bar, and graticule labels are
  placed against this.
- `viewport()` — what the caller offered. Retained so chrome can be positioned
  against the frame the reader sees.

East-west ground distance is measured along the grid's centre parallel. Away
from that parallel a linear longitude mapping compresses slightly; across a
region of this size the error is under one percent, and that is the accepted
cost of keeping a rectilinear grid whose cells are defined in degrees.

## Consequences

- Letterboxing. A grid whose degree extent does not match the viewport's aspect
  leaves margins. This is correct and visible: the margin is where there is no
  data, and the corner ticks now genuinely mark where the data stops rather than
  marking the panel edge.
- Golden frames were regenerated and reviewed. The nine references are now
  letterboxed, and the wavefronts in them are circular.
- The scale bar became meaningful, so it was moved to the bottom right per
  §6.4 (it had been drawn bottom-left, through the `EXPERIMENTAL` watermark).
- Three tests hold the property: `the_projection_uses_one_scale_on_both_axes`
  compares km-per-pixel between the axes across three viewport shapes;
  `the_fitted_content_is_centred_inside_the_viewport`; and
  `a_circular_wavefront_renders_circular`, which builds a radial distance field,
  extracts an isochrone, and asserts its projected bounding box is square within
  5%. The last is the one a reader would actually notice.

## Alternatives considered

**Keep the stretch and label the axes separately.** Two scale bars, one per
axis. Rejected: it makes the reader do the correction, and no reader corrects an
ellipse back into a circle by eye.

**Choose grid bounds whose degree aspect matches the window.** Rejected: it
makes the scenario responsible for the window's shape, breaks the moment the
window is resized, and does nothing for grids that arrive from a product.

**A proper map projection (transverse Mercator, Albers).** Deferred, not
rejected. The grid product defines its cells as a regular latitude/longitude
lattice, so a conformal projection would curve the cell boundaries and the
renderer would have to decide what a cell's shape means. Worth revisiting when
regions grow large enough that the single-parallel approximation matters —
above roughly 10° of longitude — and it is recorded in `planning/14` §15 as
deferred rather than settled.
