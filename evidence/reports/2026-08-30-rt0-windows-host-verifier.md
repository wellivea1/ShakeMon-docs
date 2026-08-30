# RT0 read-only Windows host-verifier implementation report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04, G05, G06, G07, G09, G10; SC-CR-09, SC-RS-03,
  SC-RS-10
- Decision: ADR-0073, implementing ADR-0072
- Evidence classes: 5 for registered synthetic/fault cases and 6 for component,
  exact-source, API-contract, and real Windows disposable-root smoke checks
- Public source commit: `5333523c514335ebf03ed172ae15759bb5f33e25`
- Public PR: #135, merged at
  `5280f92e9617ea1dd03ecf27a686ff5c9afa648a`
- Exact source and merge tree:
  `a4ad2a2dfd64cd9e098582773eedb2c5d3819023`
- Machine report: `2026-08-30-rt0-windows-host-verifier.json`
- Machine-report SHA-256:
  `fa1878e1bcb0c2a76e758a217f29d3f7182129c3f11782850c56b5c91547918a`
- ADR-0073 SHA-256:
  `278c7564c4673bdbe799e7f64b597223490d80a0799f290ee3dac3cd9bb99cc6`
- Implementation-record SHA-256:
  `d50f48fab81a04ff6f41aa380ad88f895d016b4322e85ffbf9319af0ea876dbc`

This report covers a read-only Windows platform verifier and its protected
policy/input formats. It is not a concrete protected policy bundle, actual
verification registration/result, remediation, fresh host probe, host
qualification, recovery/long-duration campaign, provider run, or operational
claim.

## Exact verifier identity

The verifier requires a clean committed source tree before reporting identity
or executing. On the exact commit above,
`cargo xtask rt0-reference-host verifier-identity` emitted:

| Field | Exact value |
|---|---|
| schema | `eew.rt0-windows-host-verifier-identity/1` |
| source commit | `5333523c514335ebf03ed172ae15759bb5f33e25` |
| source tree | `a4ad2a2dfd64cd9e098582773eedb2c5d3819023` |
| verifier executable SHA-256 | `65e4a96c31dd4e7bde9b366a2220f561fe91d68cb92ec47f65bd4d87ed675335` |
| embedded platform script SHA-256 | `07838fe8d9354fd20c35da01ea5414d8dafc43807782180fa85e4a85c025a59b` |
| mutation/contact/qualification authority | all false |

The executable hash is build-specific and is the implementation identity bound
by a real ADR-0072 registration. The source-file hash is separately retained
below and is not substituted for that executable identity.

After PR #135 merged, a rebuilt executable on main commit
`5280f92e9617ea1dd03ecf27a686ff5c9afa648a` reported executable SHA-256
`939f94353484b013ba7092ab0aab301a964c59c95e608231424568dc2141e9d1`
while retaining the exact tree and script hash above. That is a second observed
build identity, not a replacement for the tested PR-head identity. No real
registration exists. A future registration must be authored from one fresh
identity emitted by the exact binary selected to execute; these two executable
identities are not interchangeable.

## Protected input contract

The new canonical
`eew.rt0-windows-host-verifier-private-input/1` artifact is bounded to 1 MiB,
denies unknown fields, requires canonical JSON, and remains outside every
repository. It embeds separately hashable, strict `/1` records for:

| Protected artifact | Exact responsibility |
|---|---|
| remediation plan | baseline/target binding and five change families with before/intended identities |
| rollback plan | remediation linkage and restore identities for every family |
| sync policy | exact four roots, native Cloud Files requirement, complete declared non-Cloud inventory |
| backup policy | exact four roots and complete owner-controlled backup inventory |
| ACL policy | runtime SID, owner, authorized reader/writer sets, and exact ordered rules per root |
| structured-clock policy | monitor implementation/output identity, local-only behavior, maximum sample age |
| external change record | baseline/plan/rollback linkage, five outcomes, and rollback availability |
| two clock samples | pre-existing structured facts bound to the exact local monitor |

The five change families are sync exclusion, backup exclusion, indexing
exclusion, ACL hardening, and structured clock monitor. Automatic execution,
host mutation, new network/time queries, and provider contact are false. A
failed outcome remains admissible negative evidence but forces no-go. Nested
hashes, target source/tree, baseline identity, change IDs, root identities,
policy times, and unchanged ADR-0072 clock limits are rederived rather than
trusted.

