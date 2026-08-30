# RT0 read-only Windows host verifier

Status: implemented component at evidence classes 5/6. The exact public source
is merged, but no real protected policy bundle, verification registration,
external change record, host remediation, verifier result, fresh reference-host
probe, host qualification, recovery campaign, provider contact, or operational
claim exists.

ADR-0073 owns this implementation and instantiates ADR-0072. Exact public source
commit `5333523c514335ebf03ed172ae15759bb5f33e25` merged through private
public-source PR #135 at `5280f92e9617ea1dd03ecf27a686ff5c9afa648a`;
both resolve to tree `a4ad2a2dfd64cd9e098582773eedb2c5d3819023`.

## Exact identity and command boundary

The operator first runs:

```text
cargo xtask rt0-reference-host verifier-identity
```

The command refuses a dirty or uncommitted source tree and emits only:

- schema `eew.rt0-windows-host-verifier-identity/1`;
- exact source commit and tree;
- current `xtask` executable SHA-256;
- embedded Windows script SHA-256; and
- false host-mutation, network-contact, provider-contact, and host-
  qualification authorities.

For commit `5333523c514335ebf03ed172ae15759bb5f33e25`, the observed identity is:

```text
source tree: a4ad2a2dfd64cd9e098582773eedb2c5d3819023
verifier executable SHA-256: 65e4a96c31dd4e7bde9b366a2220f561fe91d68cb92ec47f65bd4d87ed675335
embedded script SHA-256: 07838fe8d9354fd20c35da01ea5414d8dafc43807782180fa85e4a85c025a59b
```

The executable hash is build-specific. A real registration must bind the exact
binary that will execute, not only the source tree.

After PR #135 merged, a rebuilt executable on main commit
`5280f92e9617ea1dd03ecf27a686ff5c9afa648a` retained tree
`a4ad2a2dfd64cd9e098582773eedb2c5d3819023` and embedded-script SHA-256
`07838fe8d9354fd20c35da01ea5414d8dafc43807782180fa85e4a85c025a59b`
but reported executable SHA-256
`939f94353484b013ba7092ab0aab301a964c59c95e608231424568dc2141e9d1`.
That post-merge observation does not replace the tested PR-head observation.
No real registration exists; rerun identity immediately before authoring one
and bind the exact binary selected for the verification run.

The verify command is:

```text
cargo xtask rt0-reference-host verify \
  --baseline-result internal/evidence/reports/BASELINE_PROBE_RESULT.json \
  --registration internal/evidence/reports/VERIFICATION_REGISTRATION.json \
  --private-input ABSOLUTE_OUTSIDE_ALL_REPOSITORIES_PRIVATE_INPUT.json \
  --private-output ABSOLUTE_OUTSIDE_ALL_REPOSITORIES_PRIVATE_EVIDENCE.json \
  --redacted-output internal/evidence/reports/REDACTED_VERIFICATION_RESULT.json
```

The baseline, registration, and redacted result use the released strict readers.
The private input and output must be absolute, outside every repository,
disjoint from each other and the four registered roots, and the output must not
already exist.

## Protected input

The top-level protected artifact is canonical
`eew.rt0-windows-host-verifier-private-input/1`, bounded to 1 MiB. It denies
unknown fields, requires exact canonical JSON, and retains SHA-256 identity.
Its nested records are separately canonical and hashable:

| Record | Required content |
|---|---|
| remediation plan | exact baseline/target and five fixed change families with before/intended hashes |
| rollback plan | exact remediation linkage and restore hashes for the same five families |
| sync policy | exact four roots, required Cloud Files inventory, and complete declared non-Cloud inventory |
| backup policy | exact four roots and complete owner-controlled backup inventory |
| ACL policy | runtime SID plus exact owner, authorized readers/writers, and ordered rules per root |
| clock policy | exact local monitor implementation/output schema and maximum sample age |
| external change record | plan/rollback/baseline linkage, five outcomes, and rollback availability |
| two clock samples | exact backend/implementation, structured clock facts, and no contact/mutation |

All plan and policy identities must match the path-free ADR-0072 registration.
Automatic execution, automatic mutation, new network queries, and provider
contact are structurally false. A failed change outcome remains valid evidence
but makes each resulting observation no-go.

No concrete instance of any protected record above is stored in a repository.

## Platform collection

The verifier performs two bounded read-only collection paths.

### Native Cloud Files inventory

On Windows it calls
`StorageProviderSyncRootManager::GetCurrentSyncRoots()` through the pinned
Windows Runtime crate and extracts registered sync-root paths. It combines those
paths with the protected declared non-Cloud inventory. It does not construct,
start, authenticate to, or contact any sync provider. An unavailable native
inventory cannot assert root exclusion.

### Fixed root/ACL collector

One embedded PowerShell script runs with a 20-second deadline and independent
1-MiB stdout/stderr bounds. It reads for each exact root:

- file attributes and `FILE_ATTRIBUTE_NOT_CONTENT_INDEXED`;
- ACL owner SID, inheritance protection, security descriptor, and ordered
  access rules; and
- the result of a write-capable `FlushFileBuffers` directory point check using
  a fixed embedded native helper.

The script performs no `Set-Acl`, attribute write, sync-root registration,
service change, provider construction, socket, or time query. Typed setup/input/
identity/ACL/attribute/serialization exit categories and a stderr hash keep
sensitive platform text out of ordinary diagnostics.

The directory handle requests the documented write capability and backup-
semantics flag. Successful flush is a point API observation only; it does not
establish crash or power-loss durability.

### Protected inventory and clock comparisons

The verifier compares all four roots with both native-plus-declared sync roots
and the protected owned-backup inventory. A policy that does not claim complete
owner inventory cannot pass.

