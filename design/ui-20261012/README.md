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
