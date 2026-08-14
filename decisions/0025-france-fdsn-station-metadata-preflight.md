# ADR-0025 - France FDSN station-metadata preflight contract

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; E
  transport/parser/evidence invariants; SC-RS-03, SC-RS-09, SC-RS-10; R1,
  R2, R6, R7, R12, R15, R16; SEC-001
- Supersedes: ADR-0024 only for the exact next metadata design; all consumed
  SeedLink authorities, observations, parsers, and results remain immutable

## Context

ADR-0024 classified the sole France `INFO STREAMS` attempt as
`registered_ceiling_insufficient_for_full_streams_response`. The exact
RingServer source produces one unpaginated stream listing and has no response-
size cap equivalent to the project's 512-frame ceiling. Both France SeedLink
authorities are permanently consumed, so retrying the command or merely raising
the ceiling is forbidden.

Previously retained official Epos-France documentation identifies
`https://seisdata.epos-france.fr/fdsnws/station/1` as the complete-metadata
service for broadcast real-time streams. The same retained evidence states
that network metadata are public, distinguishes temporary restricted campaigns,
documents mainland RLBP broadband coverage and permanent RAP accelerometric
coverage, and gives FDSN examples for `BH?`, `HH?`, and French `HN?` channel
families. The official page reviewed in ADR-0018 lists eleven permanent network
codes, but only `FR` and `RA` have an exact retained metropolitan-France role
and channel-family example sufficient for this preflight.

The retained FDSN Commonalities 1.2 and station 1.1 specifications, and the
implemented ADR-0013 parser, establish a strict suffix-free UTC query profile,
inclusive metadata-epoch intersection, two exact channel-text header spellings,
bounded comments, preserved original identity and timestamp text, semantic
duplicate detection, and exact network/channel-family validation. ADR-0008 and
ADR-0018 already provide a direct Rustls, platform-verifier, HTTP/1.1 transport
without proxy, redirect, retry, decompression, cookie state, or credentials.

This review used only retained internal evidence and the clean local source at
commit `6bab11549737f9212f810272a264c12258d1ac9b`. It did not resolve, query,
connect to, or otherwise contact the provider service or any official page.
No metadata response, inventory, waveform, or catalog product was obtained.

A separate implementation decision is not needed because the selected design
reuses accepted transport and parser boundaries without changing the modular-
monolith architecture. A later network attempt still requires an expiring,
one-use registration created only after the disabled implementation and its
deterministic evidence pass at a clean commit.

## Decision drivers

- Scientific effect: learn only whether exact public channel metadata can be
  returned for a narrow historical interval; do not infer stream availability,
  station suitability, units, latency, or scientific performance.
- Critical-path latency: keep all work in synchronous, opt-in `xtask` audit
  tooling outside `eewd`, Tokio, capture, and every future scientific path.
- Reliability/failure containment: use four finite serial requests, one address
  attempt each, explicit monotonic deadlines, bounded bodies/rows, and no retry.
- Determinism/replay: freeze every URL, canonical request hash, HTTP request
  byte hash, parser profile, schema, bound, fixture, and output transition.
- Licensing/data/patent/FTO: retain only public metadata permitted by the
  reviewed policy, with attribution provenance; do not infer waveform capture
  or redistribution rights.
- Security/privacy: authenticate the server through TLS and hostname
  verification; send no credentials, cookies, identifiers beyond the declared
  user agent, or ambient proxy state; do not retain addresses or raw bodies.
- Operational cost and staffing: reuse the narrow tested transport and parser
  rather than create another client framework or add a dependency.
- Migration/compatibility: create a France-specific version-1 lineage and
  preserve every earlier FDSN comparison and SeedLink reader unchanged.

## Options considered

### Retry `INFO STREAMS` with a larger ceiling

Rejected. The authority is consumed, the response is unpaginated, and neither
the provider nor protocol publishes an adequate finite maximum. A larger guess
would violate ADR-0024 and could still fail after substantially more wire and
memory use.

### Query every documented permanent network and all four historical families

Rejected. The eleven network codes include overseas and regionally distinct
networks. Retained documentation does not map each one to this metropolitan-
France audit or document `BN?` coverage. Broadening the query would increase
provider load and produce metadata that cannot answer the registered question.

### Request StationXML in one combined query

Deferred. StationXML is useful for later response metadata, but it is a larger,
nested untrusted format for which this repository has no selected parser. It is
unnecessary to establish the channel identity and epoch surface at this stage.

### Use four narrow FDSN channel-text requests for `FR` and `RA`

Selected. The scope follows exact retained provider examples, fits the existing
strict text parser, exposes each network/family failure independently, and has
small auditable response limits.

## Decision

### Authority and scope

