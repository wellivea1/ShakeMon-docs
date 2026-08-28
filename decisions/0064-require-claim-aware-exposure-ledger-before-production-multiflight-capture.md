# ADR-0064 — Require a claim-aware exposure ledger before production multi-inflight capture

- Status: accepted
- Date: 2026-08-27
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; SC-RA-05, SC-RA-06,
  SC-RA-08, SC-AD-01, SC-AD-13, SC-CR-09, SC-RS-03, SC-RS-09;
  G06, G07, G08, G09, G10, G11; DP-1, DP-3 through DP-5, DP-10,
  DP-13 through DP-15; R6 through R8, R12, R15, R16; SEC-001;
  TM-04, TM-07 through TM-10, TM-14, TM-18, TM-19
- Supersedes: the use of configuration schema 2 and the released serial
  `GroundworkPipeline` as the eventual enabled-provider acquisition shape. It
  retains schema-1/2 disabled parsing, the serial component APIs, every released
  raw/ledger reader, and ADR-0059 through ADR-0063 as historical contracts.

## Context

Public PR #119 implements ADR-0062 and ADR-0063 as a separately constructible
reservation-aware multi-inflight component. It proves exact format-1 planning,
target-owned temporary objects, bounded inventory, blocking-worker activity,
conservative storage reservations, an ordered loss frontier, truthful
cancellation/storage withholding, and exact normal shutdown under local
fixtures. The released provider path remains serial.

The component cannot be inserted into `eewd` or `eewctl` by adding a
configuration switch. Its current contracts deliberately state facts that are
true only for the completed local evidence package:

1. capture-run-ledger version 1 admits only synthetic/fault-injection or
   component-only evidence;
2. reservation admissions, resolutions, storage observations, and shutdown
   results fix `provider_contacted = false`;
3. `capture_session` reads one record, waits for one receipt, and then mutates
   sequence, resume, counters, waveform observation, `Captured`, and metadata;
4. connection, framing, identity, overlap, sequence, reconnect, resume, and
   pre-admission storage events exist only in an in-memory callback/summary and
   are not a durable ordered exposure record;
5. configuration schema 2 has one raw root, no capture-run-ledger root, no
   multi-inflight registration, and only free-text retention assertions; and
6. application shutdown owns acquisition, metadata, and the serial pipeline as
   separate lifetimes rather than one verified acquisition finalization order.

Changing only the hard-coded claim flags would be false provenance. Reusing
capture-run-ledger version 1 for a provider-contacting run would also turn a
released component schema into a different evidence class. Allowing multiple
frames to mutate the current `SequenceTracker` before ordered durable
resolution could advance a reconnect cursor past an earlier raw-capture loss.
Finally, emitting only successful `Captured` callbacks would leave metadata and
future products unaware that a gap, reset, reconnect, or capture loss invalidated
their continuity basis.

The next dependency-ordered change must therefore define a production-shaped
integration boundary before any released external-provider execution is moved
to multi-inflight capture. It may use only project-authored local transports for
implementation evidence. It does not establish provider rights, select a
reference host/filesystem, authorize a live run, or satisfy independent review.

## Decision drivers

- Scientific effect: no raw admission, priority fingerprint, receipt, resume
  cursor, or metadata pin becomes a scientific product. A continuity fault must
  reach every downstream consumer before a later record can be observed.
- Critical-path latency: priority remains offered before persistence and the
  transport may have multiple admitted records, but no improvement is claimed
  without a registered paired workload and clock-qualified measurement.
- Reliability/failure containment: claims describe the actual execution mode;
  every fully observed transport boundary has one durable disposition; only the
  ordered success prefix advances acquisition; and shutdown either verifies all
  roots/ledgers/consumers or returns recovery-required state.
- Determinism/replay: successor ledgers use strict canonical JSON, contiguous
  ordinals, hash chains, bounded names/counts/bytes, stable categories, injected
  clocks, and exact references to unchanged raw objects and version-1 evidence.
