# Native UI integration concepts

These are authored image-generation concepts, not screenshots or scientific
evidence. The built-in `image_gen.imagegen` tool produced them from the
maintainer's preferred analyst-console image and the navigation-only reference
in `C:/Users/Guardian/Desktop/EEW UI plan`. [Manifest](manifest.json) records
original inputs and output hashes. Native products, grids, clocks, rights and
presentation rules remain authoritative; illustrated geographic detail, values,
icons and affordances are not implementation commitments.

- [Map selection](map-selection.png): larger selected-station and source cards,
  a separate site reference, and an original-unit station strip.
- [Compact map inspector](map-compact-inspector.png): a slimmer inspector with
  compact disclosures, selected-site context, and separate observed motion.
- [Sites workspace](sites-workspace.png): discoverable local site actions and
  separate overview, arrivals, motion, policy and identity sections.

The maintainer selected the first map's clear selection with the second map's
compact panels as the integration direction. The first implementation combines
clear selection with compact presentation.
Sites now has a navigation destination and focused tabs; original coordinates
are shown in Details rather than the default overview. No generated bitmap
is embedded as a working control or scientific map. The concepts' sample motion,
waveform units, support labels and map detail must be checked against actual
products before implementation. Qualified impact remains unavailable.

[Generation prompts](prompts.txt) retain the final prompt set. The existing
[presentation owner](../../planning/14-native-console-ui-design-specification.md)
records the Claude consultation and implementation priorities. Routine UI work
uses focused checks and one integrated milestone check; no new ADR or scientific
evaluation report is warranted.

## Actual native screenshot review

The 2026-10-12 review used the running Windows wgpu console and a separate local
daemon serving the unchanged bundled synthetic replay. These are inspection/demo
screenshots, separate from the generated concepts above:

- [Overview, 1280×800](native-review/overview.png).
- [Held original arrival cell, 1440×900](native-review/native-held-cell.png).
- [Unavailable original-field selection, 1280×800](native-review/unavailable-selection.png).

The first pass exposed a wrapped/clipped observation count, truncated absence
states in the track inventory and a layer pane pushing selected-cell details
below the fold. The second pass confirms readable counts, compact supporting
controls and fully visible native cell identity, coordinates and arrival interval.
The selected native grid supplies its own row/column/index and held-cell outline;
the painted field retains its original track and scale. Missing selection retains
its identity and displays no values. Long technical identities still truncate with
full hover/accessibility text. [Execution](native-review/execution.json) retains
actual commands, binary/source hashes and PNG hashes. Raw first-pass captures and
logs remain in `target/validation/native-review-v1-20261012`.

This bounded Windows map review covers these three states. The Sites review is
below; waveform/live motion-only windows, other devices/scales and independent assistive-technology
review remain open; it provides no scientific or operational qualification.

## Actual Sites screenshot review

The running Windows wgpu console was reviewed with two explicitly authored manual
site records and the original bundled synthetic replay. A new isolated registry
was loaded by the real daemon; its bytes remained unchanged across capture.

- [Overview at 1280×800](sites-review/overview-small.png) and [1440×900](sites-review/overview-large.png).
- [Arrivals](sites-review/arrivals-small.png), [Motion](sites-review/motion-large.png),
  [Details](sites-review/details-small.png) and [inactive selection](sites-review/inactive-small.png).
- [Execution and hashes](sites-review/execution.json); [authored registry](sites-review/authored-site-registry.json).

The dedicated view now separates the bounded scrollable catalogue from a detail
pane of at most 680 points. It reuses the existing private command workflow and
keeps edit/delete and all tabs near the selected site. The map sidebar retains
its stacked layout. A recapture exposed a second-site clipping defect: the list
had been allocated zero height. The regression failed before the height fix and
passes afterward; both site labels are now visible. Overview qualifications and
the separate missing/inactive states fit the reviewed viewport. Exact coordinates
remain confined to Details in both layouts. These records contain authored
coordinates, not saved user locations. First/second-pass captures remain unchanged
under `target/validation/sites-review-v1-20261012` and `sites-review-v2-20261012`.

A fresh read-only Opus 5.5 Max attempt was refused by the CLI session limit;
[unusable attempt](../../../target/validation/claude-opus-5-5-sites-screenshot-review-20261012-execution.json).
The retry after its stated reset succeeded with actual `claude-opus-5-5`, effort
`max`, in 386.203 seconds. It reviewed the published e4979f0 implementation and
its five supplied native frames using only Read/Grep/Glob. The exact
[advisory](sites-review-refined/opus-review.txt) and
[CLI execution](sites-review-refined/opus-execution.json) remain advisory evidence.

The refinement uses deliberate two-line site captions, a readable original-case
title and bounded left-aligned wrapping fields. A long original identity value
overlapped its label at 360 points; a paint regression reproduced the failure
and passes at both 360 and 680 points after the fix. Selecting a different site
from the list or map resets Details to Overview, requiring a fresh coordinate
disclosure choice. Selecting the same site retains its tab, and other tabs remain
unchanged. The disconnected mutation reason precedes detail content and armed
deletion has a warning colour. The Policy recapture exposed a blank absent-preview
state; it now explicitly says no recorded preview is available or inferred.

The ten final actual native frames bind source 7206384 and unchanged authored
registry bytes; earlier captures and the first published six frames remain intact.

- [Overview at 1280×800](sites-review-refined/overview-small.png) and [1440×900](sites-review-refined/overview-large.png).
- [Arrivals](sites-review-refined/arrivals-small.png), [Motion](sites-review-refined/motion-large.png),
  [Details](sites-review-refined/details-small.png), [inactive selection](sites-review-refined/inactive-small.png),
  [Policy](sites-review-refined/policy-small.png) and [Review](sites-review-refined/review-small.png).
- Map Sites [Overview](sites-review-refined/map-overview.png) and [Details](sites-review-refined/map-details.png)
  requests show the catalogue in the existing resizable scroll pane. Selected
  detail starts below its initial fold; these frames do not prove native map
  detail readability. The narrow field paint test and both-layout accessibility
  checks cover their stated boundaries.
- [Final execution and hashes](sites-review-refined/execution.json);
  [authored registry](sites-review-refined/authored-site-registry.json).

These frames are Windows inspection/demo evidence, not scientific or independent
qualification. Populated scientific site references, editor/delete interaction,
disconnected native windows, many sites, narrow/scaled devices and independent
assistive technology still need their relevant checks. The capture setup remains
bounded to this authored replay with map context; generic live/no-map readiness
is not established.

## Backend replay motor UI regression

[Overview at 1280×800](replay-clock-review/overview.png) and the
[held-arrival inspector at 1440×900](replay-clock-review/held-arrival.png) were
captured and inspected from the actual Windows wgpu console after removing
automatic frame-sized Step requests. Transport controls, T+40.00 end state,
experimental/no-warning labels and original native-cell references remain readable.
[Execution and binary/source hashes](replay-clock-review/execution.json) bind the
checked patch to these completed, paused authored-demo views. They do not prove
playing-window interaction or performance; the actual daemon reconnect/partial
frame regression separately checks backend progression without rendering.
