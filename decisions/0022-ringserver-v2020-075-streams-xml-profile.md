# ADR-0022 - RingServer v2020.075 STREAMS XML profile

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; E parser
  invariants; R1, R6, R7, R12, R16; SEC-001
- Supersedes: none; narrows ADR-0021's deferred XML boundary without
  authorizing its deferred provider, acquisition, or scientific work

## Context

ADR-0020 validates the de facto SeedLink 3 outer INFO frames, and ADR-0021
validates the exact RingServer `v2020.075` miniSEED 2 records before recovering
at most 233,472 ASCII bytes. Those bytes intentionally remained semantically
opaque. The next compatibility question is whether an offline tool can reject
malformed or ambiguous XML and recover only the source identity and buffer-time
metadata emitted by this exact producer's `INFO STREAMS` branch.

FDSN states that pre-version-4 SeedLink has no formal specification. The exact
EarthScope source tag matching the consumed greeting therefore remains the
profile authority. It builds a compact Mini-XML 3.1 document with one
`seedlink` root, ordered `station` children, and ordered empty `stream`
children. It does not emit StationXML and supplies no coordinates, units,
sample rates, response epochs, timing quality, or channel-admission facts.

XML is an untrusted parser boundary. A string scanner would recreate XML name,
attribute, entity, nesting, and well-formedness rules. A permissive DOM or
Serde mapping would allocate a larger tree and could silently accept fields
outside the reviewed producer. The selected dependency must therefore be
small, current, warning-clean, compatible with the workspace license and MSRV,
and confined to offline audit tooling.

## Decision drivers

- Scientific effect: recover exact identity components and producer buffer-time
  metadata only; do not treat the result as station metadata, waveform data, or
  a scientific observation.
- Critical-path latency: remain synchronous and offline in `xtask`, outside
  `eewd`, capture, Tokio, and every future real-time or scientific path.
- Reliability/failure containment: compose both prior binary validators, use a
  strict event state machine, reject unknown structure, and keep every input,
  count, and project-owned allocation bounded.
- Determinism/replay: accept a byte slice, use no clock, filesystem, network,
  sleep, global state, or locale, and preserve decoded identities without case
  folding or trimming.
- Licensing/data/patent/FTO: independently express schema facts in
  GPL-3.0-only Rust; use only `quick-xml` under MIT; copy no producer or parser
  implementation and retain no source or provider body.
- Security/privacy: reject DTDs, custom entities, namespaces, comments,
  processing instructions, mixed content, duplicates, ambiguous identities,
  and trailing material; add the boundary to deterministic and sanitizer fuzz
  coverage.
- Operational cost and staffing: add one concrete parser module and one direct
  dependency to existing audit tooling, not a generic inventory framework.
- Migration/compatibility: preserve prior opaque/extracted APIs; require a new
  ADR for another producer, version, schema, lexical profile, or production
  consumer.

## Options considered

### Treat legacy INFO XML as a universal SeedLink 3 schema

No formal pre-version-4 specification exists, and producer implementations
vary. Generalizing the exact source into an undocumented interoperability claim
would obscure compatibility failures. Rejected.

### Hand-write an XML or pattern scanner

The producer emits a small shape, but attribute escaping and XML
well-formedness remain security-sensitive. A scanner would either become a
speculative XML parser or accept ambiguous lexical cases. Rejected.

### Deserialize into a permissive DOM or Serde model

A full tree is unnecessary for this streaming hierarchy, and permissive
unknown-field behavior would weaken the exact-source boundary. Rejected.

### Defer all structural parsing

Deferral would avoid one dependency, but would leave malformed XML, duplicate
identity, time, and schema behavior unspecified before any later metadata-only
registration could be considered. Rejected because the boundary is useful and
can be closed entirely offline.

### Use a strict `quick-xml` pull reader in `xtask`

