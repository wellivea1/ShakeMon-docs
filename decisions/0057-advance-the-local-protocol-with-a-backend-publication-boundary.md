# ADR-0057 — Advance the local protocol with a backend publication boundary

- Status: accepted
- Date: 2026-08-26
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3 bounded engineering; SC-RA-07,
  SC-SP-01, planning 02 section 3, B0/U0/H1, ADR-0042, ADR-0043,
  ADR-0046, ADR-0054; R5, R8, R12, R15
- Supersedes: none; extends ADR-0054's explicitly unavailable publication
  state

## Context

ADR-0054 and exact public commit
`d709c264d928fcdc5d1498ca705c78512c19f12d` separate station-product
observation, preprocessing, adapter, and completion boundaries. They also add
the client-local `eew.local-client.message-transit-timing/1` record. That
record correctly preserves the local protocol message's deterministic replay
`generated_utc` value and the console's host validation UTC while reporting
backend publication and one-way delivery as unavailable.

The authoritative backend currently owns the product store, bounded revision
journal, snapshots, deltas, and the platform-local framed session. A snapshot
or delta can carry a current detection or phase pick, but no backend host-clock
reading identifies when that exact state message entered its writer. The
message's `generated_utc` is the replay origin in the existing demo/archive
implementation. A product envelope's `created_utc` is a scientific producer
boundary. Neither is a backend publication observation.

Planning document 02 requires monotonic clocks for durations inside one host
and requires a UTC boundary to state the host offset, uncertainty, and
synchronization source. The current daemon has a host UTC clock and a process-
monotonic clock, but it has no monitor that establishes UTC offset,
uncertainty, or a relation to the console's clock. Recording an observed host
UTC instant is useful; subtracting it from console UTC is not yet a defensible
one-way measurement.

The boundary also cannot honestly be defined after a frame write and embedded
inside that same frame. A post-write observation would require a separate
acknowledgement or trailer and would still not establish when the client
validated or presented the message. The next bounded slice therefore needs a
causal, pre-write backend boundary whose limitations are part of its type.

This local boundary is not planning document 02's external `t_pub`: no signed
external distribution gateway exists. It cannot satisfy external publication,
delivery, visual, audio, warning-time, or prospective gates.

## Decision drivers

- Scientific effect: retain product creation/effective time and replay time
  unchanged; add no detector, picker, source, shaking, or policy meaning.
- Critical-path latency: sample one coherent in-process clock reading and add
  bounded scalar metadata without a broker, acknowledgement round trip, or
  wall-clock subtraction.
- Reliability/failure containment: preflight the state-message draft, refuse a
  failed or backwards publication clock before writing any frame byte, and let
  reconnect/resnapshot recover state already committed by the backend.
- Determinism/replay: keep runtime publication observations out of canonical
  scientific product content and preserve deterministic replay clocks and
  hashes; use injected clocks for exact writer tests.
- Licensing/data/patent/FTO: use project-authored protocol types and synthetic
  fixtures; no provider, standard artifact, model, coefficient, or patent
  boundary changes.
- Security/privacy: add no payload, location, waveform, credential, path, or
  external endpoint; retain the existing local-pipe access boundary.
- Operational cost and staffing: extend the modular monolith's current writer
  and console reducer rather than add telemetry infrastructure or a service.
- Migration/compatibility: require protocol version 3 for the new field while
  retaining strict executable readers and canonical fixtures for versions 1
  and 2.

## Options considered

### Option A — Reinterpret `generated_utc` or product `created_utc`

Treat replay generation or scientific product creation as backend publication
and subtract it from the console's host validation clock.

Rejected. These values name different causal boundaries and may use replay or
producer clock domains. Reinterpretation would fabricate publication and
delivery latency while leaving the wire schema identity unchanged.

### Option B — Add publication to every product envelope

Stamp a product when it enters the store and retain that value in snapshots,
catch-up deltas, and rebuilt replay streams.

Rejected for this boundary. One immutable scientific revision can be projected
through multiple snapshots, catch-up messages, reconnects, and stream epochs.
A product field would ambiguously mix original scientific creation, store
admission, and a particular client-facing message publication. It would also
make a runtime transport observation part of canonical product content.

