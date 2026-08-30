# ADR-0073 — Implement a read-only Windows host verifier without remediation authority

- Status: accepted and implemented as a component; no protected policy instance,
  verification registration/result, host remediation, or fresh probe exists
- Date: 2026-08-30
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; G04, G05, G06, G07, G09,
  G10, G11; SC-CR-09, SC-RS-03, SC-RS-10; R7, R8, R12, R15, R16;
  SEC-001; TM-01, TM-04, TM-07, TM-08, TM-09, TM-10, TM-12, TM-18,
  TM-19
- Implements: ADR-0072's platform-verifier boundary. It does not supersede the
  immutable ADR-0071 no-go result or any released ADR-0070/0071/0072 reader.

## Context

ADR-0072 defines strict path-free registration, observation, and result
contracts for verifying a Windows host after a separately controlled change. It
deliberately provides no platform I/O, protected policy format, or remediation
authority. The current candidate therefore remains ADR-0071's exact
`complete_no_go` result for typed probe/filesystem/ACL/clock-monitor reasons.

Instantiating ADR-0072 requires facts that are both platform-specific and
sensitive. Storage roots, SIDs, exact ACL rules, sync and backup inventories,
change records, and clock-source samples must not enter either repository. A
verifier must also distinguish an incomplete inventory from an observed
exclusion and must not silently turn a failed remediation step into a passing
host fact.

The Windows mechanisms span two interfaces. Registered Cloud Files sync roots
are available through `StorageProviderSyncRootManager`; file attributes, exact
ACL facts, and a write-capable directory-flush point check are available through
bounded local platform calls. Backup products and non-Cloud sync tools do not
share one authoritative system inventory, so their scope must remain a
protected owner-authored policy input. A trustworthy clock offset and
uncertainty likewise require a separately reviewed structured monitor; the
verifier must consume pre-existing local samples rather than start a new time
query.

## Decision drivers

- Scientific effect: none; the verifier constructs no provider and processes no
  seismic or geodetic input.
- Critical-path latency: none; the command runs only before activation and
  makes no transport, data-age, or warning-time claim.
- Reliability/failure containment: exact source, executable, script,
  registration, policies, plans, change record, and observations must remain
  hash-bound; missing or failed evidence must become typed no-go.
- Determinism/replay: protected inputs are canonical and bounded; the redacted
  result is revalidated through ADR-0072's deterministic reader.
- Licensing/data/patent/FTO: no provider material, endpoint, credential, model,
  coefficient, or scientific method enters this boundary.
- Security/privacy: paths, SIDs, ACL rules, inventories, plans, change records,
  and clock samples stay only in bounded create-new private evidence outside
  every repository.
- Operational cost and staffing: policy authorship, change approval, rollback
  custody, remediation, and clock-monitor ownership remain separate work and
  have no named assignee.
- Migration/compatibility: add a versioned protected `/1` input family and
  retain every released path-free reader.

## Options considered

### Option A — Combine remediation and verification in one automatic command

Rejected. Changing ACLs, indexing flags, backup/sync scopes, or time-service
configuration can remove access, lose rollback evidence, or make cause and
observation inseparable. The user has not authorized those host mutations.

### Option B — Accept owner-supplied pass/fail booleans

Rejected. Unbound booleans cannot prove exact ACL principals, complete sync or
backup inventory, unchanged clock policy, or the state observed by the platform.

### Option C — Discover every sync, backup, and clock product automatically

Rejected. Windows exposes registered Cloud Files roots, but no single complete
and authoritative inventory covers every third-party sync/backup tool or clock
monitor. Constructing or querying those products would also widen the contact
and trust boundary.

### Option D — Use a Rust verifier with fixed read-only Windows collectors and protected owner inputs

Selected. Native Cloud Files enumeration and one fixed bounded local script
collect the facts Windows exposes. Protected canonical policies supply the
owner-specific inventories and exact ACL/clock expectations. The verifier
cannot mutate or contact and emits no-go whenever facts are absent.

## Decision

### Bind the exact verifier before accepting protected input