`quick-xml` 0.41.0 has no default features, requires Rust 1.79, is MIT
licensed, forbids unsafe code in its crate root, and adds no new transitive
package because `memchr` 2.8.3 is already locked. Version 0.41.0 also fixes
quadratic duplicate-attribute checking. Its slice-backed event reader permits
an explicit schema state machine without a DOM or Serde. Selected.

## Decision

Add one offline parser module under `xtask/src/provider_audit/`. The only
whole-response entry point first invokes ADR-0021's complete-response extractor,
which itself invokes ADR-0020. A direct XML entry point exists for unit,
property, corpus, and fuzz tests and independently rejects empty input or more
than 233,472 bytes.

Pin `quick-xml` exactly at 0.41.0 in the centralized workspace dependencies and
use it only from `xtask` and the matching fuzz package, with no features. Use
the synchronous slice reader. Keep all well-formedness checks enabled; leave
dangling ampersands and unmatched ends rejected. Do not enable encoding,
namespaces, Serde, async, HTML entities, or writer features.

The accepted document is:

| Position | Exact structural contract |
|---|---|
| Declaration | First and exactly once; XML 1.0, encoding `utf-8`, no `standalone` |
| Root | Exactly one `seedlink` element |
| Root attributes | In producer order: `software`, `organization`, `started` |
| Software | Exact tagged-source value `SeedLink v3.1 (2020.075 RingServer) :: SLPROTO:3.1 CAP EXTREPLY NSWILDCARD BATCH WS:13` |
| Organization | Nonempty printable ASCII plus ordinary spaces; decoded value retained exactly |
| Started | Valid producer UTC whole second, `YYYY-MM-DD HH:MM:SS` |
| Station children | Zero or more `station` elements in strict ascending `(network, name)` byte order |
| Station attributes | In producer order: `name`, `network`, `description`, `begin_seq`, `end_seq`, `stream_check` |
| Station identity | Network and name are nonempty visible ASCII, at most nine bytes each; no normalization |
| Station derived fields | `description` equals `<network> Station`; `stream_check` equals `enabled` |
| Station sequences | Canonical positive uppercase hexadecimal, width six through sixteen; no numeric begin/end ordering requirement because packet IDs roll over |
| Stream children | One or more empty `stream` elements per station, in strict ascending `(location, seedname)` byte order |
| Stream attributes | In producer order: `location`, `seedname`, `type`, `begin_time`, `end_time` |
| Stream identity | Location is empty or visible ASCII and at most nine bytes; seedname is nonempty visible ASCII and at most nine bytes; no normalization |
| Stream derived fields | `type` equals `D` |
| Stream times | Valid producer UTC whole seconds; begin must not be after end |

The root may be the producer's empty element when no stream matches. A station
may not be empty because the producer creates it only from an associated
stream. Duplicate station and stream tuples fail explicitly. Attribute order
is intentionally part of this producer/version profile even though generic XML
does not assign it semantic meaning.

Reject all text, including formatting whitespace; CDATA; comments; DTDs;
processing instructions other than the required declaration; general
references outside attribute values; namespaces; unknown/duplicate/missing
attributes; unknown elements; nonempty `stream` elements; invalid nesting; and
trailing content. Only XML 1.0 predefined and numeric attribute references may
be normalized by the reviewed parser. No custom entity resolver exists.

Represent every producer time in a dedicated UTC-whole-second type. The source
uses UTC conversion but omits a `Z`; the type records that reviewed producer
semantics without permitting subtraction from monotonic time. It establishes no
clock accuracy, data age, transport latency, or event time. Preserve network,
station, location, and channel as separate decoded components; never silently
join, trim, case-fold, or substitute them.

Cap stations at 1,024 and streams at 2,200. These are structural safety bounds,
not expected inventory sizes: each is above the number of minimum-size exact
elements that can fit in the 233,472-byte response bound. Use checked counters,
`try_reserve` for project-owned vectors and strings, and typed errors. The pull
reader must not retain an XML tree.

The result may contain only server identity, station identity and ring-sequence
metadata, stream identity, and producer buffer-time extents. It must not infer
FDSN source identifiers, station coordinates, units, response, metadata epochs,
sample rates, channel suitability, latency, continuity, provider rights,
region selection, or any scientific property.

