# ADR-0092 — Offline decision reference content verification

- Status: accepted for experimental engineering implementation
- Date: 2026-10-09
- Decision owners: project engineering implementation
- Related: [ADR-0089](0089-immutable-local-decision-ledger.md), planning/15 S5,
  SC-AP-04 and SC-RA-12
- Supersedes: none; supplements the existing byte-preserving ledger reader

## Context

The decision ledger replay verifies recorded operations and anchors, but retains
caller-supplied content hashes without resolving their artifacts. Current-state
inspection alone also omits references belonging to pruned decisions and earlier
producer versions. The concrete missing capability is offline verification of
the bytes named by these references, with explicit scope and failure outcomes.
It does not supply the missing scientific policy, custody or signatures.

## Decision drivers

- Scientific effect: no inference, thresholds, qualification or alert action.
- Critical-path latency: disk verification stays outside scientific forwarding.
- Reliability: bounded reads, individual failures and no false complete result.
- Determinism: derive references from replay-verified immutable commit history.
- Data/security: explicit local artifacts, derived hash filenames, no acquisition
  or payload/path disclosure in normal result output; trusted stopped storage.
- Compatibility: released ledger, checkpoint, view and inspector formats remain.

## Options considered

1. Verify only the latest owner. Smaller inspection, but loses pruned/historical
   references and cannot establish full retained-history byte coverage.
2. Introduce a path manifest, artifact writer and runtime admission gate. Could
   support future custody/semantic enforcement, but expands trusted parsing,
   persistence and critical-path scope before those contracts exist.
3. Add an explicit stopped-ledger content reader with a declared raw SHA-256
   local profile. Reuses anchored replay and exposes every retained reference
   without changing state or creating scientific authority. Selected.

## Decision

`DecisionLifecycleLedgerSnapshot::verify_reference_content` retains the snapshot
writer lock and rereads every commit against its already verified head hash.
It includes every producer software/configuration field, submitted command basis
and emitted revision basis, including pruned history and the verified later tail.
Repeated checkpoint copies are not separately counted. Reference occurrence
counts are bookkeeping, not scientific exposure. No later tail is acknowledged
or adopted and no clock recovery, initialization or artifact write occurs.

The caller declares `raw-sha256-bytes/1`. Existing local files use lowercase
`<SHA256>.bin` names; the SHA-256 of the entire regular file's exact bytes must
equal its recorded content reference. Supported roles are producer software,
producer configuration, policy, evaluation, target snapshot and evidence.
Logical target identities and event revisions are listed separately as unverified;
the reader does not reinterpret those identities as file digests or verify their
semantic bindings. Domain-hashed or other artifact profiles are not inferred.

Bound distinct content hashes plus logical target/event references; refuse an
incomplete inventory. Bound each object and all actual content bytes read, with
a 64 KiB streaming buffer and a cooperative deadline checked between local reads.
Existing ledger storage/replay bounds remain separate. Defaults are 16,384 unique
references, 128 MiB/object, 512 MiB total content and 60 seconds. Supported upper
bounds are 65,536 references, 1 GiB/object, 4 GiB total and 300 seconds. Blocking
filesystem calls cannot be cancelled by this cooperative deadline.

Per-reference outcomes distinguish matches, missing bytes, digest mismatch,
nonregular objects, oversized objects, total-byte exhaustion, deadlines, read
failure and observed size/modification changes during reading. Each distinct
content object is read at most once per audit. Inventory/root/anchor errors
refuse a complete report; artifact failures retain the complete reference list.

`eewctl decision verify-content` requires the same external registration/head
anchors as the existing inspector. Its additive versioned result reports both
acknowledged/verified heads and explicit tail status. It exits zero only when
every declared content digest matches. Custody, schema/policy/scientific validity,
logical identity binding, current leases, warning and protective action remain
unevaluated/unavailable. The existing `decision inspect` output stays unchanged.

## Consequences

The caller can inspect complete retained provenance without losing earlier
references or rewriting immutable evidence. Flat filenames avoid an arbitrary
path manifest or a new artifact acquisition/storage framework. The local store
must already exist; importing/publishing artifacts is separate work governed by
their rights and custody. Hashes establish read-byte integrity, not authenticity,
post-read immutability, malicious-directory resistance or scientific correctness.
The profile neither qualifies the current daemon's synthetic/fault decisions
nor admits a historical scientific producer. SC-AP-04 remains partial.

## Validation and rollback

Authored [core checks](../../crates/eew-core/src/decision_lifecycle_ledger/content/tests.rs)
retain two pruned episodes and earlier/current producers through nine commits;
all twelve artifacts match while the latest owner is empty. They cover full
retained-byte preservation, SHA-256 reference bytes, individual missing/corrupt/
nonregular/oversized failures, reference/byte/deadline bounds, unavailable roots,
changed commits, partial reads and read errors. A Unix-only symlink refusal test
is included; native execution remains separately evidenced.
[CLI checks](../../apps/eewctl/tests/decision_inspect.rs) verify success/failure,
unqualified logical identity, anchored verified-tail inspection without adoption,
read-only bytes and unchanged released inspector behavior. Twenty ledger tests,
six CLI tests and strict package Clippy pass on Windows MSVC. These are
component/synthetic/fault checks; [STATUS](../STATUS.md) owns the final integrated
aggregate and hosted evidence. No scientific gate or prospective result follows.

The initial aggregate passed all 2,003 Rust tests but strict Rustdoc rejected an
unescaped CLI filename placeholder. The markup repair preserves all criteria;
its focused documentation build and the complete aggregate retry pass. Source
`0d90e96863286cc3f663a2e8f37dfee49cf17f95`, tree
`95634f35ad107f1097fecbe2493e93efb3ae5a2a`, has 2,003 Rust cases, one doctest,
388 selected Python cases / one deselected, 23 immutable/30 current libmseed
cases and 43,785 parser cases. Final log
`target/validation/decision-content-final-ci-retry-20261009.log` has SHA-256
`a8155fbe702a602194b4096435da2e0727bc508a07a9a94083fe607fa83a6a07`;
retained JUnit has SHA-256
`c1df7201d1035aa5dc196cabba5bc6cb88e2e6d2fef0577fe20bf24915e8ec8c`
and zero errors/failures. Initial failure/log/JUnit and repair records remain
under `target/validation/decision-content-*`; no result is overwritten.

On failure preserve artifacts/history and report incomplete verification. A
caller can continue using the compatible original inspector; no migration or
rollback rewrite of released bytes is needed.

## Provenance

Project-owned Rust implementation, existing `sha2` dependency and retained local
test logs under `target/validation/decision-content-*`. No new dependency, provider
access, protected evaluation, live operation, external delivery or redistribution.