- Licensing/data/patent/FTO: no provider request, payload, model, coefficient,
  dependency, or redistribution right enters the implementation evidence.
  User-supplied rights/retention registrations remain assertions requiring
  accountable review, not legal conclusions created by the parser.
- Security/privacy: raw bytes, credentials, local paths, unrestricted errors,
  and free-form terms text stay out of ledgers and ordinary diagnostics. Raw and
  ledger roots are dedicated, non-repository, identity-distinct, and bounded.
- Operational cost and staffing: retain one Rust modular monolith and local
  immutable files. Add no broker, database, service, sidecar, or cleanup daemon.
- Migration/compatibility: retain all format-1, canonical-input-ledger-1, and
  capture-run-ledger-1 readers. New execution facts require successor schemas;
  no immutable object is rewritten or silently reclassified.

## Options considered

### Option A — Directly construct `ReservedCaptureTeeIngress` in the applications

This is the smallest code diff, but it would emit `provider_contacted = false`
and component-only ledger evidence during an external-provider run. It would
still omit pre-admission exposure and downstream invalidation. Rejected.

### Option B — Keep version-1 branch objects and add only a summary wrapper

A wrapper could say that a provider was contacted while the referenced branch
ledger said the opposite. In-memory counters also cannot recover exact event
order after interruption. Rejected.

### Option C — Add claim-aware tee schemas, a separate acquisition-exposure
ledger, ordered acquisition orchestration, and a continuity barrier

Retain raw format 1 and version-1 readers; version the branch evidence that
changes claim scope; durably record every transport/acquisition boundary; allow
only the ordered verified-plus-persisted prefix to advance resume and downstream
state; and make one owner finalize acquisition, storage, ledgers, and consumers.
Exercise the complete shape first with injected local transports. Selected.

### Option D — Simultaneously add format 2, automated retention/deletion, a
reference-filesystem crash campaign, and live activation

Those are required later, but they add raw-format compatibility, legal
authorization, destructive lifecycle operations, platform qualification, and
accountable operations to an already material integration change. They cannot
be inferred from local format-1 component tests. Deferred in dependency order.

## Decision

### Successor scope and execution modes

1. Implement the decision as successive review units:

   - claim-aware capture-tee/run-ledger successor schemas and strict readers;
   - a bounded acquisition-exposure ledger and local injected composition;
   - strict configuration/application ownership and downstream continuity;
   - only later, separately registered retention/deletion, reference-host
     recovery, provider authorization, and live execution evidence.

   A completed review unit is not permission to skip the next unblocked unit or
   to claim a later gate.
2. One validated execution context has exactly one mode:

   - `injected_local_fixture`: provider contact is false and evidence is class 5
     or 6; or
   - `registered_live`: provider contact is true and the context references one
     immutable `eew.raw-capture.activation/1` registration whose exact hash was
     validated before connection.

   A caller cannot provide the boolean or evidence label independently of the
   mode. No repository evidence package creates a `registered_live` context in
   this milestone.
3. `Prospective` is permitted only for a registered-live context whose frozen
   registration says so. Captured-latency replay remains a replay class and is
   never assigned to the live acquisition itself. Injected fixtures cannot
   request a stronger class.
4. All new results retain `experimental = true`, `warning_capability = false`,
   `scientific_processing = false`, and `complete_exposure = false`. A separate
   `all_observed_boundaries_accounted` field may be true after exact local
   verification; it is not G08/G10 qualification or provider-hour exposure.

### Configuration and root topology

