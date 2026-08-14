# Version-3 split live inventory comparison observation

- Date: 2026-08-13 UTC
- Stage: R0 metadata audit
- Evidence class: component-only live provider metadata failure evidence
- Registration:
  [`../../audits/2026-08-13-two-region-inventory-comparison-registration-v3.json`](../../audits/2026-08-13-two-region-inventory-comparison-registration-v3.json)
- Registration SHA-256:
  `7306433fb84c80def4b4a7cb35b4546e6f6fe776ff9332378b1fcbc872ef94c5`
- Source review:
  [`2026-08-13-provider-source-recheck-v3.json`](2026-08-13-provider-source-recheck-v3.json)
- Source-review SHA-256:
  `fc6c0e004173463b50b865f72833dc7cbc2fc59c59c7058626eae54dc42b580e`
- Machine observation:
  [`2026-08-13-two-region-inventory-comparison-live-v3.json`](2026-08-13-two-region-inventory-comparison-live-v3.json)
- Machine-observation bytes: 15,216
- Machine-observation SHA-256:
  `05a40099bc5e293e05c898304b8a4eb2998309115bec877d4025fb37b7e9976f`
- Executor verdict: `fail`
- Comparison verdict: `insufficient_evidence`

## Execution

The exact registered command was invoked once from clean source-review commit
`c86aee32b67b10881a86d3b3f0d4db3a05f2ef47` after the full
`cargo xtask ci` gate exited zero:

```text
cargo xtask provider-audit compare-inventory --registration internal/audits/2026-08-13-two-region-inventory-comparison-registration-v3.json --output internal/evidence/reports/2026-08-13-two-region-inventory-comparison-live-v3.json
```

The command exited 1 after durably writing, reading back, and strictly
validating the append-only failure observation. No request was retried. The
command must never be invoked again for this registration and output lineage.

The executor began at `2026-08-13T05:16:45.4407783Z`, completed at
`2026-08-13T05:16:49.8616916Z`, and recorded 4,420,910,700 ns of monotonic
duration. It attempted two of the eight registered requests: the first request
for each candidate. Both failures were candidate-local, so the second candidate
ran after the first candidate stopped. There was no global-stop signal.

## GeoNet outcome

The exact `geonet_nz_bh` request retained canonical-request SHA-256
`b436261d30ddf2cab83f4453ad751d000ce9ee79da4683ad7b534ff7b65aa884`.
The direct transport recorded one DNS query, one connection attempt to the
first resolved address, authenticated TLS 1.2, ALPN `http/1.1`, zero redirects,
zero retries, no proxy, no plaintext fallback, and no connection reuse.

GeoNet returned HTTP 400 with `Content-Length` framing and media type
`text/plain; charset=utf-8`. The 386-byte response body had SHA-256
`3c1016f743c9bcf60cdd88396c630744c96846c7d8f97efd37175416b39243b3`.
The safe first-line diagnostic normalized to `Error 400: Bad Request`. There
was no redirect location, authentication challenge, cookie, protocol upgrade,
or content encoding. Validation failed as non-retryable
`unexpected_http_status` with candidate-local scope.

No GeoNet row was accepted. `HH?`, `BN?`, and `HN?` were not requested after
the candidate-local failure. All four families remain unobserved, not absent.
This independently repeats the prior HTTP 400 outcome at a narrower `BH?`
selector, but the retained evidence does not establish the rejected parameter
or server-side cause.

## GEOFON outcome

Candidate-local isolation allowed the exact `geofon_cx_bh` request to run. It
retained canonical-request SHA-256
`6593774707bdc3ca6c3e27c24cbe82b8bcb10867c93a31f769daa2f12cdf55bb`.
The transport recorded one DNS query, one connection, authenticated TLS 1.3,
ALPN `http/1.1`, zero redirects, zero retries, no proxy, no plaintext fallback,
and no connection reuse.

