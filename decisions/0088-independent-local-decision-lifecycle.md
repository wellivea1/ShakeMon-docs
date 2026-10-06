# ADR-0088 — Independent local-decision lifecycle

- Status: accepted for experimental component implementation
- Date: 2026-10-05
- Related scope: planning/01 §9/10.3, planning/15 S5, SC-RA-11, SC-AP-03/04
- Supersedes: none

## Gap and alternatives

Event bookkeeping is implemented, but a local experimental decision has no
independent owner. Reusing event identities/state would make decision downgrade,
cancellation or expiry alter a scientifically active event. Computing policy
thresholds or hysteresis in a notification router would give delivery scientific
authority. Select a separate bounded Rust owner for caller-authored decisions;
policy evaluation and notification permission remain separate dependencies.

## Decision

1. Distinct authority/sequence decision IDs and revisions survive checkpoints and
   explicit terminal-cache pruning. Event revision references are provenance;
   no decision command mutates an event. Empty event references support direct
   observed motion without source association.
2. Caller drafts name exact immutable policy, evaluation, target snapshots and
   scientific evidence. The evaluation owns cost class, reason/conditions,
   threshold/probability, lead-time distribution and disagreement. This owner
   validates reference structure, not referenced scientific content or custody.
3. A policy-defined positive ordinal records the decision level. Update keeps
   level and target identities; escalation/downgrade require the corresponding
   strict ordinal change with the same identities. Expansion/contraction operate
   on strict bounded target-reference subsets at the same level, preserving exact
   common snapshots. These are target sets, not inferred polygon containment.
4. Policy version and policy class stay fixed within an episode because a changed
   policy can change ordinal meaning. A producer withdraws/reissues under a new
   identity for a new policy. Human/fixed-asset/protective-action class is metadata,
   never permission to deliver or execute an action.
5. Cancellation and expiry are terminal. Every revision supersedes its exact
   predecessor. Commands and due-expiry batches use clone-before-adopt validation
   so failures/overflow retain the entire prior state, clock floor and allocator.
6. Leases use process-monotonic time. Recorded inspection has no clock side
   effects. Same-epoch recovery checks the monotonic floor and expires due leases;
   a new epoch conservatively expires all active decisions with explicit cause.
   No downtime or trusted age is inferred from reported host UTC.
7. Introduce revision/checkpoint schema 1 for this distinct component. Preserve
   released event/ledger/message formats. Reference counts, live inventory and
   checkpoint bytes have fixed supported bounds; checkpoints validate ordering,
   references, allocator, revisions, state/action/cause and clock invariants.

## Evidence and remaining work

[Authored component/fault tests](../../crates/eew-core/src/decision_lifecycle/tests.rs)
cover all action families, independent event/decision state, deterministic stamped
replay, stale/foreign identities, quotas, invalid references, expiry boundaries,
clock failure/backwards time, conservative recovery and atomic overflow.
[STATUS](../STATUS.md) owns the exact integrated candidate and validation log.

This is an in-memory latest-state component, with caller-managed persistence
before adoption. The distinct [immutable ledger](0089-immutable-local-decision-ledger.md)
now supplies atomic batches/checkpoints and replay. Registered backend
authority, referenced-content verification, complete policy/science products,
hysteresis/outcome evaluation and notification/distribution remain open. It is
not an operational policy engine. C3 and protective-action gates are unchanged.
No provider contact, protected evaluation or scientific accuracy claim is added.