5. Configuration schema 3 introduces an explicit
   `reserved_multi_inflight` capture mode. It binds:

   - maximum in-flight records;
   - equal priority and persistence queue capacities;
   - admission and shutdown-drain monotonic timeouts;
   - maximum exposure-ledger events and object bytes;
   - exact raw-capture root and ledger parent root; and
   - an activation-registration path plus SHA-256 for registered-live mode.

   The existing finite duration, record, original/finalized/temporary/staging/
   reserve/file, payload, reconnect, and capacity-check bounds remain mandatory.
   The record bound for this format-1 integration is at most 4,096 and must
   equal the tee registration. Queue/payload arithmetic retains the 256-MiB
   ceiling.
6. After the new mode is complete, schemas 1 and 2 remain parseable only with
   `provider.enabled = false`. Existing serial constructors and tests remain,
   but no enabled application silently selects the old serial topology. This is
   a fail-closed activation migration, not a raw-format migration.
7. The raw root and ledger parent are resolved absolute non-repository paths.
   Neither may equal, contain, or be contained by the other. Stable storage
   identities must be present and unequal. Symlink/junction/alias ambiguity,
   unexpected entries, non-UTF-8 names, and non-regular objects fail before
   network contact.
8. One new run requires an empty raw root and an empty ledger parent. The ledger
   parent owns fixed identity-distinct child roots for capture-tee evidence and
   acquisition-exposure evidence. Readers verify the fixed topology; no code
   treats incidental directory enumeration as order.
9. Startup or recovery never deletes, moves, truncates, or promotes an existing
   object. A nonempty root is a typed inspect/recover boundary. Append/resume
   across process runs requires a later explicit registration and cannot be
   inferred from the latest filename.

### Claim-aware capture-tee ledger successor

10. Capture-run-ledger version 2 retains version 1's immutable start,
    admission, ordered resolution, final, canonical JSON, name, hash-chain,
    read-back, count, timeout, and raw-cross-check invariants. It adds the exact
    execution mode, activation-registration ID/hash when applicable,
    provider-contacted fact, evidence class, and claim limits to start/final and
    validates record evidence against that context.
11. Admission and resolution version 2 retain the same exact stamped-record
    identity, payload fingerprint, branch dispositions, bounded categories, and
    capture receipts. They reference the version-2 start context. A version-1
    reader continues to reject version-2 objects as unsupported; the new reader
    continues to read and verify version 1 without upgrading its claims.
12. The reservation layer gains a context-bound successor result rather than
    mutating the released `/1` schemas. All admission, storage, resolution, and
    shutdown facts copy the validated context. Constructor cross-checks prevent
    a local tee, ledger, registration, or record from carrying incompatible
    evidence/provider facts.
13. Format-1 final object names and bytes, target-bound temporary identity,
    detailed inventory, blocking activity, reservations, and final capture
    verification remain unchanged. This decision does not create format 2.

### Acquisition-exposure ledger version 1

14. A distinct acquisition-exposure ledger records transport and acquisition
    state; it is not the canonical scientific decision ledger or the capture-
    run branch ledger. It uses strict canonical JSON with three object kinds:

    - `eew.acquisition-exposure.start/1`;
    - `eew.acquisition-exposure.event/1`; and
    - `eew.acquisition-exposure.final/1`.

    Start/final names derive from the run identity. Event names contain a fixed-
    width contiguous event ordinal. Events form one SHA-256 chain and are
    acknowledged only after immutable write, synchronization under the released
    platform guarantees, and read-back.
15. The registration fixes a nonzero event bound no greater than an
    implementation maximum and large enough for the worst-case registered
    records, reconnects, overlaps, stops, and shutdown events. Exhaustion stops
    intake before an unrecorded boundary. Each object is bounded before
    allocation; all retained collections are bounded by registration.
16. Stable event dispositions cover, at minimum:

    - connection attempt, negotiated session, and transport failure;
    - complete frame received;
    - framing/version/length/identity/bound rejection before tee admission;
    - duplicate-identical, duplicate-conflicting, and reordered overlap;
    - sequence first/contiguous/discontinuity/reset/legacy-wrap;
    - tee admission and its exact ordinal/hash;
    - acquisition commit, branch loss, prior-loss withholding,
      storage-integrity withholding, and caller cancellation;
    - capacity/reservation stop and a fully received excluded frame;
    - reconnect scheduled/exhausted;
    - resume cursor advanced, unavailable, or reset;
    - continuity invalidated; and
    - shutdown requested, drained, final, or recovery required.

