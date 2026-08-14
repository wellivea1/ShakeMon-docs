# Authorized two-region metadata inventory comparison protocol version 2

Protocol identifier: `eew.region-inventory-comparison-protocol/2`

Machine registration:
[`2026-08-13-two-region-inventory-comparison-registration-v2.json`](2026-08-13-two-region-inventory-comparison-registration-v2.json)

Status: frozen for implementation; one live execution is conditionally
authorized by ADR-0007 after the local transport and repository gates pass.

## Lineage and claim boundary

Version 2 supersedes only the live-execution disposition of
[`two-region-inventory-comparison-v1.md`](two-region-inventory-comparison-v1.md).
The version-1 registration (SHA-256
`fdbc36c8a1f2c68fb0df3ff9434f934e617ecd43ec4e7587e2dfb64a04e9d103`)
and its synthetic fixture result remain immutable.

The exact GeoNet `NZ` and GEOFON `CX` request URLs, interval, networks, and
channel families are unchanged. The observation remains station metadata only.
It cannot establish waveform availability, real-time continuity, one-way
latency, provider endorsement, retention/redistribution rights, scientific
sufficiency, region selection, operational qualification, or warning ability.

## Exact requests and ordering

Canonical request identity remains SHA-256 over UTF-8 bytes
`GET\n<exact-url>\n`.

1. GeoNet `NZ`, request SHA-256
   `32453fd51ce17433f4ed16a97d25b2c5c448c96b6a4301d67f888f9854544e21`.
2. GEOFON `CX`, request SHA-256
   `d573ddcbbc0ea5be92c0680f83b350ab17330879246bfc96f1573e3313a75101`.

The complete URLs are frozen in the machine registration. Candidate two starts
only after candidate one fully validates. A failure stops the sequence; there is
no retry, address fallback, selector widening, or replacement request.

## Transport and HTTP contract

ADR-0008 is authoritative. The implementation uses direct proxy-free TCP,
Rustls TLS 1.2/1.3, platform trust decisions, SNI and hostname verification,
one address/connection attempt, and HTTP/1.1 with `Connection: close`.

The response header is limited to 65,536 bytes and 64 fields. The decoded body
is limited to 8,388,608 bytes per candidate and 16,777,216 bytes total. Accepted
body framing is one unambiguous Content-Length, bounded chunked encoding, or
connection close. A `200` must be identity-encoded `text/plain`; a `204` must
have no body. Redirect/location, authentication challenge, cookie, compression,
upgrade, ambiguous length, truncation, certificate error, plaintext response,
or timeout is a terminal failure.

All resolved addresses, the selected address, connected peer, TLS version and
cipher, leaf-certificate SHA-256, HTTP framing, response byte count/hash, and
phase/candidate/total monotonic timings are retained. Certificate and raw body
bytes are not retained.

## Bounds and deadlines

| Property | Frozen value |
|---|---:|
| Requests | 2, serial |
| Connection attempts | 1 per request |
| Redirects/retries | 0 / 0 |
| Credentials/cookies/proxies | none |
| Connect timeout | 10 seconds |
| Read/write stall timeout | 15 seconds |
| Candidate deadline | 45 monotonic seconds |
| Total deadline | 90 monotonic seconds |
| Response bytes | 8 MiB each, 16 MiB total |
| Header bytes/fields | 65,536 / 64 |
| FDSN line bytes/rows | 16,384 / 50,000 |
| Raw HTTP-body persistence | forbidden |

Deadlines use monotonic time. UTC timestamps label evidence but are never used
for timeout arithmetic. Platform resolver APIs may finish after a timed-out
helper thread; late results are discarded before any socket or output action.

## Authorization and execution readiness

ADR-0007 records the maintainer authorization. It does not confer provider
permission or legal clearance. Before contact, the executor must verify the
exact registration bytes/hash, its validity window, `execution_authorized`,
the exact output path, a clean committed implementation, and the absence of an
existing result. Authorization failure precedes resolver construction, DNS,
socket creation, and output creation.

Current official sources must be retrieved and hashed again immediately before
execution. A hash change requires recorded review; a material endpoint, access,
terms, selector, limit, or retention change requires another registration.

## Result and retention

The append-only result schema is
`eew.region-inventory-comparison-observation/2`. It preserves normalized rows,
unknown units, exact identities, summaries, all failures, request/response
hashes, execution commit, host/platform information, and false qualification
flags. Original response bytes are held only in bounded memory long enough to
hash, parse, normalize, and validate them, then dropped.

The fixed machine result path is
`internal/evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.json`.
Create-new semantics make an existing file a hard stop. A failure observation is
still written when safe and the command exits nonzero.

## Stop rules

Stop before contact if registration, time window, source review, implementation,
dependency graph, worktree, or output preconditions fail. Stop during execution
on the first transport, TLS, HTTP, framing, parser, bound, or deadline failure.
Never compensate by widening selectors, switching schemes/hosts, trying another
address, reconnecting, or retaining raw bytes.

## Provenance

- [`../decisions/0007-controlled-live-metadata-comparison-authorization.md`](../decisions/0007-controlled-live-metadata-comparison-authorization.md)
- [`../decisions/0008-inventory-comparison-https-transport.md`](../decisions/0008-inventory-comparison-https-transport.md)
- [`two-region-inventory-comparison-v1.md`](two-region-inventory-comparison-v1.md)
