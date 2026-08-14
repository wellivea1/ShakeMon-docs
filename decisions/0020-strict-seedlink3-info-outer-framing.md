# ADR-0020 - Strict SeedLink 3 INFO outer-framing profile

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; E
  parser invariants; R1, R6, R7, R12, R16; SEC-001
- Supersedes: ADR-0019's literal instruction to preserve an official SeedLink
  3 specification before implementation; no such formal specification exists

## Context

ADR-0019 required an official SeedLink 3 protocol specification before any
legacy INFO implementation. The consumed identity-only observation subsequently
reported SeedLink 3.1. A source review found that the FDSN SeedLink 4 document
states explicitly that earlier version numbers refer to implementations and
that no formal specification exists for earlier SeedLink versions. The literal
prerequisite therefore cannot be met.

The same FDSN repository records that INFO entered the historical protocol
before version 3 and that version 4 replaced XML INFO with JSON and introduced
a new packet header and variable-length packets. Tagged EarthScope `libslink`
2.7.1 and 4.3.0 sources independently agree on the legacy facts needed now:
an eight-byte header, a six-byte `SLINFO` signature, `*` in the final header byte
for continuation, and a miniSEED 2 INFO record. The 4.3.0 tests construct the
header as `SLINFO *` for continuation and `SLINFO  ` for termination. The older
library defines 512 bytes as the default record size; current SeisComP server
documentation describes the same default fixed framing while warning that a
server can be rebuilt for a different size.

This evidence is implementation history, not a normative SeedLink 3 standard.
It is sufficient for a deliberately narrow offline framing profile, but not for
a provider command, an XML inventory parser, or a compatibility claim about the
observed server.

## Decision drivers

- Scientific effect: parse no waveform sample, station inventory, miniSEED
  field, or XML; preserve the scientific boundary at opaque record bytes.
- Critical-path latency: remain an offline audit parser in `xtask`, outside the
  daemon, capture path, Tokio executor, and future scientific critical path.
- Reliability/failure containment: exact lengths, signatures, marker grammar,
  record count, response completion, and trailing-data rules must fail closed.
- Determinism/replay: pure borrowed-slice parsing, explicit state transitions,
  property tests, reviewed fuzz seeds, and no wall-clock or network dependency.
- Licensing/data/patent/FTO: import no `libslink` code or library; preserve only
  source identity, hashes, licenses, and independently expressed wire facts.
- Security/privacy: bound hostile input before allocation and never log or
  retain opaque record contents.
- Operational cost and staffing: add one version-specific parser, not an FFI
  crate, generic protocol framework, or complete SeedLink client.
- Migration/compatibility: leave the released SeedLink 4 reader and all prior
  audit schemas/results unchanged; later profiles require a new ADR and tests.

## Options considered

### Treat SeedLink 4 as a normative description of version 3

Version 4 deliberately changes the packet header, payload length, INFO encoding,
and command grammar. Applying its normative requirements backwards would
misparse the observed 3.1 protocol. Rejected.

### Depend on or bind to `libslink`

This would provide a mature implementation but would add C/FFI, unsafe-code,
build, dependency, and compatibility boundaries far beyond an offline outer
frame reader. It would also obscure which permissive legacy behavior this
project accepts. Rejected for this milestone.

### Implement a complete legacy SeedLink client

Connection negotiation, INFO commands, miniSEED decoding, XML assembly,
selectors, data transfer, retries, and provider behavior are separate decisions
with different evidence and rights implications. Rejected as speculative and
out of scope.

### Accept any non-`*` byte as a terminating marker

Both reviewed `libslink` implementations use this permissive behavior, but the
4.3.0 test fixture uses an ASCII space and identifies byte 6 as a filler space.
Accepting arbitrary bytes would turn malformed or future extension values into
silent success. Rejected in favor of the exact observed de facto forms.

### Parse the strict default outer framing only

Require an exact eight-byte `SLINFO` header, exact space filler, `*` continued or
space final marker, and one opaque 512-byte record. Validate a complete response
as one through 512 frames with exactly one final marker in last position. Do not
decode miniSEED or XML. Selected.

## Decision

Add an offline-only SeedLink 3 INFO outer-framing parser to the existing
provider-audit parser boundary. The accepted profile is:

| Property | Required value |
|---|---|
| Header length | 8 bytes |
| Signature | exact ASCII `SLINFO` in bytes 0-5 |
| Filler | exact ASCII space in byte 6 |
| Continued marker | exact ASCII `*` in byte 7 |
| Final marker | exact ASCII space in byte 7 |
| Opaque record length | exactly 512 bytes |
| Wire-frame length | exactly 520 bytes |
| Response frames | 1-512 inclusive |
| Opaque-record-byte maximum | 262,144 bytes |
| Wire-byte maximum | 266,240 bytes |
| Completion | exactly one final marker, on the last frame |

