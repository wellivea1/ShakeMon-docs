# ADR-0028 — Canonical capture replay and input-ledger version 1

- Status: accepted
- Date: 2026-08-14
- Amended: 2026-08-14 to bind the released fault-plan and
  capture-regenerating verifier at public commit
  `b18db73d0391b492fa0ef9048537a0a721ee7ec8`
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 1; SC-AD-13, SC-CR-03,
  SC-CR-04, SC-CR-05; DP-3, DP-4, DP-5, DP-14; R6, R8, R12, R15
- Supersedes: none

## Context

Exact code commit
`d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8` closes the configured
SeedLink-to-immutable-capture seam and preserves released capture-envelope and
manifest version 1. Iteration 1 now requires deterministic replay before any
scientific algorithm is introduced.

The raw capture directory is immutable evidence. A replay must verify and
reference it, never rewrite it or copy raw waveform bytes into a semantic
ledger. The current record includes two deliberately distinct clocks:
server-receipt UTC for external chronology and process-monotonic time for
within-process duration. Monotonic origins are not comparable across process
sessions.

The first ledger has no earthquake decision to record. It must nevertheless
establish the durable format, canonical ordering, virtual clock, pacing, input
delivery decisions, provenance, and hashing rules that later scientific
decision entries will extend or reference.

## Decision drivers

- Scientific effect: preserve exact causal input and timing without interpreting
  waveform samples or implying a warning result.
- Critical-path latency: replay pacing is outside production acquisition and
  must not add a broker or database to the live path.
- Reliability/failure containment: corrupt, incomplete, oversized, ambiguous,
  or unsupported capture input must fail before delivery.
- Determinism/replay: repeated runs over the same verified captures and options
  must produce byte-identical canonical ledger JSON on the pinned platform.
- Licensing/data/patent/FTO: ledger records hashes and provenance, not provider
  payload bytes; redistribution rights remain separate.
- Security/privacy: all counts, spans, scaling arithmetic, and fault plans
  are bounded; raw payloads are neither logged nor serialized into the ledger.
- Operational cost and staffing: keep replay in the Rust modular monolith and
  reuse the released capture reader.
- Migration/compatibility: version the ledger and ordering contract and retain
  readers for every released version.

## Options considered

### Option A — Replay directory order or incidental logs

Use capture file-name order, async delivery order, tracing timestamps, or thread
logs as the replay record.

This is small but file names are content identities rather than chronology, and
incidental scheduling/log formatting is not a canonical contract. Rejected.

### Option B — Versioned canonical input ledger referencing immutable captures

Verify every released manifest/envelope, sort records by an explicit total
order, compute a virtual schedule with checked integer arithmetic, and emit a
canonical JSON ledger containing capture references, identities, clocks,
evidence classes, actions, and deterministic decision IDs. Selected.

### Option C — Copy payloads into a database event log

Store each raw waveform again as a database event and replay database order.
This duplicates protected provider bytes, confuses raw evidence with semantic
decisions, adds migration/operations burden, and violates the selected
raw-chunk/semantic-ledger separation. Rejected.

## Decision

### Reader and input boundary

Replay uses the released `eew-capture` manifest/envelope verifier. Every
manifest, referenced chunk, envelope field, identity, length, and hash is
verified before planning or delivery. Unknown versions, temporary objects,
orphans, missing chunks, hash mismatches, and duplicate capture identities are
typed failures.

Replay configuration has explicit maximum record count and maximum captured UTC
span. Bounds are validated before schedule construction. No raw byte is placed
in ledger JSON or tracing.

### Canonical total order

Ordering contract `eew.replay.order/utc-identity-v1` sorts ascending by:

1. server-receipt UTC nanoseconds;
2. provider identifier;
3. endpoint identifier;
4. transport-session identifier;
5. process-monotonic receipt nanoseconds;
6. canonical source identifier;
7. original source identifier;
8. transport sequence;
9. capture record ID.

The final record ID makes the order total even if all earlier fields collide.
UTC is the only cross-session chronology. Monotonic time is preserved and used
as a tie-break only after session identity; it is never subtracted across
sessions.

Duplicate record IDs in one replay input are rejected even if a future storage
adapter presents them through multiple manifests.

### Virtual time and pacing

Virtual time zero is the earliest ordered receipt UTC. Each record's original
virtual offset is its non-negative checked UTC difference from that origin.

Pacing contract `eew.replay.pacing/1` supports:

- `original_time`: scheduled offset equals original virtual offset;
- `accelerated`: scheduled offset is the original offset divided by a
  validated nonzero integer speedup factor, using integer floor division;
- `step`: no wall-time schedule advances implicitly; exactly one pending
  decision is applied per explicit permit. Deliver decisions return a payload;
  registered drop decisions do not.

Original receipt UTC and monotonic values remain unchanged in every ledger
entry. Scheduled/virtual time is separate and never overwrites capture
provenance. Real wall-clock wakeup timestamps and incidental scheduling jitter
are metrics only and are excluded from canonical ledger bytes.

### Canonical input ledger

Schema `eew.canonical-input-ledger/1` is canonical compact JSON produced by
the Rust writer. It contains:

