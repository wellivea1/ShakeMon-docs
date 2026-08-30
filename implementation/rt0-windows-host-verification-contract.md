# RT0 Windows host remediation-verification contract

Status: implemented verify-only component and corrected directory-flush point
check. Evidence classes: registered synthetic/fault and component tests (5/6),
including the real Windows collector smoke. No remediation registration,
protected policy bundle, external change record, platform verification result,
fresh reference-host probe, host qualification, recovery campaign, provider
contact, or operational claim exists.

ADR-0072 owns this boundary. Exact public source commit
`5e52125f4b02aeba2e9bb2611fd255b8fa941ea0` merged through private public-source
PR #134 at `df550de0308908e8374a65009eb357a1af387749`; both resolve to tree
`ae0ca6bb37461e76e06cfb1c9bf4e6c2f1fb25fd`.

## Corrected Windows point check

The ADR-0071 script opened directory handles with `GENERIC_READ` before calling
`FlushFileBuffers`. The documented API requires `GENERIC_WRITE`. The corrected
sidecar retains `FILE_FLAG_BACKUP_SEMANTICS`, exact share flags, and the bounded
privacy/process contract but opens a write-capable directory handle. The real
Windows collector smoke now requires successful flush on all four disposable
roots.

This corrects a point-probe defect. It neither rewrites the immutable ADR-0071
result nor establishes crash durability, power-loss behavior, device-cache
semantics, or recovery correctness.

## Public contract

`eew-core` exposes three new strict artifact families:

- `eew.rt0-windows-host-verification-registration/1`;
- `eew.rt0-windows-host-verification-observation/1`; and
- `eew.rt0-windows-host-verification-result/1`.

The registration and observation readers are each bounded to 128 KiB; the
result reader is bounded to 512 KiB. All deny unknown fields, require exact
canonical JSON, retain SHA-256 identity, and expose no platform I/O.

### Registration

The registration binds:

- ADR-0071's exact complete-no-go result, run, source/tree, protected-evidence,
  host/clock-profile, observation-chain, and four canonical reason identities;
- exact future source/tree and verifier implementation;
- protected remediation and rollback plans;
- protected sync, backup, ACL, and structured-clock-monitor policies;
- fixed Windows mechanisms for directory flush, sync inventory, backup
  inventory, indexing exclusion, ACL allowlist, and clock monitoring;
- the unchanged baseline UTC/monotonic sources and offset, uncertainty,
  holdover, observation-gap, and cross-domain thresholds; and
- exactly two observations with no automatic mutation or new network/provider
  contact authority and conservative claims.

The constructor refuses a ready, contacted, qualified, or boundary-producing
baseline; any baseline identity/reason mismatch; a freeze before the baseline
ended; noncanonical hashes; threshold drift; any other observation count; or
authority escalation.

### Observations and assessment

Each observation binds the registration/verifier, one unique protected
observation hash, the exact external change-record hash, contiguous UTC and
monotonic instants, and path-free verification facts for:

- write-capable directory flush;
- complete registered-plus-policy sync inventory and root exclusion;
- complete protected owned-backup inventory and root exclusion;
- not-content-indexed state;
- ACL inheritance, required access, least privilege, exact authorized readers,
  and unexpected reader/writer counts; and
- structured clock status, offset, uncertainty, last-success age, and sleep/
  resume generation.

Incomplete inventory cannot claim root exclusion. Least privilege cannot be
true unless inheritance is protected, required access passes, authorized
readers match, and both unexpected-principal counts are zero. Unavailable or
unsynchronized clock states cannot retain stale numeric facts.

Assessment preserves ordered typed no-go reasons for missing or failed
filesystem, sync, backup, indexing, ACL, and clock facts plus sequence/time/
sleep faults. Only an empty reason set yields `ready_for_reprobe`.

### Result and authority boundary

The result embeds and revalidates both observations, their canonical hashes,
unique protected-evidence hashes, one exact change-record hash, the deterministic
assessment, and the complete-ready-for-reprobe or complete-no-go disposition.
It must retain the immutable no-go baseline and protected evidence outside
repositories.

Even a complete-ready result must state:

- reference-host boundary not prepared;
- verifier mutation not performed;
- new network contact not performed;
- provider contact not performed;
- actual reference host not qualified; and
- all operational/scientific claims conservative.

The component cannot construct a provider, socket, time-source query,
pre-contact authority, reference-host boundary, or activation.

## Deterministic evidence

Six new Rust tests relative to ADR-0071 comprise five core contract tests and
one shared fuzz-harness success-path test. They cover:

- exact baseline and unchanged-threshold registration round trip;
- mutation-authority refusal;
- all-pass ready-for-reprobe without host authority;
- typed no-go retention for every unavailable family;
- unknown-field, noncanonical, overbound, nested tamper, policy/change-record,
  and duplicate protected-evidence refusal; and
- incomplete-inventory and verifier-mutation refusal.

The shared `rt0_control` target adds three reviewed compact seeds, one per new
reader. It now has 16 files, 400 bytes, 3,160 deterministic cases, and SHA-256
`29123f0d7fc890a9f97fa553243d3db945e84a781e420855356ec7ccc9e63158`.
The full smoke set has 184 files, 74,512 bytes, 40,832 cases, and corpus-set
SHA-256
`d7e5ed3a79d210ae685242877f0bc1f6cd6d641f39fc9adc8d84cdda80c2314a`.

One exact committed-tree `cargo xtask ci` invocation passed:

- 1,714/1,714 Rust Nextest cases, zero skipped;
- 251 selected locked Python cases, one explicit external-XSD marker
  deselected;
- 22 EarthScope libmseed differential cases; and
- format, workspace/fuzz checks, strict Clippy, doctests, rustdoc, both
  dependency policies, bundled-context verification, Ruff, mypy, typos,
  actionlint, and Taplo.

Hosted run `33288168301` created 16 jobs. Every job had runner ID 0, an empty
step list, and the account payment/spending-limit annotation. It supplies no
hosted, sanitizer, coverage, cross-platform, or independent evidence.

## Current gate and next action

The verify-only contract and corrected directory-flush point-check component
pass at evidence classes 5 and 6. SC-CR-09, SC-RS-03, and SC-RS-10 remain
`partial`; matrix counts remain 21/25/50. G05/G06/G07/G09/G10 and every other
G01-G11 gate remain `no_go`; aggregate activation remains `no_go`.

Next, implement a narrow Windows platform verifier and protected policy formats
that instantiate this contract without applying host changes. It must preserve
the existing no-go baseline, retain protected local values outside repositories,
and produce a complete-no-go when sync/backup/ACL/clock evidence is absent. A
separately authorized, rollback-bound remediation and fresh exact-source probe
remain downstream. Recovery and long-duration drills cannot start from the
current candidate.
