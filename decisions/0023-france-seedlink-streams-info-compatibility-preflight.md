# ADR-0023 - France SeedLink `INFO STREAMS` compatibility preflight

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; E
  transport/parser/evidence invariants; R1, R2, R6, R7, R12, R15, R16;
  SEC-001
- Supersedes: none; follows ADR-0019 and composes ADRs 0020-0022 without
  changing the consumed identity authority

## Context

The consumed ADR-0019 identity observation saw the exact plaintext greeting
`SeedLink v3.1 (2020.075 RingServer)` and sent no INFO command. ADRs 0020-0022
then separately reviewed, implemented, fuzzed, and evidenced the exact legacy
outer frame, RingServer miniSEED 2 INFO record, and compact `STREAMS` XML
profiles. Those readers are offline and authorize no provider access.

Previously retained official Epos-France evidence publishes
`rtserve.resif.fr:18000` and credential-free `slinktool -I`, `-L`, and `-Q`
examples. The retained data policy describes network metadata as public, while
the retained terms require fair use and limit a user to five active real-time
stream connections. Exact `slinktool` `v4.5.0` source maps `-Q` to INFO level
`STREAMS`. Exact `libslink` `v2.7.1` source emits carriage-return-terminated
`HELLO` and `INFO` commands. Exact RingServer `v2020.075` source accepts CR with
one optional LF, accepts `INFO STREAMS` in its initial command state, and emits
the exact `SLINFO *`/`SLINFO  ` framing implemented by ADR-0020.

This evidence makes a one-connection, no-retry, no-retention metadata
compatibility implementation proportionate. It does not prove that the
deployed plaintext endpoint is authentic or unchanged, that the returned list
is complete or usable, that raw capture is permitted, or that France should be
selected.

## Decision drivers

- Scientific effect: count structurally valid stations and streams only; do
  not accept inventory, decode waveforms, select channels, or process seismic
  data.
- Critical-path latency: remain an audit-only `xtask` command outside all
  production crates, daemon paths, capture paths, and scientific executors.
- Reliability/failure containment: one address, one connection, exact bytes,
  serial deadlines, strict parser composition, no retry, and fail-closed
  create-new evidence.
- Determinism/replay: use injected clock/resolver/connector/storage seams and a
  project-authored full-response fixture; use no wall-clock sleep in tests.
- Licensing/data/patent/FTO: independently implement the wire contract; copy or
  link no external implementation; retain no provider payload; leave raw-data
  rights unresolved.
- Security/privacy: plaintext is explicitly unauthenticated; retain no address,
  greeting text, XML, source identity, producer time, sequence, or provider
  error content; acknowledge provider-side IP logging.
- Operational cost and staffing: extend the existing concrete audit boundary,
  not a generic SeedLink library, provider adapter, plugin framework, or live
  ingestion service.
- Migration/compatibility: preserve every consumed registration/result and all
  released parsers; version the new temporary/final schemas independently.

## Options considered

### Do nothing because the identity authority is consumed

The identity authority prohibited INFO and is permanently consumed, but it did
not prohibit a later separately decided and registered metadata action. Treating
one consumed request as a project-wide stop would discard the completed parser
chain and contradict the registered result-dependent next action. Rejected.

### Reuse or retry the identity authority

Reusing its output path, registration, command budget, or exact authority would
violate immutable one-use evidence. Rejected. The future exchange must have a
new identifier, output, hashes, validity window, and consumed-attempt state.

### Send `INFO STREAMS` directly without an in-session identity gate

Exact RingServer source accepts INFO in the initial state, so this is the
smallest command count. It would, however, feed unauthenticated external bytes
to a producer-specific parser without checking that the same connection still
matches the one observed producer identity. Rejected.

### Negotiate capabilities or protocol version before INFO

`CAPABILITIES`, `SLPROTO`, and `USERAGENT` add commands and compatibility state
not required by the exact legacy sources. Rejected to minimize interaction and
avoid speculative negotiation.

### Invoke external `slinktool` or `libslink`

That would add a subprocess or C/FFI boundary, platform installation variance,
broader protocol behavior, and retention/error-output ambiguity. Rejected.

### Retain the stream list for later inventory analysis

Durable source identities, times, sequences, XML, or raw frames would expand
rights, privacy, provenance, and scientific scope. Rejected. This observation
may retain only hashes, counts, classifications, and bounded operational
evidence.

### Implement one exact same-session HELLO/INFO exchange

Use a new one-use authority, require the exact previously observed greeting
before INFO, compose the three strict offline readers, discard all provider
content immediately, and retain only an auditable minimal result. Selected.

## Decision

### Implementation and command boundary

Add only one audit command and one synthetic fixture command under the existing
`xtask` provider-audit boundary. The intended live command is:

```text
cargo xtask provider-audit france-seedlink-streams-info-v1 \
  --registration <exact-internal-registration> \
  --temporary-output <exact-target-directory>
```

The implementation must compile with empty registration/checkpoint constants
and fail before resolver or output construction until a later commit binds an
exact registration. This ADR authorizes implementation and its offline tests;
it does not authorize or register a live request.

