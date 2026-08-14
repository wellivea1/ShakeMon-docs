# History rewrite and internal-record separation

Date: 2026-08-14
Evidence class: 6 — direct observation of executed operations
Authorization: explicit maintainer instruction, given after the reversibility
and SHA-invalidation consequences were stated

## What changed and why

The maintainer determined that `internal/` was never intended to reach GitHub.
This is a stricter boundary than the one the project had assumed: ADR-0003 and
`.gitattributes` `export-ignore` excluded `internal/` from the future **public**
`git archive` export while keeping it tracked in the private working repository.

`internal/` has been removed from the `seismic-code` repository entirely — from
the working index and from every commit in history — and re-established as its
own private repository.

## Operations performed

```text
git bundle create seismic-code-full-history.bundle --all
git-filter-repo --path internal/ --invert-paths --force
git push --force origin main
```

The pre-rewrite history is preserved in a bundle at
`C:\Users\Guardian\Documents\seismic-code-backup-20260814\`. It is the only
remaining copy of the original commit graph and must not be deleted until the
maintainer is satisfied with the rewritten history.

## Consequence: every commit SHA changed

`internal/` was present from the first commit, so the rewrite altered every
commit in the repository. **Every exact SHA cited as evidence in the completion
matrix, ADRs, audit registrations, and prior reports now refers to a commit that
no longer exists.**

This does not invalidate the evidence itself. The trees, gate results, and
observations are unchanged; only their addresses moved. The complete old-to-new
mapping is preserved at:

```text
internal/provenance/2026-08-14-history-rewrite-commit-map.txt
```

Frequently cited anchors translate as follows:

| Cited in records | Rewritten SHA |
|---|---|
| `e21b2091a9026fb707cb82173a791fbc82942345` | `11b72061521053f684174fff4f68a3695840ef0b` |
| `1a0412ac9930370b5d812b1a86755f161435710b` | `3ac1c3fafa2c60586d5ee30c3f1812cf069246ea` |
| `6974633c81f896ae1e14255981cd01837ead382f` | `6a049c55898eeb2a720e4b67e1768df0c995bc60` |
| `c6340df67e0e92ac969430edba3e0c570e901e1f` | `316a77302f1d70761a7b7815c5cba5f28e53197e` |
| `55899c21a3cf0dc193768f3ad6347ffbe30e1c04` | `41a386c17a5091a458a21e05eb06c3d884057c9a` |

Historical records are **not** being edited to substitute the new SHAs. Frozen
evidence stays frozen; the map is the translation layer. Any future record
should cite rewritten SHAs directly.

## Consequence: 69 of 112 commits were documentation-only

The rewrite reduced the repository from 112 commits to 43. `git-filter-repo`
prunes commits that become empty, so the 69 removed commits touched **only**
`internal/` and contained no code, test, configuration, or build change.

That is 62% of the project's commit history spent on records rather than
software. It is an independent measurement of the effort imbalance recorded in
`2026-08-14-independent-implementation-review.md`, and it was not visible before
the rewrite forced the separation.

## What the code repository looks like now

- 43 commits, no `internal/` path in any of them
- `/internal/` added to `.gitignore`
- `export-ignore` entries for `/internal` removed from `.gitattributes` as dead
  configuration; the `/AGENTS.md` and `/docs` entries are retained
- `origin` re-added and force-pushed

`AGENTS.md` remains tracked at the repository root. It is a working agent
contract rather than a private project record, and the maintainer's instruction
named the internal docs. Remove it separately if that judgment is wrong.

## What the internal repository looks like now

`internal/` remains at its original filesystem path so that `xtask` output
paths (`internal/evidence/reports`, `internal/audits`, `internal/gates`,
`internal/workloads`, `internal/provenance`) continue to resolve. It is now the
root of its own private repository, `wellivea1/seismic-code-internal`, and is
ignored by the code repository.

Tooling that writes into `internal/` still works unchanged. Those writes are now
version-controlled in the internal repository instead of the code repository.

## Residual risk

The rewrite contradicts the standing rule against force-pushing and discarding
commits. It was performed on explicit instruction after the consequences were
stated. The mitigations are the preserved bundle, the preserved commit map, and
this record.

Any clone of `seismic-code` taken before 2026-08-14T05:40Z still contains the
complete `internal/` tree in its history. No such clone is known to exist beyond
the maintainer's own machine, and the repository has been private throughout.
