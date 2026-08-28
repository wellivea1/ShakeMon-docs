# ADR-0063 — Distinguish cancellation and storage-integrity withholding

- Status: accepted
- Date: 2026-08-27
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; SC-RA-05, SC-RA-06,
  SC-CR-09, SC-RS-03, SC-RS-09; G07, G08, G09, G10; R6, R8, R12,
  R15, R16; SEC-001
- Supersedes: corrects ADR-0062 decision items 16 and 20 before the new
  result schemas have been released; all other ADR-0062 requirements remain
  in force

## Context

ADR-0062 requires an ordered contiguous authorization frontier for the
reservation-aware multi-inflight capture component. Its item 16 names three
outcomes: `acquisition_committed`, `branch_loss`, and
`withheld_after_prior_loss`. Item 20 separately requires a successful record
resolved during shutdown after caller cancellation not to become acquisition
committed.

Implementation and deterministic fault construction exposed two states that
those three names cannot represent truthfully:

1. both branches can succeed after the owning caller stops observing, with no
   earlier branch loss; and
2. both branches can succeed durably, but the activity-locked inventory taken
   before the resolution returns can find an unknown, unowned, wrong-size, or
   impossible object.

Calling either state `branch_loss` would falsify the durable branch pair.
Calling either `withheld_after_prior_loss` would invent a prior ordinal loss.
Calling either `acquisition_committed` would violate ADR-0062's cancellation
and storage-integrity boundaries. Silently dropping the durable resolution
would break exact ledger, pending-record, and shutdown accounting.

The storage case has an additional ordering boundary. Completion must first be
recorded against the exact plan and durable ledger resolution, and then the
activity-locked inventory is checked before the caller receives an
authorization. If that observation fails, an internally tentative commit
counter must be revoked before the error is returned. A result never returned
as committed cannot remain counted as committed.

## Decision drivers

- Scientific effect: no new scientific stage enters; only exact local capture
  authorization labels and counters change.
- Reliability/failure containment: cancellation and storage-integrity failure
  must never advance sequence, resume, `Captured`, metadata, or science.
- Determinism/replay: every durable branch pair retains one unambiguous outcome
  independent of task scheduling.
- Auditability: branch failure, earlier-loss withholding, caller cancellation,
  and storage-integrity withholding must remain distinguishable.
- Compatibility: the reservation-aware result schemas are not yet released;
  released capture, ledger, configuration, SeedLink, and one-unresolved
  schemas remain unchanged.
- Claim limits: the correction remains local fixture evidence only and makes
  no latency, throughput, live, warning, or complete-exposure claim.

## Options considered

### Option A — Overload `branch_loss`

This preserves three enum values but records a false statement when both
branches succeeded. It also corrupts branch-success counters and makes raw
retention evidence harder to interpret. Rejected.

### Option B — Overload `withheld_after_prior_loss`

This avoids a false branch failure but invents a prior loss when cancellation
or the current storage observation is the only barrier. Rejected.

### Option C — Return an error and omit the durable resolution from accounting

The caller would not advance, but the run ledger would contain a resolution
that the wrapper's pending and shutdown accounting silently omitted. Rejected.

### Option D — Add explicit cancellation and storage-integrity outcomes

Retain the original three outcomes and add two precise non-commit outcomes
before schema release. Selected.

## Decision

1. Reservation-aware authorization version 1 has five stable values:

   - `acquisition_committed`: both branches succeeded, every earlier ordinal
     permits the contiguous frontier, the caller is observing, and no
     pre-return storage-integrity stop applies;
   - `branch_loss`: the current durable branch pair contains a non-success;
   - `withheld_after_prior_loss`: both branches succeeded, but an earlier
     `branch_loss` closed the frontier;
   - `withheld_after_storage_violation`: both branches succeeded, but a
     storage-inventory violation was recorded before authorization could
     return; and
   - `caller_cancelled`: both branches succeeded during normal shutdown after
     the owning caller stopped observing, with no earlier branch-loss or
     storage-integrity barrier.

