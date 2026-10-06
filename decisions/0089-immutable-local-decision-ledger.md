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
   Refuse foreign objects/history; preserve recognized temporary bytes. The
   backend retains canonical `eew.backend-decision.registration/1` before genesis
   and `eew.backend-decision.acknowledgement/1` records before cache adoption.
   Existing registrations preserve namespace, class and limits; compatible
   software/configuration producer identities remain recorded per new commit.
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
7. Backend startup verifies registration, the complete acknowledgement chain and
   every referenced ledger head before writer recovery. A lost acknowledgement
   may adopt a verified later tail only after retaining its acknowledgement.
   Read-only inspection requires registration/head anchors retained outside the
   root, holds the writer lock and reads no clock. Ordinary startup trusts local
   registration custody; hashes do not provide adversarial rollback protection
   without independent anchors.
8. Control records are at most 16 KiB, acknowledgement count is bounded by the
   configured commit count (at most 4,096), and at most 16 recognized temporaries
   are retained. Control bounds are separate from the ledger byte quota. Every
   acknowledgement rechecks all retained control hashes on the storage worker;
   alteration, missing history or no temporary headroom prevents receipt delivery.
9. The backend service owns decisions separately from events. Trusted producer
   actions require matching synthetic-demo or historical-replay mode. Background
   ticks still expire accepted decisions through mode changes, absent/paused
   clients and incomplete framing. Cache adoption replaces the exact owner only
   after acknowledgement; storage faults preserve the last acknowledged cache
   and require verified reopen. No scientific products or warning capabilities
   are derived from these caller-authored references.
10. `eewd --serve --decision-root` explicitly opens the offline decision owner on
    a storage thread. Its bounded configuration records the running binary hash,
    exact configuration identity and synthetic/fault class. Separate non-nested
    roots are required against events/predecessors before either creates files.
    `--decision-demo` requires a new absent root and issues exactly one authored
    two-second bookkeeping decision; restart without that flag does not reissue.
    Both flags refuse capture/dry-run modes. Informational startup logging exposes
    registration and acknowledged-head anchors for retention outside the root.
11. `eewctl decision inspect` requires independently retained registration/hash
    and acknowledged sequence/hash. The versioned `eewctl.decision-snapshot/1`
    reports recorded decisions/references and verified/acknowledged heads without
    clock recovery, acknowledgement, initialization or tail adoption. Full-capacity
    inspection remains available; active writers, invalid anchors and corrupt
    control history refuse. Content verification, current leases, science, warnings
    and protective-action capability are explicitly unevaluated/unavailable.
12. `eew.backend-decision.view/1` carries the complete acknowledged checkpoint,
    registration/head/checkpoint identities, current writer and storage/lease-clock
    degradation through protocol-3 diagnostic products. The read-only client
    validates canonical bytes, authority, evidence class and limits without
    recovery or reference verification. Qualification flags remain false. Event
    and decision replacements share one delta when both change. Joint snapshot,
    delta-count and sequence preflight precedes store mutation; bounded views
    retain metadata without partial records and retry when publication capacity
    changes. Unchanged unavailable views create no idle revisions. Ephemeral
    serialized transport history retains its 64 MiB bound. Products displays
    recorded decision actions, references and clocks without countdowns or
    delivery state; mode-incompatible views expose unavailability.

## Evidence and limits

[Authored storage/replay/fault tests](../../crates/eew-core/src/decision_lifecycle_ledger/tests.rs)
cover action history and pruning, clock recovery, retained old bytes, anchored
tail recovery, corruption/rollback, quotas/temporaries, unknown objects, writer
locks, barrier/queue refusal, dropped receivers, process-exit lock release and
resolved-directory binding. [Backend control/cache tests](../../crates/eew-backend/src/decision/tests.rs)
add registered interruption/restart, complete control-history checks, bounded
control storage, receipt-gated adoption and process-exit/resolved-path recovery.
[Service checks](../../crates/eew-backend/src/service.rs) preserve event state and
mode gates; [stream checks](../../crates/eew-backend/tests/session.rs) persist
decision expiry before an incomplete client frame finishes. [STATUS](../STATUS.md)
owns the integrated result. [Daemon process checks](../../apps/eewd/tests/decision_restart.rs)
verify expiry without a console, logged anchors, immutable restart and refusal
before creation; [CLI checks](../../apps/eewctl/tests/decision_inspect.rs) verify
full-capacity reads, retained bytes, unacknowledged tails and refusal paths.
[Whole-view publication checks](../../crates/eew-backend/src/service/lifecycle_view/decision_tests.rs)
cover pre-acknowledgement exclusion, combined deltas, reconnect/catch-up/pruning,
expiry, clock/storage degradation, mode changes and resource recovery. The
partial-frame check now observes the expiry delta before finishing the command;
the real daemon reconnect check reads its exact expired acknowledged head.
[Typed client projection](../../apps/eew-console/src/projection/decision.rs)
rejects corrupt or inflated qualification state; [accessibility checks](../../apps/eew-console/src/a11y.rs)
verify recorded details and claim limits in the accessible tree. These checks
provide no rendered native-window or independent accessibility qualification.

Evidence is local component/synthetic/fault and process recovery. File and Unix
directory flush calls are exposed; Windows directory/power-loss qualification,
hostile directory mutation, network filesystems, signatures and deployment review
are absent. Broader retention/continuation, referenced-content
verification, complete policy evaluation/hysteresis and delivery remain open.
The daemon uses only synthetic/fault decision ownership; historical producer
admission remains a separate integration. Startup anchors identify their retained
prefix; stronger rollback protection needs newer externally retained anchors.
No scientific, notification or protective-action gate is
passed by this ledger. No new provider access or protected evaluation occurs.
