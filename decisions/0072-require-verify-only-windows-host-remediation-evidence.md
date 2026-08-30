# ADR-0072 — Require verify-only Windows host-remediation evidence before re-probe

- Status: accepted and implemented as a component; no remediation registration,
  platform verification result, or fresh host probe exists
- Date: 2026-08-29
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; G04, G05, G06, G07, G09,
  G10, G11; SC-CR-09, SC-RS-03, SC-RS-10; R7, R8, R12, R15, R16;
  SEC-001; TM-01, TM-04, TM-07, TM-08, TM-09, TM-10, TM-12, TM-18,
  TM-19
- Supersedes: no released remediation or verification reader. It corrects the
  directory-handle access mode in ADR-0071's collector while preserving the
  immutable ADR-0071 result and every released reader.

## Context

ADR-0071 retained an exact `complete_no_go` Windows reference-host result for
`probe_failure`, `unsafe_filesystem`, `unsafe_acl`, and
`clock_monitor_unavailable`. The result honestly describes the exact source,
executable, and embedded script that produced it and must never be rewritten.

The negative evidence exposed two different classes of work. ACL authorization,
sync/backup exclusion, indexing policy, and structured clock uncertainty need
explicit protected policies and fresh observations. The directory-flush point
check instead exposed a collector defect: it opened a directory with
`GENERIC_READ`, while Microsoft's `FlushFileBuffers` contract requires a handle
with `GENERIC_WRITE`. A disposable Windows diagnostic and the corrected real
collector smoke both succeed with the write-capable handle. This corrects the
implementation assumption; it does not retroactively change ADR-0071's bytes or
qualify crash durability.

Automatically changing ACLs, Windows attributes, backup scopes, sync roots, or
clock services would exceed a read-only evidence boundary and could erase the
negative-first baseline. Conversely, accepting unbound booleans or relaxing the
frozen clock thresholds after seeing the failure would make a later pass
unreviewable.

## Decision drivers

- Scientific effect: none; the component constructs no provider and processes
  no seismic or geodetic input.
- Critical-path latency: none; this is pre-activation evidence and makes no
  transport, data-age, or warning-time claim.
- Reliability/failure containment: the exact no-go baseline, target source,
  verifier, policies, remediation/rollback plans, external change record, and
  two observations must be hash-bound; missing facts remain typed no-go.
- Determinism/replay: identical canonical registration and observations must
  produce one identical ordered assessment and result.
- Licensing/data/patent/FTO: no provider material, endpoint, credential, model,
  coefficient, or scientific method enters this boundary.
- Security/privacy: paths, SIDs, ACL rules, sync roots, backup inventories,
  clock-source details, and change records remain protected; canonical records
  carry only bounded identifiers, hashes, counts, enums, and booleans.
- Operational cost and staffing: policy authorship, manual remediation,
  rollback custody, a structured clock monitor, and platform execution remain
  separate work with named ownership still absent.
- Migration/compatibility: add three schema-1 readers and retain all ADR-0070
  and ADR-0071 readers and immutable artifacts.

## Options considered

### Option A — Automatically remediate the observed machine in the probe

Rejected. ACL or service changes can remove access, interact with third-party
backup/sync software, and make causality or rollback ambiguous. ADR-0071
explicitly selected negative-first observation before mutation.

### Option B — Reinterpret or weaken the failed filesystem/clock thresholds

Rejected. The evidence hierarchy prohibits changing a threshold after viewing
the outcome. A false directory-flush result caused by an incorrect access mode
is fixed in code and retested; other absent proofs remain absent.

### Option C — Correct the point-check defect and add a strict verify-only contract

Selected. Pure Rust readers bind future protected policies and observations to
the immutable baseline but grant no mutation, network contact, provider contact,
reference-host boundary, or actual-host qualification authority.

### Option D — Skip directly to recovery or long-duration drills

Rejected. Recovery evidence from a candidate whose ACL, storage-policy, and
clock facts remain unsafe or unavailable cannot satisfy G05, G07, or G09.

## Decision

### Correct the Windows point check without rewriting evidence

1. Open Windows directory handles for the `FlushFileBuffers` point check with
   `GENERIC_WRITE`, the access right required by the documented API. Retain
   `FILE_FLAG_BACKUP_SEMANTICS`, exact sharing, bounded execution, and the
   existing path/privacy boundary.
