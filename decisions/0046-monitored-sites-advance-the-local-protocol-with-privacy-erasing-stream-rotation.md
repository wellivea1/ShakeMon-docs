# ADR-0046 — Monitored sites advance the local protocol and deletion rotates the private stream

- Status: accepted
- Date: 2026-08-24
- Decision owners: implementation maintainers
- Related iteration/gates/risks: GIS-2; E engineering invariants for protocol compatibility, bounded state, restart, and privacy; TM-12 and precise-location privacy
- Supersedes: no prior decision; extends ADR-0042 and ADR-0043

## Context

GIS-2 requires private monitored-site creation, editing, focus selection,
deletion, persistence, reconnect, and explicit site-impact unavailability. The
released local-client protocol version 1 has closed command and product-kind
enums. It has only a presentation-only `select_site` placeholder and no type
that can carry a monitored-site state or site-impact product. Reusing a station,
diagnostic, or scientific kind would erase the documented distinction between a
private user location, an observation, and derived science. Adding enum members
while continuing to identify the wire contract as version 1 would make the
canonical schema and strict readers disagree.

The local product journal retains prior revisions until its bounded retention
floor advances. That is appropriate for scientific lifecycle history, but a
deleted exact user coordinate must not remain reachable from the live daemon
through catch-up or a later snapshot. The persistent registry likewise must not
retain deleted configuration.

This decision is engineering architecture only. It provides no evidence that a
site-impact estimate is scientifically available or calibrated.

## Decision drivers

- Scientific effect: a monitored site remains backend configuration, never a
  station or observation; the UI cannot author or sample site science.
- Critical-path latency: site commands are human-rate local operations and do
  not enter acquisition or scientific processing.
- Reliability/failure containment: the registry is bounded, writes are atomic,
  and persistence failure refuses a mutation without changing published state.
- Determinism/replay: site identities use a persisted monotonic allocation
  counter, never coordinates or a coordinate hash; replay products remain
  otherwise unchanged.
- Licensing/data/patent/FTO: no external data source, geocoder, map service,
  model, coefficient, or provider boundary is added.
- Security/privacy: exact coordinates stay on the local transport and are
  omitted from diagnostics; deletion removes persistent state and rotates the
  stream so retained live journal entries containing the coordinate disappear.
- Operational cost and staffing: one versioned JSON registry and the existing
  product store/session path avoid a second broker or service.
- Migration/compatibility: version 1 schemas, vectors, and strict readers remain
  executable; new commands and product kinds appear only in version 2.

## Options considered

### Option A — mutate protocol version 1 in place

Add commands and kinds to the Rust enums and the version-1 schema. This is
smallest in code, but an older strict reader would reject a message that still
claims to use its known version. It was rejected as an unlabelled compatibility
break.

### Option B — disguise sites as an existing product kind

Carry site state as `station_state`, `diagnostic_event`, or another existing
payload. This avoids a protocol version but makes a user-entered location look
like sensor or scientific state and permits consumers to draw unsupported
conclusions. It was rejected.

### Option C — add a second configuration stream

Create independent snapshot, delta, journal, and reconnect messages for private
configuration. This cleanly separates state but duplicates ordering and
recovery machinery, and it creates cross-stream coherence questions before any
need has been measured. It remains a possible successor if site mutation load
or access control later differs materially from the local product stream.

### Option D — advance the local protocol and publish typed site envelopes

Advance the current backend and console to protocol version 2. Add closed,
language-neutral site commands and distinct monitored-site and site-impact
product kinds. Keep the mutable registry as the configuration authority and use
the existing product stream as the coherent client projection. Retain strict
version-1 readers and canonical fixtures. Rotate the stream after deletion to
erase coordinate-bearing prior revisions from the live store and journal.

## Decision

Select option D for the bounded GIS-2 backend slice.

