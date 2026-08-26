# ADR-0062 — Require target-bound reservations before multi-inflight capture

- Status: accepted
- Date: 2026-08-26
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; SC-RA-05, SC-RA-06,
  SC-CR-09, SC-RS-03, SC-RS-09; G07, G08, G09, G10; R6, R8, R12,
  R15, R16; SEC-001
- Supersedes: none; defines the bounded multi-inflight successor to ADR-0061
  while retaining ADR-0059's released serial provider path and ADR-0060's
  capture-run-ledger-v1 format

## Context

Public PR #118 implements ADR-0061's one-unresolved local-mock composition.
It proves the acquisition commit point: sequence, resume, captured counters,
waveform observation, `Captured`, and metadata ownership advance only after one
priority-verified plus raw-persisted durable ordered resolution. Either branch
loss stops intake, priority loss retains raw-only evidence, persistence loss
creates no raw, and cancellation/recovery never guesses success. Production
entry points remain on the released serial pipeline.

That composition deliberately cannot admit a second record while the first is
unresolved. `CaptureRunGuard` still interprets every temporary object as
abandoned and requires exactly two finalized files per completed record. Merely
changing `maximum_in_flight` would therefore create four races:

1. queued and active records would consume unreserved original bytes, future
   finalized bytes, and file slots;
2. the format-1 writer's legitimate temporary object would be
   indistinguishable from a stale or foreign temporary file;
3. a later raw success could resolve behind an earlier branch loss and be
   incorrectly released to resume, metadata, or science; and
4. canceling the async persistence task could leave a blocking filesystem
   write alive after process state stopped identifying its owner.

Aggregate byte/file counts are insufficient to resolve these races. A safe
multi-inflight component needs an exact value-free object plan per record,
target-bound temporary identity, bounded name/size inventory, a lifecycle lease
owned by the blocking writer itself, conservative budget reservations, and an
ordered contiguous commit frontier. This package remains local-fixture only;
production configuration, applications, provider contact, and retention are
separate later decisions.

## Decision drivers

- Scientific effect: no priority consumer beyond exact non-scientific
  fingerprint verification enters; a reservation or raw receipt cannot become
  a station, event, shaking, policy, or warning product.
- Critical-path latency: several records may be admitted before persistence
  resolves, but no throughput or latency improvement is claimed without a
  registered paired measurement.
- Reliability/failure containment: every queued or active record owns explicit
  worst-case bytes/files; active temporary state has one target-bound owner;
  the first loss permanently closes intake and blocks every later ordinal from
  acquisition commitment.
- Determinism/replay: exact object plans, ingress ordinals, canonical ledger
  bytes, and ordered completion authorization are independent of task timing.
- Licensing/data/patent/FTO: use only project-authored local fixtures and add no
  dependency, provider request, model, coefficient, or redistribution right.
- Security/privacy: inventory and results retain bounded names, sizes, hashes,
  ordinals, receipts, and counters but no raw payload, root path, credential,
  or unrestricted error value.
- Operational cost and staffing: extend the Rust modular monolith and existing
  format-1 filesystem seam; add no broker, service, database, or sidecar.
- Migration/compatibility: preserve format-1 final object names/bytes and all
  released readers; target-bound temporary names are incomplete internal state,
  not a released capture format.

## Options considered

### Option A — Let the existing guard tolerate one arbitrary temporary file

This would avoid new inventory code, but a stale or foreign temporary object
would be accepted whenever any persistence operation was nominally active. It
would not bind the object to a record or final target, and task cancellation
could clear the nominal activity before blocking I/O ended. Rejected.

### Option B — Reserve only aggregate worst-case bytes and file counts

Conservative totals prevent budget overcommit, but aggregate snapshots cannot
prove which final or temporary objects belong to the run. They also cannot
detect a wrong-size finalized object or safely distinguish an orphan created by
a partial failure. Rejected as the complete design, though conservative totals
remain one layer of the selected option.

### Option C — Add target-bound plans, inventory, writer lease, and commit frontier

Prepare exact value-free format-1 object identities and sizes before admission;
reserve conservative policy budgets; bind temporary names to their intended
final object; inventory a bounded dedicated root while the blocking writer's
lease is held; and release only the success prefix in ordinal order. Exercise
the composition under project-authored local fixtures. Selected.

### Option D — Wire multi-inflight capture directly into `eewd` and `eewctl`

This would additionally require strict ledger-root configuration, reconnect and
pre-admission exposure records, application shutdown/recovery, metadata queue
invalidation, retention/deletion, reference-host capacity, provider rights,
and security/operations review. Those gates do not follow from a component
reservation proof. Rejected for this package.

## Decision

### Shared format-1 object plan and temporary identity

1. Refactor the existing format-1 writer around one internal preparation path.
   It produces the exact envelope, manifest bytes, receipt fields, final object
   names, and exact object sizes once. The writer and the new public value-free
   `CaptureFormatV1ObjectPlan` must use that same preparation; duplicated plan
   arithmetic is forbidden.
2. The plan exposes record ID, payload hash/size, chunk ID, chunk and manifest
   names, exact chunk and manifest sizes, and the existing conservative
   `CaptureFormatV1StorageBudget`. It contains no envelope, manifest, or payload
   bytes.
