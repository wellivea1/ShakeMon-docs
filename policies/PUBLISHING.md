# Public Repository Boundary

Status: internal policy; publication is not yet authorized.

## Boundary

The working repository contains project contracts, provider audit records,
negative results, operator notes, and future claim-control material that are not
part of the initial public source repository. The public source archive contains
the implementation, build and CI configuration, synthetic test fixtures, root
`README.md`, application guides under `guide/`, official `LICENSE`, root `NOTICE`,
and the deliberately admitted Natural Earth-derived offline context boundary
described below. Source-local schema, fixture, research-tool and vendored-source
documentation stays with the public artifacts it explains, subject to review
and the applicable third-party notices.

The maintainer's 2026-11-14 request introduces ShakeMon as the preliminary app
name and authorizes a readable README with linked, reorganized documentation.
The new `guide/` pages are project-authored application and development guidance,
reorganized from the existing README with reader-oriented explanations. This
updates the earlier README-only documentation restriction in ADR-0003 for this
scope; it admits no private plans, evidence, provider payloads or UI references.
It does not authorize publication of the repository or its history.

Application-facing documentation must be self-contained in the reviewed source
archive. Links must resolve to included files or deliberately cited public
sources, not `internal/`, local paths, private datasets or excluded `docs/` files.

The reviewed external-data exception is limited to these exact public paths:

```text
assets/map-context/natural-earth-v5.1.2/source-inventory.json
assets/map-context/natural-earth-v5.1.2/build-recipe-v1.json
assets/map-context/natural-earth-v5.1.2/style-v1.json
assets/map-context/natural-earth-v5.1.2/manifest-v1.json
assets/map-context/natural-earth-v5.1.2/context-v1.json
```

Natural Earth states that its map data is public domain and permits modification
and redistribution without required attribution. The project voluntarily keeps
`Made with Natural Earth.` in the manifest and root `NOTICE`. The upstream
GeoJSON and terms payloads are not tracked. The derived package is fixed at
417,285 bytes and SHA-256
`245164375c795425ec7e439a6377e85f44bba9a7e8deca3b7b6f422fbb2c6bc7`;
its source inventory, build recipe, semantic style, and manifest are separately
hash-bound. This exception authorizes no other map, model, coefficient, provider
payload, reference catalog, or external dataset. Any such addition requires a
new deliberate policy and notice review.

The native console currently embeds `assets/map-context/western-us/relief.png`
and `assets/map-context/western-us/detail.json`. The exact local source export
also includes their builder and README. All four paths fall outside the
reviewed exception above. Two offline builds from the pinned inputs reproduced
the exported asset bytes. The [local verification
receipt](../../target/validation/western-us-map-release-boundary-d1f85bc-20261120.json)
records their hashes and the original archive version files. Review the four
paths and the root `NOTICE` before release. The [Natural Earth
terms](https://www.naturalearthdata.com/about/terms-of-use/) include the
upstream grant for North American road data, which the review must address.

The following paths remain outside the public source archive:

```text
AGENTS.md
internal/
docs/
```

`AGENTS.md` and `docs/` are marked `export-ignore` in `.gitattributes`.
`internal/` is excluded from the source repository and maintained in its separate
private repository. There is no tracked root `docs/` tree. Internal
source/reference material belongs under `internal/user sources/`; the defensive
`/docs` export rule remains in place. Reader-facing guides use `guide/` instead.

## Publication procedure

Do not mirror or push the full working repository to a public host. ADR-0010
resolves the project source-license choice, but it does not authorize
publication. After the remaining history, notices/SBOM, provider-rights,
provenance, security, and legal blockers are resolved:

1. select and review the exact source commit;
2. create a clean export with `git archive` so `.gitattributes` is enforced;
3. review the exported Markdown inventory against this boundary; verify that
   the README and its linked guides/contracts are included, their local links
   resolve within the archive, excluded paths are absent, `LICENSE` and `NOTICE`
   are present and byte-reviewed, and the five admitted context paths have their
   recorded exact hashes with no upstream GeoJSON companion;
4. run `cargo xtask ci` from the extracted archive;
5. use the internal provenance inventory to generate and review complete
   third-party notices/SBOM, provenance, Corresponding Source, and release
   metadata without replacing the official root license text;
6. initialize a separate public repository from the reviewed export;
7. preserve the internal source commit and export hash in the private evidence
   record.

The extracted archive must be tested outside any parent Cargo workspace. Its
ordinary test suite must not read `internal/` or another export-excluded path,
skip coverage because private records are absent, or require a private fixture
bundle. Repository lint commands must name their tracked inputs explicitly
rather than require `.git`-based discovery. Production commands may continue to require canonical internal
registrations and evidence paths; public unit tests exercise those boundaries
with bounded temporary or in-memory project-authored values.

This boundary is organizational, not a way to hide safety-relevant failures. Any
future public performance claim still requires the reports, incident disclosure,
and independent review mandated by the canonical governance plan. A report can be
published deliberately without exposing the entire internal working tree.