17. Events retain only stable IDs, hashes, sizes, sequence/session identity,
    typed UTC/monotonic observations where available, bounded categories,
    cross-ledger references, counters, and continuity generation. They never
    contain raw payload bytes, credentials, local paths, peer error strings, or
    free-form retention/terms text.
18. A transport operation that fails before a complete frame exists records the
    strongest truthful boundary and no invented record identity or payload hash.
    Once a complete frame is returned, it must receive a durable received event
    and then exactly one terminal pre-admission, admission, or excluded
    disposition before another frame can become unaccounted.
19. One bounded identity registry distinguishes exact same-identity/same-payload
    duplicates from same-identity/different-payload conflicts before tee
    admission. A conflict stops intake. Numerical SeedLink discontinuity remains
    distinct from proven record loss, but both the disposition and downstream
    continuity effect are explicit.

### Ordered multi-inflight acquisition and resume

20. One acquisition owner holds the session, exposure writer, reservation tee,
    speculative and durable sequence state, resume state, and a bounded pending
    map keyed by tee ingress ordinal/caller token. No second application layer
    independently mutates those states.
21. Reading and durable admission are serial, while branch processing and
    persistence may resolve behind later admissions. The owner reads another
    frame only while the tee can accept one without waiting. At the registered
    in-flight bound it consumes the next ordered resolution.
22. Once durable tee admission begins, caller shutdown, duration, or periodic
    capacity observation does not cancel that admission future. The owner first
    reconciles its exact outcome, records the exposure disposition, and then
    applies the pending stop. Cancellation before a complete frame produces no
    invented frame; a complete frame received before the stop is recorded and
    explicitly admitted or excluded.
23. Speculative sequence state classifies later received frames but never
    updates the durable reconnect cursor. Each pending entry retains the exact
    pre/post classification needed to commit or discard it. Ordered tee
    resolutions are the only input to durable state.
24. Only `acquisition_committed` may:

    - advance the durable `SequenceTracker` and resume cursor;
    - increment captured record/original-byte counters;
    - produce waveform observation;
    - emit the successor `Captured` event; or
    - reach metadata or a later scientific consumer.

    The exact capture receipt and exposure/capture-tee ledger references travel
    with that event.
25. Any branch loss closes intake, prevents reconnect, drains already admitted
    work, retains later raw successes as raw-only evidence, invalidates
    downstream continuity, and finalizes only if every ledger/storage cross-
    check is exact. Storage withholding, caller cancellation, admission failure,
    or completion failure also cannot advance acquisition.
26. On a transport failure, stop reading, durably record the failure, and drain
    all pending ordered resolutions before deciding whether reconnect is
    permitted. Reconnect starts only from the last durable committed cursor.
    The scheduled attempt/delay and exact cursor/no-cursor state are durable.
    A pending or lost ordinal is never skipped by advancing resume.
27. Duplicate/reordered frames do not enter the tee and do not change the
    durable cursor. Discontinuity, reset, or legacy wrap may be captured under
    the registered policy, but creates a durable continuity barrier before that
    committed record reaches downstream processing. It always prevents a
    complete-exposure claim.

### Metadata and downstream continuity barrier

28. Add one versioned acquisition-continuity generation. Every downstream
    dispatch carries the generation under which its raw record committed. An
    invalidation records the stable cause, exposure event ordinal, last durable
    cursor/record when available, and next generation.
29. The current `eewd` StationXML owner must accept commit and invalidate
    operations through one bounded interface. On invalidation it prevents any
    queued or active older-generation record from becoming a new normalized
    result, records those unavailable outcomes, clears stale last-result state,
    and requires later records to carry the new generation. Immutable metadata
    snapshots and already persisted raw objects are not deleted or rewritten.
