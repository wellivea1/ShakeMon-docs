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
The previous verified Opus UI advisory remains the design input. No new successful
consultation or independent review is claimed. These six frames are inspection/demo
evidence; populated scientific site references, editor/delete interaction, other
devices/scales and independent assistive technology still need their relevant checks.
