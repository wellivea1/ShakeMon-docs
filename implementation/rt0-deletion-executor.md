# Intent-bound RT0 deletion executor

Status: implemented component. Evidence classes: registered synthetic/fault-
injection and component-only. It is not a live activation, automatic retention
service, reference-host/filesystem qualification, or operational deletion
claim.

ADR-0068 owns the durable decision. This document records exact public source
commit `cbce9d6a5f0ff057613df8b4bebb00168a4b3a1d`, public PR #130 merge
`7ae078ef2763b76315e050e127e3f702d1047fea`, and their common tree
`496d4d0847b92f766fff05ef1eacfd44c42b58bb`.

## Capability boundary

`CaptureStorageDeletion` is separate from `CaptureStorage`. Its trait object
exposes only:

- the opaque identity of the destructive root;
- bounded immediate-object inventory through `CaptureStorageInventoryMonitor`;
- exact-object verification; and
- exact-object deletion.

It does not expose `write_immutable`, directory traversal, arbitrary paths,
wildcards, globs, recursive flags, rename, truncate, or a caller-provided
inventory. Ordinary capture writers and readers do not receive this deletion
capability merely by implementing `CaptureStorage`.

One `CaptureStorageDeletionRequest` contains a validated single-component name,
nonzero exact logical byte count, and exact SHA-256. The byte count is bounded
to 32 MiB, above the registered format-2 object maximum but finite before a
verification buffer is allocated. Empty, overbound, absolute, nested,
traversing, prefixed, or otherwise invalid names fail before mutation.

## Filesystem exact-object operation

The filesystem implementation:

1. derives the object path only by joining the validated immediate name to the
   already constructed storage root;
2. obtains symlink metadata and requires an immediate regular file;
3. rejects a detectable hard-link count other than one on Unix;
4. opens the object, checks the opened length, and compares stable opened-file
   and current-path identities;
5. reads at most registered length plus one byte and verifies exact length and
   SHA-256;
6. rechecks type and path identity immediately before removal;
7. removes that one name, synchronizes the containing directory where the
   existing platform contract supports it, and observes that the name is
   absent; and
8. reports a pre-existing or concurrently absent name as `already_missing`,
   never as clean deletion.

The operation uses portable path APIs and does not claim race-free behavior
against a local administrator or another writer with directory mutation
authority. Stable safe Rust does not expose Windows hard-link count through the
used API. Windows ACL, link, mount/filesystem, crash-durability, and concurrent-
mutation properties remain reference-host gates. Whole-object unlink is not
storage-device secure erasure.

## Activation and durable-intent binding

`Rt0DeletionExecutor` has stable identity
`eew.rt0-deletion-executor/1`. Construction consumes one validated
`PreparedRt0PrecontactAuthority` plus exact raw-deletion, result-output, and
retention-evidence handles. The raw destructive identity and inventory identity
must both equal the authority's registered raw-root identity. Output and
retention write/inventory identities must equal their registered roots. The
authority already requires raw, ledger, output, and retention identities to be
pairwise distinct.

Execution consumes the owner so one instance cannot perform two attempts. It
requires the actual validated immediate result, single-use revocation, deletion
registration, deletion intent, exact intent write/read-back receipt, optional
immediate-prior tombstone, and finalization time. Existing ADR-0067 validators
are rerun against those wrappers. Final time is checked before any raw call.

Before mutation the executor inventories output and retention roots with a
256-object bound, rejects temporary objects, and rereads the exact result,
revocation, deletion registration, and intent canonical bytes. A valid existing
tombstone for the same intent refuses a repeated attempt. An invalid or
ambiguous current-intent tombstone makes the retention inventory unsafe.

The raw root is inventoried at the registered 64-object maximum. Every present
object must be a final object named in the immutable intent and must have the
registered length and hash through the production exact verifier. An unknown,
temporary, nonregular, excessive, length-drifted, or hash-drifted object refuses
the whole attempt before the first removal. A registered object already absent
after the durable intent is retained as an ordered incident outcome rather than
being silently repaired or inferred deleted.

