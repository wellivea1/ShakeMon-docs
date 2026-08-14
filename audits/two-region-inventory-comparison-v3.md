# Split two-region metadata inventory comparison protocol version 3

Protocol identifier: `eew.region-inventory-comparison-protocol/3`

Machine registration:
[`2026-08-13-two-region-inventory-comparison-registration-v3.json`](2026-08-13-two-region-inventory-comparison-registration-v3.json)

Registration SHA-256:
`7306433fb84c80def4b4a7cb35b4546e6f6fe776ff9332378b1fcbc872ef94c5`
(19,394 bytes).

Status: frozen for implementation; one live execution is conditionally
authorized by ADR-0009 only after the successor implementation, deterministic
evidence, clean aggregate gate, and current official-source review pass.

## Lineage and adverse evidence

Version 3 supersedes version 2 only for a future execution. It never changes or
retries the version-2 registration or append-only result. Version 2 contacted
GeoNet once, received HTTP 400, retained the 410-byte body's hash but not its
bytes, stopped before GEOFON, and recorded `fail` / `insufficient_evidence`.

The smaller requests below respond to that result and GeoNet's documented
advice to divide requests that may be too large. They do not assert that request
size caused the 400.

## Claim boundary

The observation remains station/channel metadata only. It cannot establish
waveform or real-time stream availability, continuity, data age, one-way
latency, provider endorsement, retention or redistribution rights, scientific
sufficiency, region selection, operational qualification, or warning ability.
Every qualification flag is false even when all requests succeed.

## Exact requests and ordering

Canonical request identity is SHA-256 over the UTF-8 bytes
`GET\n<exact-url>\n`. Complete URLs and hashes are frozen in the machine
registration.

| Order | Request ID | Candidate | Family | Request SHA-256 |
|---:|---|---|---|---|
| 1 | `geonet_nz_bh` | GeoNet `NZ` | `BH?` | `b436261d30ddf2cab83f4453ad751d000ce9ee79da4683ad7b534ff7b65aa884` |
| 2 | `geonet_nz_hh` | GeoNet `NZ` | `HH?` | `6f6b4c22a02b51ecfb21e4a25cab3142180be015873799cfcc6b7d10b4cfab31` |
| 3 | `geonet_nz_bn` | GeoNet `NZ` | `BN?` | `50dcebf7d31e27ae5a998079b3bb7ec64c353a770b484bb8c44fb734d68dfc92` |
| 4 | `geonet_nz_hn` | GeoNet `NZ` | `HN?` | `aaec350d67532efd8000b7b04639e720dd6ad4f9e8b34fe3d7eea3f05cabab21` |
| 5 | `geofon_cx_bh` | GEOFON `CX` | `BH?` | `6593774707bdc3ca6c3e27c24cbe82b8bcb10867c93a31f769daa2f12cdf55bb` |
| 6 | `geofon_cx_hh` | GEOFON `CX` | `HH?` | `5fe231afae9db5442108ccafdff4694fbc66166c61b0ccce937beeca8e903d47` |
| 7 | `geofon_cx_bn` | GEOFON `CX` | `BN?` | `f24574f175301bd347ab11268716ce31c7307e98e99b8309e0584c671befec12` |
| 8 | `geofon_cx_hn` | GEOFON `CX` | `HN?` | `20a4c056148128c3bfbdc0280e511f356111e3b84633797832bd5d990267413d` |

Requests remain serial. Each request is attempted at most once and uses one
connection to only the first resolved address. There is no selector widening,
address fallback, retry, redirect, or replacement request.

## Candidate aggregation

Each HTTP 200 body is parsed with the single family named by its request. HTTP
204 contributes a successful no-content request and zero rows. Valid rows from
completed requests are retained even if a later request for the same candidate
fails.

Candidate rows are sorted canonically after all attempted requests. Duplicate
network/station/location/channel/start/end identity across response bodies is a
candidate failure; no row silently replaces another. Family summaries,
three-component group counts, station counts, sample-rate summaries, and the
aggregate normalized-row hash are computed from only accepted rows. An
incomplete candidate remains failed even when it has partial rows.

