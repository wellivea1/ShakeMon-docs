# ADR-0003 — Internal records and public export boundary

- Status: accepted
- Date: 2026-08-12
- Decision owners: repository owner and initial maintainers
- Related iteration/gates/risks: Iteration 0 documentation standing lane; R7,
  R8, R12, R16, R18
- Supersedes: ADR-0001 only where it required generated-plan and repository
  Markdown validation tooling; crate, capture, safety, and quality decisions remain
  unchanged

## Context

The groundwork scaffold accumulated a generated `FULL_PLAN.md`, Python link and
evidence validators, a locked Python tooling environment, Markdown linting, and
multiple root-level project documents. Those files were implementation artifacts
of an earlier agent workflow, not required runtime or scientific functionality.
They also blurred the boundary between a future public source repository and the
private planning, audit, negative-result, governance, and operator workspace.

The repository owner directed that the generated/document-checking stack be
removed and that only the root `README.md` be included as documentation in a
future public repository. The canonical records still constrain implementation
and cannot be discarded merely because they are not part of the public source
archive.

## Decision drivers

- Scientific effect: retain evidence and claim controls without presenting them
  as runtime functionality.
- Critical-path latency: no effect; documentation tools never enter the runtime
  path.
- Reliability/failure containment: keep Rust compilation, tests, Rustdoc,
  dependency policy, workflow linting, TOML validation, and source spelling
  checks; remove only the generated/document-specific stack.
- Determinism/replay: preserve committed ADR, audit, report, and status history;
  do not rewrite historical results.
- Licensing/data/patent/FTO: publication remains blocked; an export boundary is
  not a license decision or permission to redistribute data.
- Security/privacy: do not expose internal provider, operations, or future
  incident material by mirroring the working repository.
- Operational cost and staffing: avoid a Python/Node toolchain maintained solely
  to lint internal Markdown.
- Migration/compatibility: move records without changing released capture or
  audit wire/schema semantics.

## Options considered

### Keep all documents and validators in the public tree

This preserves the previous scaffold but adds non-runtime dependencies and makes
the eventual public boundary implicit. Rejected by owner direction.

### Delete the project records

This would produce a minimal source tree but destroy architecture decisions,
negative evidence, provenance context, and agent continuity. Rejected because it
would violate the evidence contract.

### Preserve records internally and export a reviewed public tree

Move tracked project records under `internal/`, retain root `AGENTS.md` for local
agent enforcement, remove generated-plan and document-validator tooling, make the
root README self-contained, and use `.gitattributes` `export-ignore` rules for a
future reviewed `git archive`. Selected.

## Decision

The working repository uses this record layout:

```text
internal/
├── planning/
├── decisions/
├── audits/
├── evidence/
├── implementation/
├── policies/
└── templates/
```

`AGENTS.md`, `internal/`, and `docs/` are excluded by `git archive`. `docs/` is
reserved for untracked local references and is never an input to the public
source export. A future public repository must be initialized from a reviewed
archive rather than by mirroring this repository.

The following are removed:

- generated `FULL_PLAN.md` and its generator;
- Python documentation/evidence validators and their tests;
- the Python lock/environment used only by those validators;
- Markdown-specific lint configuration and CI steps;
- empty directory-marker documentation.

`cargo xtask docs` continues to build warning-denied Rust API documentation.
`cargo xtask ci` continues formatting, all-target checking, warning-denied
Clippy, deterministic tests, doctests, Rustdoc, dependency policy, source spelling,
GitHub Actions linting, and TOML validation.

This ADR does not authorize publication and does not decide the repository
license. The public README remains explicit about that blocker.

## Consequences

### Positive

- The public source boundary is reviewable and reproducible.
- Internal evidence stays available to maintainers and agents.
- The default quality gate no longer needs Python or Node solely for Markdown.
- Public README links cannot break because they no longer depend on internal files.

### Negative

- Internal Markdown link integrity is now maintained by review, not an automated
  link checker.
- A normal clone still contains internal records; only the reviewed archive is a
  valid public-source input.
- Future deliberate publication of reports requires a separate selection step.

### Unknown/residual risk

- Repository-history publication would still disclose removed and internal files;
  the public repository must start with new history from the archive.
- No legal review has decided which internal evidence must later be disclosed.
- Licensing, provider rights, operator identity, and liability remain unresolved.

## Validation and rollback

- Registered check: `git archive` of the selected commit contains `README.md` as
  its only Markdown file and excludes `AGENTS.md`, `internal/`, and `docs/`.
- Engineering check: `cargo xtask ci` passes from the extracted archive without
  Python or Node documentation tooling.
- Failure trigger: internal records enter the public archive, the root README
  references excluded paths, or the archive cannot pass the Rust quality gate.
- Rollback: stop publication, correct `.gitattributes` or the source layout, and
  create a new reviewed export. Do not retroactively rewrite published history.

## Provenance

- Repository-owner direction on 2026-08-12
- [`0001-groundwork-repository-architecture.md`](0001-groundwork-repository-architecture.md)
- [`../policies/PUBLISHING.md`](../policies/PUBLISHING.md)
- [Git attributes documentation](https://git-scm.com/docs/gitattributes)
- [Git archive documentation](https://git-scm.com/docs/git-archive)