## Ordered attempt, recovery, and tombstone

Objects are addressed only in the intent's canonical order. `deleted` is
accepted only after the destructive call and a second exact verifier both
observe absence. A storage error, claimed success with continued presence, or
already-missing object stops the attempt. Every later object becomes
`not_attempted_after_failure`.

After the loop, a second bounded raw inventory must contain only conservatively
remaining failed/not-attempted objects with their exact registered length/hash.
An injected unknown object, temporary object, object marked deleted or missing
that remains present, or retained object that drifted causes
`PostMutationInventoryRecoveryRequired` before tombstone construction. A
conservatively remaining object that disappeared concurrently may remain in the
count; the record overstates deletion scope and requires a new registered
attempt rather than inventing successful removal.

The executor constructs the already released
`eew.capture-retention-tombstone/1` object with one ordered outcome per
registered object, exact disposition-derived remaining count, incident and
deadline state, immutable prior-result identity, actor identities, and
conservative claim limits. It uses `Rt0ControlArtifactWriter` to create the
content-addressed tombstone without clobber and read it back before returning a
receipt. A write/read-back failure after raw mutation is
`TombstoneDurabilityUnknown`; it is never clean completion. A later manual
inspection may conservatively record missing objects, but cannot continue the
same failed attempt automatically or reuse the activation.

The executor cannot write a successor result. That remains a later explicit
ADR-0067 operation bound to the exact durable tombstone and remaining count.

## Interfaces deliberately absent

The component has no application constructor, configuration selection, clock
or expiry scheduler, background cleanup loop, ledger mutation, provider
configuration, DNS, TCP, SeedLink greeting, INFO/data command, credential, or
retry interface. `provider_contact_performed_by_executor()` is fixed false and
does not reinterpret a separately validated run's contact accounting.

No public or internal evidence file contains provider payload bytes,
credentials, raw object paths, or sensitive local root paths. RT0 activation,
science, warning, latency, availability, throughput, provider qualification,
secure erasure, and operational retention claims remain false.

## Deterministic evidence

Nine additional Windows-host Nextest cases are present on the exact public
tree: two storage deletion cases and seven executor cases. A further Unix-only
case registers symlink and multiple-hard-link refusal but did not execute on
the authoritative Windows host.

The storage cases cover exact verify/delete/absence, idempotent missing state,
wrong length/hash, traversal, and overbound requests without mutation. Executor
cases cover successful two-object ordered deletion and tombstone read-back;
wrong authority/receipt; missing intent; unknown/tampered raw inventory;
already-missing and injected storage failure stop behavior; false-success
absence detection; post-mutation unknown-object recovery; immediate-prior
result/tombstone retry chains; tombstone-write failure and conservative manual
recovery; repeated-attempt refusal; invalid final time; and late-completion
incident state.

One exact committed-tree `cargo xtask ci` invocation passed 1,671 Rust tests,
251 selected locked Python tests, 22 EarthScope libmseed differential cases,
38,362 deterministic fuzz-smoke executions over 174 reviewed corpus files,
documentation, dependency policy, formatting, lint, workflow, spelling, and
TOML checks. GitHub run `33210446852` created 16 jobs with zero steps and gives
no hosted execution evidence.

Exact validation is recorded in
`../evidence/reports/2026-08-28-rt0-deletion-executor.{md,json}`.

## Remaining activation boundary

Only the local ADR-0068 executor subcheck passes at evidence classes 5 and 6.
G07 remains `no_go` pending named incident/operations authority, reference-host
ACL/capacity/filesystem facts, expiry execution, permission-loss and destructive
drills. G09 remains `no_go` pending real abrupt-process-exit and recovery
evidence on the exact filesystem. Every G01-G11 gate and aggregate activation
remain `no_go`.

The next dependency is an incremental registered-live format-2 owner that keeps
provider construction unreachable in its component phase. Reference-host,
clock, long-duration, sanitizer, independent-review, exact activation, and the
separately registered no-retention preflight remain later prerequisites. No
waveform payload request is permitted until one immutable activation genuinely
passes all G01-G11 gates.
