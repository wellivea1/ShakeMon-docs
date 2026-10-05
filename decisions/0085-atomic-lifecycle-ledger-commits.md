# ADR-0085 — Atomic lifecycle ledger commits

- Status: accepted for experimental engineering implementation
- Date: 2026-10-05
- Decision owners: project implementation under the active maintainer campaign
- Related scope: planning/01 §8.2, planning/15 S3, SC-SP-06
- Supersedes: none

## Context

The core lifecycle owner emits immutable revision batches but previously kept
only its latest records in memory. Split/merge can emit several parent and child
revisions. A checkpoint adopted independently of those revisions could lose
history or expose a partially committed replacement. The local protocol journal
is a bounded memory cache; raw capture is a separate evidence stream.

## Decision drivers

- Scientific effect: retain caller-owned evidence identities and class without
  introducing association, source estimation or alert policy.
- Critical-path latency: filesystem work belongs on a bounded storage worker;
  queue-full refusal must return immediately.
- Reliability: atomic batches, exclusive writer, explicit quotas, uncertain
  write outcomes and verified process recovery.
- Replay: retain submitted clock readings, operations, producer/configuration
  hashes and the exact resulting checkpoint; reproduce every emitted revision.
- Rights/security: a dedicated local directory contains derived references,
  not raw provider payloads. No new provider access or redistribution.
- Cost: reuse ImmutableObjectWriter and existing Rust dependencies.
- Compatibility: retain the existing revision/checkpoint v1 shapes and provide
  an explicit commit format; future incompatible semantics need another version.

## Options considered

### A — Separate revision appends and a replaceable checkpoint

This needs a transaction marker or a second reconciliation protocol to prevent
partial split/merge history and checkpoint adoption ahead of its revisions.

### B — One immutable commit containing the whole batch and checkpoint

Selected. It reuses atomic no-clobber promotion and allows deterministic startup
verification. Repeated checkpoints cost storage and bound the current scope.

### C — Add a transactional database now

This could support later indexing and retention, but adds a new storage engine
without a measured requirement in the first lifecycle path. Deferred.

## Decision

`eew.event-lifecycle.commit/1` is compact canonical JSON. Consecutively named
commits retain schema/sequence, predecessor hash, authority, evidence class,
lifecycle-limit hash, producer software/configuration hashes, operation and
recorded UTC/monotonic reading where applicable, revision batch and checkpoint.
Genesis fixes the namespace and class. Commands and clock recovery replay under
the v1 owner semantics. Startup compares both revisions and checkpoint bytes.

Each successful write adopts state only after file promotion and flushing.
Any writer error requires reopen because promotion may have succeeded before
acknowledgement. Reopen requires the last acknowledged head retained outside
the directory; it may recover a verified later tail whose acknowledgement was
lost. Hashes are integrity anchors, not signatures or independent provenance.

An OS file lock serializes writers. Inventory, per-object bytes, cumulative
bytes, commit count, command size and worker queue all have explicit bounds.
Uncommitted temporary files are retained, counted and never replayed. No
automatic history deletion, repair, compaction or format conversion occurs.

The backend retains a canonical registration before genesis, including the
deterministic expected genesis anchor, initial clock epoch, namespace and bounds.
An interrupted registered genesis can finish only if no commits exist. Outside
the ledger child, consecutive immutable acknowledgement records retain prior and
new heads. The storage worker flushes the acknowledgement before returning a
receipt for backend cache adoption; failure requires verified reopen. Existing
registration and last acknowledgement bytes are checked before each new anchor.
Compatible software/configuration producer identities may change while namespace,
class and limits stay fixed. The daemon hashes its actual executable and encoded
policy, initializes off-thread only with explicit `--lifecycle-root`, and uses a
separate lifecycle clock. Backend mode gates preserve the evidence class. This
does not add scientific source products or alter released local protocol shapes.

## Consequences

### Positive

Parent/child batches and adopted checkpoints share one commit boundary. A
bounded nonblocking submission handle keeps persistence off forwarding paths.
Dropped acknowledgement receivers do not cancel accepted work; dropping all
clients drains it, and completion reports release of the writer lock.

### Negative

Full checkpoints increase storage. Capacity exhaustion refuses further commits
or required recovery until an explicit continuation/retention policy exists.
Callers must retain acknowledgement anchors separately and submit ordered
commands; stale revisions and backward submitted clocks are rejected.

### Unknown/residual risk

The reused writer flushes files and Unix directories. Windows directory flush
is unqualified and is exposed in receipts. Physical power loss, network
filesystems, adversarial root mutation, host ACLs, signing and deployment review
are not established by these local process/fault tests. This is a lifecycle
ledger subset, not the complete scientific decision ledger or H2.

## Validation and rollback

- Gate: focused lifecycle/ledger synthetic and fault tests plus the configured
  full local aggregate; no statistical or performance gate is claimed.
- Success: deterministic commits, atomic replacement recovery, unchanged old
  bytes, explicit overload/capacity, corruption/rollback refusal, and process-exit
  recovery without identity reuse or silent clock continuity.
- Failure: refuse adoption/writes; retain artifacts and reopen against the
  acknowledged anchor. Never delete a disputed tail to make it pass.
- Compatibility: keep released capture, protocol and lifecycle readers. Preserve
  v1 replay semantics and its canonical encoding when adding later formats.

## Provenance

Implementation: `crates/eew-core/src/event_lifecycle_ledger.rs`; regressions:
`crates/eew-core/src/event_lifecycle_ledger/tests.rs`; reused writer:
`crates/eew-capture/src/storage.rs`. STATUS records exact source/check identities.
The evidence is authored synthetic/fault and local process recovery on the
recorded host, not captured-latency, prospective or power-loss evidence.
