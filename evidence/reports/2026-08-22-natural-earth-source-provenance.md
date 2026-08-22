# Natural Earth GIS-1 source-provenance evidence — 2026-08-22

## Scope and claim boundary

Public implementation commit `bf5f9c55cf3cba809349e8f1a17a6e9ac92b6afd`,
with final exact stacked PR #69 head
`333db17aa96675fe943691bf3534ebd11090bb64`, completes the source-provenance
boundary for the first GIS-1 offline context package. It does not yet generate,
bundle, decode, or render a map package.

This is class-5 registered synthetic/fault-input evidence plus class-6
component, conformance, source-identity, and terms-review evidence. It is not a
scientific benchmark, cartographic accuracy review, latency measurement,
warning-time result, supported-platform result, independent review, or
operational qualification.

## Authoritative source identity

The project pins the official Natural Earth Vector release `v5.1.2`, published
2022-05-13, at immutable commit
`f1890d9f152c896d250a77557a5751a93d494776`:

- release: <https://github.com/nvkelso/natural-earth-vector/releases/tag/v5.1.2>
- canonical repository: <https://github.com/nvkelso/natural-earth-vector>
- official terms: <https://www.naturalearthdata.com/about/terms-of-use/>

The machine-readable public inventory is
`assets/map-context/natural-earth-v5.1.2/source-inventory.json`. Its exact JSON
bytes have SHA-256
`85fbf5ab8e96ddb2f49c9acce1dad8d35b7c9b1a59a52709ae22ce8042b67cf0`.

| Artifact | Theme | Bytes | Raw-byte SHA-256 | Git blob SHA-1 |
| --- | --- | ---: | --- | --- |
| `LICENSE.md` | terms | 4,636 | `2631b5b39b6d1acc56de75235109b5af2dbb4b0ac5a127b6f06185977247fd4b` | `9dfbc3d55a4ab1dd758c253b2ee339888f632889` |
| `ne_110m_land.geojson` | 4.1.0 | 138,160 | `9e0729ee253ca7d7a5c4ae9395fb1902264c5377c52e224d13dd85010e2835d9` | `04811d72fff2701ec67587e30ad8942675b511e3` |
| `ne_110m_lakes.geojson` | 5.0.0 | 36,648 | `eb02ecc86c82004fccbf979058bfabbbd6c2d07968c7844d38eb1c9152d2ffc9` | `1225bab890f0b29f19089f9ce36820407ee34913` |
| `ne_110m_coastline.geojson` | 4.1.0 | 139,907 | `851f581ff5ffb844deed8ae1a9ce22e3c4bb3d74fa342cadb5d8e39b41ae7c3c` | `0dde16b6687ab562b2ca8864bb1b8828b4093c99` |
| `ne_110m_admin_0_boundary_lines_land.geojson` | 5.1.0 | 340,010 | `d42479fd79552cca4eec7f85fcdca717a790d29ff06be7676f1af0568c6d3f7c` | `7242ec1f6c8b9bbe46cd4982877d7af8afa2c1e0` |
| `ne_110m_populated_places_simple.geojson` | 5.1.2 | 166,071 | `0dbd25c9ad8bd797ddf164b067f563be5c16be2c002254eb594862377963f9dc` | `f89d94fbb541264c8ae5593b71a269dd3ca6ddbd` |

The six artifacts total 825,432 bytes. SHA-256 over the schema-1 domain
separator and length-framed artifact IDs, relative paths, lengths, and exact
bytes, sorted by artifact ID, is
`5df79026a0156aa7fbef76eeaa920eb9f04d509d3b2b417499e5dc6de0d4e2ee`.
Fresh retrievals from the six immutable commit URLs matched every recorded byte
count and raw-byte SHA-256 before the milestone was committed.

## Rights and publication boundary

Natural Earth states that all versions of its raster and vector map data are in
the public domain, that modification and redistribution are permitted, and that
permission and attribution are not required. The project nevertheless retains
the suggested citation `Made with Natural Earth.` in the source inventory and
root `NOTICE`.

This was a non-legal metadata review. The curated provenance record uses
`LicenseRef-Natural-Earth-Public-Domain`, records redistribution as allowed, and
does not infer a service guarantee, patent clearance, or rights for unrelated
formats, renderers, geocoders, or datasets.

