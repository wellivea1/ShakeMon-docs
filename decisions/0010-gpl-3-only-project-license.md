# ADR-0010 — Adopt GPL-3.0-only for project-authored material

- Status: accepted
- Date: 2026-08-13
- Decision owners: repository maintainer
- Related iteration/gates/risks: Iteration 0; SC-RS-06, SC-RS-07; R7, R12, R18
- Supersedes: the unresolved project-license dispositions in ADR-0001,
  ADR-0008, ADR-0009, and section 1 of the licensing/governance plan; historical
  dependency and provider-rights evidence remains unchanged

## Context

The repository has useful Rust groundwork, deterministic synthetic evidence,
and 48 commits, but its project-authored material had no outbound license. That
made even the synthetic fixture and source export legally ambiguous and left
Cargo workspace metadata as `UNKNOWN`. The maintainer has now selected the GNU
General Public License version 3 only and directed that the earlier permissive-
core versus integrated-copyleft choice not be reopened.

History inspection at commit
`509664c75c07dd2efd72361de1df0ecf2b8f0588` found 48 commits under one configured
identity, `Codex <codex@local.invalid>`, and no merged external contributor
identity. A Git identity is not a legal-person or rights determination. The
imported internal reference catalogs retain unknown redistribution rights and
are excluded from the public export. No external waveform, station-metadata
body, model, weight, dataset, scientific coefficient, or scientific
implementation is present in the public source boundary.

## Decision drivers

- Scientific effect: none; a source license cannot establish scientific merit.
- Critical-path latency: none.
- Reliability/failure containment: one clear license expression is easier to
  audit than an unlicensed or per-crate mixture.
- Determinism/replay: the license and notice are hashed provenance inputs; no
  runtime semantics change.
- Licensing/data/patent/FTO: the maintainer chose strong source copyleft while
  retaining independent rights review for every external artifact and method.
- Security/privacy: publication still requires a reviewed clean export,
  complete notices/SBOM, secret review, and supply-chain evidence.
- Operational cost and staffing: every conveyed binary must be paired with a
  compliant Corresponding Source path; release review remains staffed work.
- Migration/compatibility: all current project packages can share one SPDX
  expression; current permissively licensed dependencies are compatible with
  the selected outbound license.

## Options considered

### GPL-3.0-only

License project-authored material under GPL version 3 only. This provides a
single strong-copyleft source grant and preserves the exact-version choice. It
requires GPL-compliant source and notice handling when covered work is conveyed.

### Apache-2.0 clean-room core

This would maximize permissive reuse and provide Apache's express patent grant,
but it conflicts with the maintainer's selected governance model and would make
future integration with GPL-only code more boundary-sensitive. Rejected for the
project as a whole; clean-room discipline remains useful where external code is
incompatible or uncertain.

### AGPL-3.0-only

This would add network-interaction source-offer obligations. No current software
or operator requirement justifies that added boundary. Rejected.

### Continue without a project license

This would preserve the public-distribution blocker and provide recipients no
clear permission to modify or redistribute project-authored material. Rejected.

## Decision

Project-authored material in this repository is licensed under
`GPL-3.0-only` unless a file expressly states otherwise. The exact unmodified
GPLv3 text is stored at root `LICENSE`; Cargo workspace and fuzz manifests use
the SPDX expression; dependency policy checks project packages; root `NOTICE`
defines scope and exclusions.

The grant includes project-authored source, build/test tooling, documentation,
and synthetic fixtures. It does not relicense third-party dependencies,
provider content, external reference catalogs, standards or papers, models,
weights, datasets, coefficients, maps, or separately marked files. Listing,
linking, hashing, or downloading an artifact does not bring it under GPL.

Contributions are inbound under `GPL-3.0-only`. Contributors must have the right
to submit their work and disclose third-party or generated inputs. There is no
CLA or copyright assignment at this time. No copyright-holder name is inferred
from the Git author string.

GPL adoption does not authorize provider access, raw capture, redistribution,
patented scientific methods, a public repository, a public service, or a warning
claim. Packages remain `publish = false` until a separately reviewed release.

## Consequences

### Positive

- Workspace license metadata is explicit, uniform, and machine-checkable.
- Recipients have clear rights to run, inspect, modify, and redistribute under
  GPLv3's conditions.
- Future GPL-compatible implementation choices do not require a permissive-core
  boundary solely to preserve the outbound project license.

### Negative

- Conveyed covered binaries and derivative source distributions carry GPLv3
  Corresponding Source and notice obligations.
- Proprietary integration that forms a covered combined work is not licensed by
  this project; boundary questions still need qualified review.
- Relicensing later may require permission from every relevant copyright holder.

### Unknown/residual risk

- Maintainer instruction establishes the project decision but is not a legal
  opinion about employer, imported-baseline, or contributor ownership.
- Release-grade third-party notices/SBOM and public-history review are not yet
  complete.
- Provider/data/model/weight/standard rights and scientific patent/FTO questions
  remain artifact-specific blockers.

## Validation and rollback

- Registered benchmark/gate: `cargo metadata --locked`; root and fuzz
  `cargo deny check`; `cargo xtask provenance`; `cargo xtask ci`; public-export
  rehearsal.
- Success criterion: every project Cargo package reports
  `GPL-3.0-only`; the official 35,149-byte `LICENSE` has SHA-256
  `3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986`;
  dependency policy passes; provenance separates project and external rights;
  the export contains `README.md`, `LICENSE`, and `NOTICE` but no private tree.
- Failure/rollback trigger: incorrect or modified license text, missing package
  expression, incompatible included material, or evidence that the maintainer
  lacks authority. Stop distribution and record a superseding ADR; do not
  silently rewrite history or revoke grants already received.
- Compatibility plan: keep existing package APIs and capture/evidence schemas
  unchanged. A future license change requires a rights audit and a superseding
  decision.

## Provenance

- Official GPLv3 text: <https://www.gnu.org/licenses/gpl-3.0.txt>
- SPDX expression: `GPL-3.0-only`
- Root `LICENSE`, 35,149 bytes, SHA-256
  `3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986`
- Root `NOTICE`
- `Cargo.toml`, `fuzz/Cargo.toml`, and `deny.toml`
- `internal/provenance/curated-records-v1.json`
- `internal/policies/PUBLISHING.md`
- `internal/policies/CONTRIBUTING.md`
