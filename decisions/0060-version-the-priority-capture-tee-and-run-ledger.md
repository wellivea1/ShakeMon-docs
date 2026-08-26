# ADR-0060 — Version the priority capture tee and run ledger

- Status: accepted
- Date: 2026-08-26
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; SC-RA-05, SC-RA-06,
  SC-AD-13, SC-CR-09, SC-RS-03, SC-RS-09; G06, G08, G09, G10;
  R6, R8, R12, R15, R16; SEC-001
- Supersedes: none; implements a component-first subset of the ingress tee in
  planning document 01 and the feasibility-plan G08 contract while preserving
  ADR-0028's canonical replay ledger and ADR-0059's serial live path

## Context

Public PR #115 closes the immediate unbounded-run defect: enabled SeedLink
capture has finite duration and storage budgets, empty-root/capacity preflight,
periodic and per-record storage checks, scheduled stop, and explicit accounting
for a complete received frame refused before persistence. The provider path is
still one serial queue whose `submit` call returns only after format-1
persistence and read-back. A blocked or full persistence branch can therefore
delay the transport reader, and a pipeline failure returns no durable ordered
per-branch disposition.

The canonical architecture requires one authoritative `RawTransportRecord`
stamp to feed priority processing and off-path persistence. The raw-capture
feasibility plan deliberately narrows the first priority consumer to a non-
scientific verifier that confirms identity and byte equality. It does not
authorize a detector, provider connection, scientific result, or live campaign.
Every admitted record must nevertheless acquire a durable ordered terminal
disposition for both branches, including queue refusal, processing failure,
shutdown interruption, and capture loss.

This creates a material architecture and compatibility boundary. Reusing the
ADR-0028 canonical input ledger would conflate live branch evidence with replay
delivery decisions. Writing incidental tracing would not be durable or
replayable. Wiring the live provider immediately would also make the new tee
interact with capacity snapshots, temporary-object state, reconnect cursors,
and metadata ownership before its component invariants exist.

## Decision drivers

- Scientific effect: the first priority branch is a byte/identity verifier only;
  it cannot decode samples or author a scientific product.
- Critical-path latency: raw payload persistence is off the priority handoff;
  admission evidence is bounded, explicit, and separately measurable rather
  than silently treated as free.
- Reliability/failure containment: every queue is fixed, branch offer is
  zero-wait, all accepted work receives a terminal disposition, and unresolved
  crash state is recoverable without guessing success.
- Determinism/replay: admission and resolution chains follow ingress ordinals;
  canonical JSON, deterministic names, hashes, and a capture cross-check make
  repeated synthetic executions byte-stable.
- Licensing/data/patent/FTO: ledger records identity, hashes, sizes, categories,
  and receipts but no raw payload. No provider right or redistribution right is
  inferred.
- Security/privacy: strict schemas reject unknown data; bounds precede
  allocation; raw bytes, paths, credentials, and unrestricted error strings are
  excluded from durable records and summaries.
- Operational cost and staffing: use bounded in-process Rust workers and native
  immutable files. No broker, database, service, sidecar, or dependency enters.
- Migration/compatibility: keep format-1 and canonical-input-ledger-v1 readers,
  leave the current live `GroundworkPipeline` unchanged in the first package,
  and version the new run ledger independently.

## Options considered

### Option A — Add counters and tracing to the existing serial pipeline

This could expose queue failure counts with little code, but tracing is neither
ordered nor durable, does not survive abrupt exit, cannot prove which exact
record reached which branch, and leaves persistence in front of forwarding.
Rejected.

### Option B — Reuse canonical input ledger version 1 for live branch outcomes

ADR-0028's ledger records deterministic replay delivery decisions over verified
immutable capture. A live record whose persistence failed cannot be represented
as a verified replay input, and live async branch completion is not replay
pacing. Mutating version 1 would break a released reader. Rejected.

### Option C — Component-first stamped-record tee plus a separate run ledger

Persist one bounded admission before branch offer, hand the same immutable
record allocation to an independently bounded priority verifier and persistence
worker, and append ordered resolution evidence after both branches terminate.
Exercise overload, shutdown, corruption, recovery, and capture cross-checks with
synthetic data before changing provider configuration or acquisition. Selected.

### Option D — Wire a scientific priority branch and provider path immediately

This would require decisions about scientific admission before durable capture,
resume advancement, in-flight capacity accounting, active temporary objects,
metadata pinning, and product invalidation after capture loss. Those are larger
than the current component proof and cannot be inferred from one-frame format-1
evidence. Deferred.

## Decision

### One immutable record and two bounded branches

1. One caller-owned ingress component validates and fingerprints a
   `RawTransportRecord`, assigns a strictly increasing nonzero ingress ordinal,
   and durably appends its admission before any branch offer. Admission failure
   or its process-monotonic timeout sends the record to neither branch.
2. After the admission receipt, both branches receive clones of the same
   `Arc<RawTransportRecord>`; no payload copy or second clock stamp is permitted
   at the tee. The priority queue is offered first, then the persistence queue.
