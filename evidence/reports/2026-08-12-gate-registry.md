# Iteration 0 gate registry and metric-freeze evidence

- Date: 2026-08-12
- Release stage: `r0_offline_research`
- Evidence class: component-only governance/tooling evidence
- Verdict: provisional inventory complete; zero gates frozen, executed, or
  passed; scientific and public-candidate evidence remains not run
- Decision:
  [`../../decisions/0006-gate-registry-and-metric-freeze-lifecycle.md`](../../decisions/0006-gate-registry-and-metric-freeze-lifecycle.md)
- Procedure:
  [`../../gates/metric-freeze-procedure.md`](../../gates/metric-freeze-procedure.md)
- Machine report:
  [`2026-08-12-gate-registry.json`](2026-08-12-gate-registry.json)
- Machine-report SHA-256:
  `0bee3df608218c6da68fa7d899b98b0bc874d6b4dc0ec0e520c877d122be77ea`
- Registry input canonical-LF SHA-256:
  `31a9c27a94d5b018cdc9d0739d03ece25e664dec18e930ee4c1ba529ed4f099c`
- Canonical evaluation-plan canonical-LF SHA-256:
  `02f844e76f37fd1412c0a80d3b5baa8e2a330cd38f054d6b4cee26a9ea146bad`

## Scope and claim limit

This milestone inventories the provisional gate rows already present in the
canonical evaluation plan and defines how a future gate must freeze before
protected outcome access. It does not implement picking, association, location,
magnitude, ground motion, warning policy, client behavior, or any other
scientific stage. It accessed no waveform, provider, model, coefficient,
protected corpus, holdout outcome, benchmark result, or external service.

The inventory is not a scorecard. `not_run` is an execution status rather than a
verdict, and no entry has a registration path, result path, or verdict.

## Complete inventory

The strict source and generated registry account for this exact set:

```text
DP-1..16  PK-1..8  AS-1..11  LO-1..10
MG-1..11  GM-1..10 WT-1..7
```

| Canonical classification | Single-class rows | Membership including mixed rows |
|---|---:|---:|
| E — engineering invariant | 17 | 18 |
| R — research target | 40 | 43 |
| C — public-candidate gate | 1 | 1 |
| S — sentinel metric | 12 | 14 |
| unresolved mixed class | 3 | n/a |
| total rows | 73 | n/a |

All 73 are `provisional_unfrozen`, `freeze_eligible=false`, owner `unassigned`,
execution `not_run`, and verdict `null`. Each entry names its registration,
result, and protected-access schemas; class-specific verdict-policy ID; source
section; metric; provisional target; and missing freeze fields.

## Canonical discrepancy preserved

The evaluation plan says every metric must have one of E, R, C, or S, but its
tables classify:

- `AS-7` as `E/R`;
- `MG-5` as `S/R`;
- `MG-6` as `S/R`.

The source inventory preserves those arrays exactly. The validator requires a
classification explanation and expands them with
`classification_unresolved`, no allowed verdicts, and an additional freeze
blocker. A future canonical document or ADR must assign one class or split the
scope into distinct IDs. This milestone does not choose for the project.

## Versioned schema contracts

| Contract | Schema ID | Canonical-LF SHA-256 |
|---|---|---|
| frozen registration | `eew.gate-registration/1` | `15b8838aa184f4102bfc39ca74d7818012f590f2d8cc131fcd67e2b9a5afca49` |
| result | `eew.gate-result/1` | `1786e474635e1f05ce055ab935a2151ebbc0f5191388ff5a37e459154dac104f` |
| protected-access event | `eew.gate-access-event/1` | `cb2e7f062793b3e8b2f19bb707f24358ea1af3668ea4701961558f0c2bddcb92` |

The registration schema requires one class, frozen metric/threshold,
corpus/slices/evidence, workflow/hardware, code/build/config/model/coefficient
hashes, statistical and verdict plans, owner/reviewers, report path, and a
protected-access plan confirming no pre-freeze outcome access. The result schema
cannot encode `not_run` as a verdict and permits only `pass`, `fail`,
`insufficient_evidence`, or `sentinel_only`. The access event is append-only in
concept and links actor/role, UTC boundary, registration/corpus hashes, split,
operation, reason, approvals, and previous-event hash.