Protocol version 2 adds create, replace, delete, and focus-site commands. Create
allocates a stable opaque identity from a persisted monotonic counter. Replace
and delete carry the expected site revision and fail on stale input. Commands
remain bound to the client identity established by the local pipe handshake and
to the expected service instance and stream epoch.

The backend owns a finite registry. Each accepted site is projected as a
distinct monitored-site-state envelope. Each site also receives an explicit
site-impact-unavailable envelope until authoritative source, arrival, and
ground-motion inputs exist. The unavailable payload carries no invented source,
arrival, shaking, intensity, or decision value. Site configuration is not
inserted into the scientific input ledger.

The registry supports session-only and explicit local-file persistence. A file
mutation is written, synchronized, and atomically replaced before the in-memory
registry and product projection change. Exact coordinates, labels, source-
provider strings, and site identities are excluded from default diagnostics;
diagnostics may report only aggregate counts and policy categories.

Deleting a site removes it from the registry and persisted file, removes future
derived products, and starts a new stream epoch rebuilt from current non-deleted
state. The previous in-memory journal is dropped. This intentional privacy
discontinuity is delivered as a coherent resnapshot, not inferred as a product
deletion inside one scientific stream.

No OS-location permission, geocoder, network request, cloud account, new CRS,
or site-impact calculation enters this slice.

## Consequences

### Positive

- Wire incompatibility is labelled and testable instead of hidden in version 1.
- Reconnect and ordinary edits reuse the existing ordered product reducer.
- A user deletion erases the exact coordinate from persistent state and from
  the live daemon's catch-up history.
- Site state, stations, and site science remain distinct closed types.

### Negative

- The backend and console must upgrade together for protocol version 2; version
  1 connections are refused rather than silently downgraded.
- Site-state products carry exact coordinates over the authorized local pipe
  and in the bounded in-memory journal until deletion or eviction.
- Deletion deliberately invalidates the stream epoch and requires clients to
  replace their projection with a snapshot.

### Unknown/residual risk

- Filesystem ACL quality is platform deployment policy outside this slice; the
  file remains sensitive local configuration and must not be exported by
  diagnostics.
- A later multi-client or privilege-separated service may justify a dedicated
  configuration channel.
- Available site-impact contracts remain blocked on authoritative scientific
  inputs and registered validation; only explicit unavailability is published.

## Validation and rollback

- Registered benchmark/gate: GIS-2 engineering invariant suite at evidence
  class 6 (component/integration tests and analytical review).
- Success criterion: both version-1 and version-2 canonical vectors pass;
  bounds, stale revisions, atomic persistence failure, restart, reconnect,
  edit, deletion/stream rotation, uncertainty/source retention, and diagnostic
  omission pass; the complete local CI gate passes.
- Failure/rollback trigger: any exact coordinate in a default diagnostic,
  version-1 fixture regression, mutation published before durable persistence,
  deleted coordinate reachable after the deletion resnapshot, or UI-derived
  site science disables the new commands and products.
- Compatibility plan: retain `schemas/local-client/v1`, its conformance vectors,
  and strict Rust validation. Version-2 messages use new protocol, message, and
  envelope schema identities. Immutable evidence and version-1 fixtures are
  never rewritten.

## Provenance

- `planning/15-live-scientific-backend-console-integration-plan.md` §§6.3,
  8 GIS-2, 9, and 10
- `planning/16-gis-mapping-location-awareness-integration-plan.md` §§4, 9,
  12 GIS-2, 13, 14, and 17
- `policies/THREAT_AND_PRIVACY_MODEL.md`
- ADR-0042 stream-discontinuity semantics
- ADR-0043 local framed transport and handshake identity boundary
- `schemas/local-client/v1/protocol.schema.json` and
  `schemas/local-client/v1/conformance-vectors.json`
- Public implementation `2355f13e809477014d35cdb3b17bbade0cf7cce1`,
  merged by PR #79 as `e654c6371c81330b903b1de18a6525e35647b5de`
- `evidence/reports/2026-08-24-gis2-site-registry-and-protocol.{md,json}`