30. Any future waveform, station, detector, event, ground-motion, policy, or
    alert consumer must use the same barrier. A consumer that cannot acknowledge
    invalidation stops acquisition; it cannot be treated as optional logging.
31. Metadata unavailability for one otherwise committed raw record remains a
    typed downstream failure and does not rewrite the raw/tee result. Conversely,
    a metadata pin or normalization success cannot authorize a raw record that
    the ordered capture frontier withheld.

### Application shutdown, recovery, and retention boundary

32. `eewd` and `eewctl provider capture` use one integration owner. Normal
    shutdown ordering is:

    1. close transport intake and durably record the requested stop;
    2. reconcile any in-progress admission;
    3. consume every pending resolution in ordinal order and apply required
       continuity operations;
    4. close/drain the tee and verify its normal final plus exact raw cross-check;
    5. write and verify the exposure final referencing the exact tee final;
    6. drain downstream work through the last acknowledged generation; and
    7. return one versioned application result.

    A failure at any step returns recovery-required state and a non-success
    application exit. It does not write a guessed normal final.
33. Recovery waits until the prior worker/process lifetime is known to have
    ended, verifies both strict ledger trees and raw inventory, preserves every
    unknown/orphan object, and appends only dispositions supported by durable
    evidence. Abrupt-process-exit qualification remains G09 work on the selected
    reference filesystem.
34. The activation registration hash-binds provider rights and one strict
    retention disposition: allowed local retention period, expiry/deletion
    deadline, authorized readers, access identity, backup rule, encryption
    requirement, redistribution verdict, and incident owner. The public parser
    verifies structure, hashes, bounds, and consistency; it does not certify the
    legal assertions or assign missing reviewers.
35. This package performs no automatic deletion, tier movement, backup, upload,
    or secure erasure. It reports the retained-object class and required action.
    A registered live execution remains project-level `no_go` until the exact
    provider terms, retention/deletion/tombstone procedure, access/encryption
    controls, reference storage drill, and accountable owners satisfy G01,
    G07, G09, G10, and G11.

## Consequences

### Positive

- a provider-contacting path can no longer reuse local-only claim fields or an
  evidence-class-restricted ledger;
- every complete received frame and every connection/resume boundary has a
  durable bounded disposition before it can disappear from process memory;
- multiple raw writes may remain in flight without allowing a later success to
  advance past an earlier loss;
- reconnect uses only the ordered committed prefix;
- gaps, resets, capture loss, and transport interruption reach metadata and
  future products through one explicit generation barrier; and
- applications have one auditable shutdown order spanning transport, branch
  ledgers, raw storage, exposure evidence, and downstream work.

### Negative

- the integration adds a second small metadata ledger and more pre-priority
  immutable writes;
- format 1 now creates raw, tee-ledger, and exposure-ledger objects per record,
  reinforcing that it is a bounded integration format rather than a continuous
  operational format;
- speculative/durable sequence state and pending acquisition entries add
  bounded orchestration complexity;
- schema-2 enabled configurations require an explicit schema-3 migration; and
- downstream consumers must implement and test continuity acknowledgement.

### Unknown/residual risk

- admission/exposure metadata latency and filesystem scaling are unmeasured;
- a shared-volume actor can race a completed observation;
- process-local activity and continuity ownership do not prove crash durability;
- no reference host/filesystem, real disk-full/quota/permission-loss, abrupt
  exit, long-run clock, or 24-hour workload evidence exists;
- format 1 remains uncompressed and file-heavy;
- provider rights, actual retention/deletion, credentials, least privilege,
  encryption, incident ownership, and independent review remain unresolved;
- the selected primary transport remains plaintext and unauthenticated; and
- no detector, scientific product, warning time, availability, throughput, or
  latency claim follows from this integration.

