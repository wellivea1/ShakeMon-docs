# Version-4 FDSN-compatible live inventory comparison observation

- Date: 2026-08-13 UTC
- Stage: R0 metadata audit
- Evidence class: component-only live provider metadata evidence; not waveform,
  latency, scientific, or operational evidence
- Registration:
  [`../../audits/2026-08-13-two-region-inventory-comparison-registration-v4.json`](../../audits/2026-08-13-two-region-inventory-comparison-registration-v4.json)
- Registration SHA-256:
  `339107fd8256c7bc1d73f07a12cb049ebd633d3f778713fd830a6631e3d61b4b`
- Source review:
  [`2026-08-13-provider-source-recheck-v4.json`](2026-08-13-provider-source-recheck-v4.json)
- Source-review SHA-256:
  `0be305a2f5231a3eff17149a695f7e0f36e43cb5877ff400cb3e6303de589e72`
- Implementation evidence:
  [`2026-08-13-fdsn-successor-v4-implementation.json`](2026-08-13-fdsn-successor-v4-implementation.json)
- Implementation-evidence SHA-256:
  `40f70786acd76510332b32e2107eb899a979f1ce07f220c5398ca59e01a15132`
- Machine observation:
  [`2026-08-13-two-region-inventory-comparison-live-v4.json`](2026-08-13-two-region-inventory-comparison-live-v4.json)
- Machine-observation bytes: 107,093
- Machine-observation SHA-256:
  `a59a3f6d0f0ae25bcdb9d9e528e394236219ba0699143af073e7acaeb83e3eab`
- Executor verdict: `fail`
- Comparison verdict: `insufficient_evidence`

## Execution

The exact registered command was invoked once from clean source-review commit
`c9568dca5f683c1a8084c0963f9ecc552ae2937a` after `cargo xtask ci`
exited zero with 141/141 tests:

```text
cargo xtask provider-audit compare-inventory --registration internal/audits/2026-08-13-two-region-inventory-comparison-registration-v4.json --output internal/evidence/reports/2026-08-13-two-region-inventory-comparison-live-v4.json
```

The preflight recorded a clean worktree, an absent create-new output, exact
source-review and implementation-evidence hashes, a 529-second-old review, and
a registration valid through `2026-08-20T23:59:59Z`. The command exited 1 only
after durably writing, reading back, and strictly validating the append-only
observation. No request was retried. This registration and output lineage are
consumed and the command must never run again.

Execution began at `2026-08-13T08:07:02.6281941Z`, completed at
`2026-08-13T08:07:09.4876949Z`, and recorded 6,859,509,300 ns of monotonic
duration. Five of eight registered requests ran: GeoNet stopped after its first
candidate-local failure, then all four independent GEOFON requests completed.
There was no global-stop signal.

## GeoNet outcome

The exact suffix-free `geonet_nz_bh` request retained canonical-request
SHA-256
`562525987d2644ee7a40b486598af180abb61a1b5cfc5490197a935091ab50ce`.
The direct transport recorded one DNS query, one connection to the first of two
resolved addresses, authenticated TLS 1.2, ALPN `http/1.1`, zero redirects,
zero retries, no proxy, no plaintext fallback, and no connection reuse.

GeoNet returned HTTP 400 with `Content-Length` framing and media type
`text/plain; charset=utf-8`. The 384-byte body had SHA-256
`f22aa138912c1167f4e947723358360e1f21162d03d4f05c026da7af81898c65`.
Its safe first-line diagnostic normalized to `Bad Request`; no later line or raw
body was retained. There was no redirect, authentication challenge, cookie,
upgrade, or content encoding. Validation classified the failure as
non-retryable `unexpected_http_status` with candidate-local scope.

No GeoNet row was accepted. Its `HH?`, `BN?`, and `HN?` requests were not
attempted after the local failure, so all four families remain unobserved—not
absent. This is the third registered GeoNet HTTP 400 observation across the
earlier broad, explicit-`Z` split, and current suffix-free split requests. The
retained evidence still cannot identify the rejected parameter or server-side
cause, and no retry or ad hoc query is justified.

## GEOFON outcome

Candidate isolation allowed all four exact `CX` requests to execute. Each used
one DNS query, one connection, authenticated TLS 1.3, ALPN `http/1.1`, zero
redirects, zero retries, no proxy, no plaintext fallback, and no connection
reuse.

