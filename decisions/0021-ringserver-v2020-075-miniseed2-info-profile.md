# ADR-0021 - RingServer v2020.075 miniSEED 2 INFO profile

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; E
  parser invariants; R1, R6, R7, R12, R16; SEC-001
- Supersedes: none; narrows ADR-0020's deferred miniSEED boundary without
  authorizing its deferred provider or XML-semantic work

## Context

The consumed identity audit observed the exact greeting `SeedLink v3.1
(2020.075 RingServer)`. ADR-0020 then accepted and implemented only the strict
legacy `SLINFO` outer frame, keeping each 512-byte record opaque. The next
compatibility question is narrower than a general miniSEED reader: which bytes
inside an already framed synthetic INFO record are the producer-declared text
fragment, and which header facts must be true before those bytes can be
trusted?

The official FDSN SEED 2.4 manual defines the 48-byte fixed data header,
ten-byte BTIME layout, blockette 1000, explicit data offset, ASCII encoding,
word order, and power-of-two record length. The exact EarthScope RingServer
tag `v2020.075`, commit `5739caf9...`, defines the greeting observed by the
consumed audit and the producer profile: big-endian 512-byte records, a
56-byte header, blockette 1000 at byte 48, 456-byte maximum text fragments,
the sample count as the exact fragment length, and zero padding.

This is not a universal SeedLink 3 INFO layout. Current SeisComP source aligns
the payload at byte 64 and leaves 448 bytes. A `libslink` transport-test helper
puts text at byte 56 while retaining a zero sample count. Those differences
make permissive offset discovery or trailing-zero trimming ambiguous. The
exact greeting-to-tag match is strong implementation evidence, but plaintext
does not authenticate the endpoint and the greeting does not prove which
source built the deployed binary.

## Decision drivers

- Scientific effect: extract text bytes only; do not parse XML grammar,
  inventory, station, stream, waveform, or any seismological value.
- Critical-path latency: remain pure offline audit code in `xtask`, outside
  `eewd`, capture, Tokio, and future scientific processing.
- Reliability/failure containment: validate every producer-specific identity,
  offset, count, encoding, timestamp, sequence, and padding invariant before
  returning bytes.
- Determinism/replay: use borrowed fragments, explicit big-endian reads,
  checked accounting, fallible allocation, deterministic tests, and no clock,
  sleep, filesystem, or network dependency.
- Licensing/data/patent/FTO: independently express format facts; copy or link
  no RingServer, libmseed, `libslink`, SeisComP, C, or Python implementation.
- Security/privacy: reject hidden bytes after the declared fragment, reject
  non-text controls/high bytes, and extend the existing untrusted-input fuzz
  boundary before any external INFO registration can be considered.
- Operational cost and staffing: add two small functions and typed metadata to
  the existing provider-audit parser, not a generic miniSEED framework.
- Migration/compatibility: preserve ADR-0020 and all released audit formats;
  require a new ADR for another producer, record size, offset, byte order, or
  semantic XML reader.

## Options considered

### Add a general miniSEED 2 library or C/FFI binding

`libmseed` can parse a much larger standards surface, but a dependency or FFI
boundary would add unsafe-code, build, licensing, parser, and compatibility
scope unrelated to extracting one producer's INFO fragment. Rejected for this
offline milestone. This does not decide the future production waveform
decoder.

### Infer the payload from the first blockette or trim trailing zero bytes

Valid implementations differ on header size, and a transport fixture leaves
the sample count at zero. Guessing the offset or trimming zeros would accept
ambiguous and potentially hidden data instead of validating the producer's
declared length. Rejected.

### Accept any standards-valid miniSEED 2 text record

This would include identities, blockette chains, lengths, endianness, rates,
flags, and offsets never emitted by the reviewed producer. It would be a
generic parser without a registered consumer or evidence. Rejected.

### Select the SeisComP 64/448 profile

The source is useful counter-evidence showing producer variation, but it does
not match the observed `2020.075 RingServer` identity. Rejected for this
lineage.

### Select only the exact RingServer v2020.075 success profile

Compose ADR-0020's strict outer-frame validator with exact miniSEED 2 header,
fragment, response-order, and padding checks derived from the official manual
and exact producer tag. Extract bytes but do not parse XML. Selected.

## Decision

Add an offline-only parser to `xtask/src/provider_audit/parser.rs`. It accepts
one 512-byte record only when every field in this table matches:

| Field | Accepted value |
|---|---|
| Sequence | six ASCII decimal digits; parsed value is nonzero |
| Data quality / reserved | exact `D` / ASCII space |
| Station / location | exact `INFO ` / two ASCII spaces |
| Channel | `INF` for success; `ERR` is recognized and fails the response explicitly |
| Network | exact `SL` |
| BTIME | big-endian; nonzero year, leap-aware day, hour 0-23, minute 0-59, second 0-60, unused byte zero, fraction 0-9999 |
| Sample count | big-endian 1-456; exact fragment byte count |
| Rate factor / multiplier | both zero |
| Activity / I/O / data-quality flags | all zero |
| Number of blockettes / time correction | one / zero |
| Data / first-blockette offsets | 56 / 48 |
| Blockette 1000 | type 1000, next 0, encoding 0, word order 1, exponent 9, reserved 0 |
| Fragment | exact bytes `[56 .. 56 + sample_count]` |
| Accepted text bytes | tab, LF, CR, or printable ASCII `0x20..=0x7e` |
| Remaining record bytes | all zero |