3. Both branch offers use zero-wait `try_send` with fixed capacities. Queue full
   or closed is a terminal branch disposition, never a sleep or silent drop.
   Maximum in-flight records is independently fixed and checked before
   admission.
4. The priority worker only recomputes the exact record-identity and payload
   fingerprint and compares it with the admission. It emits no waveform,
   station, detection, event, source, ground-motion, policy, or alert value.
5. The persistence worker uses the released format-1 writer and post-
   finalization read-back. Raw persistence does not gate the already accepted
   priority work. Persistence failure does not retroactively claim that
   forwarding failed, and priority failure does not erase a verified capture.
6. A bounded coordinator collects both terminal outcomes, buffers no more than
   the registered in-flight maximum, and appends record resolutions strictly in
   ingress-ordinal order. A completion becomes visible to the caller only after
   the corresponding resolution passes durable read-back.

The first package exposes this as a separate component seam and synthetic test
surface. It does not replace `GroundworkPipeline`, alter SeedLink acquisition,
advance a provider resume cursor, or feed normalization. Live integration
requires a follow-up ADR amendment or successor that resolves in-flight capacity
monitoring, temporary-object observation, reconnect semantics, schema migration,
metadata pinning, and product invalidation.

### Capture-run ledger version 1

The ledger uses a storage root separate from the raw capture root. A new run
requires that root to be empty. Files are immutable, finalized without clobber,
synchronized under the existing platform guarantees, and read back before an
acknowledgement. Every strict canonical JSON object is capped at 64 KiB; the
writer caps records and therefore total files and bytes before starting.

One run contains four independently versioned object kinds:

- `eew.capture-run-ledger.start/1`: run identity, evidence class, exact record/
  queue/in-flight/deadline limits, fingerprint algorithm, branch identities,
  and claim limits;
- `eew.capture-run-ledger.admission/1`: ingress ordinal, previous-admission
  SHA-256, full transport identity, original receipt UTC/monotonic values,
  evidence class, record-identity SHA-256, payload SHA-256, and payload byte count;
- `eew.capture-run-ledger.resolution/1`: ingress ordinal, exact admission hash,
  previous-resolution SHA-256, priority and persistence terminal dispositions,
  verified fingerprints or capture receipt where available, and bounded error
  categories; and
- `eew.capture-run-ledger.final/1`: start/admission/resolution heads, exact
  counts, normal or recovered termination, unresolved count, complete-exposure
  claim, and claim limits.

Start and final objects use deterministic run-hash names. Admission and
resolution names contain the same run hash plus a fixed-width 20-digit ingress
ordinal. Admissions form one contiguous hash chain and resolutions form a
second contiguous hash chain; this permits persistence to run off the priority
handoff while making each chain deterministic in ingress order. Resolution
ordinal `n` must reference admission ordinal `n` exactly. A normal final object
is permitted only after every admission has one resolution.

The stable priority dispositions are `verified`, `queue_full`,
`channel_closed`, `verification_failed`, and `shutdown_incomplete`. Persistence
dispositions are `persisted`, `queue_full`, `channel_closed`, `capture_failed`,
and `shutdown_incomplete`. Only `persisted` may include a capture receipt; only
`verified` may include a priority fingerprint. Error details are reduced to
stable categories. Raw bytes and filesystem paths are forbidden.

The strict reader verifies canonical bytes, schemas, names, hashes, bounds,
chains, ordinals, identities, allowed status/receipt combinations, counts, and
finalization state. A stronger verifier reopens raw capture and requires every
`persisted` resolution to match one exact verified manifest, envelope,
fingerprint, and receipt. It reports extra raw objects rather than silently
assigning them to an unresolved disposition.

### Shutdown and recovery

Normal shutdown closes admission, drains branch and ledger work within one
registered process-monotonic deadline, appends all ordered resolutions, writes a
normal final object, and joins workers. Accepted raw filesystem writes are not
cancelled or reported as rejected merely because the caller's deadline elapsed.

If the deadline expires, shutdown returns a typed failure and leaves the ledger
open; it does not invent branch outcomes or write a normal final object. Once the
old worker lifetime is known to have ended, recovery strictly verifies the open
ledger and appends `shutdown_incomplete` for each missing branch outcome in
ingress order, then writes a recovered final object. Recovery never deletes,
rewrites, or infers success from an orphan/raw object. Capture cross-check reports
such objects explicitly.

Every version-1 final object sets `complete_exposure = false`. This is a
component seam with a non-scientific priority verifier, format 1, no provider
registration, and no live clock/capacity evidence. Later schemas may only claim
complete exposure under the full G01-G11 contract.

## Consequences

### Positive

- One record allocation and one authoritative timestamp/identity cross both
  branches.
- Raw persistence can block or fail without delaying already accepted priority
  verification or hiding its distinct outcome.
- Queue rejection, branch failure, shutdown interruption, and recovery become
  durable per-record evidence rather than counters or logs.
- Separate admission and resolution chains preserve deterministic ingress order
  without forcing each raw write to finish before the next admission.
- The current live path, format-1 reader, and replay-ledger reader remain stable
  while the new invariants are tested.

### Negative

- Each component-test record adds two small ledger files in addition to format
  1's chunk and manifest; this is deliberately not a continuous format.