| Request | HTTP | Body bytes | Body SHA-256 | Accepted rows |
|---|---:|---:|---|---:|
| `geofon_cx_bh` | 200 | 8,903 | `0d4c37cf0a2f2f8b5fb987b3248643509821bc31cdc59e8425f538d4cc114d72` | 69 |
| `geofon_cx_hh` | 200 | 8,972 | `c878a5e53c23971d4326e3e8205e82170b88be1644c4094aa14f1bb7e2a83ba3` | 69 |
| `geofon_cx_bn` | 204 | 0 | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` | 0 |
| `geofon_cx_hn` | 204 | 0 | `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855` | 0 |

The `BH?` body hash exactly matches the version-3 response that the old RFC
3339-only parser rejected before retaining any row. Under ADR-0013's exact
suffix-free FDSN parser, those same 8,903 bytes now validate into 69 rows. This
is concrete compatibility evidence for the parser correction; it does not
retroactively alter the consumed version-3 result.

The complete GEOFON candidate contains 138 normalized channel rows, 23 station
identifiers, 46 three-component groups, 69 rows at 20 Hz, and 69 rows at
100 Hz. Its canonical normalized-row SHA-256 is
`bcbb3007e75729d831d43b23b6a2a8f7d8a59ebe36e47c0273993264060085fc`.
Both `BN?` and `HN?` returned the registered no-content result, so strong-motion
families are observed absent for this exact network and reference interval.
The inventory result says nothing about live SeedLink exposure, transport
latency, continuity, station health, response quality, or waveform rights.

## Retention and failure-isolation evidence

Five responses totaled 18,259 body bytes. No raw HTTP body, certificate byte,
credential, cookie, or waveform was persisted. The observation retains body
hashes, bounded DNS/TLS/HTTP timing and policy evidence, one safe normalized
error line, and 138 normalized station/channel metadata rows with exact source
identity, epoch text, sample rate, units, and metadata fields. This
provider-derived metadata remains in the private internal record and is not
authorized for public redistribution by this observation.

The version-4 failure policy behaved as registered:

- GeoNet stopped on its first non-retryable candidate-local failure;
- no failed or successful request was retried;
- the independent GEOFON candidate continued after the GeoNet failure;
- all four GEOFON requests completed, including explicit 204 results;
- no unattempted GeoNet family was mislabeled absent;
- the create-new result was strictly read back after durable write; and
- every qualification field remained false.

## Verdict and claim boundary

The executor verdict is `fail` because GeoNet did not complete. The comparison
verdict remains `insufficient_evidence`: the observation cannot compare two
complete candidates, select a region, or satisfy the Iteration 0 first-region
audit. GEOFON `CX` has a usable FDSN metadata response for `BH?` and `HH?`, but
this exact interval contains no `BN?` or `HN?` rows and no real-time waveform
stream was inspected.

This evidence does not qualify either provider, establish public real-time
availability, latency, continuity, access or retention rights, scientific
suitability, operational readiness, or warning capability. It does not
authorize raw capture or Iteration 0.5. No earthquake detector exists.

## Next bounded action

Commit this immutable observation and report, then pass `cargo xtask ci` from
the exact clean result checkpoint. Next, perform an offline candidate-disposition
ADR using the three GeoNet failures and complete GEOFON metadata result. The ADR
must decide whether to replace the unusable GeoNet audit endpoint with another
serious region/provider candidate or record the first-region audit as externally
blocked. It must not retry any consumed URL, issue an unregistered provider
request, infer strong-motion or live-stream availability, activate raw capture,
select a region from incomplete comparison evidence, or begin scientific work.

## Post-observation verification

Exact clean result commit
`6f2566488cf868758517f99d7262ea5ec6c842e4` passed `cargo xtask ci`:
root and fuzz formatting, workspace/fuzz all-target checks, warning-denied
Clippy, 141/141 nextest tests with zero skipped, the compile-fail doctest,
warning-denied Rustdoc, both dependency-policy graphs, 14,181-case stable fuzz
smoke, spelling, explicit GitHub Actions lint, and TOML formatting all exited
zero. Hosted Linux/macOS/Windows CI and Linux sanitizer execution remain not
run/observed.