- schema, ordering, and pacing versions;
- replay mode and validated limits;
- capture-set identity derived from the ordered record and manifest hashes;
- one entry per delivery/drop/duplicate/fault decision;
- stable ordinal and deterministic decision ID;
- record, chunk, manifest, and payload hashes;
- full provider/endpoint/session/source/sequence identity;
- original UTC/monotonic receipt values and input evidence class;
- original virtual offset, scheduled offset, action, and fault provenance.

The ledger never embeds raw payload bytes. A separate result wrapper reports
the SHA-256 of the exact canonical ledger bytes; the hash is not self-embedded.
Fault-plan schema `eew.replay.fault-plan/1` adds explicit synthetic actions
without changing the meaning of fault-free fields. It is capped at 1 MiB,
10,000 unique operations, 16 added copies per duplicate operation, and 200,000
total decisions. Version 1 registers delay, reorder, duplicate, loss,
payload-byte corruption, separate UTC and monotonic clock offsets, stream
outage, byte-range replacement, and concurrent synthetic identity operations.
Every applied operation retains its registration ID, kind, and canonical
parameter hash.

Faulted payloads exist only in memory. Concurrent synthetic input always clones
the immutable verified template payload and original receipt clocks, never an
earlier transformed output. A duplicate/drop combination is rejected as
ambiguous. Byte-range replacement is a transport-level fault surrogate and is
not scientific waveform clipping or saturation detection.

Standalone readers validate canonical JSON, bounds, versions, identities,
hashes, clock domains, fault targets/effects, and provenance. Strong
verification additionally reopens the supplied immutable capture directory,
replans every decision without wall-time sleeping, and requires the regenerated
canonical ledger bytes to match exactly. Ledger-only verification cannot prove
the referenced provider bytes without those captures.

This is an input-decision ledger, not an earthquake-event or alert ledger.
Later scientific schemas must reference its decision IDs and raw capture hashes
rather than mutating version 1.

### Evidence and claims

Replaying exact provider payloads with captured arrival timestamps may be
labeled captured-latency replay only for the input/timing boundary actually
preserved. Synthetic fixtures and injected faults retain synthetic/component
provenance. No scientific latency or accuracy claim follows without scientific
outputs and the applicable registered corpus.

## Consequences

### Positive

- Repeated replay is independent of filesystem enumeration and async scheduling.
- Raw evidence remains immutable and separate from semantic decisions.
- Original and replay clocks cannot be silently conflated.
- Integer pacing is cross-platform reproducible and has no floating-point drift.
- Step mode becomes a controllable state-machine boundary for tests and later
  inspection tools.

### Negative

- UTC clock error can affect cross-session chronology; the ledger preserves both
  clocks but cannot reconstruct an unrecorded clock relation.
- Integer accelerated pacing can collapse nearby records onto the same scheduled
  offset; canonical ordinal still makes their order explicit.
- Format 1 uses one record per chunk, so large replay sessions incur filesystem
  overhead until a compatible measured successor is justified.
- An input ledger adds a released compatibility surface before scientific
  entries exist.

### Unknown/residual risk

- The one captured live frame cannot exercise inter-record pacing or clock
  anomalies; deterministic multi-record fixtures supply only class-5/6 evidence.
- Cross-platform byte identity depends on keeping canonical serialization free
  of maps, floats, platform paths, and locale-dependent formatting.
- Archive-derived miniSEED needs a separate adapter that assigns explicit source,
  sample, arrival, and evidence provenance without pretending modeled arrival is
  captured arrival.

## Validation and rollback

- Registered benchmark/gate: repeated-run canonical replay over a deterministic
  multi-record fixture and the bounded private captured session.
- Success criterion: every input is independently verified; ordering and pacing
  tests pass; original, accelerated, and step modes produce the registered entry
  sequence; repeated runs emit byte-identical ledger JSON and SHA-256; corrupt,
  duplicate, over-limit, reverse-clock, interrupted input, invalid fault targets,
  ambiguous duplicate/drop plans, and fault range errors fail explicitly;
  capture-regenerating verification reproduces the exact ledger bytes.
- Failure/rollback trigger: any nondeterministic canonical byte, silent input
  omission, clock-domain conflation, unbounded allocation, raw-byte ledger leak,
  or old-reader incompatibility disables the replay command.
- Compatibility plan: retain capture format-1 readers and canonical-input-ledger
  version-1 readers. New ordering, pacing, or ledger semantics require a new
  version and compatibility tests; immutable capture and old ledgers are never
  rewritten.

## Provenance

- `internal/planning/01-direction-and-architecture.md`
- `internal/planning/02-evaluation-goals.md`
- `internal/planning/03-iterative-build-plan.md`
- ADR-0001 capture-path architecture and format-compatibility rules
- ADR-0026 initial region/provider boundary
- ADR-0027 production seismic standards boundary
- Exact capture-seam code commit
  `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8`
- Exact replay code commit
  `b18db73d0391b492fa0ef9048537a0a721ee7ec8`
- Private capture-seam evidence:
  `internal/evidence/reports/2026-08-14-seedlink-capture-seam.{md,json}`
- Private replay evidence:
  `internal/evidence/reports/2026-08-14-deterministic-capture-replay.{md,json}`
