# ADR-0013 - FDSN station-text time and header compatibility

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 provider/region audit; DP-1;
  SC-RS-09; SC-RS-10; R1, R2, R6, R12, R15, R16
- Supersedes: ADR-0009's RFC 3339-only response invariant for a future
  successor lineage; ADR-0009, its registration, consumed execution, reader,
  and evidence remain historical and immutable

## Context

The consumed version-3 metadata comparison received a bounded HTTP 200 station
text response from GEOFON, then rejected line 2 because `start_time` was not an
RFC 3339 value. The raw body and rejected value were intentionally not retained,
so that observation cannot establish which lexical form the provider emitted.
It proves only that the registered parser rejected it.

An offline review compared the frozen query and parser with the normative
FDSN Web Service Specification Commonalities 1.2 and fdsnws-station 1.1. No
GeoNet or GEOFON URL was accessed. The two official FDSN PDFs were retrieved
from `www.fdsn.org`, hashed, visually inspected, and deleted from the temporary
review directory.

The commonalities specification says all time values are UTC and defines these
wire forms:

- `YYYY-MM-DD`;
- `YYYY-MM-DDTHH:MM:SS`; and
- `YYYY-MM-DDTHH:MM:SS.s` through
  `YYYY-MM-DDTHH:MM:SS.ssssss`.

None includes a `Z` or numeric offset. The station specification requires the
commonalities specification, labels query times as UTC, and shows network,
station, and channel text timestamps without a zone suffix. Its formal channel
header uses `ScaleFrequency`, while its worked channel example uses
`ScaleFreq`. It also says lines beginning with `#` are comments.

The existing parser instead requires RFC 3339 and an explicit UTC offset. All
project-authored fixtures use a trailing `Z`. The frozen live queries also use
`Z`-suffixed `starttime` and `endtime` values. Their remaining grammar is
consistent with the reviewed documents: one GET value per parameter, the
`/fdsnws/station/1/query` method, one registered network, a supported `?`
channel wildcard encoded as `%3F`, `level=channel`, `format=text`,
`includerestricted=false`, and `nodata=204`.

The specification's inclusive wording also requires metadata epochs
intersecting the requested interval. The current parser uses half-open boundary
tests and can reject an epoch touching the reference interval at exactly one
endpoint.

## Decision drivers

- Scientific effect: this changes no waveform, station suitability, region,
  or scientific conclusion; it prevents a wire-format mismatch from being
  mistaken for negative inventory evidence.
- Critical-path latency: parsing remains bounded synchronous audit work outside
  the live EEW path; no executor or scientific worker boundary changes.
- Reliability/failure containment: accept only enumerated UTC forms and exact
  documented header variants; malformed or ambiguous forms still fail the
  candidate without retry.
- Determinism/replay: preserve original timestamp text, compare parsed instants
  for interval and duplicate invariants, and cover every lexical form with
  deterministic fixtures/properties/fuzz seeds.
- Licensing/data/patent/FTO: the decision derives from public FDSN standards;
  it grants no provider-data or waveform rights and has no model/patent effect.
- Security/privacy: input remains UTF-8, line/row/response bounded, and raw
  comments or rejected values never enter diagnostics.
- Operational cost and staffing: no new dependency or runtime service is
  required.
- Migration/compatibility: keep the existing explicit-`Z` UTC form for
  historical project-authored fixtures while requiring a new registration,
  result path, and protocol version for any successor provider observation.

## Options considered

### Keep RFC 3339-only parsing and the existing queries

This preserves current code but rejects the normative FDSN forms and continues
to send a time suffix omitted by the specification. It would classify a client
compatibility defect as provider evidence. Rejected.

### Accept arbitrary ISO 8601 or RFC 3339 dates and offsets

This is easy with a general parser but admits non-UTC offsets, alternate
spellings, excess precision, and lexical aliases not documented by FDSN. It
would complicate identity and ordering and weaken fail-closed validation.
Rejected.

### Implement an exact FDSN UTC profile with bounded legacy compatibility

Parse only the three FDSN forms, plus the existing explicit-`Z` form needed by
historical synthetic fixtures. Treat suffix-free values as UTC, reject numeric
offsets and every other spelling, preserve the source string, and use the
parsed instant for semantic checks. Accept the two exact header spellings found
in the specification and safely ignore bounded comment lines while still
requiring exactly one recognized header. Selected.

## Decision

The shared station-text parser will use one explicit FDSN 1.x UTC wire profile:

1. Accept exactly date-only, whole-second, or one-to-six fractional-digit UTC
   values without a suffix.
2. Accept the existing whole-second or one-to-six fractional-digit spelling
   with a terminal uppercase `Z` only as a compatibility input. New
   standards-derived fixtures and successor requests use no suffix.