1. Add `cargo xtask rt0-reference-host verifier-identity`. It requires a clean
   committed tree and reports exact source commit/tree, current executable
   SHA-256, embedded platform-script SHA-256, and false mutation/contact/
   qualification authorities.
2. The verification registration must bind that exact source, tree, and
   executable plus ADR-0071's immutable baseline and ADR-0072's unchanged clock
   sources and thresholds.
3. The verifier runs only on Windows. Its baseline, registration, and redacted
   output are bounded repository artifacts; protected input and private output
   must be absolute, outside every repository, disjoint from each other and the
   four registered roots, and absent before create-new output.

### Add one strict protected input family

4. Add canonical `eew.rt0-windows-host-verifier-private-input/1`, bounded to
   1 MiB, unknown-field denying, canonical-byte enforcing, and SHA-256 retaining.
5. Its separately hashable nested `/1` artifacts are a remediation plan,
   rollback plan, four-root sync policy, four-root owned-backup policy, exact
   ACL policy, structured-clock-monitor policy, one external change record, and
   exactly two pre-existing clock samples.
6. Plans must cover exactly five change families: sync exclusion, backup
   exclusion, indexing exclusion, ACL hardening, and structured clock monitor.
   Every outcome binds before/after identity; any failed outcome forces no-go.
7. Automatic execution/mutation, new network contact, and provider contact are
   false throughout. The clock policy permits only pre-existing local output;
   its samples must bind the exact backend and implementation and report no
   mutation or contact.
8. The nested hashes must equal the exact ADR-0072 registration. Root identities,
   target source/tree, baseline result, policy times, change IDs, plan/rollback
   linkage, and frozen clock limits cannot drift.

### Collect only bounded local facts

9. Enumerate registered Cloud Files roots through
   `StorageProviderSyncRootManager::GetCurrentSyncRoots()`. Combine that result
   only with the protected declared non-Cloud inventory; do not construct or
   contact a sync provider.
10. Compare the four roots against the protected owned-backup inventory.
    Incomplete sync or backup inventories cannot assert exclusion.
11. Invoke one fixed embedded PowerShell script under a 20-second deadline and
    1-MiB stdout/stderr bounds. It reads the runtime SID, root file attributes,
    exact ACL owner/inheritance/rules, and performs the registered write-capable
    `FlushFileBuffers` directory point check. Typed stage exit codes and a stderr
    hash replace sensitive error text in ordinary diagnostics.
12. Indexing exclusion requires `FILE_ATTRIBUTE_NOT_CONTENT_INDEXED` on all four
    roots. ACL success requires the exact protected owner and ordered rules,
    protected inheritance, fixed required read/write masks for the runtime SID,
    exact authorized reader/writer sets, and zero unexpected principals.
13. Consume exactly two pre-existing structured-clock samples. Stale samples
    become unavailable clock facts; the verifier never starts a time query.
14. The directory point check remains only an API observation. It does not prove
    atomic rename, crash/power-loss durability, device write-cache behavior, or
    recovery.

### Retain private evidence and revalidate the redacted result

15. Write canonical private evidence create-new with exact read-back, bounded to
    4 MiB, outside every repository. It retains paths, SIDs, ACLs, inventories,
    plans, change records, samples, and exact collector facts.
16. Write only ADR-0072's path-free
    `eew.rt0-windows-host-verification-result/1` into the internal repository,
    then read and revalidate its exact bytes before success. The console summary
    contains only disposition and hashes plus false authority flags.
17. A complete fact set may produce only `complete_ready_for_reprobe`; every
    missing/unsafe fact or failed change produces `complete_no_go`. Neither
    disposition qualifies a host or prepares pre-contact authority.
18. This milestone includes no real protected input, registration, change
    record, verification result, remediation, or fresh probe. ADR-0071 remains
    the controlling actual-host evidence and every G01-G11 gate remains
    `no_go`.

### Test the boundary without using the candidate host as evidence

19. Add component tests for canonical binding, exact synthetic all-pass
    ready-for-reprobe behavior, typed no-go under failed/missing facts,
    deterministic protected-input fuzz parsing, and a real Windows disposable-
    root read-only collector smoke including native Cloud Files enumeration.