ACL assessment uses fixed rights masks. The runtime SID must retain required
read/write access without a matching deny; exact owner and ordered rule sets,
protected inheritance, exact authorized reader/writer sets, and zero unexpected
principals are all required for least privilege.

Exactly two already-produced clock samples are consumed. They must bind the
registered local monitor and fit its maximum age. An old or unusable sample is
converted to an unavailable clock observation without stale numeric values. The
verifier never initiates a time-source query.

## Evidence output and disposition

Private evidence uses
`eew.rt0-windows-host-verification-evidence-private/1`, is bounded to 4 MiB,
and is written create-new with exact read-back outside all repositories. It
retains all protected platform facts and binds exact source/tree, executable,
script, input, registration, and change record.

The internal redacted artifact is the released path-free
`eew.rt0-windows-host-verification-result/1`. The verifier re-reads it through
the core strict reader after create-new write. Paths, SIDs, ACL rules,
inventories, plans, and clock samples cannot enter that result.

The only terminal dispositions are:

- `complete_no_go` for a failed change, unavailable/incomplete collector,
  missing policy fact, unsafe platform state, unusable clock, sequence fault, or
  any other ADR-0072 reason; and
- `complete_ready_for_reprobe` when every exact fact passes.

Ready-for-reprobe still prepares no reference-host boundary, qualifies no host,
and authorizes no provider contact. A fresh exact-source ADR-0071-compatible
probe is mandatory after a real verification pass.

## Deterministic evidence

Five verifier tests cover:

- canonical protected input, nested hashes, and authority refusal;
- exact synthetic all-pass facts yielding only ready-for-reprobe;
- failed change and missing platform facts yielding typed no-go;
- deterministic protected-input fuzz fixture behavior; and
- real Windows collection over four disposable roots plus native Cloud Files
  enumeration.

The separate `rt0_windows_host_verifier` finite-smoke target has three reviewed
files, 11 bytes, 133 executions, and SHA-256
`91486d41c24d8aaa13929046b4702a298defe35a5659a2fd6964d072006d5070`.
The full smoke set has 187 files, 74,523 bytes, 40,965 cases, and corpus-set
SHA-256
`e6b1435ec09c1c1f27303d73ed3965d74b8f23dc869106d3163f5d8063ac7d4e`.
At the original ADR-0073 implementation lineage this was deterministic finite
coverage, not sanitizer evidence. The current-lineage supplement below records
the later shared-boundary sanitizer campaign without rewriting that history.

One exact committed-tree `cargo xtask ci` invocation passed:

- 1,719/1,719 Rust Nextest cases, zero skipped;
- 251 selected locked Python cases, with one explicit external-XSD marker
  deselected;
- 22 EarthScope libmseed differential cases; and
- format, workspace/fuzz checks, strict Clippy, doctests, rustdoc, both
  dependency policies, bundled-context verification, Ruff, mypy, typos,
  actionlint, and Taplo.

Hosted run `33292269907` created 16 jobs. Every job had runner ID 0, an empty
step list, and a two-to-four-second lifetime under the account payment/spending-
limit refusal. It supplies no hosted, sanitizer, coverage, cross-platform, or
independent evidence.

## Post-implementation sanitizer supplement — 2026-08-30

Exact public source commit
`3de22ab63805bccbda4d5f42e897968a216039f4`, merged through PR #138 at
`0f1c906934ab275467dac809075cf0a631ee0cf2`, exact tree
`b1eb3244405fe785e2c3e09e1acd02a3cf0c67ed`, makes `xtask` a shared library
and CLI. The CLI, deterministic smoke, and cargo-fuzz target call the same
narrow production Windows-verifier private-input wrapper. The registered
`max_len=1048577` is the strict 1-MiB private-input ceiling plus one refusal
byte. No verifier behavior, provider authority, contact path, or host-mutation
authority changed.

The three reviewed seeds completed 100,000 owned x64 Windows AddressSanitizer
units with zero crash, timeout, sanitizer finding, or artifact; observed values
were 1,130 new units, 10,000 executions/s, and 435 MiB peak RSS. The same
refactor redirected the 17-seed RT0-control target through the shared library,
so an exact-source regression completed another 100,000 units with zero
finding, 1,571 new units, 20,000 executions/s, and 213 MiB peak RSS. Both
helpers removed copied corpora and restored a clean tree.

One uninterrupted `cargo xtask ci` passed 1,731 Rust tests, 251 selected Python
tests, 22 libmseed differential cases, and 41,132 deterministic smoke cases.
Hosted run `33300448873` created 17 jobs with empty step lists and supplies no
hosted evidence. Canonical class-5/6 evidence is
`../evidence/reports/2026-08-30-rt0-windows-host-verifier-sanitizer.{md,json}`.
This closes only the exact owned verifier campaign gap. SC-RS-10 remains
`partial`, G04 remains `no_go`, and SEC-001 remains open for configuration and
other targets, remote/longer campaigns, triage, transport disposition, and
independent review.

## Current gate and next action

The read-only verifier component passes at evidence classes 5 and 6. SC-CR-09,
SC-RS-03, and SC-RS-10 remain `partial`; matrix counts remain 21/25/50. Every
G01-G11 gate and aggregate activation remain `no_go`.

The next host-specific action requires accountable protected policy choices and
separate authorization for a rollback-bound external remediation. Only after an
exact change record exists may the verifier run, followed by a fresh exact-
source probe. The current user authorization to push and merge private
repositories does not authorize ACL, indexing, backup, sync, or clock-service
changes. While that host boundary remains unapproved, continue other unblocked
software-completion and standing-lane work in dependency order, beginning with
the bounded `configuration` sanitizer campaign; do not fabricate a policy owner
or host result.
