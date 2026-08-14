# ADR-0014 - FDSN-compatible inventory-comparison successor

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 provider/region audit; DP-1;
  SC-RS-03; SC-RS-09; SC-RS-10; R1, R2, R6, R7, R12, R15, R16
- Supersedes: for a new version-4 lineage only, ADR-0009's `Z`-suffixed
  station-query times and RFC 3339-only response contract; versions 1 through
  3, their consumed authority, readers, results, and evidence remain immutable

## Context

The version-3 comparison ran once under ADR-0009. GeoNet returned HTTP 400 on
its first `BH?` request. Candidate isolation allowed GEOFON to run; GEOFON
returned HTTP 200, but the first channel row failed the registered RFC
3339-with-offset timestamp invariant. No request was retried and no raw body or
rejected timestamp was retained. The comparison is insufficient evidence and
its authority is consumed.

An offline normative review then found that FDSN Commonalities 1.2 defines UTC
query and response times without a zone suffix. ADR-0013 accepted an exact FDSN
UTC profile, inclusive epoch overlap, semantic duplicate handling, both
documented channel headers, and bounded comments. Exact implementation commit
`897ac518fe345b3320d876f6897fe5b6604deca4` passes unit/property tests, stable
fuzz smoke, the full local gate, and a 100,000-run local AddressSanitizer
campaign. That evidence does not recover the discarded version-3 value or prove
that either earlier provider failure had a particular cause.

The maintainer's active objective authorizes a bounded controlled metadata
comparison through a new registration after safeguards pass. That authority is
not provider permission, legal advice, a redistribution licence, or permission
to retry a consumed command.

## Decision drivers

- Scientific effect: collect strictly comparable station/channel metadata
  without treating station counts as region selection or scientific evidence.
- Critical-path latency: remain an opt-in synchronous R0 audit utility, outside
  the daemon and any future warning-critical path.
- Reliability/failure containment: retain version 3's exact serial split,
  candidate-local isolation, global stops, bounded error normalization, zero
  retry, and create-new result behavior.
- Determinism/replay: freeze every request URL and canonical hash; exercise the
  same versioned lineage with synthetic suffix-free fixtures and a manual
  monotonic clock before live eligibility.
- Licensing/data/patent/FTO: request public station metadata only; waveform
  rights, raw retention, redistribution, provider qualification, and region
  selection remain unresolved.
- Security/privacy: retain authenticated platform-root HTTPS, no credential,
  proxy, cookie, redirect, decompression, certificate retention, or raw-body
  persistence; add the normative FDSN documents to the fresh source review.
- Operational cost: preserve the maximum of eight serial requests, one DNS and
  connection attempt per request, 2 MiB response limits, and one single-use
  command.
- Migration/compatibility: introduce new registration, protocol, observation,
  fixture, source-review, implementation-evidence, and result paths while
  preserving readers for all earlier released internal formats.

## Options considered

### Retry version 3 with the corrected parser

This would mutate the meaning of a consumed registration, reuse an exhausted
authority, and reinterpret a response whose rejected value was deliberately
discarded. Rejected.

### Remove `Z` from the URLs but reuse protocol and observation version 3

The request hashes, accepted timestamp grammar, overlap semantics, duplicate
policy, headers, and result interpretation all change. Reusing version 3 would
hide a compatibility migration and weaken auditability. Rejected.

### Duplicate the entire version-3 executor for version 4

This gives simple historical isolation but creates two large transport and
validation implementations that can drift. Rejected. The implementation will
share one bounded engine through explicit immutable lineage data while keeping
version-specific constants, readers, hashes, fixtures, and output paths.

### Register a version-4 FDSN-compatible successor

Freeze suffix-free whole-second query values, use ADR-0013's shared parser,
retain every transport/resource/failure safeguard, add standards documents to
the source review, and require a new clean implementation checkpoint before one
live execution. Selected.

## Decision

Create registration schema `eew.region-inventory-comparison-registration/4`,
protocol `eew.region-inventory-comparison-protocol/4`, and observation schema
`eew.region-inventory-comparison-observation/4`.

### Wire time and evidence time

- Each station query uses `starttime=2026-08-12T00:00:00` and
  `endtime=2026-08-13T00:00:00`, percent-encoded in the exact URL and without a
  `Z` or numeric offset.
- The query lexemes are interpreted as UTC under FDSN Commonalities 1.2.
- Registration, observation, source-review, and execution timing fields remain
  RFC 3339 with explicit `Z`; they are evidence records, not FDSN wire values.
- Response timestamps use ADR-0013's exact accepted/rejected profile, preserve
  original strings, compare parsed UTC instants, and use inclusive overlap.

### Requests and failure behavior

- Preserve version 3's order: GeoNet `BH?`, `HH?`, `BN?`, `HN?`, then GEOFON
  `BH?`, `HH?`, `BN?`, `HN?`.