No actual instance of this protected bundle was authored or placed in either
repository.

## Read-only Windows collection

The verifier combines only bounded local facts:

1. Native Windows Runtime
   `StorageProviderSyncRootManager::GetCurrentSyncRoots()` enumerates registered
   Cloud Files roots. A protected complete non-Cloud inventory supplies only the
   part Windows cannot authoritatively enumerate. No sync provider is
   constructed or contacted.
2. A fixed embedded PowerShell script runs under a 20-second deadline with
   independent 1-MiB stdout/stderr bounds. It reads file attributes, ACL owner,
   inheritance, security descriptor and ordered rules, runtime SID, and a
   write-capable directory-flush point result for each exact root.
3. The exact four roots are compared against the protected sync and owned-
   backup inventories. Incomplete inventory cannot claim exclusion.
4. Indexing exclusion requires `FILE_ATTRIBUTE_NOT_CONTENT_INDEXED` on every
   root.
5. ACL success requires exact owner/rules, protected inheritance, fixed required
   runtime read/write access, exact authorized reader/writer sets, and zero
   unexpected principals.
6. Exactly two pre-existing local structured-clock samples are checked against
   the registered monitor and age bound. The verifier starts no new clock query;
   a stale sample becomes unavailable without carrying stale numeric values.

The PowerShell path contains no `Set-Acl`, attribute mutation, sync-root
registration, service change, socket, provider construction, or time query.
Typed stage failures and a stderr hash prevent sensitive platform errors from
entering ordinary output. The write-capable directory-flush check is only the
registered point API observation and establishes no crash/power-loss durability.

## Private and redacted evidence

Protected observations are retained only in canonical
`eew.rt0-windows-host-verification-evidence-private/1`, bounded to 4 MiB and
written create-new with exact read-back outside all repositories. The verifier
requires absolute, non-repository, non-overlapping protected paths and refuses
an existing output.

The repository receives only ADR-0072's strict path-free
`eew.rt0-windows-host-verification-result/1`, which is re-read and revalidated
after create-new write. Paths, SIDs, ACL rules, inventories, plans, change
records, and clock samples remain private. The safe command summary contains
only disposition and hashes plus false authority flags.

An exact all-pass input may yield only `complete_ready_for_reprobe`. A failed
change, missing collector, incomplete inventory, unsafe ACL/indexing state,
unusable clock, or sequence fault yields `complete_no_go`. Neither outcome
prepares a reference-host boundary or qualifies the host.

## Exact source artifacts

| Artifact | Bytes | SHA-256 |
|---|---:|---|
| `Cargo.toml` | 3,530 | `00e9d420af689cc335acd382bc8341c96a1e7294eadbe48b52be7cb00f7796a2` |
| `Cargo.lock` | 132,402 | `946048a8ac63b25cb5f6630de2976bda9545eafecb8dc8ad6fa069c80e5c97fb` |
| `xtask/Cargo.toml` | 1,039 | `00a67ecc5c69ccf0af8aecad88ea516c756f0ee34edbc63e4cc0b9fdce593464` |
| `xtask/src/main.rs` | 13,880 | `f0faafa9cb689f75c7dc01796937d16d7eeb8e8e23229d1ac51ac5e25790aa81` |
| `xtask/src/rt0_windows_host_verifier.rs` | 103,579 | `caf75b3b8c16c5d00a0a0eaf89a001b57dcf9ca33bb3c392c161b2190f40bace` |
| `xtask/src/rt0_windows_host_verifier_windows.ps1` | 4,204 | `07838fe8d9354fd20c35da01ea5414d8dafc43807782180fa85e4a85c025a59b` |
| `xtask/src/rt0_reference_host_probe.rs` | 70,902 | `5088c61b9fe792e9684a84d71e56e5e57f0e1a1a754394e38c58377dfb9cbf7b` |
| `xtask/src/rt0_control_fuzz.rs` | 50,478 | `3d420f7c1dbe022221636ae9fe9700fe6476cb047d381cf63bf14c863f052e3d` |
| `xtask/src/fuzz_smoke.rs` | 22,514 | `b4050c24975fbab60721ab937ebca820c0a7d765fe50e1752e8c74ea3ac9b151` |

The three new corpus seeds have SHA-256 values:

- empty input:
  `01ba4719c80b6fe911b091a7c05124b64eeece964e09c058ef8f9805daca546b`;
- malformed JSON:
  `a6fb08fda1acb957b6116bd37811a1fe41a01611c0631edbf786d6889a27a55c`;
  and
- compact valid private input:
  `e80b71cd14d3cbd65f4173abcbfcf01a545dbca32a72d575108b553a648cc96f`.

The commit changes 14 files, with 2,781 textual additions and 27 deletions;
GitHub PR metadata counts 2,784 additions when the three binary corpus seeds are
included. It adds the direct Windows Runtime dependency already present in the
locked graph and no provider, credential, model, coefficient, or scientific
path.

## Exact local validation

One final complete `cargo xtask ci` command exited 0 on the exact committed
source and tree above, `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,719/1,719 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python cases passed, with one registered
  caller-supplied-XSD marker deselected;
- 22/22 EarthScope libmseed differential cases completed with 12 equivalent
  accepts, three common rejects, six project-stricter rejects, and one contained
  reference-crash/project-reject case;
- 40,965 deterministic fuzz-smoke executions ran over 187 reviewed files and
  74,523 bytes, corpus-set SHA-256
  `e6b1435ec09c1c1f27303d73ed3965d74b8f23dc869106d3163f5d8063ac7d4e`;
  and
- format, workspace/fuzz checks, strict Clippy, doctests, rustdoc, both
  dependency policies, bundled-context verification, Ruff, mypy, typos,
  actionlint, and Taplo passed.

The separate `rt0_windows_host_verifier` target has three files, 11 bytes, 133
executions, and SHA-256
`91486d41c24d8aaa13929046b4702a298defe35a5659a2fd6964d072006d5070`.
The existing `rt0_control` target remains 16 files, 400 bytes, 3,160 executions,
and SHA-256
`29123f0d7fc890a9f97fa553243d3db945e84a781e420855356ec7ccc9e63158`.
The finite smoke is not sanitizer evidence.

Five new Rust tests exercise canonical/nested binding, authority refusal,
synthetic ready-for-reprobe-only success, failed-change and missing-fact no-go,
deterministic private fuzz parsing, and real four-root Windows/Cloud-Files
collection. The real collector used disposable roots; it is not a verification
of the candidate roots.

## Hosted observation

GitHub Actions run `33292269907` targeted the exact source commit and created 16
jobs. Every job had runner ID 0, an empty step list, and completed in two to four
seconds. The inspected annotation states that the job was not started because
recent account payments failed or the spending limit needed to be increased.

This supplies no Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. Its failure conclusion is an account-level
runner refusal rather than a code-test result; the complete local gate does not
replace that missing evidence.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| read-only Windows verifier component | `pass` | classes 5/6 only |
| protected policy formats | `pass` as parsers/contracts | no accountable real instance |
| actual platform verification | `insufficient evidence` | no real registration, input, or result |
| candidate-host qualification | `no_go` | ADR-0071 baseline remains controlling |
| G05 clock quality | `no_go` | no structured monitor, usable samples, or long run |
| G07 retention/access/storage | `no_go` | no policy instance, change record, or safe candidate-root result |
| G09 platform/recovery | `no_go` | no fresh probe, abrupt exit, disk/permission, or recovery drill |
| G01-G11 aggregate activation | `no_go` | every hard gate must pass together before payload contact |

SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; completion counts remain 21
implemented, 25 partial, and 50 not implemented. No provider was constructed or
contacted, no new clock-source query was initiated, no INFO or waveform command
was sent, and no host state was changed by this milestone.

No actual reference-host, complete-exposure, recovery, latency, throughput,
availability, scientific, warning, public-candidate, or operational claim
follows.

## Next bounded action

An accountable owner must supply the exact protected sync, backup, ACL, and
clock-policy choices and separately authorize a rollback-bound external host
change. Only after the protected plans/registration and exact change record
exist may this verifier run, followed by a fresh exact-source ADR-0071-compatible
probe. ACL, indexing, backup, sync, and clock-service mutation are not authorized
by repository publication permission.

While that host-specific authority is absent, continue other unblocked
software-completion and standing-lane work in dependency order—particularly
owned sanitizer, application/logging, and review preparation—without treating
them as substitutes for the missing host evidence.