Before any future network work, require an exact path/hash/schema registration,
active UTC interval, clean committed worktree, bound decision/source-review/
implementation/evidence commits and hashes, immutable predecessor result,
create-new target path below `target/`, one-use bounds, and all-false
qualification fields. Reserve the exact directory before DNS. Once reserved,
any transport, parse, process, storage, or finalization failure consumes or
makes uncertain that distinct authority. Never reuse or replace the directory.

### Exact serial wire profile

The future registered implementation may perform only:

1. one platform DNS query for `rtserve.resif.fr:18000`;
2. resolver-order de-duplication of at most 64 addresses;
3. one connection attempt to only the first address, followed by in-memory peer
   equality validation with no retained address value;
4. one exact six-byte `HELLO\r` write;
5. two bounded CRLF response-line reads totaling exactly 171 bytes, strict
   greeting validation, and required SHA-256
   `db7090c1c60e527183c7fa06ef21954596b61c46b7a56a7157c8232d5ad7bf53`;
6. only after that exact match, one exact thirteen-byte `INFO STREAMS\r` write;
7. one through 512 exact 520-byte INFO frame reads until the exact final marker;
8. ADR-0020 outer-frame, ADR-0021 inner-record, and ADR-0022 XML parsing; and
9. immediate socket drop after the final frame.

The exact command hashes are:

| Command | Hex | Bytes | SHA-256 |
|---|---|---:|---|
| `HELLO\r` | `48454c4c4f0d` | 6 | `696bec79555cd7b260d44057b7a36f23a22f4601a497e0f878b19eef707f6a7f` |
| `INFO STREAMS\r` | `494e464f2053545245414d530d` | 13 | `7e869b32caa827ec98c350508b11b4faf7028822959af4b2c38ecb7788ca4e4f` |

Each DNS/connect/read/write operation has a ten-second monotonic bound and the
complete exchange has a thirty-second monotonic bound. Every operation uses the
smaller remaining bound. Response limits are 512 frames, 266,240 wire bytes,
and 233,472 extracted XML bytes. Arithmetic and allocation are checked and
fallible. The connection remains plaintext and unauthenticated.

Do not send `CAPABILITIES`, `SLPROTO`, `USERAGENT`, `STATION`, `SELECT`, `DATA`,
`FETCH`, `TIME`, `END`, `ENDFETCH`, `BYE`, heartbeat, credential, authentication,
proxy, fallback, alternate-address, retry, or follow-up operations. Do not
connect to the documented HTTP/WebSocket interface. Do not read after the exact
final INFO frame merely to seek trailing bytes; drop the connection instead.

An absent, malformed, changed, incomplete, oversized, error-channel, or parser-
incompatible response is a typed failure. A greeting mismatch stops before the
INFO write. No failure permits retry or another resolver address.

### Output and retention schema

Version the strict temporary schema as
`eew.france-seedlink-streams-info-attempt/1` and the promoted machine result as
`eew.france-seedlink-streams-info-observation/1`. Both deny unknown fields and
validate internal counts, hashes, phases, registration binding, forbidden-
operation zeros, and all-false claims on read-back.

The executor must never write raw greeting bytes or text, INFO frames, miniSEED
records, XML, station/source identifiers, producer timestamps, producer
sequences, addresses, certificates, credentials, or partial provider error
content. Provider bytes live only in bounded memory and are dropped before
success is reported.

The durable success record may contain only:

- exact schema, protocol, parser-profile, source, decision, registration, and
  implementation/evidence identities;
- local UTC start/end plus monotonic serial phase bounds and total duration;
- bounded DNS/address/connection/read/write/frame/byte counts and booleans;
- exact command/response/XML hashes and byte counts;
- exact-greeting-match, final-frame, parser-success, no-retention, and cleanup
  booleans;
- station and stream element counts explicitly labeled unqualified structural
  counts; and
- zero forbidden-operation counts and all qualification fields false.

Failure records retain only schema/registration identity, local phase/count
evidence, a typed category/stage, and bounded generic detail selected by project
code. They retain no partial provider content. A successful local doctor,
fixture, parser, or compatibility result must not imply public access,
inventory acceptance/completeness, capture permission, provider qualification,
region selection, scientific readiness, warning capability, or operational
qualification.

### Storage and platform behavior

Use create-new `attempt.json.partial`, flush and synchronize it, rename within
the reserved directory, and strictly read back the single final regular
non-symlink `attempt.json`. An incomplete file, extra entry, unsupported schema,
changed hash, inconsistent count, or finalization error fails and leaves the
directory non-reusable.

Same-directory rename is atomic only where the local platform/filesystem honors
that contract. It is not a cross-filesystem transaction, cannot make remote or
network filesystem semantics equivalent, and does not guarantee survival of
power loss because Rust provides no portable directory `fsync`. Windows may
deny rename when another process holds a conflicting handle.

### Validation before a separate registration

The implementation gate must include:

- a complete project-authored response fixture using injected clock, resolver,
  connector, stream, and storage seams with no network or sleep;
