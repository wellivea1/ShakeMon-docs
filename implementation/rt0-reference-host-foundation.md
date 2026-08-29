# RT0 reference-host readiness foundation

Status: implemented component. Evidence classes: registered synthetic/fault-
injection and component-only. It is not an actual platform probe, selected-host
profile, long-duration qualification, recovery drill, application integration,
provider run, or operational capture claim.

ADR-0070 owns the decision. This document records exact public source commit
`7b275d86d66a2e429dc2f3b37b8dcd99f497cdf7`, public PR #132 merge
`daa79d20f8dd802082160f3db09d24b2fb1f168b`, and their common tree
`b5ad6b0402849c2df79741ba7055c6d294c41b59`.

## Public interfaces

`eew-core` now exposes three strict schema families:

- `Rt0ReferenceHostProfile` and
  `ValidatedRt0ReferenceHostProfile`;
- `Rt0ReferenceClockProfile` and
  `ValidatedRt0ReferenceClockProfile`;
- `Rt0ReferenceHostObservation` and
  `ValidatedRt0ReferenceHostObservation`;
- their `prepare_*` canonical encoders and `verify_*_bytes` untrusted readers;
- `assess_rt0_reference_host`, which returns a typed ready/no-go assessment;
- `PreparedRt0ReferenceHostBoundary`, a ready-only token; and
- `prepare_rt0_reference_host_boundary`, which refuses a no-go sequence.

`prepare_rt0_precontact_authority` now requires that ready-only token in
addition to the exact activation, control, runtime, and opaque storage-root
bindings. The returned authority retains the token through
`reference_host()` and remains provider-contact false.

No interface in the new module performs filesystem, ACL, capacity, clock,
network, or provider I/O. A later platform probe must collect facts and pass
only redacted canonical values across this boundary.

## Artifact formats and privacy boundary

The exact canonical schema identities are:

- `eew.rt0-reference-host-profile/1`;
- `eew.rt0-reference-clock-profile/1`; and
- `eew.rt0-reference-host-observation/1`.

Every artifact is limited to 64 KiB before JSON parsing, denies unknown fields,
requires exact canonical bytes, and retains its canonical SHA-256. One
assessment accepts at most 4,096 observations and requires at least two.

The records deliberately contain no path, hostname, user/account name, ACL
text, mount-option text, provider bytes, credentials, or free-form platform
error. Local identities and evidence are represented by exact SHA-256 values;
failures use five bounded categories:

- `host_facts_unavailable`;
- `storage_facts_unavailable`;
- `acl_facts_unavailable`;
- `capacity_unavailable`; and
- `clock_facts_unavailable`.

This permits negative facts to be recorded without publishing local secrets or
turning platform error strings into ordinary logs.

## Host and root profile contract

The immutable host profile binds:

- profile and probe identities plus freeze UTC;
- OS, architecture, filesystem, mount-options hash, and storage-device hash;
- exact runtime role and identity hash;
- logical CPUs, RAM, volume size, and allocation unit;
- maximum finalized/staging bytes, operator reserve, warning/stop thresholds,
  and the exact required-available-byte arithmetic;
- fixed-local, non-repository, non-sync, identity-distinct roots;
- reparse-point absence, directory-sync, hard-link-count, and no-clobber
  capabilities;
- backup and indexing disabled; and
- conservative claim flags.

Exactly four root profiles are required in canonical root order: raw, ledger,
output, and retention. Each carries a path-free root identity SHA-256, ACL
descriptor SHA-256, ACL owner-identity SHA-256, inheritance protection, least-
privilege and required-access facts, authorized-reader verification, and zero
unexpected read/write principals. Root identities must be pairwise distinct.

The authorized-reader role set is exact, sorted, unique, and limited to the
four policy role IDs. Structural validation verifies arithmetic, positive and
bounded resource values, safety flags, exact roots, and conservative claims.
It does not prove that a probe honestly observed those values.

## Clock profile contract

The immutable clock profile binds exact UTC, monotonic, and monitor source
identities plus:

- `valid_offset_max_micros`;
- `degraded_offset_max_micros`;
- `stop_offset_micros`;
- `uncertainty_max_micros`;
- `monitor_interval_millis`;
- `holdover_max_millis`;
- `maximum_observation_gap_millis`; and
- `maximum_cross_domain_delta_micros`.

The thresholds are positive, bounded, and ordered. Monitor loss and
sleep/resume must both stop preparation. The clock profile carries conservative
claims and cannot weaken the values later repeated in an activation.

## Observations and deterministic assessment

Each point observation binds both profile hashes, the probe implementation and
evidence hashes, a sequence, UTC and monotonic instants, all exact host/storage/
runtime facts, current available bytes, four root/ACL observations, filesystem
safety facts, quiescence, a typed optional probe failure, and clock state.

The clock observation records synchronized/unsynchronized/unavailable state,
exact sources, optional offset and uncertainty, last-success age, a sleep/resume
generation, and an explicit sleep/resume observation. Invalid state is retained
rather than normalized into a successful sample.

`assess_rt0_reference_host` deterministically derives these no-go reasons:

- probe failure;
- host, storage, or ACL drift;
- unsafe filesystem or ACL;
- capacity below the registered requirement;
- clock-source drift, monitor unavailable, or unsynchronized state;
- degraded or invalid clock offset;
- invalid uncertainty or expired holdover;
- UTC or monotonic regression;
- observation sequence or interval gap;
- UTC/monotonic cross-domain discontinuity; and
- sleep/resume.