## Failure scopes

Any request failure stops the remaining requests for that candidate without a
retry. The next candidate still begins after candidate-local DNS, connection,
TLS, timeout, status, media, framing, parser, size, row, or candidate-deadline
failure, provided the total deadline and global policy permit it.

The whole execution stops on:

- failed registration, authorization, expiry, source-review, worktree, output,
  implementation, or aggregate-gate precondition;
- HTTP 401, 403, 407, or 429;
- an authentication challenge, `Set-Cookie`, redirect status, `Location`,
  protocol upgrade, or non-identity content encoding;
- evidence that credentials, proxying, access-control bypass, raw-body
  retention, or certificate retention would be required;
- total monotonic deadline exhaustion or unsafe result persistence.

The observation distinguishes `candidate_local` and `global` failure scope.
The command exits nonzero if a failure exists or fewer than eight requests
validate. A succeeding second candidate never converts the first candidate's
failure into a pass.

## Normalized HTTP error diagnostics

The complete response body is always bounded and hashed, then discarded. For a
`text/plain` HTTP error body no larger than 16,384 bytes, the shared untrusted
parser may retain only the first non-empty line when it exactly matches:

```text
Error <observed-status>: <safe ASCII reason>
```

The reason is trimmed, ASCII-whitespace-collapsed, restricted to letters,
digits, space, period, comma, underscore, hyphen, parentheses, slash, and
apostrophe, and capped at 160 bytes. A mismatch records
`unrecognized_or_unsafe` and no provider text. Later lines are never retained.
The observation records the raw body's length/hash and that raw persistence is
false.

## Transport, limits, and deadlines

ADR-0008 remains authoritative per request: direct proxy-free TCP, Rustls TLS
1.2/1.3, platform trust, SNI and hostname verification, HTTP/1.1-only ALPN, and
no credential, cookie, decompression, pooling, key logging, or plaintext
fallback.

| Property | Frozen value |
|---|---:|
| Requests | 8, serial; 4 per candidate |
| DNS/address/connection attempts | 1 / 1 / 1 per request |
| Redirects/retries | 0 / 0 |
| Response body | 2 MiB per request |
| Candidate body total | 8 MiB |
| Execution body total | 16 MiB |
| Header bytes/fields | 65,536 / 64 |
| Diagnostic input/reason | 16,384 / 160 bytes |
| FDSN line bytes | 16,384 |
| Rows | 15,000 per response; 50,000 per candidate |
| Connect timeout | 10 seconds |
| Read/write stall timeout | 15 seconds |
| Candidate deadline | 45 monotonic seconds across its requests |
| Total deadline | 90 monotonic seconds |
| Raw HTTP/certificate persistence | forbidden |

UTC labels evidence only. All deadline arithmetic uses the injected monotonic
clock. Tests do not use wall-clock sleeps or external services.

## Authorization and execution readiness

Before any resolver is constructed, the executor validates the exact
registration path, bytes and compiled SHA-256, validity window, authorization,
command/output, request sequence and hashes, implementation commit, clean
worktree, create-new output, and current source review. A material official-
source change requires a new lineage.

The version-3 fixture command is not live authorization and must use only
project-authored synthetic inputs. The live command must not be invoked during
implementation or before every frozen local gate passes.

## Result and retention

The append-only result schema is
`eew.region-inventory-comparison-observation/3`. It preserves request-level
transport/HTTP/error evidence, candidate-level partial/complete outcomes,
normalized aggregate rows and summaries, failures, hashes, execution commit,
host provenance, retention facts, and false qualification flags. It does not
persist raw HTTP bodies or certificate bytes.

The fixed live result path is
`internal/evidence/reports/2026-08-13-two-region-inventory-comparison-live-v3.json`.
Create-new semantics make an existing file a pre-network hard stop.

## Provenance

- [`../decisions/0009-split-inventory-comparison-and-candidate-failure-isolation.md`](../decisions/0009-split-inventory-comparison-and-candidate-failure-isolation.md)
- [`../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.md`](../evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.md)
- [`two-region-inventory-comparison-v2.md`](two-region-inventory-comparison-v2.md)
