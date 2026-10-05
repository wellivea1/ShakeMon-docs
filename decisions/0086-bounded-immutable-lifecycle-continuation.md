# ADR-0086 — Bounded immutable lifecycle continuation

- Status: accepted for experimental engineering implementation
- Date: 2026-10-05
- Decision owners: project implementation under the active maintainer campaign
- Related scope: ADR-0085, planning/01 §8.2, planning/15 S3, SC-RA-12/SC-SP-06
- Supersedes: ADR-0085's unresolved capacity-continuation boundary only

## Context and alternatives

A full lifecycle journal can be inspected but cannot persist required clock
recovery or another command. Increasing or rewriting its registered quota would
weaken the existing custody boundary. Deleting old commits or loading an
unverified checkpoint would lose deterministic history. A new database/compactor
would add a storage engine without a measured need.

Select an explicit handoff to another bounded immutable journal. Retain every
old commit, checkpoint, registration and acknowledgement byte. Raw transport
capture remains separate and unchanged. This grants no provider acquisition,
retention-rights expansion, redistribution or operational activation.

## Decision

1. The caller supplies a stopped registered root, independently retained
   registration/head anchors and a new destination. Continuation is explicit;
   capacity exhaustion never automatically allocates storage or deletes history.
2. A continued registration (/2) pins its predecessor registration, verified
   head and checkpoint. Namespace, evidence class, lifecycle limits and per-root
   storage quotas are inherited. Compatible producer identities may change.
   Runtime predecessor locations are explicit; immutable identities contain no
   machine paths, allowing unchanged roots to be located on another local tier.
3. Create the successor registration before sealing. The predecessor's exclusive
   ledger lock remains held through the handoff. A no-clobber seal binds the
   predecessor head/checkpoint, successor genesis and successor registration hash.
   The predecessor thereafter refuses all writes and clock recovery.
4. The seal lives in a dedicated bounded continuation-control directory, separate
   from the saturated data quota. It permits one <=4-KiB final seal and at most
   sixteen <=4-KiB immutable-writer temporaries (<=68 KiB total). An intent-only
   directory also closes the old writer; explicit retry can finish sealing.
   Unknown objects, mismatched targets and excessive partial attempts fail closed.
5. A new commit /2 begins with a continuation operation and the exact verified
   predecessor checkpoint. Local commit numbering restarts at one; event namespace,
   allocation cursor, revisions, lineage and recorded clock state do not restart.
   Subsequent command/recovery operations keep the existing lifecycle semantics.
6. Reopening a continued journal requires verification of the retained predecessor
   chain and seal before adopting the inherited checkpoint. A missing/corrupt or
   mismatched predecessor is insufficient evidence, never a fresh namespace.
   All acknowledgements must still name actual replayed commits.
7. Chains are bounded to eight journals (base plus seven continuations). Each keeps
   its original <=4,096-commit / <=1-GiB data quota and separately bounded controls.
   Further growth refuses explicitly. No performance or indefinite-retention claim
   is made; broader tiering/retention remains future work.
8. Interrupted registration/seal/genesis can resume only the exact registered
   handoff. A sealed source requires an existing matching successor registration;
   it cannot create another root even with identical producer hashes. Relocation
   requires the unchanged registered root to exist at its runtime location.
   Orphan/temporary artifacts remain retained. No disputed tail is deleted,
   repaired or rewritten to obtain a pass. A verified unacknowledged tail stays
   visible and may be explicitly carried into the successor.
9. Read-only inspection preserves recorded leases. Writer startup still applies
   the existing conservative new-clock/lease-expiry recovery and acknowledges its
   durable result before cache adoption. No elapsed downtime is inferred.

## Evidence, compatibility and limits

Keep readers and byte reproduction for released commit/registration/checkpoint/
acknowledgement formats. New incompatible continuation semantics use additive /2
readers; base /1 roots remain supported. Sealed old roots remain inspectable.

Engineering tests must exercise full quotas, namespace/allocation/revision and
lineage preservation, same/new-clock recovery, interrupted handoffs, loss of an
acknowledgement, corrupt/missing predecessors, conflicting seals, chain bounds,
writer exclusion and unchanged old bytes. Run the configured integrated aggregate.

Hashes are integrity anchors, not signatures or independent provenance. Windows
directory/power-loss qualification, hostile root mutation, host ACLs, signing and
deployment review remain absent. This is lifecycle bookkeeping, not the full
scientific decision ledger, association, source products, C1/H2 or alert action.