## Validation and rollback

- Registered gate: SC-CR-09/G08 software integration slice; engineering
  invariants SC-RA-05, SC-RA-06, SC-RA-08, SC-AD-01, SC-AD-13,
  SC-RS-03, and SC-RS-09; evidence classes 5 and 6 only until a separately
  authorized live registration exists.
- Success criterion: deterministic tests prove claim/context mismatch refusal;
  version-1 reader compatibility and strict version-2 validation; root
  separation/alias/empty-tree checks; bounded canonical exposure chains and
  corruption/limit rejection; multiple admissions and ordered commits; a loss
  at every in-flight position; no resume or downstream advance across loss;
  exact duplicate/conflict/gap/reset/wrap/reconnect/resume dispositions;
  received-frame accounting at every pre-admission stop; shutdown during read,
  admission, resolution, reconnect, and downstream work; continuity-generation
  invalidation and old-generation suppression; exact final/raw/ledger
  cross-checks; unchanged raw format; no external contact; parser fuzzing; and
  the complete local repository gate.
- Failure/rollback trigger: a false provider/evidence claim; a fully received
  frame without durable terminal exposure state; resume/counter/metadata/science
  advance before ordered branch success; later success crossing a loss; an old-
  generation result emitted after invalidation; canceled admission guessed;
  unbounded state; path/raw/error leakage; deletion or rewrite of evidence;
  released-reader regression; external contact during tests; or any registered
  invariant failure. Disable schema-3 execution, retain every new reader and
  negative artifact, and leave the finite serial path unavailable for enabled
  production use until corrected.
- Compatibility plan: retain configuration-schema-1/2 parsing for disabled
  operation, serial component APIs, format-1 readers/objects,
  canonical-input-ledger 1, capture-run-ledger 1, and all prior result readers.
  Add distinct configuration, capture-tee/run-ledger, exposure, continuity,
  summary, and application-result versions. Never rewrite an immutable prior
  object or reinterpret a version-1 claim.

## Provenance

- [`0063-distinguish-cancellation-and-storage-integrity-withholding.md`](0063-distinguish-cancellation-and-storage-integrity-withholding.md)
- [`0062-require-target-bound-reservations-before-multi-inflight-capture.md`](0062-require-target-bound-reservations-before-multi-inflight-capture.md)
- [`0061-compose-acquisition-with-one-unresolved-capture-tee-record.md`](0061-compose-acquisition-with-one-unresolved-capture-tee-record.md)
- [`0060-version-the-priority-capture-tee-and-run-ledger.md`](0060-version-the-priority-capture-tee-and-run-ledger.md)
- [`0059-require-finite-capacity-guarded-capture-runs.md`](0059-require-finite-capacity-guarded-capture-runs.md)
- [`0028-canonical-capture-replay-and-ledger-v1.md`](0028-canonical-capture-replay-and-ledger-v1.md)
- [`0026-initial-region-and-provider.md`](0026-initial-region-and-provider.md)
- [`0005-r0-workload-and-deployment-envelope.md`](0005-r0-workload-and-deployment-envelope.md)
- [`../audits/raw-capture-feasibility-spike-plan-v1.md`](../audits/raw-capture-feasibility-spike-plan-v1.md)
- [`../implementation/capture-format-v1.md`](../implementation/capture-format-v1.md)
- [`../planning/01-direction-and-architecture.md`](../planning/01-direction-and-architecture.md)
- [`../planning/02-evaluation-goals.md`](../planning/02-evaluation-goals.md)
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md)
- [`../planning/05-licensing-and-governance.md`](../planning/05-licensing-and-governance.md)
- [`../planning/10-independent-streaming-dsp-review-plan.md`](../planning/10-independent-streaming-dsp-review-plan.md)
- [`../planning/15-live-scientific-backend-console-integration-plan.md`](../planning/15-live-scientific-backend-console-integration-plan.md)
- [`../policies/PUBLISHING.md`](../policies/PUBLISHING.md)
- [`../policies/SECURITY.md`](../policies/SECURITY.md)
- [`../policies/THREAT_AND_PRIVACY_MODEL.md`](../policies/THREAT_AND_PRIVACY_MODEL.md)
- public ADR-0062/0063 implementation merge
  `957124bc6b7f3e571f0bc7103847d449cb22e344`, exact tree
  `a77dc60ef605adeb9571ad5583fa544d996d56e8`