20. Add a separate deterministic `rt0_windows_host_verifier` fuzz-smoke target
    with empty, malformed, and compact valid seeds. This finite smoke is not
    sanitizer evidence.

## Consequences

### Positive

- ADR-0072 now has an exact source/executable-bound Windows implementation.
- Sensitive Windows facts stay outside both repositories while the path-free
  result remains independently revalidatable.
- Cloud Files, indexing, ACL, and directory point facts are observed directly;
  incomplete owner inventories cannot masquerade as exclusions.
- Failed changes and missing clock facts deterministically remain no-go.

### Negative

- The verifier introduces a Windows Runtime dependency and a fixed PowerShell/
  embedded-C# collector that require compatibility maintenance.
- Owner-authored protected policies and a separately operated structured clock
  monitor are prerequisites to any actual run.
- Hashing the current executable means a registration is build-specific and
  must be regenerated for a different exact binary.

### Unknown/residual risk

- Protected owner inventories cannot prove the absence of arbitrary
  administrator, endpoint-security, or third-party copying.
- Cloud Files enumeration does not cover unregistered sync products.
- Exact ACL equality is a point observation and does not prevent later
  administrator changes or all name/reparse/race attacks.
- The script and Windows Runtime path have only one maintainer-Windows execution;
  Linux, macOS, second-Windows, sanitizer, coverage, and independent evidence
  remain absent.
- No structured clock monitor, protected policy owner, change approver,
  rollback custodian, operations owner, or independent reviewer exists.

## Validation and rollback

- Registered gate: ADR-0072 Windows policy/platform verifier supporting G05,
  G07, G09, G10 and SC-CR-09/SC-RS-03/SC-RS-10; evidence classes 5 and 6.
- Success criterion: exact clean-tree identity; strict bounded protected input;
  registration and nested-hash binding; read-only bounded collectors; direct
  synthetic ready/no-go paths; private/redacted separation; authority refusal;
  real disposable-root Windows smoke; and complete repository gates.
- Verdict: verifier component invariant `pass` at evidence classes 5 and 6.
  Actual policy, remediation, verification, re-probe, host qualification,
  recovery, and long-duration verdicts are `insufficient evidence` or `no_go`
  as applicable.
- Failure/rollback trigger: the verifier can mutate/contact; protected values
  enter the redacted result or logs; incomplete inventory passes; registration
  hashes can drift; failed change outcomes pass; output overwrites evidence; or
  an all-pass result qualifies a host. Remove the CLI/platform integration and
  Windows dependency while retaining every ADR-0070/0071/0072 reader and the
  immutable ADR-0071 evidence.
- Compatibility plan: retain the protected `/1` input reader and both private
  evidence/output contracts for already created evidence. Any incompatible
  change requires successor schemas and a new ADR; never rewrite evidence in
  place.

## Implementation record — 2026-08-30

Exact public source commit
`5333523c514335ebf03ed172ae15759bb5f33e25` merged through private public-source
PR #135 at `5280f92e9617ea1dd03ecf27a686ff5c9afa648a`; both resolve to tree
`a4ad2a2dfd64cd9e098582773eedb2c5d3819023`.

The clean-tree verifier identity reported executable SHA-256
`65e4a96c31dd4e7bde9b366a2220f561fe91d68cb92ec47f65bd4d87ed675335`
and embedded-script SHA-256
`07838fe8d9354fd20c35da01ea5414d8dafc43807782180fa85e4a85c025a59b`,
with every mutation/contact/qualification authority false.

After merge, a rebuilt executable on main commit
`5280f92e9617ea1dd03ecf27a686ff5c9afa648a` retained the exact tree and script
but reported executable SHA-256
`939f94353484b013ba7092ab0aab301a964c59c95e608231424568dc2141e9d1`.
This confirms that the executable identity is build-specific. A future real
registration must use one fresh identity from the exact binary that will run;
the two observations are not interchangeable.