- repeated canonical byte-identical result validation;
- exact command-byte and first-address/peer-match tests;
- partial reads/writes, channel/stream closure, DNS/connect/read/write/total
  timeout, response truncation/overbound, greeting mismatch, every composed
  parser error, error-channel response, and allocation failure tests;
- create-new, incomplete, corrupt, unknown-schema, storage failure, dirty-
  worktree, expired/tampered registration, and live-disabled tests;
- stable provider-audit fuzz smoke and an implementation-appropriate sanitizer
  campaign through the shared parser entry point; and
- a clean committed `cargo xtask ci` checkpoint plus machine and human evidence.

Only after those gates pass may a separate expiring one-use registration be
drafted. The registration must freeze the exact source-review, ADR,
implementation, implementation-evidence, parser-evidence, predecessor-result,
and registration-integration hashes and commits. A later registration commit
authorizes at most the exact one attempt within its UTC window; neither this ADR
nor its implementation commit does so.

### Intentionally deferred

This decision does not implement or authorize accepted inventory, provider
selection, persistent ingestion, waveform commands/decoding/capture, selectors,
time windows, recurring connections, TLS tunnels, WebSockets, temporary
campaigns, GNSS, latency/continuity measurement, production provider adapters,
Iteration 0.5 activation, scientific processing, alerts, or user interfaces.

## Consequences

### Positive

- Connects the exact published metadata action to exact source behavior and the
  already-evidenced strict parser chain.
- Uses one connection and no retry, below the retained fair-use connection
  limit.
- Prevents provider content, identifiers, times, sequences, and addresses from
  becoming durable audit artifacts.
- Preserves immutable one-use history while allowing a separately registered
  compatibility question.

### Negative

- Repeating HELLO inside the new connection adds six request bytes and two
  response lines, though it prevents feeding producer-specific parsing from an
  unrecognized same-session identity.
- Plaintext cannot authenticate endpoint identity or integrity.
- Strict exact-greeting matching will consume the future authority without INFO
  if harmless organization or capability text changes.
- Structural counts alone are deliberately insufficient for inventory or
  regional analysis.

### Unknown/residual risk

- The deployed server may differ from the exact public tag despite the prior
  matching greeting.
- DNS order, server deployment, response size, and endpoint behavior may change
  before a future registration executes.
- Provider-side IP logging is outside repository control.
- Public network metadata language does not establish raw waveform retention,
  capture, or redistribution rights.
- Hosted cross-platform and remote sanitizer evidence remain unobserved.

## Validation and rollback

- Registered gate: the implementation-only gate above; a later separate
  registration-integration gate is required before any live action.
- Success criterion: a clean offline implementation proves exact serial bytes,
  bounds, no-retention evidence, parser composition, all failure stops, and
  live-disabled behavior without provider access.
- Failure/rollback trigger: any hidden command, retry, alternate address,
  provider-content persistence/logging, unbounded read/allocation, parser
  bypass, timestamp/identity retention, production-crate coupling, historical
  result mutation, warning, sanitizer defect, or gate failure. Revert the
  implementation while preserving this ADR and negative evidence; do not
  register it.
- Compatibility plan: retain the consumed identity authority and every released
  parser/result unchanged. Add the new caller and schemas independently. A
  changed producer, command, limit, retention field, or output claim requires a
  new ADR/schema/registration rather than mutation.

## Provenance

- [`../evidence/reports/2026-08-13-france-seedlink-streams-info-source-review.md`](../evidence/reports/2026-08-13-france-seedlink-streams-info-source-review.md)
  and adjacent machine record
- [`../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json`](../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json),
  SHA-256 `c4047ff86d459db467e651a7f0c4d4a71c0c8fd1c6e1cc375cd7f07c5c234985`
- [`../evidence/reports/2026-08-13-provider-candidate-document-screen-v2.json`](../evidence/reports/2026-08-13-provider-candidate-document-screen-v2.json),
  SHA-256 `ef37818e0489f26cc967f1e42a6fb3b0734b14bf272832adddffd9cf337e5eb9`
- [`../evidence/reports/2026-08-13-france-seedlink-identity-v1.json`](../evidence/reports/2026-08-13-france-seedlink-identity-v1.json),
  SHA-256 `8ad524a3cbbbb7891ef8ef3fcf3b34c9aefdd8cd1c3566af00feb7670e4c0427`
- [`0019-france-seedlink-identity-first-provider-preflight.md`](0019-france-seedlink-identity-first-provider-preflight.md)
- [`0020-strict-seedlink3-info-outer-framing.md`](0020-strict-seedlink3-info-outer-framing.md)
- [`0021-ringserver-v2020-075-miniseed2-info-profile.md`](0021-ringserver-v2020-075-miniseed2-info-profile.md)
- [`0022-ringserver-v2020-075-streams-xml-profile.md`](0022-ringserver-v2020-075-streams-xml-profile.md)
- EarthScope `libslink` `v2.7.1`, commit `75f3eae9...`, Apache-2.0
- EarthScope `ringserver` `v2020.075`, commit `5739caf9...`, Apache-2.0
- EarthScope `slinktool` `v4.5.0`, commit `735eeca2...`,
  LGPL-3.0-only; used only as reviewed source, never copied or linked