The record parser returns a borrowed fragment plus typed sequence, channel,
and BTIME metadata. It does not allocate, trim, normalize, log, or interpret
the fragment.

The complete-response extractor first invokes ADR-0020's existing whole-slice
outer-frame validator. It then requires:

- one through 512 records and at most 233,472 extracted bytes;
- each miniSEED sequence value to equal the one-based outer-frame position;
- exactly identical BTIME fields across every record;
- `INF` on every record and an explicit error for `ERR`;
- exactly 456 fragment bytes on every continued outer frame;
- one through 456 fragment bytes on the final outer frame; and
- checked length accounting followed by a fallible exact reservation before
  concatenating fragments in wire order.

Every malformed class is a typed parser error. Allocation failure, arithmetic
overflow, sequence/timestamp disagreement, error-channel records, unsupported
format values, and ADR-0020 failures remain failures; they cannot be logged and
reported as success. The existing provider-audit fuzz target must exercise
both one-record and complete-response entry points.

This decision authorizes no network reader, INFO command, registration,
provider endpoint access, XML parser, inventory interpretation, station
selection, waveform access, capture, retry, or provider-compatibility claim.
It establishes no public access, rights, latency, continuity, scientific,
warning, or operational qualification.

## Consequences

### Positive

- Uses the exact producer identity and official format manual instead of
  silently assuming one universal legacy layout.
- Prevents hidden or ambiguous bytes from being treated as XML content.
- Keeps the parser small, allocation-bounded, dependency-free, and testable
  with entirely synthetic records.
- Makes error INFO records distinct from successful inventory bytes.

### Negative

- Intentionally rejects other valid miniSEED 2 records and SeedLink 3 server
  profiles, including the reviewed SeisComP 64/448 layout.
- Strict 7-bit text rejects a producer response that contradicts its declared
  ASCII encoding by emitting UTF-8 or another high-bit encoding.
- Extraction alone cannot say whether the concatenated bytes form XML or have
  valid inventory semantics.

### Unknown/residual risk

- The endpoint may run patched or independently built code despite its exact
  version greeting.
- A future synthetic fixture can prove parser behavior, not live compatibility.
- Plaintext SeedLink cannot authenticate source identity or integrity.
- Provider terms, access policy, retention/redistribution rights, connection
  limits, and actual response bounds remain unresolved.

## Validation and rollback

- Registered gate: exact unit/property tests for every table field, leap/time
  boundaries, arbitrary allowed text preservation, response order, maximum
  bounds, continuation length, padding, error records, and panic-free arbitrary
  bytes; reviewed fuzz seeds; stable fuzz smoke; a 100,000-run local sanitizer
  campaign; clean `cargo xtask ci`.
- Success criterion: both entry points accept only the selected profile,
  preserve the exact declared fragment bytes in order, allocate no more than
  233,472 bytes, pass all existing behavior unchanged, and perform no network
  or XML-semantic work.
- Failure/rollback trigger: guessed offset/count, trailing-byte trim, implicit
  variant acceptance, hidden bytes, unchecked allocation/accounting, copied
  external code, new dependency/unsafe path, provider contact, historical
  regression, panic, warning, or gate failure. Revert implementation while
  retaining this ADR and source-review evidence.
- Compatibility plan: keep the producer-specific reader separate from generic
  miniSEED and future production acquisition. Preserve ADR-0020's opaque
  framing API. Add any new producer profile or XML schema reader through a
  separate ADR, versioned evidence, fixtures, and fuzz boundary.

## Provenance

- [`../evidence/reports/2026-08-13-ringserver-miniseed2-info-source-review.md`](../evidence/reports/2026-08-13-ringserver-miniseed2-info-source-review.md)
  and adjacent machine record
- [FDSN SEED 2.4 reference manual](https://www.fdsn.org/pdf/SEEDManual_V2.4.pdf),
  reviewed PDF SHA-256 `aa64b4a4...`
- EarthScope `ringserver` tag `v2020.075`, commit
  `5739caf9ab6f4446556f613f7f9f6f91564f8209`, Apache-2.0
- EarthScope `ringserver` commit
  `2ede73ff4dde83f2bf4fc956d4e069d1ab5d5e29`, contextual variation
- SeisComP `seedlink` commit
  `4d9e076eca922dc288d82022fc377436004be437`, AGPL-3.0, contextual
  incompatible profile only
- EarthScope `libslink` tag `v4.3.0`, commit
  `ffd13678b250e062ba1e6f8fbd3b5c8dec16ffc5`, Apache-2.0, excluded
  transport-test helper
- [`0020-strict-seedlink3-info-outer-framing.md`](0020-strict-seedlink3-info-outer-framing.md)
- [`../evidence/reports/2026-08-13-france-seedlink-identity-v1.md`](../evidence/reports/2026-08-13-france-seedlink-identity-v1.md)