2. Extend the real Windows collector smoke to require successful directory
   flush on all four disposable roots. This is a point API check, not a crash-
   durability or storage-device power-loss claim.
3. Preserve ADR-0071's source-bound no-go result and protected artifact exactly.
   A later result must use a new run ID, exact source/executable/script hashes,
   and create-new outputs.

### Add a path-free verification registration

4. Add canonical
   `eew.rt0-windows-host-verification-registration/1`, bounded to 128 KiB,
   unknown-field denying, canonical-byte enforcing, and SHA-256 retaining.
5. The registration requires ADR-0071's exact canonical no-go result hash, run,
   source/tree, private-evidence hash, profile hashes, observation-chain hash,
   and canonical blocker set. The baseline must have prepared no boundary,
   contacted no provider, and qualified no host.
6. Preserve the exact baseline UTC/monotonic sources and valid-offset,
   uncertainty, holdover, observation-gap, and cross-domain thresholds. A
   registration cannot relax them.
7. Bind exact target source/tree and verifier implementation plus protected
   remediation-plan, rollback-plan, sync-policy, backup-policy, ACL-policy, and
   structured-clock-monitor policy hashes.
8. Freeze the mechanisms as a write-capable Win32 directory flush,
   Cloud-Files-plus-protected sync inventory, protected owned-backup inventory,
   `FILE_ATTRIBUTE_NOT_CONTENT_INDEXED`, protected explicit ACL allowlist, and
   structured external clock monitor.
9. Require exactly two observations. The registration always sets automatic
   mutation, new network contact, and provider contact authority false and
   carries only conservative claims.

### Add observations, assessment, and result

10. Add canonical
    `eew.rt0-windows-host-verification-observation/1`, bounded to 128 KiB. It
    binds the registration/verifier, protected observation and external change-
    record hashes, contiguous UTC/monotonic sequence, directory-flush fact,
    complete sync/backup inventory and exclusion facts, indexing fact, explicit
    ACL dispositions/counts, structured clock facts, typed probe failure, and
    conservative authority flags.
11. An incomplete sync or backup inventory cannot assert exclusion. Least-
    privilege ACL success requires protected inheritance, required access,
    exact authorized readers, and zero unexpected read/write principals.
    Unsynchronized or unavailable clock status cannot carry stale numeric
    offset, uncertainty, or last-success values.
12. Deterministically assess typed reasons for unavailable/unsafe filesystem,
    sync, backup, indexing, ACL, and clock facts plus sequence, interval,
    regression, cross-domain, and sleep/resume faults. Only an empty reason set
    yields `ready_for_reprobe`; it does not yield a reference-host boundary.
13. Add canonical `eew.rt0-windows-host-verification-result/1`, bounded to
    512 KiB. Its reader revalidates both nested observations and hashes, requires
    unique protected observation hashes and one exact external change record,
    rederives the assessment/disposition, and requires the immutable baseline to
    remain retained.
14. Reject any registration, observation, or result that grants or reports
    verifier mutation, new network/provider contact, prepared reference-host
    authority, actual-host qualification, or stronger claims.

### Evidence and current boundary

15. Add all three readers to the shared deterministic `rt0_control` fuzz target
    with one reviewed compact success seed per artifact. Tamper, unknown-field,
    noncanonical, overbound, threshold-drift, inventory-assertion, policy/change-
    record, duplicate-evidence, authority, and no-go cases fail closed.
16. This milestone creates no real registration, protected policy bundle,
    remediation/rollback plan, change record, platform verification result, or
    fresh reference-host probe. The candidate remains the ADR-0071 no-go and
    every G01-G11 gate remains `no_go`.

## Consequences

### Positive

- The directory point check now uses the documented access right and is covered
  by a real Windows collector smoke assertion.
- Future host changes cannot be separated from their immutable baseline,
  intended remediation, rollback, protected policies, and exact change record.
- An all-pass verification can authorize only another probe, forcing the normal
  source-bound host/clock assessment to run again before any ready boundary.
- Missing platform or policy facts remain reviewable typed no-go results rather
  than implicit success.

### Negative

- Three permanent schema readers and a larger fuzz context must be maintained.
- The contract cannot itself configure Windows, author policies, or obtain a
  trustworthy offset/uncertainty sample.