3. A format-1 temporary filename keeps the existing recognized
   `.eew-capture-*.tmp` boundary but adds the complete SHA-256 of its intended
   final filename before the random no-clobber suffix. Existing final object
   names and bytes do not change. Existing readers continue to reject both old
   and new abandoned temporary names.
4. A helper validates that a temporary name belongs to exactly one planned
   final object. Hash comparison is exact and does not parse or expose a path.

### Bounded exact storage inventory

5. Add a narrow `CaptureStorageInventoryMonitor` beside the existing aggregate
   monitor. The caller supplies a nonzero maximum object count. The filesystem
   implementation returns caller-available bytes and a lexically sorted list of
   immediate regular-file names, exact logical sizes, and finalized/temporary
   classification. It stops before retaining an entry beyond the bound and
   rejects directories, non-UTF-8 names, overflow, or probe failure.
6. The existing aggregate snapshot API and released serial guard remain
   unchanged. A reservation component may use detailed inventory only for the
   exact dedicated capture root it also supplies to persistence; independent
   monitor/storage identities or alias ambiguity fail construction.
7. Reservation component version 1 accepts at most 4,096 total records and
   therefore inventories at most 8,193 objects: two final objects per record
   plus the single active format-1 temporary object. This is a memory/safety
   limit, not an operational throughput target.

### Blocking-worker-owned persistence activity

8. The ADR-0060 tee adds one process-local persistence-activity state. Before a
   blocking capture begins, the single persistence worker installs the exact
   ordinal and object plan. A lease moved into the blocking closure owns that
   activity and clears it only when the closure actually returns. Aborting the
   awaiting async task therefore cannot falsely declare the filesystem idle.
9. Storage inventory is taken while the activity-state lock is held. A valid
   temporary inventory is empty or contains exactly one file belonging to the
   active plan and no larger than its exact target object. No active lease means
   zero temporary objects. Finalized files must be exact-name subsets of
   admitted plans and have their exact planned sizes. Unknown names, impossible
   object order, multiple temporaries, wrong owner, or wrong size stop intake.
10. The activity lease is process-local crash evidence only. It does not survive
    abrupt process exit or prove filesystem durability; any surviving temporary
    or orphan still requires released reader/recovery classification.

### Reservation policy

11. Add a separately constructible `ReservedCaptureTeeIngress` over the same
    raw storage, detailed monitor, distinct ledger storage, registration,
    verifier, validated finite run policy, and configured maximum payload.
    Production applications do not construct it in this package.
12. Registration and policy `max_records` must agree and be no greater than
    4,096. `maximum_in_flight` must be at least two and no greater than the
    record bound. Both branch queue capacities must equal that in-flight bound.
    `maximum_in_flight * max_payload_bytes` must fit the existing 256-MiB queued
    payload ceiling. All arithmetic is checked.
13. Before durable admission, prepare the plan, take an activity-locked exact
    inventory, and reserve:

    ```text
    cumulative original payload bytes
    cumulative worst-case finalized bytes
    cumulative two-file final-object count
    one staging allocation for the serial persistence worker
    operator reserve and stop/warning free-space thresholds
    ```

    Cumulative reservations include every admitted record and are not released
    when it resolves because raw final objects persist and an unsuccessful
    write may need explicit recovery. A new record is refused before admission
    if any registered record/original/finalized/file/queued-payload/available-
    space bound would be exceeded.
14. The available-space check conservatively requires all not-yet-materialized
    worst-case finalized bytes plus the full registered staging and operator
    reserves. It may stop earlier than an exact allocator would; it may never
    over-admit by subtracting unproven future savings. Other-process volume
    consumption remains an external race and requires a reference-host gate.
15. The component exposes explicit reservation, inventory, activity, stop, and
    high-water counters. It retains no raw values in summaries. Maximum pending
    plans, admissions, completions, and results are fixed by registration.

### Ordered contiguous commit and loss barrier

16. Submitted ordinals and consumed tee completions must be contiguous and
    agree with the stored plan/fingerprint. Completion authorization has three
    stable outcomes:

    - `acquisition_committed`: this ordinal and every prior ordinal succeeded;
    - `branch_loss`: this ordinal has a durable non-success branch pair; or
    - `withheld_after_prior_loss`: this ordinal may have valid raw capture but a
      prior ordinal prevents resume, `Captured`, metadata, or science.

17. The first `branch_loss` records a permanent loss barrier and closes new
    intake. Already admitted records drain and remain durably resolved. No later
    ordinal is acquisition-authorized even if both its branches succeeded. A
    later persisted receipt remains raw-only evidence.
18. A future acquisition adapter may advance sequence/resume and emit
    `Captured` only for `acquisition_committed`. This package proves the ordered
    authorization frontier with caller tokens under local fixtures; it does not
    alter the current SeedLink session or applications.

### Shutdown, cancellation, and recovery

