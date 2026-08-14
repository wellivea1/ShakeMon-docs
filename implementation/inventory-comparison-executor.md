# Frozen inventory-comparison executor boundary

## Scope

The Iteration 0 `xtask` implementation supports only the exact byte-frozen
registration
`iteration-0-geonet-nz-geofon-cx-inventory-comparison-2026-08-12`. It is a
metadata-only component boundary. It does not ingest waveform data, connect a
daemon to a provider, select a region, authorize Iteration 0.5, or establish
scientific or operational qualification.

The registration is accepted only at its canonical internal path, as a regular
non-symlink file no larger than 64 KiB, and with SHA-256
`fdbc36c8a1f2c68fb0df3ff9434f934e617ecd43ec4e7587e2dfb64a04e9d103`.
The executor also rechecks the security-relevant request, header, limit,
retention, review, and qualification fields and recomputes both canonical
request hashes.

## Commands and authorization

The registered live entry point is:

```text
cargo xtask provider-audit compare-inventory --registration internal/audits/2026-08-12-two-region-inventory-comparison-registration.json --output internal/evidence/reports/<new-file>.json
```

It currently exits non-zero after registration and output-path validation
because the frozen document says `execution_authorized: false`. It performs no
DNS lookup, opens no connection, and creates no output. The implementation does
not contain an HTTPS client or a fallback transport, so changing a flag outside
the frozen document cannot silently enable contact; changing the document also
breaks the required SHA-256.

The locally runnable component path is separate:

```text
cargo xtask provider-audit compare-inventory-fixture --registration internal/audits/2026-08-12-two-region-inventory-comparison-registration.json --output internal/evidence/reports/<new-file>.json
```

It reads only the two project-authored files under
`tests/fixtures/inventory-compare/`. The transport trait is synchronous and is
called in the registered array order, so at most one request is in progress.
The fixture transport records zero connections, no resolved addresses, no TLS
protocol, and no certificate hash instead of inventing live evidence. An
injected manual clock advances deterministically without sleeping.

## Parser and result invariants

The shared parser accepts the exact 17-column FDSN channel-text header and
pipe-delimited rows. Before acceptance it enforces the 8 MiB response, 16 KiB
line, and 50,000-row bounds; UTF-8; the exact network and four registered channel
families; visible exact source identities; finite/ranged numeric fields; UTC
RFC 3339 metadata epochs overlapping the reference interval; and unique
network/station/location/channel/start/end identities. It retains numeric text,
sensor descriptions, unit strings, and source codes exactly and sorts rows only
for a deterministic normalized result. Unknown units remain uninterpreted.

The strict `eew.region-inventory-comparison-observation/1` validator denies
unknown JSON fields and rechecks:

- schema, protocol, registration, request, and implementation identities;
- separate UTC and monotonic boundaries, serial spans, and deadline failures;
- transport, HTTP, redirect/retry/authentication/cookie, media-type, encoding,
  status, and size evidence;
- exact row validation, ordering, counts, family/station summaries, missing
  families, and normalized-row SHA-256;
- equality between fixture byte hashes/sizes and the current committed fixture
  files before output;
- complete failure summaries, frozen no-retention flags, and all-false
  qualification claims.

Raw response bodies are never included in the observation. The response
SHA-256 therefore commits to bytes but cannot be independently recomputed later
for a future live response after those bytes are discarded; this is an explicit
consequence of the registered no-retention rule. For the synthetic path, the
validator can and does recompute the commitment from the committed fixture.

## Failure and output behavior

Unexpected status, content type/encoding, redirect, authentication challenge,
cookie, content-length mismatch, bound violation, parser failure, duplicate,
wrong identity, transport error, and deadline overrun produce an explicit
non-retryable candidate failure. The executor stops before the second candidate
when the first fails. It never widens a selector or ranks the candidates.

Outputs are restricted to a new `.json` file directly below
`internal/evidence/reports/`. The parent directories must be real directories,
the full result and fixture sources are validated before creation, and
`create_new` plus `sync_all` prevents replacement and reports write failures.
There is no portable claim that `sync_all` provides identical power-loss
durability on every filesystem. A process or host failure during the final
write can leave a partial create-new evidence file; it must be preserved or
removed through explicit human incident handling and is never treated as a
valid observation.

## Dependencies and deferred live boundary

The workspace executor uses only existing `serde`, `serde_json`, `sha2`, `hex`,
and `time` dependencies. The separately locked fuzz package now directly
depends on the already selected `time` 0.3.55 parser so its target compiles the
same production source. No HTTP, TLS, DNS, cookie, compression, broker, daemon,
or provider SDK dependency was introduced.

A live HTTPS transport remains deferred. Any proposal to add one requires a new
bounded milestone and review of platform trust roots, hostname and certificate
evidence, DNS/address recording, redirect/retry suppression, bounded streaming
reads, timeout semantics, dependency provenance/licenses, provider terms, the
then-current registration, and human authorization. Local fixture success is
not that review.
