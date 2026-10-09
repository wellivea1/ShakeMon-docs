# ADR-0093 — Bounded immutable local-decision continuation

- Status: accepted for experimental engineering implementation
- Date: 2026-10-09
- Decision owners: project implementation under the active maintainer campaign
- Related scope: [ADR-0089](0089-immutable-local-decision-ledger.md),
  [ADR-0092](0092-offline-decision-reference-content-verification.md),
  planning/01 semantic ledger, planning/15 S5, SC-RA-12/SC-AP-04
- Supersedes: ADR-0089's unresolved bounded capacity-continuation boundary only

## Context and alternatives

A full registered decision journal cannot persist a command or clock recovery.
Increasing its fixed quota, rewriting history or accepting an unverified
checkpoint would weaken its anchored replay boundary. A new database/compactor
has no measured justification. The distinct event owner already implements
[bounded immutable handoff](0086-bounded-immutable-lifecycle-continuation.md).
Reuse that protocol with decision-specific formats and complete reference audit.
Raw capture and event ownership remain separate.

## Decision

1. A caller supplies stopped registered decision storage, independent
   registration/head anchors, an explicit destination and declared producer
   software/configuration hashes. Continuation never allocates automatically.
2. Registration /2 pins predecessor registration, complete verified head and
   checkpoint, and generation. Class, namespace, lifecycle limits and per-journal
   quotas are inherited. Runtime predecessor locations remain explicit inputs,
   without machine paths in immutable identities. Producers may change.
3. Create successor registration while retaining the predecessor writer lock,
   then promote a no-clobber seal binding the predecessor head/checkpoint to
   successor genesis and registration. Every existing byte remains. A seal or
   intent-only continuation directory prevents source writes and clock recovery.
4. Continuation controls have separate capacity: one <=4-KiB seal plus at most
   sixteen <=4-KiB writer temporaries, <=68 KiB total. Unknown/nonregular,
   oversized, excessive or conflicting controls refuse. Disputed temporaries
   are retained, with explicit bounded retry rather than deletion.
5. Commit /2 starts with the exact replay-verified predecessor checkpoint.
   Local commit numbering restarts at one; the decision allocator, identities,
   revisions/actions, policy/evaluation/target/evidence/event references,
   evidence class, recorded epoch and clock state remain exact. Later operations
   use the existing independent decision state machine.
6. Continued reads and writer startup verify every predecessor registration,
   acknowledgement, commit/replay and seal in oldest-to-newest order. Missing,
   corrupt, reordered or mismatched history refuses rather than resetting state.
   Read-only backend snapshots retain every predecessor lock for their lifetime.
7. Chains contain at most eight journals, base plus seven successors. Each keeps
   its original <=4,096-commit / <=1-GiB quota and separate controls. The ninth
   journal refuses before destination creation. Broader retention remains open.
8. Interrupted registration/seal/genesis resumes only a matching registered
   destination. A sealed source cannot create a second root, even with identical
   producer hashes. Unchanged existing roots may relocate via runtime paths.
   Verified unacknowledged tails may be carried into the successor explicitly;
   old acknowledgement bytes are unchanged.
9. Handoff and inspection read no current clock. Writer startup applies existing
   conservative epoch/lease recovery and acknowledges the durable result before
   cache adoption. No elapsed downtime, clock trust or present lease validity
   is inferred by a read-only view.
10. Reference byte auditing requires the full retained chain; omission is an
    error. It rereads all verified commits under their held writer locks,
    including pruned episodes and earlier producers, with one common unique
    reference/object/total-byte/deadline budget. Continued report /2 identifies
    first/last journal generations and local commit sequences. Each distinct
    artifact is read once. Logical identity/schema binding and custody remain
    unverified; byte matching grants no policy/scientific authority.

## Compatibility and usable integration

Released /1 registration, commit, acknowledgement, checkpoint, inspector and
single-journal content report readers remain, with unchanged serialization for
uncontinued roots. Continued registration/commits use /2. Continued or sealed
inspection uses `eewctl.decision-snapshot/2`; `decision continue` returns
`eewctl.decision-continuation/1`; chain byte reports use
`eew.local-decision.reference-content/2` and wrapper /2. The complete acknowledged
client view remains /1 because its exact checkpoint and registration/head fields
already describe replacement state without loading local journal history.

CLI `decision continue` supplies the destination and producer hashes. All three
decision commands accept repeated `--predecessor-root`; daemon startup accepts
repeated `--decision-predecessor-root` with an explicit `--decision-root`.
Decision/current/predecessor roots are separate and non-nested, including against
event storage, before daemon creation. The authored demo requires a new root and
cannot combine with predecessor inputs. No network mode is admitted.

## Evidence and limits

Focused checks cover full commit/byte quotas, exact state and old bytes,
namespace/allocation/revision/policy/target preservation, same/new-clock recovery,
pruning, lost acknowledgements, exact/conflicting retries, partial registration
and seals, corrupt/missing/reordered predecessors, eight-journal bounds, writer
exclusion, complete pruned-reference audit and actual daemon restart. All 54 focused checks pass on Windows x86_64 MSVC / Rust 1.97.0, source
`2e70969059c5a35e019e1e605b5bbb86adfc372b`, tree
`aa9f4b6193ac84cc8ec0ac9ddc4b66570c704dfd`. Focused log
`target/validation/decision-continuation-final-focused-20261009.log` has SHA-256
`d657dd94da6b2c4cdea13e8fad07529d007a71bb5e810ffa7fe0fcaea1d3d53a`.
The first full aggregate exhausted host paging capacity during parallel test
linking, before tests ran. One confirmed task linker remained idle five minutes
and was stopped to drain that failed build. Its terminal log remains, SHA-256
`6b523a6e18c4c91f926f48074b5eeaba14a9de265cb389d678a2578e480dc5f2`.
The same candidate passes the full aggregate with `CARGO_BUILD_JOBS=1`, one test
worker and unchanged criteria: 2,015 Rust cases, one doctest, 388 selected Python
cases / one deselected, 23 legacy/30 current libmseed and 43,785 parser cases,
strict Clippy/Rustdoc, dependency policy and repository checks. Final log SHA-256
`63a759e7122f3c0646507c05bd0030a4ce809ad830025d1ec6d3241c5371d523`; retained 2,015-case JUnit SHA-256
`a7919ae0ad7e784ea048a89012ca182cb62fe1c9b48f1c319beecfe11b7bd5f0`, zero errors/failures.
A separate follow-up restores existing UTF-8 README text and one CLI display
separator after a Windows default-decoding mistake; no continuation/scientific
behavior changes. STATUS and retained `target/validation/decision-continuation-*`
records distinguish the full aggregate candidate from that focused follow-up
and own final CLI and hosted outcomes.

This is authored synthetic/fault and component/process-recovery evidence, not
scientific or operational qualification. No detector, DSP or scientific input
path changes. Windows directory/power-loss, hostile filesystem mutation, ACLs,
signing and independent custody qualification remain open. No acquisition,
external notification, scientific policy, warning or protective action is enabled.