This decision authorizes no network reader, INFO command, registration,
provider endpoint access, inventory acceptance, station selection, waveform
access, capture, retry, or provider-compatibility claim. It establishes no
public access, rights, latency, continuity, scientific, warning, or operational
qualification.

## Consequences

### Positive

- Closes the XML well-formedness and exact structural boundary before any
  separate live-metadata decision.
- Keeps untrusted XML out of production and scientific crates.
- Rejects duplicate/ambiguous identity and clock values while preserving exact
  decoded components.
- Uses a current linear duplicate-attribute implementation with no unsafe code,
  optional feature graph, DOM, or new transitive package.

### Negative

- Adds one exact direct dependency and lockfile entry to offline tooling and its
  fuzz package.
- Intentionally rejects XML-equivalent attribute reordering, formatting
  whitespace, alternate element spelling, and other producer versions.
- The owned typed result still allocates strings and vectors, though the input,
  counts, and project-owned reservations are bounded.

### Unknown/residual risk

- The endpoint may run patched or independently built code despite its exact
  version greeting.
- A future synthetic fixture can prove parser behavior, not live compatibility.
- Rust's allocator and dependency-internal allocations cannot return every
  out-of-memory condition as a project error, though hostile size and count
  growth are bounded before project-owned retention.
- Plaintext SeedLink cannot authenticate source identity or integrity.
- Provider terms, access policy, retention/redistribution rights, connection
  limits, actual response size, and actual schema compatibility remain
  unresolved.

## Validation and rollback

- Registered gate: exact unit/property tests for declaration, schema, attribute
  order/set, entity normalization, identity, canonical sequences, leap/calendar
  time, ordering, duplicates, maximum bounds, complete binary-to-typed
  composition, and panic-free arbitrary bytes; reviewed fuzz seeds; stable fuzz
  smoke; a 100,000-run local sanitizer campaign; clean `cargo xtask ci` and
  dependency policy.
- Success criterion: accept only the selected structural profile, return exact
  decoded identity components and typed producer UTC seconds, stay within all
  bounds, pass all existing behavior unchanged, and perform no network or
  scientific work.
- Failure/rollback trigger: generic XML acceptance, DTD/custom entity or unknown
  field acceptance, ambiguous identity, untyped time, unchecked project-owned
  growth, parser panic, copied source, production-crate coupling, provider
  contact, historical regression, warning, advisory/license failure, or gate
  failure. Revert implementation and dependency while retaining this ADR and
  source-review evidence.
- Compatibility plan: preserve the opaque ADR-0020 and extracted ADR-0021 APIs.
  Add any producer/schema/version or live command through a separate ADR,
  versioned evidence, fixtures, and fuzz boundary.

## Provenance

- [`../evidence/reports/2026-08-13-ringserver-streams-xml-source-review.md`](../evidence/reports/2026-08-13-ringserver-streams-xml-source-review.md)
  and adjacent machine record
- EarthScope `ringserver` tag `v2020.075`, commit
  `5739caf9ab6f4446556f613f7f9f6f91564f8209`, Apache-2.0
- Bundled Mini-XML 3.1 producer serializer, Apache-2.0
- `quick-xml` tag `v0.41.0`, commit
  `4deda08abeffdc188c269360229cf47e12a77a9f`, crate SHA-256
  `e660451e55124f798a69a5af3f49ccfbefbd41910eefd25caf2393e1f3473ec1`, MIT
- [`0020-strict-seedlink3-info-outer-framing.md`](0020-strict-seedlink3-info-outer-framing.md)
- [`0021-ringserver-v2020-075-miniseed2-info-profile.md`](0021-ringserver-v2020-075-miniseed2-info-profile.md)
- [`../evidence/reports/2026-08-13-france-seedlink-identity-v1.md`](../evidence/reports/2026-08-13-france-seedlink-identity-v1.md)
