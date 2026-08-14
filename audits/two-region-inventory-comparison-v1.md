# Two-region metadata inventory comparison protocol version 1

Protocol identifier: `eew.region-inventory-comparison-protocol/1`

Machine registration:
[`2026-08-12-two-region-inventory-comparison-registration.json`](2026-08-12-two-region-inventory-comparison-registration.json)

Status: frozen for implementation review, **not authorized for live execution**.

## Purpose and claim boundary

This Iteration 0 protocol compares one frozen day of channel-level station
metadata for two plausible first-region candidates:

1. the GeoNet `NZ` network footprint in Aotearoa New Zealand; and
2. the GEOFON `CX` IPOC network in northern Chile.

The comparison is deliberately metadata-only. It can show which requested
broadband/high-rate and strong-motion channel identities, sample rates, units,
sensor descriptions, coordinates, and metadata epochs each HTTPS station
service reports for the reference interval. It cannot establish real-time
stream availability, packetization, transport latency, continuity, operational
reliability, provider authenticity beyond ordinary Web PKI, raw-retention
rights, scientific sufficiency, or a preferred region.

No FDSN dataselect, SeedLink, waveform, event, or GNSS request is permitted.
The prior EarthScope registrations and observations remain frozen and are not
retried or widened.

## Why these candidates are registered

GeoNet documents a separate HTTPS near-real-time FDSN service, warns that its
recent data can be incomplete, and documents the `NZ` station service, channel
selectors, sample-rate/unit fields, and unrestricted station metadata. Its
public SeedLink endpoint requires contacting GeoNet, so SeedLink is explicitly
outside this registration.

GEOFON documents an HTTPS FDSN station service and an open real-time SeedLink
service. The CX network page identifies northern Chile, broadband instruments
and accelerometers, near-real-time telemetry, network DOI
`10.14470/PK615318`, and freely distributed broadband data. The same page lists
the formal terms/rights field as unknown, while GEOFON states that waveform
terms are set by each data provider. Therefore this registration permits only
public station metadata; it makes no raw-waveform retention or redistribution
decision.

These facts make the pair worth a bounded inventory comparison. They do not
select either region or establish equivalence between the two provider paths.

## Frozen requests

Canonical request identity is SHA-256 over UTF-8 bytes
`GET\n<exact-url>\n`.

### Aotearoa New Zealand / GeoNet

```text
GET https://service-nrt.geonet.org.nz/fdsnws/station/1/query?network=NZ&channel=BH%3F%2CHH%3F%2CBN%3F%2CHN%3F&starttime=2026-08-12T00%3A00%3A00Z&endtime=2026-08-13T00%3A00%3A00Z&level=channel&includerestricted=false&format=text&nodata=204
```

Request SHA-256:
`32453fd51ce17433f4ed16a97d25b2c5c448c96b6a4301d67f888f9854544e21`.

### Northern Chile / GEOFON CX

```text
GET https://geofon.gfz.de/fdsnws/station/1/query?network=CX&channel=BH%3F%2CHH%3F%2CBN%3F%2CHN%3F&starttime=2026-08-12T00%3A00%3A00Z&endtime=2026-08-13T00%3A00%3A00Z&level=channel&includerestricted=false&format=text&nodata=204
```

Request SHA-256:
`d573ddcbbc0ea5be92c0680f83b350ab17330879246bfc96f1573e3313a75101`.

Both requests use FDSN `fdsnws-station` 1.1 semantics over HTTPS and request
plain-text channel-level metadata overlapping the same frozen UTC interval.
The identical channel families are `BH?`, `HH?`, `BN?`, and `HN?`. Absence of a
family is a result, not permission to widen the selector.

## Execution bounds

| Property | Frozen value |
|---|---:|
| HTTPS GET requests | exactly two, serially |
| Connections | at most one per request |
| Redirects | zero |
| Retries | zero |
| Credentials/cookies | none |
| Maximum response per candidate | 8,388,608 bytes |
| Maximum total response bytes | 16,777,216 bytes |
| Connect timeout | 10 seconds |
| Read timeout | 15 seconds |
| Candidate deadline | 45 monotonic seconds |
| Total deadline | 90 monotonic seconds |
| Accepted HTTP result | `200` with bounded text or `204` with no body |
| Raw response persistence | forbidden |