The frame parser returns a borrowed reference to the exact 512 record bytes and
never copies, normalizes, decodes, logs, or persists them. A bounded sequence
state machine and a whole-slice validator must reject:

- empty input;
- a short, long, or non-integral frame;
- any signature, filler, or marker outside the table;
- more than 512 frames;
- missing termination;
- a frame after termination; and
- arithmetic overflow while accounting bytes.

The existing 262,144-byte SeedLink 4 INFO payload cap supplies the record-byte
ceiling so both version-specific readers have one explicit repository-level
resource bound. This does not assert that the encodings have equivalent
semantics.

The initial reader supports only the documented/default 512-byte legacy record
profile. A different record length is an explicit unsupported profile, not an
input to guess from unaudited bytes. Supporting another size requires source or
fixture evidence, miniSEED framing review, a new versioned decision, bounds, and
compatibility tests.

This ADR authorizes no INFO command, provider endpoint access, station/stream
inventory, XML extraction, miniSEED parsing, waveform access, capture, retry,
or registration. It makes no provider-compatibility, public-access, rights,
latency, continuity, scientific, warning, or operational qualification claim.

## Consequences

### Positive

- Converts a missing-formal-specification blocker into an explicit, auditable
  de facto compatibility profile without hiding the discrepancy.
- Establishes a small fail-closed boundary that can be unit-, property-, and
  fuzz-tested entirely offline.
- Preserves exact opaque bytes while preventing accidental scientific parsing.
- Adds no dependency, unsafe code, FFI, async coupling, or production path.

### Negative

- The strict reader rejects permissive legacy variants that `libslink` may
  accept, including non-space termination markers and non-512 record sizes.
- Outer framing alone cannot produce station inventory or establish that an
  INFO response contains valid miniSEED log records or XML.
- Fixed-size whole-slice validation is not yet a network transport reader.

### Unknown/residual risk

- RingServer 2020.075 may emit a variant not covered by the reviewed sources.
- Plaintext SeedLink remains unauthenticated even if a later command is
  registered.
- Implementation sources describe behavior but do not create a normative
  compatibility guarantee across all SeedLink 3 servers.
- Provider terms, retention/redistribution rights, connection limits, and
  public access behavior remain unresolved.

## Validation and rollback

- Registered gate: exact unit and property tests for byte preservation, all
  malformed framing classes, sequence completion, maximum bounds, and panic-free
  arbitrary input; provider-audit stable fuzz smoke; full clean
  `cargo xtask ci`.
- Success criterion: the pure offline parser accepts only the profile table,
  preserves every opaque record byte exactly, exercises reviewed seeds through
  the production entry point, and changes no prior result or network behavior.
- Failure/rollback trigger: an unbounded allocation, implicit marker alias,
  payload copy/log, miniSEED/XML interpretation, provider contact, dependency,
  production-crate coupling, historical regression, or warning/gate failure.
  Revert the parser implementation while retaining this decision and negative
  evidence.
- Compatibility plan: keep SeedLink 3 outer framing separate from the SeedLink
  4 packet/JSON reader. Preserve released readers and artifacts. Introduce any
  later legacy record-length, miniSEED, XML, or live-reader profile additively
  with an ADR and versioned evidence.

## Provenance

- [`../evidence/reports/2026-08-13-seedlink3-framing-source-review.md`](../evidence/reports/2026-08-13-seedlink3-framing-source-review.md)
  and adjacent machine record
- FDSN `SeedLink` repository tag `v4.0-d0`, commit
  `b81f22cafa759398e8a0c03eb4deb40f3751990c`, CC0-1.0
- EarthScope `libslink` tag `v2.7.1`, commit
  `75f3eae9c4da80b4c4128d137006e11bdfe82f83`, Apache-2.0
- EarthScope `libslink` tag `v4.3.0`, commit
  `ffd13678b250e062ba1e6f8fbd3b5c8dec16ffc5`, Apache-2.0
- [SeisComP 4.9.3 SeedLink documentation](https://docs.gempa.de/seiscomp/4.9.3/apps/seedlink.html),
  mutable implementation documentation used only as contextual corroboration
- [`0019-france-seedlink-identity-first-provider-preflight.md`](0019-france-seedlink-identity-first-provider-preflight.md)
- [`../audits/france-seedlink-identity-v1.md`](../audits/france-seedlink-identity-v1.md)