- Durable admission adds metadata I/O before the priority handoff and needs
  measurement before live use.
- Fingerprinting is repeated by the verifier and format-1 writer in the first
  implementation; optimization requires a measured, provenance-preserving
  successor.
- The component seam does not yet improve the released provider path.

### Unknown/residual risk

- Filesystem calls and already-started blocking tasks may outlive a caller
  deadline; component recovery does not prove process termination behavior on a
  reference host.
- No measured queue rate, priority latency, capture throughput, storage
  allocation overhead, or crash durability exists.
- Live reconnect/resume, capacity snapshots during an active temporary write,
  clock invalidation, metadata pinning, and downstream product invalidation are
  unresolved.
- Provider rights, retention tiers/deletion, incident ownership, and independent
  security/operations review remain absent.

## Validation and rollback

- Registered benchmark/gate: SC-CR-09 and G08/G09/G10 software-only component
  slice, evidence classes 5 and 6.
- Success criterion: deterministic tests prove one shared immutable record,
  priority offer before persistence, priority completion while persistence is
  blocked, every zero-wait full/closed/failure disposition, bounded in-flight and
  coordinator state, ordered canonical admission/resolution chains, no raw-byte
  ledger content, strict corruption/missing/extra/over-limit rejection, normal
  drain/finalization, deadline-open state, explicit recovery finalization, raw-
  capture cross-check, repeated byte identity, old-reader compatibility, and the
  complete local repository gate.
- Failure/rollback trigger: copied/restamped branch input, persistence in front
  of priority offer, silent queue wait/drop, missing terminal disposition,
  noncanonical or unhashed record, raw/path/error-detail leak, unbounded state,
  guessed recovery success, false complete-exposure claim, old-reader regression,
  or provider-path activation. Remove the new component writer, retain its
  reader and negative evidence, and leave the serial live path disabled.
- Compatibility plan: retain format-1 and canonical-input-ledger-v1 readers;
  retain the capture-run-ledger-v1 reader after any successor; never rewrite a
  raw object, admission, resolution, final object, or prior evidence.

## Implementation record

Implemented in two bounded public review units on 2026-08-26:

- ledger and storage identity: exact commit
  `62cf272118a8c3dad2bbfe1fd1d9c62c4453194b`, public PR #116, merge
  `565094552a5c0c5137461d5718391ac8ea398704`, tree
  `7947369bf7266957ba8563244c939d361b2e143a`; and
- tee, fault tests, fuzz target, corpus, and public boundary documentation:
  exact commits `3e65aa891965d6eb26eb3033bf130fb9af0b02c6` and
  `bf342b935dc866f18ae6c41d887476fca1350169`, public PR #117, merge
  `dbcfb385eed8592057e5db70632962a77cf80498`, final tree
  `74a01b186899f0975ced41293ce710b003bf371a`.

Implementation review made four fail-closed clarifications without widening the
decision:

1. version 1 accepts only synthetic fault-injection or component-only evidence
   and rejects stronger labels;
2. both storage backends must expose stable unequal opaque root identities, so
   separate handles to one filesystem root cannot evade the separation rule;
3. `unresolved_count` is the count of records with at least one
   `shutdown_incomplete` branch in a recovered chain, not a value erased merely
   because recovery appended a terminal resolution; and
4. a canceled or timed-out admission closes later intake while the pending
   blocking task remains owned, and dropping the component aborts async workers.
   Already-started blocking filesystem work remains explicitly non-cancellable.

The exact final tree passed the complete local aggregate: 1,506 Rust tests,
251 selected offline Python tests, and 29,955 deterministic fuzz-smoke cases,
plus all strict repository gates. GitHub Actions runs `32975400886` and
`32975556574` assigned no runners and executed zero steps under the account
billing refusal. The canonical evidence is
[`../evidence/reports/2026-08-26-priority-capture-tee.md`](../evidence/reports/2026-08-26-priority-capture-tee.md)
and its machine-readable peer. The component slice passes at evidence classes
5 and 6; live G08/G09/G10 and SC-CR-09 remain unsatisfied/partial exactly as
limited above.

## Provenance

- [`../planning/01-direction-and-architecture.md`](../planning/01-direction-and-architecture.md)
- [`../audits/raw-capture-feasibility-spike-plan-v1.md`](../audits/raw-capture-feasibility-spike-plan-v1.md)
- [`0001-groundwork-repository-architecture.md`](0001-groundwork-repository-architecture.md)
- [`0027-production-seismic-standards-boundary.md`](0027-production-seismic-standards-boundary.md)
- [`0028-canonical-capture-replay-and-ledger-v1.md`](0028-canonical-capture-replay-and-ledger-v1.md)
- [`0055-pin-live-waveforms-to-one-atomically-active-stationxml-snapshot.md`](0055-pin-live-waveforms-to-one-atomically-active-stationxml-snapshot.md)
- [`0059-require-finite-capacity-guarded-capture-runs.md`](0059-require-finite-capacity-guarded-capture-runs.md)
- [`../implementation/capture-format-v1.md`](../implementation/capture-format-v1.md)
