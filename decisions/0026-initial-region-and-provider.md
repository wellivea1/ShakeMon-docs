# ADR-0026 - Metropolitan France and direct EPOS-France as the initial development path

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Phase B / Iteration 0; DP-1, DP-5, DP-13;
  SC-AD-01 through SC-AD-04, SC-AD-12, SC-AD-14, SC-CR-01, SC-CR-09;
  SEC-001
- Supersedes: none; prior provider-audit decisions and immutable observations
  remain valid in their original scope

## Context

The repository needs a real region and stream before it can implement and test
production acquisition, exact capture, metadata epoch joins, replay, and the
scientific path. Earlier one-use audits established strict parsers and several
metadata facts but intentionally did not select a region. The maintainer's
current execution contract authorizes conservative public metadata and short
waveform-development probes under documented provider conditions.

The bounded Phase B comparison observed current channel metadata and short live
record summaries for metropolitan France through EPOS-France and Southern
California `CI` through EarthScope, with SCEDC as the regional metadata/archive
authority. The complete measurements, request/response hashes, failed probes,
terms sources, and claim limits are retained in
`../evidence/reports/2026-08-13-current-region-provider-selection.{json,md}`.
No raw waveform byte was retained.

The two waveform samples were short and non-simultaneous. They are component
diagnostics, not a registered latency benchmark or prospective qualification.
EarthScope explicitly offers no continuity, completeness, or latency guarantee.
EPOS-France's direct endpoint is plaintext. No tested provider relayed the
selected France station during the bounded secondary check.

## Decision drivers

- Scientific effect: start with complete high-rate terrestrial and strong-
  motion channel families plus official regional metadata/catalog institutions.
- Critical-path latency: use the direct provider path that produced bounded
  low-single-digit record-end age, without generalizing beyond the sample.
- Reliability/failure containment: keep endpoint, region, security state, and
  source support explicit; never mask France loss with another region.
- Determinism/replay: capture exact received records and all session/receipt
  provenance before semantic transformation.
- Licensing/data/patent/FTO: use open EPOS-France data under its documented CC
  BY 4.0 policy with attribution; keep restricted campaigns excluded and
  external data rights separate from GPL-3.0-only source code.
- Security/privacy: send no credential over the plaintext primary; expose the
  unauthenticated transport state and add authenticated SeedLink 4 as an
  independent supported transport.
- Operational cost and staffing: implement one provider-generic adapter and a
  narrow initial stream set rather than a region-specific scientific fork.
- Migration/compatibility: preserve exact raw-capture and message readers; bind
  provider and region changes to versioned configuration/provenance.

## Options considered

### Metropolitan France through direct EPOS-France

Selected. Current official metadata exposed 183 `FR/HH?` stations, 58
`FR/HN?` stations, and 122 `RA/HN?` stations for the fixed interval. The live
three-station selection produced all nine requested 100 Hz sources. Official
EPOS-France policy gives an explicit open-data and attribution basis and
identifies restricted campaigns. Weaknesses are plaintext SeedLink 3.1, no
confirmed same-region secondary, and unconfirmed GNSS/offshore readiness.

### Southern California `CI` through EarthScope and SCEDC

Retained as the serious alternative and conformance provider. It offered a
larger observed broadband/high-rate/strong-motion inventory and authenticated
SeedLink 4 transport. The short live sample succeeded, but its record-end ages
were higher than the non-simultaneous France sample and cannot support a
general performance claim. EarthScope provides no continuity guarantee, and
capture/corpus rights require network-level review before reusable retention.

### Continue auditing without selecting a region

Rejected. The available evidence is sufficient for an experimental development
choice with explicit limitations. More audit ceremony would delay the product
path without converting a short comparison into operational qualification.

### Build a France-only protocol adapter

Rejected. It would make plaintext SeedLink 3 behavior an architectural
assumption, impede authenticated SeedLink 4 testing, and turn a provisional
development choice into a costly provider lock-in.

## Decision

Metropolitan France is the initial development region. EPOS-France direct
SeedLink at `rtserve.resif.fr:18000` is the primary development stream. The
initial admission profile targets explicitly configured open permanent-network
three-component `HH` and `HN` selections; it must not automatically enumerate
or subscribe to all advertised streams.

