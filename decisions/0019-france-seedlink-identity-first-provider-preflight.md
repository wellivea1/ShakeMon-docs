# ADR-0019 - France SeedLink identity-first provider preflight

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; R1, R2,
  R6, R7, R12, R15, R16; SEC-001; plaintext provider identity
- Supersedes: `STATUS.md`'s combined identification/station-list next action;
  ADR-0002's audit-only provider boundary remains in force

## Context

France documentation clarification v2 completed one exact official-page GET at
clean registration commit `eb5943a7ee0356d4f1849716874b3c23904f1038`.
Strict machine result SHA-256
`c4047ff86d459db467e651a7f0c4d4a71c0c8fd1c6e1cc375cd7f07c5c234985`
records `rtserve.resif.fr:18000`, standard `slinktool -I`, `-L`, and `-Q`
examples, eleven permanent network codes, and a temporary-campaign exclusion.
It contacted no provider endpoint, retained no page, and leaves every
qualification field false. Exact result commit
`5cc9e09447cbcd663704361ad618301dbf92dc61` and evidence checkpoint
`d636ed9a08e331e6540d32cb2edd252a631655f2` pass the full local gate with
156/156 tests.

The page does not state a numeric SeedLink protocol version, explicit public
label, authentication policy, or connection maximum. The repository's current
INFO parser implements only SeedLink 4 JSON framing. Sending an INFO command
before knowing the endpoint's protocol could turn a metadata-only audit into a
client-compatibility experiment with unregistered legacy framing. The smallest
safe provider observation is therefore the same identity operation published
as `slinktool -I`: one `HELLO` command, two bounded response lines, then close.

This is not a cybersecurity block. It is a protocol-evidence boundary. The
maintainer authorizes controlled metadata comparison, but that authorization
is not legal advice, provider permission, capture authority, or permission to
retain waveform bytes.

## Decision drivers

- Scientific effect: learn only the endpoint's current server/protocol identity
  before selecting an inventory parser; do not observe or process waveforms.
- Critical-path latency: remain an opt-in synchronous `xtask` audit outside the
  daemon, Tokio, capture path, and future scientific critical path.
- Reliability/failure containment: one exact host/port, DNS query, first-address
  attempt, TCP connection, `HELLO`, two bounded lines, and no retry/fallback.
- Determinism/replay: injected clock/resolver/connector fixtures must prove exact
  bytes, framing, phase order, failure evidence, and create-new behavior.
- Licensing/data/patent/FTO: retain only bounded server identity metadata and
  hashes; establish no raw-data retention or redistribution right.
- Security/privacy: plaintext cannot authenticate the server; persist no IP
  address, partial response, credential, cookie, certificate, or proxy state.
- Operational cost and staffing: add one narrow identity caller and parser, not
  a production SeedLink client, generic protocol stack, or service.
- Migration/compatibility: preserve EarthScope schemas/results and every
  consumed registration unchanged; use distinct France version-1 identifiers.

## Options considered

### Send identification and station-list commands in one observation

This would reduce round trips if the endpoint matched the existing SeedLink 4
JSON parser. The official page does not state that version, however, and legacy
SeedLink INFO framing would require a different bounded parser and stop rules.
Combining both would make protocol selection depend on live bytes observed
inside the same authority. Rejected.

### Assume legacy SeedLink from the page's client examples

The page mentions SeisComP3-era and IRIS clients but does not state the server
protocol version. Inferring the wire contract from client names would violate
the registered evidence boundary. Rejected.

### Use an external `slinktool -I` process

This follows the page literally, but installed binary identity, argument
encoding, output grammar, resolver behavior, first-address selection, and
cross-platform availability would become additional evidence dependencies. The
repository already has bounded Rust TCP and line-parser seams. Rejected.

### Query the linked FDSN station service instead

That may later establish channel metadata, but it does not prove the documented
SeedLink endpoint's current identity or access behavior. It is a different
provider endpoint requiring its own decision and registration. Deferred.

### Observe only the version-independent SeedLink greeting

Send exactly `HELLO\r\n`, read exactly two CRLF-terminated printable ASCII
identity lines, classify the advertised protocol token, and close. Use that
result to choose a separately implemented and registered station-list parser.
Selected.

## Decision

### Exact live boundary

Add an audit-only command:

```text
cargo xtask provider-audit france-seedlink-identity-v1 \
  --registration <exact-internal-registration> \
  --temporary-output <exact-target-directory>
```

Live mode is ineligible until a later registration hash and exact clean
implementation/evidence commits are compiled into the command. Before resolver
construction, require an exact registration path/hash/schema, active UTC
interval, clean committed worktree, immutable clarification result/hash,
create-new registered output path, one-attempt bounds, and all-false
qualification.

After preflight, reserve the exact `target/` directory before network work. The
reservation consumes or makes uncertain the one authority even if the process
or storage fails. Never reuse or replace an incomplete directory.

The registered transport may perform exactly:

1. one platform DNS query for `rtserve.resif.fr:18000`;
2. resolver-order de-duplication and one connection to only the first address;
3. selected-address/connected-peer equality validation in memory, retaining no
   address value;
