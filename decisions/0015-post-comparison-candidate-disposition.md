# ADR-0015 - Post-comparison candidate disposition and screening boundary

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; R1, R2,
  R6, R7, R10, R12, R15, R16; OQ10
- Supersedes: GeoNet's role as an immediately executable comparison candidate
  under ADR-0007, ADR-0009, and ADR-0014; those decisions, registrations,
  results, readers, and consumed authorities remain immutable

## Context

Iteration 0 cannot select a first region until at least two serious candidates
are compared across public real-time access, channel/instrument inventory,
strong motion, packetization and latency, continuity, metadata, truth data,
terms, cost, and regional hazard requirements.

Three independently registered metadata lineages contacted GeoNet's documented
near-real-time FDSN station service. Version 2's broad request, version 3's
explicit-`Z` split `BH?` request, and version 4's suffix-free FDSN-compatible
split `BH?` request all reached authenticated HTTP and returned HTTP 400. The
retained safe diagnostics say only `Bad Request`; raw bodies were intentionally
not retained, no request was retried, and no evidence identifies the rejected
parameter. Further speculative variations would be endpoint probing, not a
registered comparison.

Version 4 resolved ADR-0013's separate parser mismatch. GEOFON returned the
same 8,903-byte `BH?` body hash seen by version 3, and the corrected parser
accepted it into 69 rows. All four `CX` requests completed: `BH?` and `HH?`
produced 138 rows across 23 station identifiers, while `BN?` and `HN?` both
returned HTTP 204. This is useful metadata and compatibility evidence, but it
does not establish a public real-time stream, latency, continuity, waveform
rights, or a strong-motion track.

The earlier EarthScope SeedLink preflight negotiated SeedLink 4.0 but its exact
`INFO STREAMS IU_ANMO *` query returned no station match. That consumed result
does not show that EarthScope or every US regional network is infeasible; it
shows that a candidate must be screened and registered by exact current service
and network evidence before another contact.

A disposition is required now to prevent repeated endpoint-specific fixes from
masquerading as progress while preserving a path to complete Iteration 0 if a
different legally accessible candidate exists.

## Decision drivers

- Scientific effect: retain candidates only when public data can plausibly
  support independently scored point-source and direct-motion tracks; absence
  of `BN?`/`HN?` is adverse evidence, not permission to assume other channels.
- Critical-path latency: require documented real-time transport before any
  latency sampling; station metadata alone cannot establish warning latency.
- Reliability/failure containment: consumed commands remain single-use and no
  ad hoc retry, selector widening, fallback host, or raw-body retention is
  allowed.
- Determinism/replay: future requests must be hash-frozen before contact and
  write a new schema/path lineage with strict read-back.
- Licensing/data/patent/FTO: provider/network access, local retention,
  attribution, and redistribution must be explicit; public reachability is not
  a licence.
- Security/privacy: documentation review precedes endpoint contact; no
  credential, proxy, cookie, redirect, decompression, or unbounded parser enters
  the audit path.
- Operational cost and staffing: screen cheaply using official documentation
  before implementing another provider-specific executor or spending a
  single-use observation.
- Migration/compatibility: versions 1-4 and EarthScope audit formats remain
  readable and immutable; a replacement is a new candidate lineage, not a
  reinterpretation.

## Options considered

### Retry or debug GeoNet with more query variants

This could try StationXML, omit selectors, change time windows, use the archive
host, follow generated links, or preserve more error text. Three registered
forms have already returned HTTP 400 and no retained evidence selects one safe
variation. Repeating until success would create outcome-driven protocol design
and violate consumed single-use authority. Rejected unless GeoNet supplies a
current exact request or its official documentation materially changes; either
event requires a new ADR and registration.

### Select northern Chile/GEOFON now

The version-4 station metadata is the first complete candidate result and proves
FDSN parser compatibility. It also observes no `BN?` or `HN?` rows in the exact
interval and says nothing about live stream exposure, latency, continuity,
catalog/ground-motion truth, GNSS, storage cost, or provider/network rights.
Selecting it would silently treat a metadata component result as the full
Iteration 0 audit. Rejected.

### Declare the entire first-region audit externally blocked now

Provider permission and time-based live evidence are external inputs, but the
repository has not yet completed a current official-document screen of other
serious region/provider pairs. That bounded work can eliminate unsuitable
candidates without endpoint contact or speculative ingestion code. Declaring a
global block now would be premature. Rejected for the current checkpoint.

### Retire this GeoNet audit endpoint and perform a documentation-first screen

Stop all further use of the consumed GeoNet requests, retain GEOFON/CX as a
measured but unselected/degraded benchmark, and screen other serious candidates
using only current official documentation before choosing any new request.
Selected.

## Decision

1. Retire `service-nrt.geonet.org.nz` from further Iteration 0 comparison
   execution under the current evidence. It is not declared permanently
   incompatible; it becomes eligible only after an external exact-request
   clarification or material official-document change, followed by a new ADR.
