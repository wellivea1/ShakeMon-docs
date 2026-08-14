# GPL-3.0-only adoption and consumed-lineage compatibility evidence

- Date: 2026-08-13
- Iteration: 0
- Evidence class: documentary inspection and deterministic component evidence
- Decisions: [ADR-0010](../../decisions/0010-gpl-3-only-project-license.md)
  and [ADR-0011](../../decisions/0011-consumed-audit-lineage-and-live-preflight.md)
- Verdict: project-license adoption and local compatibility gates pass; public
  distribution and operational/scientific qualification remain blocked

## Bounded result

The maintainer-selected project license is now `GPL-3.0-only`. The repository
contains the exact official GPLv3 text, uniform Cargo metadata, an explicit
scope/exclusion notice, contributor terms, dependency-policy enforcement, and a
current machine-readable provenance observation. The continuous-execution
contract now treats a bounded milestone as a commit unit and does not stop after
routine checkpoints.

This work does not authorize a public repository, provider capture, waveform or
metadata redistribution, scientific processing, a public service, or warning
claims. Provider data, external catalogs and standards, models, weights,
datasets, coefficients, patents, and separately licensed files remain outside
the project license unless their own rights record says otherwise.

## License and history evidence

- Root `LICENSE`: official GNU GPLv3 plain text, 35,149 bytes, SHA-256
  `3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986`.
- Root `NOTICE`: 2,216 bytes, SHA-256
  `81647e30d170cdded780c8f59a43b2383475c2cb0c38c5c0c5b122bf1f4a4c54`.
- `cargo metadata --locked --format-version 1 --no-deps` reports
  `GPL-3.0-only` for all six workspace packages; every package remains
  non-publishable.
- `fuzz/Cargo.toml` independently declares `GPL-3.0-only`.
- `deny.toml` allows the selected project expression and checks private
  workspace packages rather than ignoring their missing license.
- `git shortlog -sne --all` at baseline commit
  `509664c75c07dd2efd72361de1df0ecf2b8f0588` reports 48 commits under one
  configured identity, `Codex <codex@local.invalid>`, and no other committed
  author identity. This is not proof of legal ownership, employer clearance, or
  contributor authority.
- Imported internal reference catalogs retain `UNKNOWN` redistribution rights
  and remain excluded from the public export.

No copyright-holder name was invented. Contributions are inbound under
`GPL-3.0-only`, with contributors responsible for submission rights and
third-party disclosure; no CLA or copyright assignment is currently used.

## Provenance evidence

The current machine observation is
[`2026-08-13-gplv3-provenance-v2.json`](2026-08-13-gplv3-provenance-v2.json):

- schema `eew.provenance-inventory/1`;
- generated at `2026-08-13T06:25:08.9837483Z`;
- 424,003 bytes;
- SHA-256
  `84c6aebde27d4c620a33018e165a652dd9b2820ac25258fb516a091e9e223198`;
- 196 total records: 174 locked Cargo packages, 16 curated records, and six
  internal reference catalogs; and
- all six workspace components and the synthetic transport fixture recorded as
  `GPL-3.0-only`, while provider and external-reference rights remain separate.

The earlier immutable observation
[`2026-08-13-gplv3-provenance.json`](2026-08-13-gplv3-provenance.json) is
424,003 bytes with SHA-256
`0d94157a29ac559801c2979a84921dbe9849c19665ee5e962da5494d08d89218`.
It was generated before the compatibility correction and is preserved rather
than replaced. The Cargo package/license graph is identical; the version-2
observation supersedes it for the completed checkpoint.

## Aggregate failure and compatibility correction

The first `cargo xtask ci` attempt passed formatting, root/fuzz checks, and
warning-denied Clippy, then nextest failed 13 successor tests. Every failure was
caused by ADR-0009's registration loader comparing the current root manifest
with the consumed execution's frozen hash. Adding the SPDX field changed
`Cargo.toml` without changing dependencies or executable behavior. No provider
command, resolver, socket, external network test, or evidence write occurred.

ADR-0011 preserves the original registration, compiled dependency hashes,
source review, fixture result, live result, and reports. Registration loading
now validates immutable registration identity and semantics independently. The
live path still runs the historical dependency check before clock/transport
construction; because its create-new result already exists, the consumed
command stops even earlier. A synthetic internal expected-file seam proves
exact success and mutation failure without copying old manifests into fixtures.

Focused `cargo test -p xtask successor --all-features` then passed all 10
successor cases. The current GPL-modified repository still fails the historical
live dependency contract, as required; the frozen hashes were not updated.

## Commands and gate outcomes

Commands actually run for this checkpoint include:

```text
git -c safe.directory=C:/Users/welli/Documents/Seismic Code shortlog -sne --all
Invoke-WebRequest -UseBasicParsing -Uri https://www.gnu.org/licenses/gpl-3.0.txt
Get-FileHash -Algorithm SHA256 -LiteralPath LICENSE,NOTICE
cargo metadata --locked --format-version 1 --no-deps
cargo test -p xtask provenance --all-features
cargo deny check licenses
cargo deny --manifest-path fuzz/Cargo.toml check licenses
cargo xtask provenance --output internal/evidence/reports/2026-08-13-gplv3-provenance.json
cargo test -p xtask successor --all-features
cargo xtask ci
cargo xtask provenance --output internal/evidence/reports/2026-08-13-gplv3-provenance-v2.json
```

| Gate | Outcome |
|---|---|
| Official GPL text markers/size/hash | pass |
| Root workspace Cargo metadata | pass; 6/6 `GPL-3.0-only` |
| Curated provenance JSON strict parse | pass |
| Focused provenance tests | pass; 4/4 |
| Root dependency-license policy | pass; unmatched fuzz-only NCSA exception remains visible |
| Fuzz dependency-license policy | pass; unmatched BSD-3-Clause/ISC allowances remain visible |
| First aggregate attempt | fail; 13 consumed-registration dependency-coupling failures, no network work |
| Focused ADR-0011 successor tests | pass; 10/10 |
| Corrected `cargo xtask ci` | pass; 131/131 nextest, doctest, Rustdoc, both deny graphs, 55-file/13,097-case fuzz smoke, spelling, Actions lint, and TOML formatting |
| Hosted Linux/macOS/Windows CI | not run/observed |
| Public export from exact committed checkpoint | not run yet; requires the checkpoint commit |

The passing aggregate ran from the exact uncommitted checkpoint tree. A
clean-commit aggregate rerun and `git archive` rehearsal are required before the
publication-boundary evidence is closed.

## Dependencies and residual risks

No third-party dependency was added or upgraded. Cargo lockfiles are unchanged.
The project license is no longer an unresolved strategy choice, but public
distribution remains blocked by authorship/authority review, complete
third-party notices/SBOM, exact export review, security review, and qualified
release approval. Provider retention/redistribution, region selection,
scientific patent/FTO, operator responsibility, signing keys, prospective
evidence, and independent review remain separate.

The next bounded action after committing and rehearsing this checkpoint is the
offline FDSN station-text compatibility review. It must make no provider request
and must record an ADR before parser semantics or a successor live registration
change.