3. Reject lowercase `z`, numeric offsets including `+00:00`, leading/trailing
   whitespace, missing seconds, comma fractions, more than six fractional
   digits, invalid calendar/time fields, and leap-second spellings unsupported
   by the current deterministic time library.
4. Interpret date-only as midnight UTC and missing fractional digits as zero.
5. Preserve the exact input in `InventoryRow`; never silently rewrite it.
   Validate interval overlap and duplicate identity/epoch with parsed UTC
   instants so lexical aliases cannot bypass duplicate detection.
6. Treat a metadata epoch as overlapping when it touches either inclusive
   reference boundary. An epoch is outside only when its start is later than
   the reference end or its end is earlier than the reference start.
7. Accept exactly the channel header using `ScaleFrequency` or the worked-
   example header using `ScaleFreq`. Require one recognized header before data;
   reject a duplicate header; ignore other bounded `#` comment lines without
   retaining their contents.
8. Keep all existing response, line, row, identity, numeric, channel-family,
   and raw-retention bounds.

Any successor registration will encode its query `starttime` and `endtime` as
`YYYY-MM-DDTHH:MM:SS` without `Z`. Percent-encoded `?`, lowercase boolean
`false`, and the other already reviewed query parameters remain unchanged. A
new registration must freeze every exact request/hash, protocol/result version,
implementation commit, source review, output path, and single-use authority.
Neither consumed command may be retried or reinterpreted.

### Intentionally deferred

This decision does not add headerless station text, provider-specific aliases,
unbounded comments, numeric blank-field heuristics, StationXML parsing,
pagination, availability/dataselect/SeedLink access, waveform decoding,
capture, region selection, or scientific processing. Provider-specific
deviations require evidence and a separate decision.

## Consequences

### Positive

- The parser and future query grammar match the normative FDSN UTC profile.
- Historical synthetic fixtures remain readable while new fixtures expose the
  standards form directly.
- Semantic duplicate checks cannot be bypassed with alternate accepted UTC
  spellings.
- Both channel-header spellings printed by the same standard are interoperable
  without accepting arbitrary headers.

### Negative

- The parser becomes slightly more complex than one `Rfc3339` call.
- A successor request hash and observation schema/protocol lineage are required;
  the failed version-3 command cannot simply be rerun.
- Strict rejection of other ISO spellings may still reject a provider extension
  until separately reviewed.

### Unknown/residual risk

- The discarded version-3 response cannot prove that this mismatch caused the
  observed GEOFON rejection.
- GeoNet's HTTP 400 may or may not have been caused by its `Z`-suffixed query
  times; the retained evidence cannot distinguish the cause.
- Provider WADLs and implementations can diverge from the FDSN documents.
- FDSN conformance does not establish service availability, rights, station
  suitability, region selection, or operational qualification.

## Validation and rollback

- Registered gate: unit/property tests for every accepted/rejected time form,
  semantic duplicate aliases, inclusive interval boundaries, both exact
  headers, comments, and malformed lengths; deterministic station-text fuzz
  smoke and sanitizer coverage; full `cargo xtask ci`.
- Success criterion: all standards-derived fixtures parse to the expected UTC
  instants while exact bytes remain preserved; forbidden forms and unsafe
  structure fail with typed categories; historical fixtures still pass.
- Failure/rollback trigger: acceptance of a non-UTC/ambiguous form, raw comment
  leakage, duplicate alias acceptance, unbounded allocation, mutation of
  consumed evidence, or failure of the historical readers. Revert the new
  parser behavior and retain this review as negative compatibility evidence.
- Compatibility plan: do not alter registrations or observations versions
  1-3. A provider-facing successor is version 4 or later, uses a create-new
  result, and must pass a fresh source/preflight review.

## Provenance

- [FDSN Web Service Specification Commonalities 1.2](https://www.fdsn.org/webservices/FDSN-WS-Specification-Commonalities-1.2.pdf),
  268,186 bytes, SHA-256
  `4ffbcbebd66db7d75200edcee142e093d1bb48817c0951159567ed266446ca48`;
  relevant pages 5-6.
- [FDSN fdsnws-station 1.1](https://www.fdsn.org/webservices/fdsnws-station-1.1.pdf),
  285,148 bytes, SHA-256
  `159159281b710d58bca826930f9deeedd0d66c0abc40b5e27ea4fadb0a35a755`;
  relevant pages 2-6.
- [`../evidence/reports/2026-08-13-fdsn-station-text-compatibility-review.json`](../evidence/reports/2026-08-13-fdsn-station-text-compatibility-review.json)
- [`../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v3.md`](../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v3.md)
- [`0009-split-inventory-comparison-and-candidate-failure-isolation.md`](0009-split-inventory-comparison-and-candidate-failure-isolation.md)
