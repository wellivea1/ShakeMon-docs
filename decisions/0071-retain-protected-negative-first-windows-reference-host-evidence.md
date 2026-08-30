# ADR-0071 — Retain protected negative-first Windows reference-host evidence

- Status: accepted and implemented as a bounded probe; the observed candidate
  host is no-go and is not qualified
- Date: 2026-08-29
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; G04, G05, G06, G07, G09,
  G10, G11; SC-CR-09, SC-RS-03, SC-RS-10; R7, R8, R12, R15, R16;
  SEC-001; TM-01, TM-04, TM-07, TM-08, TM-09, TM-10, TM-12, TM-18,
  TM-19
- Supersedes: no released reader. It implements ADR-0070's first platform-
  probe boundary and preserves every prior profile, observation, activation,
  control, capture, owner, and deletion reader.

## Context

ADR-0070 deliberately separated deterministic path-free host assessment from
platform I/O. Before any abrupt-exit, recovery, long-duration, provider, or
activation work, the project needed one actual negative-first Windows
observation that could establish whether a candidate machine and four dedicated
roots satisfied the frozen host, storage, ACL, capacity, and clock assumptions.

The evidence boundary has competing requirements. Local paths, account SIDs,
ACL descriptors/rules, and raw clock-command output are necessary to audit the
probe, but cannot enter GitHub or ordinary logs. Conversely, publishing only an
unverifiable prose verdict would lose exact executable/source lineage and make
negative facts easy to reinterpret.

## Decision drivers

- Scientific effect: none; the probe constructs no provider and reads no
  seismic or geodetic payload.
- Critical-path latency: none; this is pre-activation host evidence and makes
  no transport or warning-time claim.
- Reliability/failure containment: dirty source, aliased or repository roots,
  storage/evidence overlap, output replacement, missing facts, process timeout,
  oversized output, and an unsafe assessment must fail closed.
- Determinism/replay: the redacted result must bind exact source commit/tree,
  executable, script, nested canonical records, and rederived assessment.
- Licensing/data/patent/FTO: no provider material or endpoint is contacted;
  ADR-0065 remains authoritative.
- Security/privacy: protected host-local evidence stays outside every detected
  repository; the committed result contains no paths, SIDs, ACL text, or raw
  clock output.
- Operational cost and staffing: one short observation is inexpensive but does
  not replace hardening, long-duration monitoring, recovery drills, or named
  review.
- Migration/compatibility: add one successor result schema while retaining all
  ADR-0070 schema-1 readers.

## Options considered

### Option A — Commit the complete platform snapshot

Rejected. Paths, account identities, ACL text, and clock-command output would
cross the internal publication boundary and remain linkable even if partially
redacted by hand.

### Option B — Record only a prose pass/fail summary

Rejected. It would not bind the observed facts to exact source, executable,
script, private evidence, profiles, observations, or the deterministic core
assessment.

### Option C — Split create-new protected evidence from a strict redacted result

Selected. One private artifact retains exact local facts outside every source
repository. Its hash and byte length bind a canonical path-free result that is
strictly revalidated by `eew-core` and is safe for the private internal record.

### Option D — Remediate the machine while probing and report only the final state

Rejected. Automatic ACL, backup, indexing, clock-service, or filesystem changes
would erase the negative-first baseline, widen authority, and make rollback and
causality ambiguous.

## Decision

### Bounded collector

1. Add a Windows-only `cargo xtask rt0-reference-host probe` command. It has no
   provider, resolver, socket, endpoint, credential, INFO command, or waveform
   command.
2. Require an exactly clean source worktree and bind the full source commit,
   tree, executable SHA-256, and embedded PowerShell SHA-256.
3. Require four existing absolute identity-distinct and pairwise non-nested
   roots in raw, ledger, output, and retention order. Reject the source
   workspace, detected worktree/bare-repository ancestry, and any overlap with
   protected evidence storage.
4. Require both outputs to be absent. The protected artifact must be outside
   every detected source repository; the redacted artifact must be a new file
   directly under `internal/evidence/reports`.
5. Take exactly two observations. For every root, exercise create-new, exact
   write/flush/file-sync/read-back, no-clobber, link-count, directory-flush,
   and exact removal behavior. Collect bounded local OS/resource, volume,
   allocation, ACL, attribute, and Windows Time facts.
6. Bound the PowerShell subprocess to 20 seconds and 1 MiB each of stdout and
   stderr. Drain both pipes concurrently, kill on timeout, and expose only an
   exit code plus stderr hash on failure.

### Evidence split and reader

7. The protected artifact may contain canonical paths, SIDs, ACL descriptor and
   rule text, and raw local clock output. It is create-new, flushed, synced,
   read back, size-bounded, hashed, and retained outside repositories. Its path
   never enters the redacted artifact or canonical reports.
8. Add canonical `eew.rt0-reference-host-probe-result/1`, bounded to 512 KiB,
   with unknown-field denial and exact canonical JSON. It contains only hashes,
   typed/path-free profiles and observations, a rederived assessment, and
   conservative claims.
9. The shared core reader requires exact Git and SHA-256 identities, two
   contiguous run-bound observations, nested canonical hashes, ordered times,
   retained private evidence, no provider contact, no actual-host
   qualification, and exact agreement among assessment, disposition, and the
   ready-only boundary constructor.
10. Add the result reader to the deterministic `rt0_control` fuzz target with a
    reviewed valid seed. Tamper, unknown-field, noncanonical, and overbound
    inputs fail closed.

### Claim boundary and observed disposition

