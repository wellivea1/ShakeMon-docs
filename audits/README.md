# Iteration 0 audits

This directory contains pre-registered, non-scientific audit protocols. Audit
observations and verdict reports live in
[`../evidence/reports/`](../evidence/reports/).

Current and historical protocols:

- [`provider-data-audit-v1.md`](provider-data-audit-v1.md)
- [`provider-inventory-query-v1.md`](provider-inventory-query-v1.md), with its
  [machine registration](2026-08-12-earthscope-provider-inventory-registration.json)
- [`two-region-inventory-comparison-v1.md`](two-region-inventory-comparison-v1.md),
  with its [frozen machine registration](2026-08-12-two-region-inventory-comparison-registration.json);
  it is metadata-only and not authorized for execution
- [`two-region-inventory-comparison-v2.md`](two-region-inventory-comparison-v2.md),
  with its [superseding machine registration](2026-08-13-two-region-inventory-comparison-registration-v2.json);
  it preserves the exact requests and conditionally authorizes one metadata-only
  execution after the accepted local transport gates
- [`two-region-inventory-comparison-v3.md`](two-region-inventory-comparison-v3.md),
  with its [split-request machine registration](2026-08-13-two-region-inventory-comparison-registration-v3.json);
  it preserves the adverse version-2 result; its one execution is consumed and
  insufficient
- [`two-region-inventory-comparison-v4.md`](two-region-inventory-comparison-v4.md),
  with its [FDSN-compatible machine registration](2026-08-13-two-region-inventory-comparison-registration-v4.json);
  its one execution is consumed: GeoNet returned HTTP 400, GEOFON returned 138
  `BH?`/`HH?` rows and no `BN?`/`HN?` rows, and the comparison remained
  insufficient; it is not eligible for retry
- [`provider-candidate-document-screen-v1.md`](provider-candidate-document-screen-v1.md),
  with its [exact-source machine registration](2026-08-13-provider-candidate-document-screen-registration-v1.json);
  its first request triggered the frozen global cookie stop and its failed
  result is immutable
- [`provider-candidate-document-screen-v2.md`](provider-candidate-document-screen-v2.md),
  with its [successor machine registration](2026-08-13-provider-candidate-document-screen-registration-v2.json);
  it carries forward the consumed page by exact hash, registers only the 28
  untouched official pages, applies ADR-0016's no-state response-cookie rule,
  and forbids every provider data endpoint
- [`france-seedlink-documentation-clarification-v1.md`](france-seedlink-documentation-clarification-v1.md),
  with its [one-source machine registration](2026-08-13-france-seedlink-documentation-clarification-registration-v1.json);
  its request is consumed and insufficient after a diagnosed local native-
  argument shift prevented registered body review; it contacted no provider
  endpoint or follow-up link
- [`france-seedlink-documentation-clarification-v2.md`](france-seedlink-documentation-clarification-v2.md),
  with its [direct-Rust one-source registration](2026-08-13-france-seedlink-documentation-clarification-registration-v2.json);
  its one official-page request is consumed and passes, documents an exact
  endpoint for a later identity-only preflight, contacted no provider endpoint,
  and retained no page
- [`france-seedlink-identity-v1.md`](france-seedlink-identity-v1.md), with its
  [one-use machine registration](2026-08-13-france-seedlink-identity-registration-v1.json);
  its exact clean integration gate passed, its single HELLO-only authority is
  consumed without retry, and the strict result observes SeedLink 3.1 while
  leaving every qualification field false; ADR-0020's separately bounded
  offline legacy INFO outer-framing parser and sanitizer gate now pass, but no
  INFO command or miniSEED/XML inventory reader is authorized
- [`france-seedlink-streams-info-v1.md`](france-seedlink-streams-info-v1.md),
  with its [expiring one-use machine registration](2026-08-13-france-seedlink-streams-info-registration-v1.json);
  its clean 220-test integration gate passed and its one no-retention
  same-session `HELLO`/`INFO STREAMS` attempt is now consumed without retry;
  the endpoint returned 512 complete frames without the registered final marker,
  so the typed result is `missing_final_frame`, no parser or inventory summary
  was retained, and it is not an acquisition adapter, accepted inventory,
  capture authority, or provider qualification; ADR-0024 classifies this as an
  insufficient registered client ceiling for an unpaginated full listing,
  permanently forbids retry, and authorizes no successor request
- [ADR-0025](../decisions/0025-france-fdsn-station-metadata-preflight.md)
  freezes the four-request France FDSN station-metadata contract; its
  live-disabled caller, strict reader, deterministic fixture, injected failures,
  and local sanitizer evidence are implemented, but no request has been made
  through that profile and no inventory or qualification follows
- [`raw-capture-feasibility-spike-plan-v1.md`](raw-capture-feasibility-spike-plan-v1.md),
  a planning-only hard-gate contract whose current execution disposition is
  `no_go`

The inventory-only registration has been executed once. Its append-only
[human](../evidence/reports/2026-08-12-earthscope-provider-inventory-observation.md)
and [machine](../evidence/reports/2026-08-12-earthscope-provider-inventory-observation.json)
results record `no_station_match`; the frozen registration remains unchanged.

The version-1 two-region comparison registration fixes one GeoNet `NZ` and one
GEOFON `CX` HTTPS station-metadata request. Its strict serial executor, parser,
result validator, and synthetic-fixture transport exist; it remains immutable
and unauthorized. ADR-0007 records later maintainer authorization through a
version-2 lineage. ADR-0008's direct authenticated HTTPS implementation and
local generated-CA/failure gates pass. The exact eight-source recheck found no
material change, and the version-2 command was then executed exactly once.
GeoNet returned an unregistered HTTP 400, the executor wrote append-only failure
evidence, and the frozen stop policy left GEOFON unattempted. The version-2
registration and output must never be executed again or replaced. The
authorization did not permit waveform access or raw-body retention.

Version 3 then split each candidate into four family-specific requests and
isolated candidate-local failures. It ran once: GeoNet returned HTTP 400 and
GEOFON returned HTTP 200 whose first row failed the registered timestamp
grammar. No request was retried and no raw body was retained. ADR-0013 records
and implements the normative FDSN time/header correction. ADR-0014's version-4
successor was subsequently executed once with the consumed result summarized
above; registration was not live eligibility and the result selected no region.

An audit is not a production provider adapter, captured-latency replay, or public
candidate. Raw provider payloads must not be committed here.
