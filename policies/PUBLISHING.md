# Public Repository Boundary

Status: internal policy; publication is not yet authorized.

## Boundary

The working repository contains project contracts, provider audit records,
negative results, operator notes, and future claim-control material that are not
part of the initial public source repository. The public source archive contains
the implementation, build and CI configuration, synthetic test fixture, root
`README.md`, official `LICENSE`, and root `NOTICE`. It contains no other
Markdown document.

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
3. verify that `README.md` is the only exported `*.md` path and that `LICENSE`
   and `NOTICE` are present and byte-reviewed;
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