The Rust generator checks each schema's JSON syntax, draft dialect, schema ID,
object root, and `additionalProperties=false`, then records its content hash. It
does not claim to be a full JSON Schema evaluation engine; instance validation
must be implemented and tested before the first frozen gate runs.

## Freeze and verdict rules

Before protected access, a committed registration hash must bind every Section
17 executable-contract field plus owner/reviewers, statistical plan, exclusions,
access log, and change-control lineage. UTC records cross-system access
boundaries; monotonic time records within-process durations. Every registered
slice and regression must be reported.

- E: pass/fail after the component exists; insufficient evidence only for an
  unavailable required fixture with recorded blocker.
- R: pass/fail/insufficient evidence using frozen slices, intervals, and the
  conservative registered bound.
- C: pass only with registered prospective exposure, independent review, and
  operational evidence.
- S: always `sentinel_only`; sparse or favorable evidence never becomes pass.
- Mixed: no freeze, execution, or verdict.

Any material metric, threshold, corpus, slice, exclusion, evidence, workflow,
hardware, artifact, statistical, or verdict change after protected access
creates a new lineage and ADR. Old registrations, access logs, results, and
negative evidence remain immutable.

## Validator and failure evidence

`cargo xtask gates` is a narrow evidence generator, not a general documentation
checker and not a benchmark runner. It validates:

- strict TOML with no unknown fields;
- exact release stage, registry identity, freeze state, and 73-row count;
- exact ordered ID set and canonical class assignment;
- required explanations for the three mixed rows;
- canonical evaluation-plan hash;
- exact schema paths, identities, and root safety policy;
- regular input/output scope and no symlinks;
- deterministic serialization and no-clobber finalization.

Focused tests passed 26/26, including complete-set, missing-entry, duplicate,
class, mixed-explanation, sentinel-policy, schema-version, and canonical-LF hash
behavior. Two fresh outputs had identical SHA-256
`0bee3df608218c6da68fa7d899b98b0bc874d6b4dc0ec0e520c877d122be77ea`.
Reusing the committed output exited 1 and left its hash unchanged. An output
under `internal/gates/` exited 1 and created no file.

## Open blockers and next use

Every gate still lacks an assigned owner and frozen gate-specific corpus,
slices/exclusions, evidence class, workflow, hardware profile, artifact hashes,
statistical plan, exact verdict logic, report path, and protected-access plan.
Most also depend on unimplemented future software. Protected storage/access
control, audit-log custody, region/provider evidence, project licensing,
reference hardware, independent reviewers, and public operator governance remain
unresolved.

No earthquake detector exists and no warning capability is claimed. Successful
registry checks establish claim-control groundwork only.

## Commands and gate outcomes

```text
cargo fmt --all
cargo check --workspace --all-targets --all-features
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo xtask gates --input internal/gates/gate-registry-v1.toml --output internal/evidence/reports/2026-08-12-gate-registry.json
cargo nextest run -p xtask --profile ci
```

Formatting, check, Clippy, generation, and the 26 focused tests passed. Final
`cargo xtask ci` passed formatting, all-target check, warning-denied Clippy, 62
nextest tests, the compile-fail doctest, warning-denied Rustdoc, dependency
policy, spelling, workflow lint, and TOML validation. `cargo llvm-cov nextest
--workspace --all-features --profile ci --lcov --output-path
target/coverage/lcov.info` passed the same 62 tests and replaced the ignored
local LCOV artifact. Coverage is engineering diagnostics, not scientific
evidence.

The exact committed public export at `01ee1d3` contained 70 entries, exactly one
Markdown file (`README.md`), and no `AGENTS.md`, `internal/`, or `docs/` path.
After `git init --quiet` supplied the repository metadata expected by
`actionlint`, `cargo xtask ci` passed all 62 tests and every remaining gate from
that extracted source. The temporary archive, extracted checkout, Git metadata,
and build output were removed afterward.