11. The first collector intentionally does not infer sync-folder exclusion,
    backup exclusion, authorized ACL readers, least privilege, or clock offset/
    uncertainty from weak local signals. Missing proof remains false or a typed
    `clock_facts_unavailable` failure rather than being upgraded.
12. The exact 2026-08-29 observation is `complete_no_go`. Its deterministic
    reasons are `probe_failure`, `unsafe_filesystem`, `unsafe_acl`, and
    `clock_monitor_unavailable`. It prepared no reference-host boundary,
    contacted no provider, and qualified no actual host.
13. The same observation confirms adequate point capacity, fixed local NTFS,
    four distinct non-repository roots, create-new/read-back/file-sync/removal,
    no-clobber, hard-link-count, and stable two-point identity facts. Those
    passing subfacts do not cancel any no-go reason.
14. Do not weaken a threshold after viewing this result. A successor milestone
    must separately define and verify host hardening, ACL authorization,
    non-sync/backup/indexing disposition, a real offset/uncertainty monitor, and
    Windows durability semantics before recovery or long-duration qualification.

## Consequences

### Positive

- The project retains its first actual-host negative evidence without exposing
  host-local paths or security descriptors in GitHub.
- Exact source, executable, script, protected artifact, nested record, and
  assessment lineage are independently hash-bound.
- An unsafe candidate cannot create the ready-only boundary or silently advance
  RT0 authority.
- The result identifies concrete remediation dependencies without contacting a
  provider or altering the candidate host.

### Negative

- The protected artifact now requires deliberate local custody and must not be
  copied into repository, issue, PR, or routine-log surfaces.
- Windows uses a narrow PowerShell/native-fact sidecar for APIs not exposed by
  stable safe Rust in this component.
- The current collector cannot produce a ready result while its deliberately
  unverified filesystem/ACL/clock facts remain false.

### Unknown/residual risk

- Directory-flush behavior does not establish crash durability; the observed
  false result may require a Windows-specific storage decision, not a relaxed
  assertion.
- ACL checks do not prove resistance to local-administrator races, secure
  erasure, or a complete organization-level reader inventory.
- No suspend/resume, abrupt process exit, disk-full/quota, permission-loss,
  backup/sync race, destructive deletion, long-duration clock, second-host,
  sanitizer, coverage, or independent review campaign has run.
- Protected evidence custody has no named human owner. Application logging,
  provider composition, an immutable activation, and all operational claims
  remain absent.

## Validation and rollback

- Registered gate: bounded negative-first Windows reference-host probe
  supporting G05, G06, G07, G09, G10 and SC-CR-09/SC-RS-03/SC-RS-10.
- Success criterion: exact clean-source lineage; four safe probe roots; bounded
  platform process; create-new/read-back private and redacted artifacts; strict
  shared result revalidation; private hash/length agreement; and honest
  retention of either ready or no-go without provider contact.
- Verdict: implementation invariant `pass` at evidence classes 5 and 6 plus one
  direct protected actual-host observation; candidate-host qualification
  `no_go`. Every G01-G11 gate remains `no_go`.
- Failure/rollback trigger: private values enter a committed artifact or normal
  diagnostic; the reader accepts tamper/noncanonical/overbound input; outputs
  can be replaced; a repository/aliased/overlapping root passes; a no-go creates
  a boundary; provider construction becomes reachable; or the protected hash
  and length do not match. Disable the collector while retaining the released
  result reader and negative record.
- Compatibility plan: retain the probe-result `/1` reader and every ADR-0070
  reader. Any incompatible result change requires a successor schema and ADR;
  never rewrite the retained negative result or protected artifact in place.

## Implementation record — 2026-08-29

Exact public source commit
`dde322a98d1ea9bce3223da722e281fd2ec470d6` merged through private public-source
PR #133 at `ec335f2d479d4007ed1064e714f5dc5ca0271418`; both resolve to tree
`ecfc044f7b21f867ff622a8a60b99b287b10ef6b`. Canonical human and machine
evidence is `../evidence/reports/2026-08-29-rt0-windows-reference-host-probe.{md,json}`;
the implementation contract is `../implementation/rt0-windows-reference-host-probe.md`.

One exact merged-tree `cargo xtask ci` command passed 1,708 Rust tests with zero
skipped, 251 selected locked Python tests, 22 EarthScope libmseed differential
cases, and 40,019 deterministic fuzz-smoke cases over 181 reviewed files.
Hosted run `33284769441` created 16 jobs; all had empty step lists under the
account-payment/spending-limit refusal and supply no hosted, sanitizer,
coverage, cross-platform, or independent evidence.

The redacted result SHA-256 is
`ed7eb3daaaebf8cc06357e6bd4e96a58d272be34e4705e3f2dd715560474d687`.
It binds a separately retained 23,409-byte protected artifact with SHA-256
`d36b3f363df3c4976583e5c7c2766ab5eb3ae9bcca7c85df3bb42b29e7b3efb9`;
the exact protected path and contents are intentionally absent. No endpoint was
contacted and no INFO or waveform command was sent.

## Provenance

- `0070-require-observed-reference-host-readiness-before-rt0-precontact-authority.md`
- `0065-freeze-conservative-rt0-local-data-lifecycle-and-observability.md`
- `../implementation/rt0-reference-host-foundation.md`
- `../implementation/rt0-windows-reference-host-probe.md`
- `../audits/raw-capture-feasibility-spike-plan-v1.md`
- `../policies/SECURITY.md`
- `../policies/THREAT_AND_PRIVACY_MODEL.md`
- `../policies/PUBLISHING.md`
