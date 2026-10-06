# ADR-0089 — Immutable local-decision revision ledger

- Status: accepted for experimental engineering implementation
- Date: 2026-10-05
- Related: [ADR-0085](0085-atomic-lifecycle-ledger-commits.md),
  [ADR-0088](0088-independent-local-decision-lifecycle.md), planning/15 S5,
  SC-RA-11/12 and SC-AP-03/04
- Supersedes: none

## Gap and alternatives

The local-decision owner returns revisions and a current checkpoint, but loses
history unless its caller persists them together. Separate revision appends and
a replaceable checkpoint need reconciliation after partial writes. A new database
or generic event/decision ledger abstraction would add scope and risk changing
released event encodings. Select the existing atomic immutable-object writer
with a distinct typed decision commit format and bounded storage worker.

## Decision

1. Each canonical `eew.local-decision.commit/1` stores sequence/predecessor hash,
   authority/evidence class, lifecycle-limit hash, producer software/configuration
   identities, submitted command/clock or recovery operation, emitted revision
   batch and exact resulting checkpoint. Event, raw-capture and message readers
   keep their existing formats. Policy/scientific references stay as supplied;
   their content, custody and qualification remain separate checks.
2. Replay every retained commit from genesis, checking canonical bytes, contiguous
   names/sequence, chain and fixed namespace/class/limits. Recompute both revision
   batch and checkpoint using the stamped operation. Verify an externally retained
   acknowledged head; a verified later tail can recover a lost acknowledgement.
   Hashes are integrity/rollback anchors, not signatures or independent provenance.
3. Clock-free snapshots hold the writer lock and preserve recorded leases. Writer
   conversion keeps that lock and stores a separate recovery commit before adoption
   when the existing owner recovery rules change state. Full-capacity inspection
   remains usable; required recovery refuses explicitly when no quota remains.
4. Create only absent dedicated roots. A separately trusted deterministic genesis
   anchor permits exact interrupted initialization with no existing commits.
   Refuse foreign objects/history; preserve recognized temporary bytes. Registered
   backend bootstrap/acknowledgement control records are the next integration.
5. Inventory, commit bytes/count, cumulative logical bytes, command references
   and the worker queue are bounded. Reserve temporary plus final logical bytes
   before promotion. File paths bind to resolved roots; reject nonregular objects.
   No deletion, compaction, silent repair, namespace reset or unimplemented
   continuation is attempted when capacity is exhausted.
6. Adopt storage-owner state only after immutable promotion/flushing. Any writer
   error requires verified reopen because promotion may precede a failed return.
   The dedicated worker stamps at submission, refuses full/closed queues without
   waiting, and drains accepted work even if its response receiver is dropped.
   Its caller acknowledgement callback must succeed before receipt delivery;
   callback failure blocks later commands until verified reopen. Receipt state
   is the exact committed checkpoint for subsequent cache adoption.

## Evidence and limits

[Authored storage/replay/fault tests](../../crates/eew-core/src/decision_lifecycle_ledger/tests.rs)
cover action history and pruning, clock recovery, retained old bytes, anchored
tail recovery, corruption/rollback, quotas/temporaries, unknown objects, writer
locks, barrier/queue refusal, dropped receivers, process-exit lock release and
resolved-directory binding. [STATUS](../STATUS.md) owns the integrated result.

Evidence is local component/synthetic/fault and process recovery. File and Unix
directory flush calls are exposed; Windows directory/power-loss qualification,
hostile directory mutation, network filesystems, signatures and deployment review
are absent. Broader retention/continuation, registered backend ownership,
referenced-content verification, complete policy evaluation/hysteresis and
delivery remain open. No scientific, notification or protective-action gate is
passed by this ledger. No new provider access or protected evaluation occurs.