- public claim-aware capture-run-ledger v2 implementation commit
  `86faddf241a7de0bb6a97b35c4dec5b046989b00`, merged through PR #120 at
  `6a02eb03ed1baa14866078fdf2192da1af8d6b22`, exact tree
  `767d7532e5e35099884fe00d465743346c8a6ad2`
- locally verified acquisition-exposure-ledger and capture-tee composition
  candidate `f2753aa64cd3d0f745fc630b2dbd38905a927505`, exact tree
  `efec2d1cbb658d664167d13e42da9810130b7e09`, merged without tree change through
  public PR #121 at `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`; hosted run
  `33144376094` executed zero steps under the account-payment/spending-limit
  refusal, and the separately recorded external review adds source/contract but
  not independent execution evidence
- Package A configuration schema 3 and strict empty storage-root topology
  implementation commit `dbee69d810a167f03fe73a4f92c69009327e407e`, merged
  through public PR #122 at `52cb216210e9bed991983251e78ef9ac4437d525`, exact
  tree `d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4`; the full local class-5/6
  gate passes while hosted run `33153583336` executes zero steps, no provider
  is contacted, and Package B application ownership remains separate
- Package B single injected acquisition/session/sequence/resume owner commit
  `175b259c3f8788efccf2538298c142cf93dffc5b`, merged through public PR #123 at
  `800c44d02216abcc298e98f107f501fc45ceeaf3`, exact tree
  `aba7a60fe12f3e280fef83a3b495d8797e0d7789`; the full local class-5/6 gate
  passes while hosted run `33161576552` executes zero steps, no provider is
  contacted, and Package C downstream continuity acknowledgement remains
  separate
- Package C bounded downstream continuity hub and StationXML consumer commit
  `c70b1bb34337477f51f9f6b9ae611ce1432e9ea0`, merged through public PR #124 at
  `fbe699e60cbd7b72f3c5af8721cf1b5036e595d4`, exact tree
  `732026e1ef357c3ec232cbf59b467695581fe92f`; the full local class-5/6 gate
  passes while hosted run `33165826659` executes zero steps, no provider is
  contacted, and Package D application shutdown/restart ownership remains
  separate
- Package D injected application finalization and inspect-only restart commit
  `352ba7b89b4a3ce58770c3ad6be15391e76a0528`, merged through public PR #125 at
  `95054e933fae627ce1607bc17eb2cd7611c26252`, exact tree
  `efcd8b6035af329a121d88664e12b07efeea7a72`; the full local class-5/6 gate
  passes 1,626 Rust tests while hosted run `33170642009` executes zero steps,
  no provider is contacted, restart remains inspect-only, and Package E
  activation/retention/reference-host prerequisites remain separate
- Package E public activation no-go disposition commit
  `77d71299e60d4f1f97f3c1f468c54a6739a6ff38`, merged through public PR #126 at
  `e787defb7b7af702895d2090e2d7be33eb1c8978`, exact tree
  `613136986a79590d55ce81ea91088c193b4bcfab`; the full local aggregate retains
  1,626 Rust, 251 selected Python, 22 differential, and 34,696 deterministic
  fuzz-smoke passes while hosted run `33172747794` executes zero steps. The
  canonical Package-E disposition keeps every G01-G11 activation gate no-go,
  records that RT0 authority is absent, and confirms that no provider was
  contacted