### Option C — Version and stamp the local state-message writer boundary

Advance the local protocol to version 3. Require each version-3 snapshot and
delta to carry one typed backend publication record sampled after the exact
message draft otherwise preflights and immediately before the bounded frame
writer admits it. Keep the host UTC quality explicitly unmonitored and retain
one-way delivery as unavailable.

Selected. This is the last backend boundary that can be causally embedded in
the same message. It identifies one exact publication attempt without claiming
that the frame completed, crossed a process boundary, validated, rendered, or
played audio.

### Option D — Post-write timestamp plus acknowledgement

Send a second record after the state frame and require a client
acknowledgement, then use those values as delivery.

Deferred. This adds ordering, loss, retry, and coherence state, still needs
disciplined endpoint clocks for one-way delivery, and does not measure device
presentation. It is justified only with a later monitored-client and external-
distribution contract.

## Decision

### Protocol and compatibility

The current local protocol advances from version 2 to version 3. Version 3
changes no product payload or product-envelope schema. Its client/server hello,
command, command-result, and protocol-error schema identities advance with the
protocol while retaining their version-2 shapes. Snapshot and delta schema 3
add one required `backend_publication` field.

The Rust reader remains additive:

- protocol/schema version 1 accepts only the frozen version-1 shapes;
- protocol/schema version 2 accepts only the frozen version-2 shapes and site
  extensions;
- protocol/schema version 3 requires the publication field on snapshots and
  deltas;
- a version-1 or version-2 message carrying the new field is refused rather
  than treated as a silent extension; and
- a version-3 state message missing it is refused.

Current backend and console sessions negotiate only version 3. Older readers,
schemas, and vectors remain executable; current peers do not silently
downgrade.

### Exact boundary

`eew.local-client.backend-publication/1` records:

- the fixed boundary kind `local_state_message_writer_admission`;
- backend host UTC at that boundary;
- process-monotonic nanoseconds from the backend clock origin; and
- typed UTC-clock evidence containing quality plus optional estimated offset,
  uncertainty, and synchronization-source identity.

For the current daemon, UTC-clock quality is `host_unqualified`, and estimated
offset, uncertainty, and synchronization source are absent. A future
`disciplined` state is valid only when all three are present. Replay-exact time
is invalid at this boundary. Process-monotonic readings are comparable only
among messages from the same service instance; they are never compared with a
product's replay/producer monotonic timeline or with a client `Instant`.

The session performs these operations in order:

1. clone and preflight the exact snapshot/delta draft except for its required
   publication field;
2. obtain one coherent backend UTC/process-monotonic reading;
3. reject a process-monotonic reading behind the last publication admitted by
   that service instance;
4. attach and fully validate the version-3 publication record; and
5. enter the existing size- and time-bounded frame encoder/writer.

The boundary has occurred if step 4 succeeds even when a later frame write
fails or times out. That failure is not counted as delivery. A clock failure or
backstep produces no state-message bytes. Products already committed in the
authoritative store remain recoverable through a new coherent snapshot.

Runtime clock observations do not enter product envelopes, the semantic
journal, scientific payload hashes, replay generation, or canonical scientific
decisions.

### Client transit state

After a version-3 snapshot or delta validates, the console copies its backend
UTC publication evidence into `MessageTransitTiming` and separately records
client host validation UTC. With the current unmonitored endpoints:

```text
backend_publication_utc = observed / host_unqualified / no uncertainty
client_validated_utc    = observed / host_unqualified / no uncertainty
one_way_delivery        = unavailable / unmonitored_clock_relation
```

The console must not subtract the two UTC values, infer delivery from ordering,
turn client-local staleness `Instant` into cross-process latency, or display a
latency number. A future measured one-way value still requires disciplined
endpoint clocks, offset and uncertainty evidence, exact duration agreement,
and the applicable captured, modeled, or prospective evidence class.

External signed publication, external delivery, UI frame presentation, audio,
and protective action remain outside this decision.