GEOFON returned HTTP 200 with chunked framing and media type
`text/plain; charset=utf-8`. The 8,903-byte response body had SHA-256
`0d4c37cf0a2f2f8b5fb987b3248643509821bc31cdc59e8425f538d4cc114d72`.
HTTP validation passed, but strict channel-text parsing rejected line 2 because
its `start_time` did not satisfy the registered RFC 3339 invariant. The
candidate-local failure category is `invalid_timestamp`; it is non-retryable.

No GEOFON row was accepted. `HH?`, `BN?`, and `HN?` were not requested after
the candidate-local failure. Because the raw body was intentionally not
retained and the rejected field value is excluded from diagnostics, this
evidence cannot distinguish a standards-compatibility mismatch from malformed
provider output. It does not justify weakening timestamp validation.

## Retention and failure-isolation evidence

The two response bodies totaled 9,289 bytes. Neither body nor any certificate
byte was persisted. The observation retains response hashes, bounded
transport/HTTP phase evidence, the safe GeoNet first-line diagnostic, and typed
failure classifications. It requested or retained no waveform, credential, or
cookie and authorizes no public redistribution.

The version-3 failure policy behaved as registered:

- each candidate stopped on its first local failure;
- neither failed request was retried;
- GeoNet's local rejection did not suppress the independent GEOFON candidate;
- no partial row was retained because each candidate failed before accepting
  its first row;
- the remaining six requests were not attempted; and
- every qualification field remained false.

## Verdict and claim boundary

The executor reached both documented hosts with authenticated TLS and received
bounded HTTP responses. The split comparison failed and remains insufficient
for candidate comparison or Phase D viability. It does not select a region,
qualify a provider, establish a real-time inventory, establish waveform or
retention rights, measure data age or latency, or satisfy a scientific or
public-candidate gate. No detector or warning capability exists.

The next bounded action is an offline compatibility review with no provider
request: compare the frozen query grammar and timestamp invariant against the
accepted FDSN station-text specification and provider documentation, add
standards-derived fixtures for any documented timestamp forms, and record an
ADR before changing the parser or authorizing any successor observation.

## Post-observation verification

After the machine observation and this report were committed at
`cd0e234aeb26cb36b943c29cfb9a1f86b8233c5c`, the exact `cargo xtask ci`
aggregate exited zero from a clean worktree. It passed root and fuzz formatting,
workspace and fuzz all-target checks, warning-denied Clippy, 131/131 nextest
cases, one compile-fail doctest, warning-denied Rustdoc, both dependency-policy
graphs, five-target deterministic fuzz smoke, spelling, Actions lint, and TOML
formatting.

The local groundwork acceptance commands also produced these outcomes:

- `cargo run --quiet -p eewctl -- config validate --json`: pass; schema
  `eewctl.config.validate/1`, provider connections disabled, warning capability
  false;
- `cargo run --quiet -p eewctl -- doctor --json`: the sandboxed attempt
  reported only its denied Local AppData write probe and exited 1; the required
  filesystem-authorized rerun passed all six checks under schema
  `eewctl.doctor/1`, while retaining explicit non-qualification claims;
- `cargo run --quiet -p eewd -- --dry-run`: pass with clean startup and
  shutdown;
- `cargo run --quiet -p eewctl -- fixture capture --output
  C:\Users\welli\AppData\Local\Temp\eew-groundwork-acceptance-cd0e234 --json`:
  pass; 191 synthetic payload bytes, exact byte equality, receipt schema
  `eew.capture.receipt/1`;
- `cargo run --quiet -p eewctl -- fixture verify --capture-dir
  C:\Users\welli\AppData\Local\Temp\eew-groundwork-acceptance-cd0e234 --json`:
  pass; one capture and one fixture payload match; and
- guarded cleanup removed the two temporary synthetic capture files totaling
  1,181 bytes.

These are software-groundwork checks only. They do not change the failed live
executor verdict or insufficient comparison verdict.