- Preserve one DNS operation, first-address-only connection, no retry, no
  redirect, no proxy, no authentication, no cookie, `Connection: close`, and
  no connection reuse for each exact request.
- Preserve the 2 MiB per-response, 8 MiB per-candidate, 16 MiB total, 15,000
  rows per response, 50,000 rows per candidate, 45-second per-candidate
  monotonic, and 90-second total monotonic limits.
- A request failure stops that candidate. Candidate-local failures permit the
  independent candidate to run; global authorization, authentication, access-
  control, rate-limit, redirect/location, cookie, upgrade, encoding, retention,
  or total-deadline signals stop the whole execution.
- The command exits nonzero unless all eight requests validate and both
  candidates are complete. Every outcome retains
  `comparison_verdict=insufficient_evidence`.

### Registration and execution preconditions

The version-4 registration is single-use and expires at its exact UTC deadline.
Live execution is ineligible until all of these are true:

1. a shared-engine version-4 implementation and strict version-4 reader exist;
2. synthetic suffix-free fixtures prove eight-request order, no retry,
   candidate-local/global stops, canonical results, and historical readers;
3. root and fuzz dependency contracts, stable fuzz smoke, and
   `cargo xtask ci` pass from a clean committed implementation checkpoint;
4. a new machine-readable source review fetches only the ten registered
   official documentation/standards URLs, detects no material change, is
   committed, and remains within its validity window;
5. the worktree is clean before resolver or output construction;
6. the exact create-new version-4 result path does not exist; and
7. the compiled registration, dependency, implementation, source-review,
   request, and output contracts all match.

Failure of any precondition occurs before provider resolver construction and
does not consume or rewrite a result. Once a request begins, the authority is
consumed regardless of provider or parser outcome and no retry is permitted.

### Intentionally deferred

This decision does not add StationXML, availability, dataselect, SeedLink,
waveform ingestion, pagination, retries, scheduling, recurring monitoring,
provider adapters, region selection, raw capture, Iteration 0.5 activation,
scientific processing, alerting, or public distribution.

## Consequences

### Positive

- The exact request and response grammar now matches the reviewed FDSN 1.x UTC
  profile.
- A new schema lineage prevents corrected semantics from rewriting consumed
  evidence.
- One shared bounded executor avoids drift while explicit immutable lineage
  data preserve historical compatibility.
- Fresh provider and normative-source review remains a hard preflight rather
  than an inferred continuation of the earlier review.

### Negative

- Version-aware engine plumbing and reader tests are more complex than changing
  constants in place.
- Dynamic official pages can change hashes and require manual materiality
  review even when only a nonce or cachebuster changes.
- One more metadata observation still cannot establish availability, latency,
  rights, provider quality, or region suitability.

### Unknown/residual risk

- GeoNet may still reject the suffix-free query for an unrelated or
  undocumented reason.
- GEOFON may emit a provider extension outside the exact accepted profile.
- Platform DNS, trust roots, and provider state can differ at execution time.
- FDSN conformance does not establish waveform rights or operational service
  guarantees.

## Validation and rollback

- Registered gate: exact registration and request-hash validation; version-3
  reader regression; suffix-free fixture round trip; semantic parser tests;
  candidate-local/global failure fixtures; generated-CA HTTPS tests; strict
  version-4 result read-back; stable fuzz smoke; and full `cargo xtask ci` from
  a clean commit.
- Success criterion: synthetic execution attempts the exact eight requests in
  order, accepts standards-derived timestamps, preserves exact identity and
  timestamp text, proves zero retry/raw retention, and emits a canonical
  version-4 result that validates on read-back.
- Failure/rollback trigger: mutation of version 1-3 behavior or evidence,
  acceptance of an ambiguous timestamp, unbounded input, raw-body leakage,
  duplicate replacement, retry, continuation after a global stop, or mismatch
  between registration and compiled contract. Revert version-4 eligibility and
  retain the negative implementation evidence; never fall back to a consumed
  command.
- Compatibility plan: readers continue dispatching by exact schema and
  registration lineage. Version 4 writes only new create-new paths.

## Provenance

- [`0013-fdsn-station-text-time-and-header-compatibility.md`](0013-fdsn-station-text-time-and-header-compatibility.md)
- [`../evidence/reports/2026-08-13-fdsn-station-text-compatibility-review.json`](../evidence/reports/2026-08-13-fdsn-station-text-compatibility-review.json)
- [`../evidence/reports/2026-08-13-fdsn-station-text-compatibility-implementation.json`](../evidence/reports/2026-08-13-fdsn-station-text-compatibility-implementation.json)
- [`../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v3.json`](../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v3.json)
- [FDSN Web Service Specification Commonalities 1.2](https://www.fdsn.org/webservices/FDSN-WS-Specification-Commonalities-1.2.pdf)
- [FDSN fdsnws-station 1.1](https://www.fdsn.org/webservices/fdsnws-station-1.1.pdf)
