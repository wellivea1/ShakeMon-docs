# France FDSN station-metadata source and query review

## Outcome

ADR-0025 accepts an exact, offline-designed contract for a future bounded
metadata preflight at the provider-documented FDSN station service. The
contract asks four serial questions only: `FR/BH?`, `FR/HH?`, `FR/HN?`, and
`RA/HN?` for the fixed inclusive metadata interval from 2026-08-12 00:00:00
UTC through 2026-08-13 00:00:00 UTC.

The query scope follows retained official documentation for RLBP mainland
broadband coverage, RAP permanent accelerometric coverage, and the published
BH/HH and FR/RA HN examples. It does not query the other nine documented
permanent networks, temporary campaigns, restricted metadata, `queryauth`, or
an unevidenced `BN?` family.

This review was entirely offline. It used retained standards/provider evidence
and local source at clean commit `6bab11549737f9212f810272a264c12258d1ac9b`.
It made zero official-page or provider requests, performed no provider DNS
lookup or connection, received no provider bytes, and used no credential. The
service has not been observed through this contract.

The decision authorizes a live-disabled implementation and deterministic
fixture, not provider contact. No earthquake detector exists, no warning
capability is claimed, and no region, provider, inventory, capture right, or
scientific gate is accepted.

## Evidence basis

The retained FDSN Commonalities 1.2 and station 1.1 documents establish the
suffix-free UTC query grammar, question-mark wildcard, channel-level text
format, inclusive epoch intersection, and no-data parameter. Their exact
reviewed hashes are:

- Commonalities 1.2: 268,186 bytes,
  `4ffbcbebd66db7d75200edcee142e093d1bb48817c0951159567ed266446ca48`;
- station 1.1: 285,148 bytes,
  `159159281b710d58bca826930f9deeedd0d66c0abc40b5e27ea4fadb0a35a755`.

Neither PDF body remains in the repository and neither was retrieved again.
ADR-0013's exact parser implementation already accepts only the enumerated
FDSN UTC forms, preserves original fields, validates inclusive interval
intersection, rejects semantic duplicate epochs, and recognizes the two exact
header spellings printed by the standard.

Retained Epos-France evidence states that network metadata are public, open
data are CC BY 4.0 with attribution, and temporary-network data can be
restricted. It documents RLBP and RAP roles, the BH/HH and FR/RA HN examples,
and identifies `https://seisdata.epos-france.fr/fdsnws/station/1` as complete
metadata for broadcast real-time streams. It also forbids continuous real-time
polling of web services and documents client-IP logging. A future one-use
metadata audit is not continuous polling, but provider-side logging remains an
external fact.

## Exact request contract

All requests are HTTP/1.1 `GET` over server-authenticated TLS to
`seisdata.epos-france.fr`. Query parameters remain in the displayed order and
the time values are percent-encoded whole-second FDSN UTC strings without a
zone suffix.

| Order | Scope | Canonical request SHA-256 | Rendered HTTP request SHA-256 |
|---:|---|---|---|
| 1 | `FR/BH?` | `42ab105c14ac21cbc9cf434dc745dc4d72cc5a145236ac1140c5d5462577fd17` | `bf3de0fb720d32eaf3ac4f466ac9ac52fcd116633d81c120eaaa6e44a3640ac2` |
| 2 | `FR/HH?` | `80f5948793d91105fac89bb58b74c5aa108ae6bc9b9d6c4945b445f443c63136` | `32b7dc7427c115c98633769db0d59f65737c42d99733ad4e30d2f054b74fed70` |
| 3 | `FR/HN?` | `d6141081e8c792a01ae19a2fa79adb1548f56baa4a4fff981115d8b413a2cc3f` | `85bcd8c13dd96389ed69f98a00f982747809de52d753864e217c0456538b0ca4` |
| 4 | `RA/HN?` | `d170e261b335e94cfb15c24212df5c20ee84a01fdc32b62a033597cfca880443` | `a491da89d1c774a16a7ec42e0f1ff3a6a5dc32ebcbe10b7961eec9b2fde8f58e` |

The canonical hash covers UTF-8 `GET`, LF, the exact full URL, and LF. Each
canonical form is 211 bytes. Each complete HTTP rendering is 342 ASCII bytes
and uses only these ordered headers:

```text
Host: seisdata.epos-france.fr
User-Agent: eew-iteration0-france-fdsn-metadata/0.1
Accept: text/plain
Accept-Encoding: identity
Connection: close
```

The complete URLs, origin-form targets, byte counts, and hashes are preserved
in the adjacent machine review and ADR-0025.

## Transport, bounds, and failure behavior

The implementation will reuse the accepted direct Rustls/platform-verifier
transport and strict HTTP/1.1 reader. TLS 1.2/1.3, exact hostname verification,
SNI, and ALPN `http/1.1` are required. Proxy variables, redirects, retries,
fallback addresses, connection reuse, HTTP/2, compression, cookies,
credentials, client authentication, plaintext fallback, and key logging are
forbidden.

Each request performs at most one DNS resolution and one connection attempt to
the first deduplicated address. The next request starts only after complete
validation and normalization of the prior one. Any failure stops the remaining
requests. The four requests share one 45-second monotonic candidate/total
budget; connect and read/write stall caps are 10 and 15 seconds, clipped to the
remaining budget.

Per response, headers are bounded to 65,536 bytes and 64 fields, body to
2,097,152 bytes, lines to 16,384 bytes, and rows to 15,000. Aggregate body and
row bounds are 8,388,608 bytes and 50,000 rows. HTTP 200 requires a `text/plain`
base media type and the strict parser. HTTP 204 requires an empty body. Every
other status fails. Redirect/location, authentication challenge, `Set-Cookie`,
upgrade, non-identity content encoding, ambiguous framing, truncation,
overbound data, parser failure, deadline expiry, and storage failure are typed
stops. No documentation-cookie exception applies to the station-data service.

Earlier successfully normalized requests may be recorded in an incomplete
failure observation, but cannot imply complete inventory. Duplicate rows across
or within requests fail explicitly and are never silently discarded.

## Retention and evidence boundary

Raw headers and bodies may exist only in bounded process memory while they are
validated, hashed, and normalized. Durable internal evidence may retain body
hashes, exact normalized public metadata rows, canonical row hashes, redacted
TLS/transport counts, monotonic timings, and typed failures. It may not retain
raw bodies, certificates, IP addresses, cookie values, credentials, waveform
bytes, or ambient environment state.

The new lineage uses registration, protocol, attempt, and observation schema
version 1. Create-only temporary and final paths are reserved before DNS. A
strictly read-back temporary attempt may be promoted without clobbering using a
same-volume atomic rename where supported. An incomplete temporary is not
valid evidence and blocks another attempt. A post-contact storage failure
consumes any future one-use authority; it is never grounds for an automatic
retry.

Normalized public metadata must carry Epos-France attribution provenance. The
reviewed metadata policy does not establish raw waveform access, retention, or
redistribution rights, and it is not legal advice.

## Implementation boundary and next action

Add one cohesive `xtask/src/provider_audit/france_fdsn_metadata.rs` caller over
the existing HTTPS, HTTP/1.1, parser, clock, hashing, Git-state, and evidence
helpers. Add no crate or dependency, do not modify historical FDSN/SeedLink
lineages, and do not create a generic client or daemon integration.

Initially, the live command must fail before output reservation or network
construction because its registration/checkpoint constants are empty. The next
bounded action is the deterministic implementation and fixture: exact request
hash tests, generated-CA and injected transport/storage failures, strict
attempt/result read-back, parser properties, stable fuzz smoke, local sanitizer
evidence, and a clean `cargo xtask ci`. Only after that evidence is committed
may a separate expiring one-use registration be drafted, with a fresh official-
documentation recheck. No provider request is authorized now.

## Provenance

- adjacent machine-readable review
- [`2026-08-13-provider-candidate-document-screen-v2.json`](2026-08-13-provider-candidate-document-screen-v2.json)
- [`2026-08-13-france-seedlink-documentation-clarification-v2.json`](2026-08-13-france-seedlink-documentation-clarification-v2.json)
- [`2026-08-13-fdsn-station-text-compatibility-review.json`](2026-08-13-fdsn-station-text-compatibility-review.json)
- [`../../decisions/0025-france-fdsn-station-metadata-preflight.md`](../../decisions/0025-france-fdsn-station-metadata-preflight.md)