Implement a new, live-disabled `xtask` audit component named
`france_fdsn_metadata`. It may support a deterministic fixture immediately. It
must reject the live command before output reservation, DNS, socket creation,
or any provider byte while its registration path, registration hash,
implementation checkpoint, and source-review checkpoint constants are empty.

The intended commands are:

```text
cargo xtask provider-audit france-fdsn-station-metadata-v1-fixture \
  --temporary-output <new-target-directory> \
  --result-output <new-target-json>

cargo xtask provider-audit france-fdsn-station-metadata-v1 \
  --registration <exact-internal-registration-json> \
  --temporary-output <exact-new-target-directory>
```

The live form is not authorized by this ADR. It becomes eligible only after a
separate expiring one-use registration binds an exact clean implementation and
evidence commit. That registration may authorize at most the four requests
below once, serially, with no fallback. It does not authorize waveform,
availability, dataselect, event, SeedLink, `queryauth`, temporary-campaign,
GNSS, or follow-up requests.

### Exact metadata requests

All four requests use reference interval
`2026-08-12T00:00:00` through `2026-08-13T00:00:00`. These are FDSN UTC wire
values without a suffix. The parser treats epoch intersection with both bounds
as inclusive. The interval is a fixed metadata audit window, not a current-
availability or real-time-continuity observation.

The request order and exact URLs are:

| ID | Network/family | Exact URL | `SHA256("GET\\n" + URL + "\\n")` |
|---|---|---|---|
| `fr_bh` | `FR` / `BH?` | `https://seisdata.epos-france.fr/fdsnws/station/1/query?network=FR&channel=BH%3F&starttime=2026-08-12T00%3A00%3A00&endtime=2026-08-13T00%3A00%3A00&level=channel&includerestricted=false&format=text&nodata=204` | `42ab105c14ac21cbc9cf434dc745dc4d72cc5a145236ac1140c5d5462577fd17` |
| `fr_hh` | `FR` / `HH?` | `https://seisdata.epos-france.fr/fdsnws/station/1/query?network=FR&channel=HH%3F&starttime=2026-08-12T00%3A00%3A00&endtime=2026-08-13T00%3A00%3A00&level=channel&includerestricted=false&format=text&nodata=204` | `80f5948793d91105fac89bb58b74c5aa108ae6bc9b9d6c4945b445f443c63136` |
| `fr_hn` | `FR` / `HN?` | `https://seisdata.epos-france.fr/fdsnws/station/1/query?network=FR&channel=HN%3F&starttime=2026-08-12T00%3A00%3A00&endtime=2026-08-13T00%3A00%3A00&level=channel&includerestricted=false&format=text&nodata=204` | `d6141081e8c792a01ae19a2fa79adb1548f56baa4a4fff981115d8b413a2cc3f` |
| `ra_hn` | `RA` / `HN?` | `https://seisdata.epos-france.fr/fdsnws/station/1/query?network=RA&channel=HN%3F&starttime=2026-08-12T00%3A00%3A00&endtime=2026-08-13T00%3A00%3A00&level=channel&includerestricted=false&format=text&nodata=204` | `d170e261b335e94cfb15c24212df5c20ee84a01fdc32b62a033597cfca880443` |

Each canonical request is 211 UTF-8 bytes. The exact HTTP/1.1 rendering uses
the origin-form target in the URL, CRLF line endings, and only these headers in
this order:

```text
Host: seisdata.epos-france.fr
User-Agent: eew-iteration0-france-fdsn-metadata/0.1
Accept: text/plain
Accept-Encoding: identity
Connection: close
```

Each complete rendered request is 342 ASCII bytes. In table order, its SHA-256
is respectively `bf3de0fb720d32eaf3ac4f466ac9ac52fcd116633d81c120eaaa6e44a3640ac2`,
`32b7dc7427c115c98633769db0d59f65737c42d99733ad4e30d2f054b74fed70`,
`85bcd8c13dd96389ed69f98a00f982747809de52d753864e217c0456538b0ca4`,
and `a491da89d1c774a16a7ec42e0f1ff3a6a5dc32ebcbe10b7961eec9b2fde8f58e`.
No authorization, cookie, conditional, range, referer, origin, forwarding, or
client-generated tracing header is permitted.

### Transport and ordering

- Use the accepted ADR-0008/ADR-0018 direct Rust transport: Rustls 0.23.42,
  platform verifier 0.7.0, SNI and exact hostname verification, TLS 1.2/1.3,
  and ALPN `http/1.1` only.
- Do not read proxy variables. Permit no proxy, plaintext fallback, HTTP/2,
  early data, client authentication, redirect, retry, decompression, pooling,
  connection reuse, or TLS key logging.
- For each request perform at most one DNS resolution, select only the first
  deduplicated resolver address, and attempt exactly one connection. Do not
  retain resolved or peer address values; retain only counts and peer-match
  evidence.