No Natural Earth source payload or derived geographic package is tracked at
this milestone. The public commit contains only exact source identities, rights
metadata, build declarations, verifier code, and project-authored synthetic
test/fuzz material. The current `policies/PUBLISHING.md` boundary therefore did
not need expansion; a later derived-data commit must deliberately review that
boundary and its notices before publication.

## Admission and failure behavior

`eew-map-context` now owns strict schema
`eew.map-context.source-inventory/1`. Admission requires the caller to pin the
exact inventory JSON hash, source ID, release tag and commit, license
expression, source-snapshot hash, format/style identities, and tighter resource
limits. The pure library performs no file or network I/O.

The separate command

```text
cargo xtask map-context verify-natural-earth --source-dir <directory>
```

performs no download or fallback. It canonicalizes the caller directory and
each expected path, refuses path escape and non-files, checks the opened file's
declared size before content processing, bounds the read to declared size plus
one byte, and then requires exact per-file and framed-snapshot hashes. Its
successful path-free receipt reported:

```text
schema:                    eew.map-context.source-verification/1
inventory:                 natural-earth-110m-v5.1.2
inventory SHA-256:         85fbf5ab8e96ddb2f49c9acce1dad8d35b7c9b1a59a52709ae22ce8042b67cf0
source snapshot SHA-256:   5df79026a0156aa7fbef76eeaa920eb9f04d509d3b2b417499e5dc6de0d4e2ee
verified artifacts:        6
verified bytes:            825432
network access:            false
```

The inventory retains `FEATURECLA`, `MIN_ZOOM`, and `NE_ID` for administrative
boundary features so the later generator/renderer cannot silently treat claim,
disputed, indefinite, indeterminant-frontier, line-of-control, and international
classes as the same settled boundary. It retains bounded place-name, rank, zoom,
and identity attributes. These declarations do not yet prove that a generated
package preserves them; that is the next bounded gate.

## Engineering gates

The exact public milestone tree passed one uninterrupted local
`cargo xtask ci` on `x86_64-pc-windows-msvc` with Rust 1.97.0:

- 1,302/1,302 nextest tests, zero skipped;
- workspace and fuzz formatting, check, and strict Clippy;
- doctests and Rustdoc;
- root and fuzz dependency advisory, ban, license, and source policy;
- 22 EarthScope libmseed differential cases;
- fuzz smoke schema 7: eight targets, 115 reviewed files, 47,823 corpus bytes,
  and 27,021 deterministic cases;
- new source-inventory target: 11 synthetic files, 2,276 bytes, and 1,517 cases;
- typos, actionlint, and Taplo.

The source-inventory target has no sanitizer campaign yet. Its finite smoke
result is not a substitute for a pinned sanitizer run.

The matching generated machine inventory reports 15 workspace components and
527 provenance records: 504 locked Cargo packages, 17 curated records, and 6
internal references. Its scope explicitly includes curated external dataset/
model/provider records; it is provenance inventory evidence, not a release SBOM
or legal approval.

Hosted run `32602083396` at the exact head started zero steps in all twelve
jobs. GitHub annotated the run: `The job was not started because recent account
payments have failed or your spending limit needs to be increased.` It provides
no hosted, cross-platform, sanitizer, or coverage evidence. Local evidence is
accepted temporarily under ADR-0045 and does not erase the missing independent
evidence.

## Known limitations and next gate

- Natural Earth 1:110m is schematic world context, not a source for local
  boundary, shoreline, or distance decisions.
- Names and political geography are fixed to the 2022 snapshot and may be
  outdated, disputed, or inconsistent with an official local authority.
- The current Natural Earth 110m land webpage labels theme 4.0.0 while
  `VERSION.txt` at the pinned release commit reports 4.1.0. The immutable commit
  and verified bytes are authoritative for this inventory; the discrepancy is
  retained rather than normalized away.
- No roads, faults, terrain, population surface, administrative level 1,
  detailed islands, or site-specific features are selected.
- No decoder, generated package, renderer, cache, persistent attribution,
  context-on/off golden, or physical review exists yet.

The next bounded action is to implement a deterministic generator for these
verified inputs, emit the smallest schema-1 local package and manifest, prove
byte determinism and declared feature/point/label/resource bounds, and admit the
result while preserving the exact no-basemap fallback. No renderer work enters
that generator milestone.