19. Normal shutdown closes intake, drains every already admitted ordinal,
    classifies each through the loss barrier, verifies a normal ledger final,
    re-inventories the idle raw root, and performs the exact ledger/capture
    cross-check. Every persisted success must be referenced; no temporary,
    unknown, wrong-size, or orphan object is accepted.
20. Cancellation after an admission remains owned and is drained during
    shutdown but cannot be acquisition-committed without an observing caller.
    Cancellation during admission or a deadline that leaves the ledger open
    returns typed recovery-required state and never writes a guessed normal
    final.
21. Mid-write failure may leave a known planned orphan chunk. The inventory may
    identify its plan, but normal cross-check still fails and the component does
    not report successful shutdown. Recovery records unknown/failed outcomes;
    it does not delete or promote raw objects.

### Claims and compatibility

22. Every result fixes provider-contacted, scientific-processing, warning-
    capability, throughput-improvement, latency-improvement, and complete-
    exposure claims to false. Evidence remains class 5/6 only.
23. Configuration schemas 1/2, SeedLink summary 2/events, format-1 final
    objects/readers, canonical-input-ledger 1, capture-run-ledger 1,
    `PipelineClient`, and the one-unresolved wrapper remain readable and
    executable. No immutable artifact is rewritten.

## Consequences

### Positive

- every in-flight record has checked original/finalized/file reservations before
  admission;
- a legitimate active temporary object has an exact record/final-target owner
  whose lease outlives async cancellation;
- storage inventory can reject foreign, stale, wrong-size, impossible, and
  overbound objects without guessing from aggregate counts;
- later raw successes cannot cross an earlier loss into resume, metadata, or
  science; and
- production behavior remains unchanged while the multi-inflight component is
  exercised deterministically.

### Negative

- format 1 still creates two files per record and detailed inventory is linear
  in the bounded run size;
- conservative remaining-space accounting can stop earlier than necessary;
- target-bound temporary filenames reveal a hash of the already non-secret
  final object name and are longer than the prior random-only temporary names;
- the priority branch remains a non-scientific fingerprint verifier, so this
  package demonstrates no real priority-processing latency benefit.

### Unknown/residual risk

- external processes can consume the shared volume after a successful probe;
- process-local activity does not survive crash or power loss;
- no reference filesystem proves rename, directory-sync, quota, disk-full,
  permission-loss, orphan cleanup, or abrupt-exit behavior;
- actual SeedLink buffering, reconnect, resume, metadata invalidation, and
  application shutdown are not integrated;
- provider rights, retention/deletion, encryption, incident ownership, and
  independent security/operations review remain absent.

## Validation and rollback

- Registered gate: SC-CR-09/G08 software-only reservation slice; engineering
  invariants SC-RA-05, SC-RA-06, SC-RS-03, and SC-RS-09; evidence classes 5
  and 6.
- Success criterion: shared preparation produces writer-identical plans;
  target-bound old/new temporary handling remains compatible; bounded inventory
  rejects every foreign/oversize/impossible state; worker activity remains
  active through canceled async ownership; record/original/finalized/file/
  available-space and 256-MiB payload bounds refuse before admission; multiple
  successes commit in order; any first/inner branch loss blocks all later
  authorizations; canceled work never commits; normal drain/final/cross-check is
  exact; open or orphan state requires recovery; existing serial and one-
  unresolved paths and the complete repository gate pass.
- Failure/rollback trigger: a record enters without every reservation; an
  unowned temporary is tolerated; activity clears before blocking work ends; a
  later ordinal crosses a loss barrier; resume/metadata/science can consume a
  noncommitted result; unknown storage is deleted or guessed successful; a
  released final format/reader or production path changes; or any registered
  gate fails. Remove the new reservation component, retain readers and negative
  evidence, and leave production serial.
- Compatibility plan: final format-1 bytes/names and every released schema stay
  unchanged. Both legacy random-only and new target-bound abandoned temporary
  names remain recognized as incomplete writes. The new plan, inventory,
  activity, authorization, and shutdown results use distinct Rust types and
  schema identifiers.

## Provenance

- [`0061-compose-acquisition-with-one-unresolved-capture-tee-record.md`](0061-compose-acquisition-with-one-unresolved-capture-tee-record.md)
- [`0060-version-the-priority-capture-tee-and-run-ledger.md`](0060-version-the-priority-capture-tee-and-run-ledger.md)
- [`0059-require-finite-capacity-guarded-capture-runs.md`](0059-require-finite-capacity-guarded-capture-runs.md)
- [`0028-canonical-capture-replay-and-ledger-v1.md`](0028-canonical-capture-replay-and-ledger-v1.md)
- [`../audits/raw-capture-feasibility-spike-plan-v1.md`](../audits/raw-capture-feasibility-spike-plan-v1.md)
- [`../implementation/capture-format-v1.md`](../implementation/capture-format-v1.md)
- [`../policies/SECURITY.md`](../policies/SECURITY.md)
- [`../policies/THREAT_AND_PRIVACY_MODEL.md`](../policies/THREAT_AND_PRIVACY_MODEL.md)
- public ADR-0061 merge `6636fc57b390b4f8f3901cc0b42e7d770c322299`,
  exact tree `aa2c01b58928ab541275a972af6e1def7dae8522`