- Exact policy and change-record custody adds work before the candidate can be
  re-observed.

### Unknown/residual risk

- The future Cloud Files inventory must be combined with a protected policy for
  sync tools that do not register through that API.
- A protected owned-backup inventory cannot prove absence of arbitrary
  administrator or third-party copying; that residual threat must remain in the
  operating model and independent review.
- A successful directory flush does not prove device write-cache behavior,
  power-loss durability, atomic rename semantics, or recovery correctness.
- The structured clock monitor implementation, its independent uncertainty
  basis, freshness, holdover, sleep/resume behavior, and local-versus-network
  contact boundary remain unimplemented.
- No named policy owner, change approver, rollback custodian, operations owner,
  sanitizer owner, or independent reviewer exists.

## Validation and rollback

- Registered gate: verify-only Windows host-remediation contract supporting
  G05, G07, G09, G10 and SC-CR-09/SC-RS-03/SC-RS-10; evidence classes 5 and 6.
- Success criterion: exact immutable no-go binding; unchanged clock thresholds;
  strict bounded canonical readers; plan/policy/change-record lineage; two-
  observation deterministic assessment; real corrected Windows directory point
  smoke; no authority escalation; and complete repository gates.
- Verdict: component invariant `pass` at evidence classes 5 and 6. Actual
  remediation, platform verification, re-probe, host qualification, recovery,
  and long-duration verdicts are `insufficient evidence` or `no_go` as
  applicable.
- Failure/rollback trigger: an old no-go artifact is rewritten; thresholds can
  be weakened; unbound or duplicate evidence passes; incomplete inventory
  claims exclusion; the verifier can mutate/contact; ready-for-reprobe prepares
  a host boundary; protected values enter canonical output; or existing readers
  regress. Remove the new integration while retaining all released readers and
  the immutable ADR-0071 evidence.
- Compatibility plan: retain all three `/1` readers permanently. Any
  incompatible change requires successor schemas and an ADR; never rewrite a
  registration, result, or protected evidence artifact in place.

## Implementation record — 2026-08-29

Exact public source commit
`5e52125f4b02aeba2e9bb2611fd255b8fa941ea0` merged through private public-source
PR #134 at `df550de0308908e8374a65009eb357a1af387749`; both resolve to tree
`ae0ca6bb37461e76e06cfb1c9bf4e6c2f1fb25fd`.

One exact committed-tree `cargo xtask ci` command passed 1,714 Rust tests with
zero skipped, 251 selected locked Python tests, 22 EarthScope libmseed
differential cases, and 40,832 deterministic fuzz-smoke cases over 184 reviewed
files. The `rt0_control` target has 16 files, 400 bytes, and 3,160 cases. Hosted
run `33288168301` created 16 jobs; every job had runner ID 0 and an empty step
list under the account payment/spending-limit refusal. No hosted, sanitizer,
coverage, cross-platform, or independent evidence follows.

No provider endpoint, DNS lookup, socket, INFO command, waveform command, or
new time-source query was used by the implementation or its deterministic
tests. No host remediation or fresh candidate probe was performed.

## Provenance

- `0070-require-observed-reference-host-readiness-before-rt0-precontact-authority.md`
- `0071-retain-protected-negative-first-windows-reference-host-evidence.md`
- `../implementation/rt0-windows-host-verification-contract.md`
- `../evidence/reports/2026-08-29-rt0-windows-host-verification-contract.{md,json}`
- `../audits/raw-capture-feasibility-spike-plan-v1.md`
- `../policies/SECURITY.md`
- `../policies/THREAT_AND_PRIVACY_MODEL.md`
- `../policies/PUBLISHING.md`
- [Microsoft `FlushFileBuffers`](https://learn.microsoft.com/en-us/windows/win32/api/fileapi/nf-fileapi-flushfilebuffers)
- [Microsoft directory-handle guidance](https://learn.microsoft.com/en-us/windows/win32/fileio/obtaining-a-handle-to-a-directory)
- [Microsoft `StorageProviderSyncRootManager`](https://learn.microsoft.com/en-us/uwp/api/windows.storage.provider.storageprovidersyncrootmanager)
- [Microsoft Windows Time accuracy monitoring](https://learn.microsoft.com/en-us/windows-server/networking/windows-time-service/windows-server-2016-improvements)