One exact committed-tree `cargo xtask ci` command passed 1,719 Rust tests with
zero skipped, 251 selected locked Python tests, 22 EarthScope libmseed
differential cases, and 40,965 deterministic fuzz-smoke cases over 187 reviewed
files. The new verifier target has three files, 11 bytes, 133 cases, and SHA-256
`91486d41c24d8aaa13929046b4702a298defe35a5659a2fd6964d072006d5070`.
Hosted run `33292269907` created 16 jobs; every job had runner ID 0 and an empty
step list under the account payment/spending-limit refusal. No hosted,
sanitizer, coverage, cross-platform, or independent evidence follows.

No protected policy bundle, actual registration, host change, verification
sequence, fresh probe, provider endpoint, DNS lookup, socket, INFO command,
waveform command, or new time-source query was used by this milestone.

## Post-implementation sanitizer supplement — 2026-08-30

Decision 20 remains the historical implementation-time claim: the original
three-seed target was finite deterministic smoke, not sanitizer evidence. Exact
public source commit `3de22ab63805bccbda4d5f42e897968a216039f4`, merged
through PR #138 at `0f1c906934ab275467dac809075cf0a631ee0cf2`, exact tree
`b1eb3244405fe785e2c3e09e1acd02a3cf0c67ed`, subsequently exposes the same
production Windows-verifier private-input decoder through a narrow shared
`xtask` library wrapper used by the CLI, deterministic smoke, and cargo-fuzz.
No decision, parser semantics, provider/contact authority, or host-mutation
authority changed.

The cargo-fuzz target binds `max_len=1048577`, the strict 1-MiB ceiling plus one
overbound refusal byte. On the exact reviewed source, its three seeds completed
100,000 owned x64 Windows AddressSanitizer units with zero crash, timeout,
sanitizer finding, or artifact. The refactored 17-seed RT0-control target also
completed a 100,000-unit exact-source regression with zero finding. Cleanup
removed copied corpora and restored a clean worktree. One uninterrupted local
aggregate passed 1,731 Rust tests, 251 selected Python tests, 22 differential
cases, and 41,132 deterministic smoke cases; hosted run `33300448873` created
17 zero-step jobs and supplies no hosted evidence.

Canonical class-5/6 evidence is
`../evidence/reports/2026-08-30-rt0-windows-host-verifier-sanitizer.{md,json}`.
The exact verifier owned-sanitizer subcheck passes, but SC-RS-10 remains
`partial`, G04 remains `no_go`, and SEC-001 remains open. Configuration and
other registered targets, remote/longer campaigns, triage, transport
disposition, and independent review remain absent. The next bounded standing-
lane action is the `configuration` campaign; the separately authority-bound
policy/remediation/verifier/re-probe sequence is unchanged.

## Provenance

- `0070-require-observed-reference-host-readiness-before-rt0-precontact-authority.md`
- `0071-retain-protected-negative-first-windows-reference-host-evidence.md`
- `0072-require-verify-only-windows-host-remediation-evidence.md`
- `../implementation/rt0-windows-host-verifier.md`
- `../evidence/reports/2026-08-30-rt0-windows-host-verifier.{md,json}`
- `../evidence/reports/2026-08-30-rt0-windows-host-verifier-sanitizer.{md,json}`
- `../audits/raw-capture-feasibility-spike-plan-v1.md`
- `../policies/SECURITY.md`
- `../policies/THREAT_AND_PRIVACY_MODEL.md`
- `../policies/PUBLISHING.md`
- [Microsoft `StorageProviderSyncRootManager.GetCurrentSyncRoots`](https://learn.microsoft.com/en-us/uwp/api/windows.storage.provider.storageprovidersyncrootmanager.getcurrentsyncroots)
- [Microsoft `FlushFileBuffers`](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-flushfilebuffers)
- [Microsoft `FileAttribute`](https://learn.microsoft.com/en-us/dotnet/api/system.io.fileattributes)
- [Microsoft `DirectorySecurity`](https://learn.microsoft.com/en-us/dotnet/api/system.security.accesscontrol.directorysecurity)
