# ADR-0061 — Compose acquisition with one unresolved capture-tee record first

- Status: accepted
- Date: 2026-08-26
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; SC-RA-05, SC-RA-06,
  SC-CR-09, SC-RS-03, SC-RS-09; G07, G08, G09, G10; R6, R8, R12,
  R15, R16; SEC-001
- Supersedes: none; implements the first acquisition-composition successor to
  ADR-0060 while retaining ADR-0059's released serial live path

## Context

Public PRs #116 and #117 implement ADR-0060's strict capture-run ledger and a
separate bounded priority-verifier/off-path-persistence tee. That component
proves one shared record allocation, priority-first zero-wait offers, distinct
branch outcomes, ordered durable resolution, bounded shutdown, and non-guessing
recovery. It is deliberately not used by `run_seedlink_capture`, `eewd`, or
`eewctl provider capture`.

The released acquisition path has three serial invariants that a direct splice
would violate:

1. `CaptureRunGuard` expects no temporary object outside the one synchronous
   write it is awaiting and exactly two finalized files for every completed
   record. It has no reservation for queued or active off-path persistence.
2. the sequence tracker and process-local SeedLink resume cursor advance only
   after `PipelineClient::submit` returns one durable format-1 receipt; and
3. the daemon's metadata owner receives a `Captured` event only after that same
   receipt and pins metadata before normalization.

A multi-record tee can have a legitimate active temporary object, a finalized
capture whose ordered completion has not yet been consumed, and later records
already admitted behind an earlier failed persistence result. Counting only
completed records would under-reserve bytes and files; treating every temporary
object as abandoned would stop a healthy active write; advancing resume on
admission would skip uncaptured data; and publishing `Captured` on priority
verification would let raw-loss state reach metadata and later products.

The evidence therefore contradicts an immediate production multi-in-flight
splice. The next dependency-ordered package must first prove the acquisition
commit point and loss semantics with exactly one unresolved record. It remains
a local-mock component composition and does not alter enabled-provider
configuration or application wiring.

## Decision drivers

- Scientific effect: raw capture plus a non-scientific fingerprint verifier
  must not create or authorize a waveform, metadata, detector, event, shaking,
  policy, or alert product.
- Critical-path latency: priority still receives the record before persistence,
  but one-unresolved mode deliberately pauses the next transport record until
  durable resolution. It makes no throughput or latency improvement claim.
- Reliability/failure containment: resume, sequence commitment, `Captured`, and
  metadata ownership occur only after both branch outcomes are durable and raw
  persistence succeeded; any branch loss stops the composed session.
- Determinism/replay: local mock sessions, injected clocks, strict ordered
  ledger bytes, and fixed single-unresolved state make the first composition
  repeatable without provider timing.
- Licensing/data/patent/FTO: use only project-authored synthetic frames and add
  no dependency, provider request, redistribution right, model, or coefficient.
- Security/privacy: retain only bounded identities, hashes, receipts,
  dispositions, and counters; no raw payload is copied into the run ledger or
  diagnostic result.
- Operational cost and staffing: extend the Rust modular monolith with one
  internal sink abstraction and one component wrapper; add no broker, service,
  database, or sidecar.
- Migration/compatibility: keep the released serial acquisition entry point,
  configuration schemas, summary/event schemas, format-1 reader, canonical
  input-ledger reader, and capture-run-ledger-v1 reader unchanged.

## Options considered

### Option A — Wire the existing multi-in-flight tee directly into `eewd`

This would appear to finish the architecture quickly, but there is no capacity
reservation, active-temporary ownership proof, contiguous durable-resume rule,
configuration for a separate ledger root, or product invalidation contract.
It could undercount storage or advance past capture loss. Rejected.

### Option B — Wire one-unresolved tee mode directly into the enabled provider

One unresolved record preserves the current storage arithmetic and resume
commit point while proving the priority/persistence order. It would still add a
new ledger directory and strict configuration version, change both applications,
and expose unreviewed shutdown/result schemas before the composition itself has
fault evidence. Deferred.

### Option C — Compose acquisition through one unresolved tee under local mocks