- Close each connection after its single response. Start the next request only
  after the prior response is fully read, validated, normalized, and added to
  the in-memory attempt.
- A request-local transport, HTTP, bounds, or parse failure stops all remaining
  requests because this version has one candidate. There is no fallback or
  second address. Successfully normalized earlier rows may remain in the final
  incomplete evidence, but they cannot produce a completeness or inventory-
  acceptance claim.
- Use UTC only for evidence labels. Use an injected monotonic clock for phase
  and candidate/total deadlines. Never subtract UTC from monotonic time.

### Frozen bounds

| Bound | Value / behavior |
|---|---|
| Request count | exactly 4 maximum, serial, zero retries |
| Connections | 1 maximum per request; 4 maximum total |
| Connect timeout | 10 seconds per request, also clipped to the remaining candidate budget |
| Read/write stall timeout | 15 seconds per operation, also clipped to the remaining candidate budget |
| Candidate/total deadline | one 45-monotonic-second budget across all four requests |
| Header bytes / fields | 65,536 bytes / 64 fields per response |
| Body bytes | 2,097,152 per response; 8,388,608 total |
| Line bytes | 16,384 including accepted line content bound |
| Rows | 15,000 per response; 50,000 total |
| Normalized FDSN error input / reason | 16,384 bytes / 160 bytes |
| Registration / observation | 65,536 bytes / 67,108,864 bytes |

The four requests cannot run in parallel or reset the 45-second budget. Checked
arithmetic must reject counter overflow before using any accumulated byte, row,
connection, or time value.

### HTTP, parsing, identity, and retention

The existing strict HTTP/1.1 reader accepts only unambiguous content-length,
bounded chunked, or close-delimited framing. Redirect status, `Location`,
authentication challenge, `Set-Cookie`, protocol upgrade, non-identity content
encoding, conflicting length/framing, malformed headers, truncation, or a body
over its bound is a typed global stop. The documentation-page cookie exception
from ADR-0016 does not apply to this data-service query.

HTTP 200 is eligible only when the media type is `text/plain`, compared case-
insensitively before optional parameters, and the body passes the shared
ADR-0013 channel-text parser. HTTP 204 is eligible only with an empty body.
Every other status fails the request. A bounded safe first-line FDSN error may
be normalized for diagnostics, but raw error bodies and unsafe text are not
retained.

Each 200 response is parsed with exactly one expected network and one expected
channel family. Preserve the exact provider network, station, location,
channel, numeric, unit, sensor-description, and timestamp strings in normalized
rows; do not normalize identity case or invent blank values. Sort rows by the
existing canonical field order. Reject invalid UTF-8, missing/duplicate header,
malformed lengths/columns/numbers/times, unexpected network/family, invalid
identity, interval exclusion, semantic duplicate identity/epoch, row overflow,
and conflicting duplicates. Cross-request duplicate normalized rows are also a
typed failure rather than silently deduplicated evidence.

Raw HTTP headers and bodies may exist only in bounded process memory until the
response is validated, hashed, and normalized. Durable internal evidence may
contain body hashes, canonical normalized public metadata rows, their canonical
JSON hash, redacted transport evidence, counts, timings, and typed failures.
It must not contain raw bodies, cookie values, certificates, resolver or peer
addresses, credentials, waveform bytes, or environment state. Public metadata
retention must carry the reviewed Epos-France attribution provenance; it does
not establish rights for waveform capture or a future public corpus.

### Evidence, storage, and implementation boundary

Use schema identifiers
`eew.france-fdsn-station-metadata-registration/1`,
`eew.france-fdsn-station-metadata-protocol/1`,
`eew.france-fdsn-station-metadata-attempt/1`, and
`eew.france-fdsn-station-metadata-observation/1`. Rust structures deny unknown
fields, validate exact constants and hashes, and support strict read-back of
complete success and failure observations.

Reserve both the exact create-only temporary directory and final result path
before DNS. A collision, dirty worktree, expired/mismatched registration,
source-review drift, implementation drift, or missing clean-gate evidence must
fail before network access. Persist only the bounded normalized attempt, flush
and close it, read it back strictly, and atomically promote without clobbering
when the platform/filesystem supports same-volume atomic rename. A temporary
or incomplete file is never a valid observation, is never overwritten
automatically, and blocks another live attempt pending manual disposition. A
post-contact storage failure is a failed consumed attempt, not retry authority.

Implement only a cohesive France-specific caller above the existing HTTPS,
HTTP/1.1, FDSN parser, clock, hashing, Git-state, and create-only evidence
helpers. Do not mutate historical versions 1-4 or generalize a provider SDK,
plugin system, storage framework, async client, or daemon interface. Add no
crate or third-party dependency.

