# Natural Earth GIS-1 deterministic package evidence — 2026-08-22

## Verdict and scope

Engineering gate **E: pass** for deterministic offline generation, exact-byte
admission, bounded schema-1 decoding, retained context semantics, and the
derived-data publication boundary. The exact final tested public commit is
`9a552bc1858e2b05c755bfb1377817f5dabc7b2d`, tree
`64cefca47e1d2a608abb147d5942e30ea8855819`; PRs #70 and #71 are merged through
public main `a1af0cff4b8a1f2c4646503ed524d1bae8164e2a`.

This is evidence class 5 registered synthetic/fault injection plus class 6
component, conformance, and analytical evidence. It is not cartographic-
accuracy, official-boundary, scientific, warning-time, latency, renderer,
supported-platform, independent-review, or operational evidence. No software-
completion row changes state in this milestone.

The adjacent machine report has SHA-256
`463ba2e60f27d405feba66703363b7c492b8e022f3a7179834d96fffe71cae66`.
The fresh 528-record provenance inventory
`2026-08-22-natural-earth-package-provenance.json` has SHA-256
`1ea1cc15b24a09dab564098bfb2ca386212f8b6f5f83a188dab7b17ae097a001`.

## Exact source and deterministic build

The generator consumes only the six artifacts admitted by Natural Earth source
inventory SHA-256
`85fbf5ab8e96ddb2f49c9acce1dad8d35b7c9b1a59a52709ae22ce8042b67cf0`.
Their length-framed snapshot SHA-256 is
`5df79026a0156aa7fbef76eeaa920eb9f04d509d3b2b417499e5dc6de0d4e2ee`:
six files and 825,432 exact bytes at release `v5.1.2`, commit
`f1890d9f152c896d250a77557a5751a93d494776`.

The fixed recipe is 4,469 bytes, SHA-256
`82ae8a25b5dcbbbbda5bb6b73e16378fc1c81ec68e9a7bc83fcbe0931862c6c5`.
It fixes layer/feature/part/ring/attribute ordering, nearest-microdegree
quantization with halves away from zero, serialization, timestamp, filters,
failure behavior, and expected counts. The generator performs no fetch or
fallback, rejects existing outputs, and compared two independent in-memory
builds byte-for-byte before writing.

The semantic style is 2,511 bytes, SHA-256
`d4abec7a09b4772b4eac7b683b19efe296415eed3e4c6c06b0230b606f28baab`.
It carries semantic roles and ordering only; there are no physical renderer
tokens in this milestone.

## Exact output and bounded work

The manifest is 5,067 bytes, SHA-256
`726bbfd54c0d94b637ed8050ad4db024a9b8ac901dc5ddf679290190949d7ba2`.
The uncompressed package is 417,285 bytes, SHA-256
`245164375c795425ec7e439a6377e85f44bba9a7e8deca3b7b6f422fbb2c6bc7`.

| Layer | Features | Coordinate tuples | Label candidates |
| --- | ---: | ---: | ---: |
| land | 127 | 5,143 | 0 |
| lakes | 24 | 465 | 0 |
| coastline | 134 | 5,128 | 0 |
| admin-boundaries | 331 | 3,108 | 0 |
| places | 243 | 243 | 243 |
| **Total** | **859** | **14,087** | **243** |

Exact decoded bounds are −180,000,000/−90,000,000 to
180,000,000/83,645,130 signed microdegrees. Manifest package, decompressed, and
storage ceilings are exactly 417,285 bytes; feature, point, and label ceilings
are exactly 859, 14,087, and 243; network request and byte ceilings are zero.

The package retains all six observed administrative boundary classes rather
than treating them as settled equivalents: 300 international, 17 disputed,
seven line-of-control, five indefinite, one claim, and one indeterminant-
frontier feature. Unknown classes are refused. This preserves the source's
disagreement semantics; it does not endorse or resolve any claim.

## Decoder and failure behavior

Package bytes must pass exact size and SHA-256 checks before the format decoder
can receive them. The decoder has an independent 16 MiB pre-parse ceiling and
checks exact manifest/source/style/build identity, ordered layers, contiguous
source indices, every retained attribute, layer/geometry compatibility,
EPSG:4326 coordinate bounds, nondegenerate lines, closed nondegenerate rings,
exact extrema, exact counts, and every manifest resource ceiling. The style
byte verifier has an independent 64 KiB ceiling. Neither library boundary has
file or network I/O.

Registered tests rehash deliberately corrupted package bytes into a matching
test manifest and still prove refusal of count drift, skipped source indices,
out-of-range coordinates, open rings, third coordinates, and unknown fields.
Additional tests cover style substitution, source path escape, missing/non-file
inputs, size/hash/snapshot disagreement, and create-new output refusal. No
renderer or cache was added, and the no-basemap rendering path was not modified.

## Gates

One uninterrupted `cargo xtask ci` at exact final commit `9a552bc` passed on
Windows x64/MSVC with Rust 1.97.0:

- 1,311/1,311 nextest cases, zero failed or skipped;
- formatting, workspace/fuzz checks, and strict Clippy;
- doctests and warning-free Rustdoc;
- root and fuzz dependency advisory/license/source policies;
- the 22-case EarthScope libmseed differential verifier;
- exact bundled-context verification;
- fuzz smoke schema 8: nine targets, 125 reviewed files, 47,940 encoded bytes,
  and 28,107 cases;
- context-package fuzz lane: ten reviewed directives, 117 bytes, 1,086 cases,
  corpus SHA-256
  `c06afc7b7d98c046e76e8a923dd12e76ede4d0b8b331b03237572564e40b5eda`;
- typos, actionlint, and Taplo.

The finite package smoke lane is not sanitizer evidence. Hosted runs
`32604826740` and `32605352758` each rejected all 12 jobs before any step ran;
GitHub reported failed recent payments or an Actions spending limit. They
provide no Linux, macOS, additional-Windows, sanitizer, or coverage evidence.

## Rights and publication boundary

Natural Earth states that its map data is public domain and may be modified and
redistributed without required attribution. The project voluntarily retains
`Made with Natural Earth.` in the manifest and root `NOTICE`. Upstream GeoJSON
and terms payloads are not tracked. The internal publication policy now admits
only the exact inventory, recipe, style, manifest, and derived package paths;
it authorizes no other external map or dataset. This was a non-legal metadata
review, not release legal approval or a complete release SBOM.

The public provenance generator was corrected in PR #71 to state that one
derived external cartographic package is present while no external scientific
dataset is adopted. Carrying the earlier “no external datasets” assertion
forward would have been false.

## Remaining GIS-1 work

The next bounded action is a client-owned cancellable local loader and renderer
for the already admitted package: land, water, coastline, boundary-class
patterns, and deterministic bounded place labels below all scientific layers,
with persistent attribution. It must add context-on/off exact goldens, preserve
the byte-exact no-basemap fallback, and keep renderer/style failure from
interrupting science before any physical-display review.