Refactor the internal record-submission seam so the existing serial sink and a
new one-unresolved tee sink drive the same generic `capture_session`. Exercise
the tee only through project-authored local sessions. Keep production entry
points on the serial sink. Selected.

### Option D — Implement reservation-aware multi-in-flight capacity first

This is the intended next performance-capable design, but it requires an active
write state, byte/file reservations, permitted temporary-object ranges,
contiguous resume over ordered completions, and a crash/recovery contract.
Those decisions should be informed by a correct one-record composition rather
than developed simultaneously. Deferred to the next ADR/package.

## Decision

### Internal acquisition sink and compatibility

1. Refactor only the internal `capture_session` submission boundary behind a
   private or crate-scoped async sink contract. The existing `PipelineClient`
   adapter preserves released serial behavior byte-for-byte. Public
   `run_seedlink_capture`, `eewd`, `eewctl`, configuration, and summary/event
   schemas continue to use that adapter.
2. Add a separately constructible `SingleUnresolvedCaptureTeeIngress` component
   that owns or exclusively borrows one ADR-0060 pipeline. Construction requires
   `maximum_in_flight = 1`. The first implementation may also require both branch
   queue capacities to be one so the registered component shape is unambiguous.
3. The component exposes a separate versioned, value-free integration summary.
   It records admissions, verified priority results, persisted results, branch
   losses, resolution identity, shutdown/final status, claim limits, and whether
   capture cross-check passed. It does not mutate schema-2 SeedLink summaries.

### Per-record commit point

4. Sequence observation and pre-write capacity projection occur exactly where
   they do now, while the sink has zero unresolved records. An overlap skipped
   before submission creates no tee admission and retains the existing explicit
   overlap event.
5. The tee durably admits the one stamped record and offers priority first. The
   acquisition sink then waits for that same ordinal's durable ordered
   completion before accepting another record. A missing, reordered, duplicate,
   or mismatched completion is a typed internal failure.
6. A record is acquisition-successful only when priority is `verified` with the
   admitted fingerprint and persistence is `persisted` with a strictly validated
   released capture receipt. The persisted reference may be converted to the
   released receipt only after capture-run-ledger validation has checked its
   schema, evidence class, identity, payload, names, and hashes.
7. Only that successful result may commit sequence counters, advance the
   process-local resume cursor, increment captured bytes/records, perform the
   post-capture capacity check, emit `Captured`, or reach the metadata owner.
   The event therefore remains a durable-capture boundary rather than a
   priority-admission boundary.
8. Any priority or persistence terminal outcome other than the successful pair
   is an explicit `CaptureTeeBranchLoss`. The sequence tracker is restored to
   its pre-record state, resume does not advance, no `Captured` event is emitted,
   and intake stops without reconnect or automatic retry. If raw persistence
   succeeded while priority failed, the exact capture remains retained and is
   reported as raw-only evidence; it does not reach metadata or science.

### Capacity, shutdown, and recovery

9. One-unresolved mode does not run a capacity/inventory probe concurrently
   inside an accepted format-1 write. This preserves ADR-0059's current rule
   that an accepted blocking persistence operation may finish. Projection
   occurs before admission; the next probe occurs only after durable resolution
   or during later recovery. The package makes no continuous-capacity or
   cancellation claim.
10. The local composition owns shutdown ordering. After session success or
    typed branch loss, it closes and drains the tee, verifies a normal final,
    and cross-checks the ledger against exact raw capture before reporting a
    successful component execution. A deadline or canceled admission that
    leaves the ledger open returns typed recovery-required state and never
    writes a normal final.
11. Already-started blocking filesystem work remains non-cancellable. Recovery
    must wait until the prior worker lifetime is known to have ended, use the
    released non-guessing recovery API, and report any unreferenced raw object.
12. Raw and ledger roots remain empty, separate, and identity-distinct. The
    first package uses temporary synthetic roots only; it adds no live path or
    retention behavior.

### Claim and future boundary

13. Every result sets provider-contacted, scientific-processing, warning-
    capability, and complete-exposure claims to false. Version-1 component
    evidence remains restricted to classes 5 and 6.
