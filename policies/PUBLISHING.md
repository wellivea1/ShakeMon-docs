# Public Repository Boundary

Status: internal policy; publication is not yet authorized.

## Boundary

The working repository contains project contracts, provider audit records,
negative results, operator notes, and future claim-control material that are not
part of the initial public source repository. The public source archive contains
the implementation, build and CI configuration, synthetic test fixtures, root
`README.md`, official `LICENSE`, root `NOTICE`, and the deliberately admitted
Natural Earth-derived offline context boundary described below. It contains no
other Markdown document.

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

The following paths are internal and marked `export-ignore` in `.gitattributes`:

```text
AGENTS.md
internal/
docs/
```

There is no tracked root `docs/` tree. Internal source/reference material belongs
under `internal/user sources/`; the defensive `/docs` export rule prevents an
accidental future root document tree from entering an export before the boundary
is deliberately revised.

## Publication procedure

Do not mirror or push the full working repository to a public host. ADR-0010
resolves the project source-license choice, but it does not authorize
publication. After the remaining history, notices/SBOM, provider-rights,
provenance, security, and legal blockers are resolved:

1. select and review the exact source commit;
2. create a clean export with `git archive` so `.gitattributes` is enforced;
3. verify that `README.md` is the only exported `*.md` path, that `LICENSE` and
   `NOTICE` are present and byte-reviewed, and that the five admitted context
   paths have their recorded exact hashes and no upstream GeoJSON companion;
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