2. Branch-loss precedence remains unchanged. A current non-success is always
   `branch_loss`; a later successful ordinal behind that barrier is
   `withheld_after_prior_loss`, even if shutdown also owns the caller.

3. A storage-inventory violation permanently closes intake. A successful
   completion consumed after that stop is
   `withheld_after_storage_violation` unless an earlier branch-loss barrier
   already determines the stronger ordered classification.

4. The normal caller path records the durable completion before its
   post-completion inventory. If that inventory fails after a tentative
   `acquisition_committed` classification, the wrapper must subtract that
   tentative commit and add one storage-integrity-withheld record before
   returning the typed inventory error. The caller never receives a committed
   authorization.

5. `caller_cancelled_after_admission_records` continues to count every record
   drained during shutdown, independent of whether its branch pair succeeded
   or failed. `storage_integrity_withheld_records` separately counts successful
   branch pairs withheld for the storage reason. Neither counter upgrades raw
   evidence to acquisition commitment.

6. Cancellation and storage withholding do not fabricate a branch-loss
   ordinal. Normal shutdown already closes intake for cancellation; a storage
   violation has its own persistent stop reason. An actual branch loss remains
   the only source of `first_loss_ordinal`.

7. The correction is made before public release of
   `eew.capture-tee.reserved-resolution/1` and
   `eew.capture-tee.reserved-shutdown/1`. It does not alter any released reader
   or immutable artifact.

8. Corruption introduced only after a committed authorization has already
   returned cannot retroactively erase that caller observation. The persistent
   stop reason and shutdown cross-check still expose it. Preventing hostile
   same-volume mutation remains a reference-host and security boundary, not a
   component-only claim.

## Consequences

### Positive

- every non-commit state has a truthful, machine-readable cause;
- branch-success and acquisition-commit counters no longer disagree after a
  post-completion inventory failure;
- cancellation cannot be mistaken for either branch failure or an earlier
  ordinal loss; and
- no caller can receive a commit that the wrapper has already invalidated.

### Negative

- the unreleased result enum and shutdown summary gain two values and one
  counter;
- consumers of the future schema must handle five outcomes rather than three;
  and
- a post-completion inventory failure consumes the durable result and returns
  an error, so final details remain in the canonical ledger rather than a
  successful caller response.

### Unknown/residual risk

- other processes can still mutate a shared volume after the final pre-return
  observation;
- abrupt process exit can leave only filesystem and open-ledger recovery
  evidence; and
- no production adapter or reference host consumes these outcomes yet.

## Validation and rollback

- Registered gate: the ADR-0062 SC-CR-09/G08 software-only reservation slice;
  engineering invariants SC-RA-05, SC-RA-06, SC-RS-03, and SC-RS-09; evidence
  classes 5 and 6.
- Success criterion: deterministic tests prove canceled successful records
  never commit, successful records behind an earlier branch loss retain the
  earlier-loss classification, a pre-return foreign temporary revokes the
  tentative commit and returns a typed error, a previously observed storage
  violation withholds a later successful result, exact ledger/capture shutdown
  accounting remains consistent, and all released paths pass unchanged.
- Failure/rollback trigger: any canceled or storage-invalid result reaches
  acquisition state; any successful branch pair is mislabeled as branch loss;
  any tentative commit remains counted after its pre-return inventory fails;
  or a released schema changes. Remove the unreleased reservation component,
  retain the negative evidence, and leave production serial.

## Provenance

- [`0062-require-target-bound-reservations-before-multi-inflight-capture.md`](0062-require-target-bound-reservations-before-multi-inflight-capture.md)
- [`0061-compose-acquisition-with-one-unresolved-capture-tee-record.md`](0061-compose-acquisition-with-one-unresolved-capture-tee-record.md)
- [`0060-version-the-priority-capture-tee-and-run-ledger.md`](0060-version-the-priority-capture-tee-and-run-ledger.md)
- public ADR-0061 merge `6636fc57b390b4f8f3901cc0b42e7d770c322299`,
  exact tree `aa2c01b58928ab541275a972af6e1def7dae8522`