14. This package does not durably represent a frame rejected before tee
    admission, overlap/duplicate/conflict, sequence gap/reset/wrap, reconnect,
    or resume reset in the capture-run ledger. Existing summary events remain
    explicit but are not silently promoted to G08 evidence.
15. Production wiring requires a successor decision and strict configuration
    for the ledger root and bounds. Multi-in-flight production additionally
    requires reservation-aware original/finalized/file budgets, active
    temporary-object ownership, ordered contiguous resume advancement, metadata
    and downstream invalidation, and reference-filesystem recovery evidence.

## Consequences

### Positive

- the same acquisition state machine can prove that resume, sequence, events,
  and metadata remain behind durable tee resolution;
- raw persistence failure and priority failure cannot silently diverge or leak
  into downstream processing;
- the current capacity guard remains sound because no second record is admitted
  while one write is unresolved;
- released production behavior and configuration remain unchanged while the
  new composition gains deterministic failure evidence.

### Negative

- one-unresolved mode intentionally retains serial transport throughput and
  cannot demonstrate persistence isolation for intake rate;
- successful acquisition now requires both a metadata-ledger write and raw
  persistence before reading the next frame in the component composition;
- the temporary local roots and post-run cross-check are not a production
  storage topology or capacity result.

### Unknown/residual risk

- admission and resolution metadata I/O latency is unmeasured;
- no live transport, reconnect, application shutdown, metadata daemon, or
  configuration migration executes through the tee;
- no reference filesystem proves abrupt-exit, directory-sync, quota,
  permission-loss, or orphan-recovery behavior;
- multi-in-flight reservation and active-temporary races remain unresolved;
- provider rights, retention/deletion, clock qualification, incident ownership,
  and independent review remain no-go.

## Validation and rollback

- Registered gate: SC-CR-09/G08 software-only composition slice; engineering
  invariants SC-RA-05, SC-RA-06, SC-RS-03, and SC-RS-09; evidence classes 5
  and 6.
- Success criterion: deterministic local tests prove unchanged serial behavior;
  constructor refusal above one unresolved record; success only after verified+
  persisted ordered resolution; resume/sequence/event advancement after and
  never before that point; no metadata-facing `Captured` event on either branch
  loss; retained raw-only capture on priority failure; no raw capture on
  persistence failure; no admission for pre-submit overlap/capacity refusal;
  normal final and exact cross-check on success/loss; open-ledger recovery on
  timeout/cancellation; strict result bounds/claim limits; and the complete
  repository gate.
- Failure/rollback trigger: resume or sequence commits before durable success;
  metadata/science observes priority-only work; a loss retries or reconnects;
  more than one unresolved record enters; a capacity check accepts an
  unowned temporary object; the existing serial path or schema changes; raw
  bytes enter ledger/result; recovery guesses success; or any registered gate
  fails. Remove the new sink/composer, retain all released readers and negative
  evidence, and leave application acquisition serial.
- Compatibility plan: preserve configuration schemas 1/2, SeedLink summary 2,
  current events, format-1 capture, canonical-input-ledger 1, capture-run-ledger
  1, `PipelineClient`, and public application commands. A future production
  configuration/result uses new explicit schema identifiers.

## Provenance

- [`0060-version-the-priority-capture-tee-and-run-ledger.md`](0060-version-the-priority-capture-tee-and-run-ledger.md)
- [`0059-require-finite-capacity-guarded-capture-runs.md`](0059-require-finite-capacity-guarded-capture-runs.md)
- [`0055-pin-live-waveforms-to-one-atomically-active-stationxml-snapshot.md`](0055-pin-live-waveforms-to-one-atomically-active-stationxml-snapshot.md)
- [`0028-canonical-capture-replay-and-ledger-v1.md`](0028-canonical-capture-replay-and-ledger-v1.md)
- [`../audits/raw-capture-feasibility-spike-plan-v1.md`](../audits/raw-capture-feasibility-spike-plan-v1.md)
- [`../implementation/capture-format-v1.md`](../implementation/capture-format-v1.md)
- public final ADR-0060 tree
  `74a01b186899f0975ced41293ce710b003bf371a`