The future executor must use platform trust roots, verify the requested host,
send user agent `eew-iteration0-inventory-compare/0.1`, and reject redirects,
authentication challenges, cookies, compression bombs, unexpected media types,
or a response that exceeds the bound before allocation completes. It must not
fall back from HTTPS.

## Validation and result contract

The response parser must be a bounded, shared production/test entry point before
execution. It accepts the FDSN channel-text header and exact pipe-delimited rows.
Every row retains:

- network, station, location, and channel codes;
- latitude, longitude, elevation, and depth;
- azimuth and dip;
- exact sensor description;
- scale, scale frequency, and exact reported scale units;
- sample rate;
- start and optional end UTC metadata epochs.

Unknown units remain unknown. Original identity strings remain exact; any
canonical form is separate. Duplicate identity/epoch rows, wrong networks,
unrequested channels, invalid numbers/timestamps, non-finite values, reversed
epochs, extra/missing columns, malformed UTF-8, oversized lines, or trailing
non-data text fail the candidate result.

The future append-only result schema is
`eew.region-inventory-comparison-observation/1`. It must include the registration
identity, implementation commit, exact URL/request hashes, resolved IPs, TLS
protocol and peer-certificate SHA-256, UTC and monotonic boundaries, HTTP status,
response size/hash, parsed rows, per-family/station counts, missing families,
all failures, retention flags, and qualification flags. A `204` is preserved as
an explicit empty inventory. Failure of either candidate makes the comparison
verdict `insufficient_evidence`; it never triggers retry, widening, or ranking.

## Documentation evidence and expiry

Eight official documentation pages were retrieved over HTTPS and hashed as raw
response bytes on `2026-08-12T22:53:42.853Z`. Their URLs, byte lengths, media
types, and SHA-256 values are frozen in the machine registration. They cover:

- [GeoNet FDSN services](https://www.geonet.org.nz/data/access/FDSN),
  [data policy](https://www.geonet.org.nz/policy), and
  [waveform access](https://www.geonet.org.nz/data/types/seismic_waveforms);
- [GEOFON FDSN services](https://geofon.gfz.de/waveform/webservices/fdsnws.php),
  [CX/IPOC network metadata](https://geofon.gfz.de/waveform/archive/network.php?ncode=CX),
  [legal notice](https://geofon.gfz.de/imprint/), and
  [SeedLink service](https://geofon.gfz.de/waveform/seedlink.php);
- the [FDSN web-service specification index](https://www.fdsn.org/webservices/).

The registration expires after `2026-08-19T23:59:59Z`. Before any execution, a
human maintainer must review all eight current documents, the exact executor
commit, dependency/license changes, parser tests, and this unchanged
registration. A byte-hash change is a review trigger, not automatic evidence of
a material terms change. Any material endpoint, service, terms, rights,
selector, bound, retention, or parser change requires a new registration.

## Stop rules and review disposition

Stop before contact if the executor is absent or changed after review, the
registration expired, human approval is not recorded, a documentation source is
unavailable, the terms/rights ambiguity cannot be preserved, or the exact
requests cannot be honored. Stop during execution on any redirect,
authentication request, certificate failure, timeout, second connection,
unexpected status/content, bound violation, raw persistence need, or parser
error. Do not retry.

Repository review confirms that this registration is internally consistent with
ADR-0002 and the current publication boundary. It does **not** record human
maintainer/legal approval and therefore does not authorize execution.

## Next bounded action

Implement a single-purpose Rust `xtask` executor and strict result validator for
this exact registration, with local HTTPS/mock fixtures and no live execution.
Do not add a daemon/provider adapter, request waveform bytes, select a region,
authorize Iteration 0.5, or begin scientific processing.