2. Retain northern Chile/GEOFON `CX` as a measured metadata benchmark with
   `BH?`/`HH?` present and `BN?`/`HN?` absent for the registered interval. It is
   not selected or provider-qualified.
3. Perform one bounded documentation-only candidate screen before another
   provider endpoint is contacted. The screen must compare at least three
   plausible region/provider pairs and use only official provider, network,
   terms, protocol, catalog, geodetic, and ground-motion documentation.
4. A candidate passes the screen only if evidence identifies:
   - an official public station-inventory path and a separately documented
     real-time transport path;
   - plausible broadband/high-rate and strong-motion coverage, without
     inferring real-time availability from archive inventory;
   - access, attribution, local-retention, and redistribution dispositions,
     with unknowns carried as blockers;
   - catalog/phase, instrumental ground-motion truth, GNSS, and regional-hazard
     evidence or explicit unsupported/degraded classifications;
   - a bounded no-credential observation compatible with the audit security
     controls; and
   - no requirement to implement waveform decoding or scientific processing
     merely to establish inventory viability.
5. The screen emits a versioned machine record and human report. It may select
   one replacement for registration or conclude `insufficient_evidence` or
   `externally_blocked`; it cannot select the first region.
6. Any later live metadata or real-time preflight requires a new immutable ADR,
   exact request registration, current source review, deterministic fixture,
   clean implementation/evidence commit, single-use authority, and append-only
   output. Existing commands may never be retried.

## Consequences

### Positive

- Stops an unproductive retry loop while preserving all negative evidence.
- Treats GEOFON's successful parser/inventory result and missing strong-motion
  families honestly.
- Moves the next decision upstream to legal/data plausibility before code or
  provider contact.
- Leaves a bounded path to complete Iteration 0 if another public candidate is
  supportable.

### Negative

- Region selection and Iteration 0.5 remain blocked while screening and any
  later measured audit are incomplete.
- A new candidate may require a new transport or metadata format rather than
  reusing the FDSN text executor unchanged.
- Documentation cannot establish actual packetization, latency, continuity, or
  availability; later single-use observation remains necessary.

### Unknown/residual risk

- No other candidate may expose both useful strong-motion and legally usable
  real-time data.
- Official documents may omit retention/redistribution or operational limits.
- A documentation-pass candidate may still fail its exact metadata or stream
  preflight.
- GEOFON/CX's absent strong-motion families may make direct-motion support
  unavailable even if its live transport is otherwise usable.
- Provider-specific formats or authentication could exceed the bounded audit
  security posture and produce an external block.

## Validation and rollback

- Registered benchmark/gate: strict documentation-screen record with at least
  three candidates, exact official URLs, retrieval timestamps, content hashes,
  field-level evidence/unknowns, and all qualification fields false.
- Success criterion: one candidate is documented well enough to justify a new
  exact metadata/transport registration, or the screen names the external input
  missing for every candidate without contacting a service endpoint.
- Failure/rollback trigger: unregistered endpoint access, retry of consumed
  authority, inferred real-time/rights claims, hidden unknowns, or candidate
  ranking after protected/live outcomes. Discard eligibility, retain negative
  evidence, and return to documentation screening.
- Compatibility plan: preserve readers and hashes for EarthScope and inventory
  comparison versions 1-4. A new candidate uses a new registration/result
  lineage and only reuses shared bounded components proven format-compatible.

## Provenance

- [`../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.json`](../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.json),
  SHA-256 `072c9d3fc88c7d341b2eef72ce00540db8c8d65a933ee0b73dc68da1932308bc`
- [`../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v3.json`](../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v3.json),
  SHA-256 `05a40099bc5e293e05c898304b8a4eb2998309115bec877d4025fb37b7e9976f`
- [`../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v4.json`](../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v4.json),
  SHA-256 `a59a3f6d0f0ae25bcdb9d9e528e394236219ba0699143af073e7acaeb83e3eab`
- [`../evidence/reports/2026-08-12-earthscope-provider-audit-attempt.json`](../evidence/reports/2026-08-12-earthscope-provider-audit-attempt.json),
  SHA-256 `c1b1a578114adf174085e2ff9ad52ff69c9ffb7f378ac65abde4a5917b9d493a`
- [`../evidence/reports/2026-08-12-earthscope-provider-inventory-observation.json`](../evidence/reports/2026-08-12-earthscope-provider-inventory-observation.json),
  SHA-256 `95b590584e0ad5a51d728859a7a3e5ebc12259959405dd9ef2655c49d0f5153f`
- [`0013-fdsn-station-text-time-and-header-compatibility.md`](0013-fdsn-station-text-time-and-header-compatibility.md)
- [`0014-fdsn-compatible-inventory-comparison-successor.md`](0014-fdsn-compatible-inventory-comparison-successor.md)
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md)
- [`../planning/06-risks-and-open-questions.md`](../planning/06-risks-and-open-questions.md)