### Intentionally deferred

This decision does not select France, accept an inventory, prove live broadcast
membership, query current availability, authorize continuous polling, request
waveforms, inspect StationXML response stages, validate units or instrument
response, enable capture, change Iteration 0.5 `no_go`, or implement any
scientific or alerting capability. A completed metadata observation is still
component-only evidence.

## Consequences

### Positive

- Replaces the unbounded legacy listing with four exact, bounded, documented
  metadata questions.
- Reuses already-tested transport and parser code while keeping historical
  observations immutable.
- Keeps provider load, memory, wire bytes, retained evidence, and authority
  mechanically reviewable.
- Separates public metadata evidence from waveform rights and live stream
  availability.

### Negative

- Four TLS connections cost more than one combined query and may stop after an
  early failure.
- The narrow `FR`/`RA` and three-family scope can miss other valid French
  networks or channel families.
- Channel text is insufficient for later response removal or waveform unit
  admission and may require a separately reviewed StationXML stage.
- Platform trust, DNS, and atomic-rename guarantees are host/filesystem
  dependent.

### Unknown/residual risk

- The current endpoint, WADL, media type, size, rate policy, and response
  conformance remain unobserved.
- The FDSN result may include archival metadata not currently broadcast by the
  SeedLink service; no join has been authorized or performed.
- `FR` and `RA` may overlap in institutional responsibility or returned station
  identity in ways not visible from retained documentation.
- OS trust/revocation, DNS manipulation, provider-side IP logging, and hosted
  cross-platform behavior remain outside this local review.
- Reviewed CC BY 4.0/public-metadata statements still require attribution and
  do not constitute qualified legal advice or raw waveform permission.

## Validation and rollback

- Registered gate: exact URL/request/hash tests; deterministic four-response
  fixture; injected clock/resolver/connector/storage tests; generated-CA TLS;
  HTTP/parser properties and malformed corpus; strict attempt/result read-back;
  existing stable fuzz-smoke and an implementation-appropriate local sanitizer
  campaign; full clean `cargo xtask ci`.
- Success criterion: the disabled implementation cannot touch the network; the
  fixture preserves exact rows and hashes; every frozen request and bound is
  enforced; partial/failure evidence is strict and no-clobber; historical
  readers remain unchanged; and all local gates pass at a clean commit.
- Failure/rollback trigger: unexpected network access, request/hash drift,
  second address or retry, raw-body/address/credential retention, permissive
  parser behavior, duplicate suppression, unbounded allocation, historical
  artifact mutation, warning, or gate failure. Remove the new caller while
  retaining this ADR and review; keep live constants empty.
- Compatibility plan: preserve all released schemas/readers. Any query scope,
  date, parameter order, header, bound, parser, retention, retry, endpoint, or
  output change creates a new schema/protocol and registration.

## Provenance

- [`../evidence/reports/2026-08-13-france-fdsn-station-metadata-source-review.md`](../evidence/reports/2026-08-13-france-fdsn-station-metadata-source-review.md)
  and adjacent machine record
- [`../evidence/reports/2026-08-13-provider-candidate-document-screen-v2.json`](../evidence/reports/2026-08-13-provider-candidate-document-screen-v2.json),
  SHA-256 `ef37818e0489f26cc967f1e42a6fb3b0734b14bf272832adddffd9cf337e5eb9`
- [`../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json`](../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json),
  SHA-256 `c4047ff86d459db467e651a7f0c4d4a71c0c8fd1c6e1cc375cd7f07c5c234985`
- [`../evidence/reports/2026-08-13-fdsn-station-text-compatibility-review.json`](../evidence/reports/2026-08-13-fdsn-station-text-compatibility-review.json),
  SHA-256 `6e706700cb63a6414f11c58aeede6ca01e5191aa421e1bd6ff9c22e4d260b363`
- [FDSN Web Service Specification Commonalities 1.2](https://www.fdsn.org/webservices/FDSN-WS-Specification-Commonalities-1.2.pdf),
  retained review hash
  `4ffbcbebd66db7d75200edcee142e093d1bb48817c0951159567ed266446ca48`
- [FDSN fdsnws-station 1.1](https://www.fdsn.org/webservices/fdsnws-station-1.1.pdf),
  retained review hash
  `159159281b710d58bca826930f9deeedd0d66c0abc40b5e27ea4fadb0a35a755`
- [`0008-inventory-comparison-https-transport.md`](0008-inventory-comparison-https-transport.md)
- [`0013-fdsn-station-text-time-and-header-compatibility.md`](0013-fdsn-station-text-time-and-header-compatibility.md)
- [`0024-unpaginated-streams-ceiling-and-fdsn-metadata-successor.md`](0024-unpaginated-streams-ceiling-and-fdsn-metadata-successor.md)