### Claim and scope boundary

This is an SC-RA-07 engineering invariant at evidence classes 5 and 6. It
changes no scientific output, threshold, coefficient, candidate selection,
Gate-A/C1 verdict, warning capability, operational qualification, or latency-
performance claim. SC-RA-07 remains `partial` after this slice because clock
discipline, cross-process delivery, external publication, and device
presentation are still absent.

## Consequences

### Positive

- Current station-product snapshots and deltas gain one real backend boundary
  without conflating replay, scientific, client, or device clocks.
- The boundary is tied to an exact message identity and publication attempt,
  including snapshots, catch-up deltas, reconnects, and replay rebuilds.
- Monotonic backsteps and clock failures fail explicitly before frame output.
- Canonical product content and deterministic scientific replay remain free of
  runtime wall-clock observations.
- The client can explain that publication was observed while delivery remains
  unavailable, rather than treating either as zero.

### Negative

- Advancing the protocol requires a third canonical schema/vector set and
  coordinated current backend/console deployment.
- Snapshot/delta drafts are not wire-valid until the session writer attaches
  the boundary, so the write API and tests must make that state transition
  explicit.
- One clock read, validation, and several bounded scalar fields are added per
  state message.
- No latency number results from the work.

### Unknown/residual risk

- Host UTC may step or be wrong; current evidence says so rather than estimating
  an offset it does not monitor.
- Writer admission is earlier than completed framing and client validation. A
  later contract may need separate completed-write, receipt, validation,
  render, and audio observations.
- A future multi-client or external gateway may need per-session publication
  identities and a different trust boundary.
- Full protected latency decomposition remains impossible while C1 is failed
  and downstream scientific/policy stages and prospective operation are absent.

## Validation and rollback

- Registered benchmark/gate: SC-RA-07 engineering invariant; evidence class 5
  registered synthetic/fault injection and class 6 component/integration
  evidence only.
- Success criterion: canonical version-1/2/3 schema and reducer vectors pass;
  version 3 requires a valid publication boundary while prior versions reject
  it; writer tests prove preflight-before-clock, coherent UTC/monotonic
  stamping, nondecreasing publication time, no bytes on clock failure/backstep,
  write-timeout recovery, and fresh snapshot publication after reconnect; an
  actual backend-produced station detection/pick crosses the framed session;
  the console retains observed unqualified publication and validation UTC but
  explicit unavailable one-way delivery; deterministic product/replay evidence
  is unchanged; the complete local quality gate passes.
- Failure/rollback trigger: any old-reader regression, unstamped version-3 state
  message on the wire, runtime timestamp in canonical product content, clock-
  domain subtraction, measured delivery without qualified evidence, silent
  clock failure, lost committed state after writer failure, or scientific
  output change disables version-3 negotiation.
- Compatibility plan: revert current negotiation/writing to version 2, retain
  all version-1/2/3 readers, schemas, vectors, and failed evidence, and correct
  under an additive version. Never rewrite stored products, journals, or prior
  protocol artifacts in place.

## Provenance

- `internal/planning/01-direction-and-architecture.md`, sections 6, 7, 8, 13,
  and 15
- `internal/planning/02-evaluation-goals.md`, section 3
- `internal/planning/12-live-wavefront-intensity-visualization-contract.md`
- `internal/planning/14-native-console-ui-design-specification.md`, sections
  6, 8, and 11
- `internal/planning/15-live-scientific-backend-console-integration-plan.md`,
  sections 4, 6, 7, 10, and 14
- ADR-0001 explicit UTC/process-monotonic clock types and injected clock
- ADR-0028 canonical replay clock separation
- ADR-0042 canonical schema/wire enforcement and stream epochs
- ADR-0043 bounded platform-local framed transport
- ADR-0046 protocol-version compatibility and private stream rotation
- ADR-0054 station timing and explicit downstream unavailability
- Public `eew-core::Clock`, `eew-protocol::MessageTransitTiming`, and current
  backend session implementation

No provider data, external implementation code, model, coefficient, protected
outcome, monitored clock result, or latency measurement is used by this
decision.