The assessment retains observation count and endpoints, minimum available
bytes, maximum absolute offset and uncertainty, a chained observation SHA-256,
and conservative claims. Reasons are de-duplicated in stable order. A ready
token is created only when the reason set is empty.

This point-sequence contract is a component seam, not the registered long-run
campaign. Two synthetic observations demonstrate only that a self-consistent
sequence can satisfy the deterministic validator.

## Pre-contact binding

The mandatory reference-host token is cross-checked against one exact
activation and runtime:

1. host and clock profile hashes equal both activation and runtime hashes;
2. OS, architecture, filesystem, mount options, device, runtime role, CPU, RAM,
   capacity, clock sources, and clock thresholds equal activation fields;
3. raw, ledger, output, and retention hashes equal the activation/control
   registration and their four pairwise-distinct opaque handles;
4. both profiles and the latest observation precede activation freeze;
5. the latest ready observation is no older than the registered maximum gap;
   and
6. monitor loss and sleep/resume remain fail-closed in profile and activation.

Profile-hash, OS, root, threshold, or freshness drift fails before a
`PreparedRt0PrecontactAuthority` can be returned. Existing activation/control
golden artifacts changed hash because this new required binding changes the
canonical synthetic control chain; readers and schema identities remain
unchanged.

The resulting pre-contact authority has no provider constructor or method that
creates a registered-live owner. Provider contact remains a later consuming
boundary and no current application calls it.

## Untrusted-reader fuzz boundary

The existing `rt0_control` deterministic/cargo-fuzz target now has ten modes:
the prior seven control/lifecycle paths plus all three new reference-host
readers. Three reviewed project-authored seed directives reach successful host-
profile, clock-profile, and observation parsing.

The target now has 12 files, 238 corpus bytes, 2,076 deterministic executions,
and SHA-256
`4d5f35a721603b051e9697192964e2ad1925f9f132620b3430b87ecb8e645f3f`.
It remains registered for the existing hosted 100,000-run Linux
AddressSanitizer job, but that job did not start. Deterministic finite smoke is
not sanitizer evidence.

## Deterministic evidence

Twelve additional Rust cases cover:

- all three canonical reader success paths and noncanonical, unknown-field,
  overbound, and structural refusal;
- root aliasing and checked capacity relations;
- ready-token construction from two exact observations;
- unsafe filesystem, ACL, and insufficient-capacity no-go reasons;
- monitor loss, stale holdover, degraded offset, and uncertainty no-go reasons;
- sequence gaps, sleep/resume, UTC/monotonic regression, and cross-domain
  discontinuity;
- host/storage/ACL drift; and
- stale profile hash/OS mismatch at the pre-contact integration boundary.

One exact committed-tree `cargo xtask ci` invocation passed:

- 1,698/1,698 Rust Nextest cases;
- 251/251 selected locked Python cases, with one explicit external-XSD marker
  deselected;
- 22/22 EarthScope libmseed differential cases; and
- 39,748 deterministic fuzz-smoke executions over 180 reviewed corpus files and
  74,350 bytes, corpus-set SHA-256
  `417238ff3857892c6e4bcd79684def32eab32367bc11445ffc0b498d519c1223`.

Formatting, workspace/fuzz checks, warnings-denied Clippy and rustdoc, doctests,
both dependency policies, bundled-context verification, Ruff, mypy, spelling,
workflow, and TOML gates also passed. GitHub run `33281373395` created 16 jobs,
all refused before executing a step by the account billing/spending-limit state.

Exact validation is recorded in
`../evidence/reports/2026-08-29-rt0-reference-host-foundation.{md,json}`.

## Deliberately absent qualification

This component does not provide:

- a Windows probe implementation or a frozen profile for this machine;
- protected raw probe evidence, ACL descriptor, path inventory, or named
  runtime account;
- measured directory-sync, hard-link, reparse-point, no-clobber, allocation,
  capacity, or crash-durability facts;
- a registered clock-monitor observation campaign;
- real sleep/resume, abrupt-exit, disk-full/quota, permission-loss, deletion,
  recovery, or long-duration drills;
- owned sanitizer, coverage, second-platform, or independent review evidence;
- application logging/redaction, expiry ownership, provider composition, or a
  provider-specific activation instance; or
- a no-retention INFO preflight or waveform request.

Synthetic values that produce `Ready` must never be copied into an activation
as if they were observed host evidence. Actual profiles and observations must
be created by the separately registered platform probe and retained under the
internal publication/security boundary.

## Remaining activation boundary

Only this local schema/assessment/binding subcheck passes at evidence classes 5
and 6. G05 remains `no_go` without an actual registered clock monitor and long-
duration campaign. G06/G07/G09 remain `no_go` without exact reference-host
filesystem/ACL/capacity/durability, destructive, abrupt-exit, and recovery
evidence. G04 remains `no_go` without owned sanitizer and independent security
review. G08/G10 remain `no_go` without application/provider composition and one
immutable all-pass activation. G11 and every other gate remain `no_go`.

The next dependency is the narrow Windows reference-host probe and protected
negative-first profile/observation record. A ready profile may be claimed only
if its exact facts pass; otherwise the no-go artifact becomes the evidence and
the host must not be activated. Registered abrupt-exit/recovery and long-run
drills follow. No waveform payload request is permitted until one immutable
activation genuinely passes every G01-G11 gate.