Southern California `CI` through `rtserve.earthscope.org:18500` is an
authenticated TLS SeedLink 4 development and conformance provider, not a France
failover. SCEDC remains the corresponding regional metadata/archive authority.
No same-region secondary provider is currently supported. Health and release
profiles must report that absence.

The production boundary must:

- preserve exact received SeedLink framing and miniSEED bytes before parsing;
- support SeedLink 3.1 and authenticated SeedLink 4 through one versioned,
  provider-generic interface;
- admit miniSEED 2 and 3 through a maintained standards implementation;
- join full FDSN identity to versioned StationXML metadata epochs;
- record endpoint, transport-security state, session, sequence, receipt UTC and
  monotonic time, data age, gap/overlap/duplicate/reorder outcomes, reconnect,
  and loss/backpressure events;
- bound every queue, frame, record, selection, retry, backoff, and capture;
- stop or degrade explicitly instead of silently dropping or substituting;
- keep raw capture separate from semantic observations and keep captured data
  outside tracked source paths; and
- require explicit experimental configuration and a permitted local retention
  policy before durable live raw capture.

This ADR does not select scientific coefficients, qualify a provider, authorize
public alerts, establish warning performance, or make captured provider data a
GPL artifact. Automated protective action remains absent and disabled.

## Consequences

### Positive

- Product work can proceed against a concrete legal and technical stream.
- The first slice covers both terrestrial high-rate and strong-motion classes.
- Authenticated SeedLink 4 remains a first-class test target despite the
  selected primary being SeedLink 3.1 plaintext.
- Region and transport limitations are observable rather than implicit.

### Negative

- The primary transport is unauthenticated and cannot safely carry credentials.
- There is no confirmed same-region failover.
- Supporting two protocol generations raises implementation and test cost.
- Public reusable waveform corpora need separate rights and provenance review.

### Unknown/residual risk

- Long-run continuity, loss, duplicate rates, clock quality, metadata-response
  correctness, station health, and workload remain unmeasured.
- GNSS, offshore, finite-source, and very-large-event exposure are insufficient.
- A short station sample may not represent provider-wide record age or load.
- Provider policy, endpoint behavior, or network composition may change.

## Validation and rollback

- Engineering gates: exact-byte capture round trip; deterministic local mock
  SeedLink 3/4 fragmentation and malformed-frame tests; miniSEED 2/3 admission;
  StationXML epoch joins; sequence wrap/gap/overlap/duplicate/reorder tests;
  bounded backpressure, reconnect, resume, outage, disk-full, and shutdown
  tests; TLS trust/hostname failures; warning-denied cross-platform CI.
- Research/sentinel reporting: continuous data age, gaps, reconnects, loss,
  station coverage, timing quality, and negative exposure. Sparse evidence is
  reported as insufficient rather than passed.
- Success criterion: CLI and daemon consume configured sources while immutable
  capture exactly reconstructs accepted wire records and every drop, stall,
  reconnect, security state, and metadata epoch is explicit.
- Rollback trigger: silent loss, unbounded memory/disk growth, ambiguous source
  identity, incorrect record reconstruction, hidden plaintext fallback,
  corrupt/stale metadata admission, or provider-policy conflict. Disable the
  provider profile without deleting immutable evidence or released readers.
- Compatibility plan: version provider configuration, raw frame envelopes,
  metadata snapshots, and semantic observations; never rewrite released
  capture in place.

## Provenance

- `../evidence/reports/2026-08-13-current-region-provider-selection.md`
- `../evidence/reports/2026-08-13-current-region-provider-selection.json`
- EPOS-France SeedLink, data-policy, restricted-data, and FDSN documentation
  linked in the report
- EarthScope SeedLink/station/terms and SCEDC archive/citation documentation
  linked in the report
- EarthScope `slinktool` 5.0.0, `libslink` 4.3.0, and `libmseed` 3.5.4 source
  identities retained in the machine record
- GNU GPL-3.0-only governs project code; provider data and third-party software
  retain their separate terms and licenses