4. one plaintext write of the seven bytes `HELLO\r\n`;
5. two CRLF-terminated response-line reads, each at most 1,024 bytes including
   terminator; and
6. immediate connection close.

Use a 10-second DNS/connect/read/write operation bound and a 20-second total
monotonic deadline. Send no `SLPROTO`, `USERAGENT`, `INFO`, `STATION`, `SELECT`,
`DATA`, `FETCH`, `TIME`, `END`, `ENDFETCH`, heartbeat, credential,
authentication, proxy, fallback, alternate address, retry, or follow-up
request.

### Greeting parser and evidence

The first line must be non-empty printable ASCII and begin with the exact token
`SeedLink v`, followed by a bounded decimal major/minor version token. The
second organization/description line must be non-empty printable ASCII. Reject
embedded controls, bare LF, missing CRLF, invalid UTF-8/ASCII, oversized lines,
extra bytes read by the parser, unrecognized identity, or a changed command.

The temporary strict observation records:

- exact schema/protocol/source/registration identities;
- UTC start/end plus monotonic duration and serial phase bounds;
- resolver/address/connection counts and peer-match boolean without values;
- plaintext and unauthenticated transport labels;
- exact command byte count/hash;
- validated greeting lines, extracted major/minor version, combined response
  byte count/hash, and success classification; or a typed bounded failure with
  no partial provider text;
- zero counts for every forbidden command, retry, fallback, provider data
  packet, and waveform request;
- no raw provider response outside the validated identity fields; and
- all qualification fields false.

A fixture command uses only a project-authored loopback mock, injected clock,
resolver, connector, and exact response. Tests must cover supported versions,
line framing/size/control faults, unexpected identity, timeout, DNS/connect
failure, second-address non-use, peer mismatch, incomplete/create-new output,
dirty worktree, registration expiry/hash, strict reader, and historical
EarthScope behavior. The greeting parser enters the existing provider-audit
fuzz boundary.

### Result-dependent next decision

- If the endpoint advertises SeedLink 4, a later ADR may reuse the existing
  bounded `JI`/`JE` JSON parser for one exact metadata-only station-list query.
- If it advertises an older protocol, first preserve an official protocol
  specification and implement/fuzz its INFO framing offline; do not send an
  INFO command during the identity authority.
- If identity is absent, malformed, or transport fails, preserve the consumed
  negative result and do not retry.

No identity outcome selects France, qualifies the provider, authorizes capture,
establishes public access or rights, or supports latency/continuity claims.

### Intentionally deferred

This decision does not authorize the live identity request itself, station or
stream inventory, FDSN service access, waveform/data commands, raw capture,
recurring connections, TLS tunneling, WebSocket use, temporary campaigns,
GNSS, provider adapters, Iteration 0.5, scientific processing, alerting, or
public distribution.

## Consequences

### Positive

- Resolves protocol selection with the least provider interaction.
- Avoids adding an unreviewed legacy INFO parser or assuming SeedLink 4.
- Improves historical plaintext audit behavior with first-address-only,
  peer-match, phase, failure, create-new, and consumed-authority evidence.

### Negative

- Requires a separate registration and connection before station inventory.
- Plaintext identity is unauthenticated and can be altered by network
  intermediaries; it remains component-only evidence.
- A new narrow transport caller and greeting parser require tests and fuzzing.

### Unknown/residual risk

- DNS order and endpoint identity can vary by host or change after registration.
- The endpoint may not use the two-line greeting assumed by the documented
  client command.
- Public-access, provider terms, numeric limits, station inventory, and capture
  rights remain unresolved.

## Validation and rollback

- Registered gate: exact command/greeting fixtures, injected failures, strict
  temporary reader, stable provider-audit fuzz smoke, historical regression,
  and full clean `cargo xtask ci`.
- Success criterion: a clean implementation checkpoint proves one bounded
  greeting exchange and zero INFO/data behavior; only then may a separate
  expiring one-use registration become eligible.
- Failure/rollback trigger: hidden additional command, alternate address,
  retry, proxy, raw/partial response leakage, output replacement, unbounded
  line, historical result change, or production-crate coupling. Revert the new
  caller, preserve decision/failure evidence, and do not register it.
- Compatibility plan: retain every released audit/documentation reader and
  artifact unchanged; version the France identity protocol, registration,
  temporary observation, fixture, and final result independently.

## Provenance

- [`../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json`](../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json),
  SHA-256 `c4047ff86d459db467e651a7f0c4d4a71c0c8fd1c6e1cc375cd7f07c5c234985`
- [`../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.md`](../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.md)
- [`0002-iteration-0-provider-audit-boundary.md`](0002-iteration-0-provider-audit-boundary.md)
- [`0017-france-seedlink-documentation-first-preflight.md`](0017-france-seedlink-documentation-first-preflight.md)
- [`0018-shared-rust-https-documentation-successor.md`](0018-shared-rust-https-documentation-successor.md)
- [`../audits/provider-inventory-query-v1.md`](../audits/provider-inventory-query-v1.md)
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md)
- [`../planning/06-risks-and-open-questions.md`](../planning/06-risks-and-open-questions.md)
