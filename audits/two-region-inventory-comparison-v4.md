# Version-4 FDSN-compatible two-region inventory comparison

## Scope

This is a single-use Iteration 0 station-metadata comparison registration. It
does not request waveforms, activate capture, select a region, qualify a
provider, measure warning latency, or create an earthquake detector or warning
capability.

Canonical registration:
[`2026-08-13-two-region-inventory-comparison-registration-v4.json`](2026-08-13-two-region-inventory-comparison-registration-v4.json).
ADR-0014 and ADR-0013 govern the corrected wire/parser behavior; ADR-0008 and
ADR-0009 continue to govern authenticated transport and split failure
isolation.

## Exact request order

Every canonical hash is SHA-256 over `GET`, a line feed, the exact URL, and a
final line feed. The only URL change from version 3 is removal of the terminal
`Z` from both percent-encoded FDSN query-time values.

| Order | Request | Candidate | Family | Canonical SHA-256 |
|---:|---|---|---|---|
| 1 | `geonet_nz_bh` | GeoNet `NZ` | `BH?` | `562525987d2644ee7a40b486598af180abb61a1b5cfc5490197a935091ab50ce` |
| 2 | `geonet_nz_hh` | GeoNet `NZ` | `HH?` | `5b3075c99bcf6a8eb25cc8336aea6f166489534014a27b83f38b9e15b74bbc53` |
| 3 | `geonet_nz_bn` | GeoNet `NZ` | `BN?` | `610a08d43582c4baa43d2204a4d4957672f12b0403ecaa819b7ec46551546458` |
| 4 | `geonet_nz_hn` | GeoNet `NZ` | `HN?` | `bbc8c446ac49139b6a3225e5cfebfe32dc678539e42d53e35851a4e78e2f99e3` |
| 5 | `geofon_cx_bh` | GEOFON `CX` | `BH?` | `e89e99efe2d9093228ae5a7f85348f595c3d543643ee0ebcf7ce4b2ef85f579b` |
| 6 | `geofon_cx_hh` | GEOFON `CX` | `HH?` | `f126ba01c9b337846a1428102cead419b8115969d783c13f9a96d81826dff07f` |
| 7 | `geofon_cx_bn` | GEOFON `CX` | `BN?` | `1ac23252f9800d3a89cdf1c43834df86a2373ff7003b29b4e8594453bac42b88` |
| 8 | `geofon_cx_hn` | GEOFON `CX` | `HN?` | `de1f032d97d42abb195c521c8dfbb7388556e1a1624c55af8998436755ff820f` |

## Queue, resource, and failure behavior

There is no queue or background service in this audit command. One synchronous
request runs at a time. Each request has one DNS operation, one first-address
connection attempt, zero retries, and a closed connection. A failed request
stops its candidate. The independent candidate may run only after a candidate-
local failure; authentication/access-control/rate-limit/redirect/cookie/
upgrade/encoding/retention/total-deadline signals stop globally.

Limits remain 2 MiB per response, 8 MiB per candidate, 16 MiB total, 15,000
rows per response, 50,000 rows per candidate, 10-second connect, 15-second
read/write stall, 45-second candidate monotonic, and 90-second total monotonic.
Raw bodies, certificates, credentials, and waveform data are never persisted.

## Required preflight

The registration alone is not live eligibility. Before any resolver is built,
the version-4 shared-engine implementation, suffix-free synthetic fixture,
strict result reader, historical regressions, deterministic stable fuzz gate,
full clean-commit aggregate, dependency hashes, fresh ten-source review,
single-use validity, clean worktree, and create-new result path must all pass.
Any mismatch fails before provider access.
