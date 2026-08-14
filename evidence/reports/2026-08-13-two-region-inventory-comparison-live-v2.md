# Version-2 live inventory comparison observation

- Date: 2026-08-13 UTC
- Stage: R0 metadata audit
- Evidence class: component-only live provider metadata failure evidence
- Registration:
  [`../../audits/2026-08-13-two-region-inventory-comparison-registration-v2.json`](../../audits/2026-08-13-two-region-inventory-comparison-registration-v2.json)
- Registration SHA-256:
  `b9cf9d084b08c18f818ca57e3f8e029a93fd1e105233b4be7f53f1a97137b450`
- Source review:
  [`2026-08-13-provider-source-recheck-v2.json`](2026-08-13-provider-source-recheck-v2.json)
- Source-review SHA-256:
  `277427db902e5585e67e310b551ed996bcf75e37b6fbdf09569bb1c1e980c9ad`
- Machine observation:
  [`2026-08-13-two-region-inventory-comparison-live-v2.json`](2026-08-13-two-region-inventory-comparison-live-v2.json)
- Machine-observation SHA-256:
  `072c9d3fc88c7d341b2eef72ce00540db8c8d65a933ee0b73dc68da1932308bc`
- Executor verdict: `fail`
- Comparison verdict: `insufficient_evidence`

## Execution

The exact registered command was invoked once from clean implementation commit
`113fc342f156d1f1340387b1bbd3817231e4a307` after the full `cargo xtask ci`
gate exited zero:

```text
cargo xtask provider-audit compare-inventory --registration internal/audits/2026-08-13-two-region-inventory-comparison-registration-v2.json --output internal/evidence/reports/2026-08-13-two-region-inventory-comparison-live-v2.json
```

The command exited 1 after writing and validating the append-only failure
observation. No retry was attempted and the command must never be invoked again
for this registration and output lineage.

The executor began at `2026-08-13T04:04:33.7782544Z`, completed at
`2026-08-13T04:04:35.1164628Z`, and recorded 1,338,200,500 ns of monotonic
duration. It attempted one of the two registered candidates and stopped at the
first explicit failure, as required by the frozen policy.

## GeoNet outcome

The exact GeoNet request retained its registered canonical-request SHA-256,
`32453fd51ce17433f4ed16a97d25b2c5c448c96b6a4301d67f888f9854544e21`.
The direct transport recorded:

- one DNS query returning `52.64.126.111:443` and `13.210.172.185:443`;
- one connection attempt to the first address, with that address also recorded
  as the connected peer;
- TLS 1.2, `TLS_ECDHE_RSA_WITH_AES_128_GCM_SHA256`, and ALPN `http/1.1`;
- peer-certificate SHA-256
  `a7ccd1a655b7fd6833962d3c1082beb4e552298a4885131b8974ff995ccddd79`;
- zero redirects, retries, proxy use, plaintext fallback, or connection reuse;
- 1,309 application-layer HTTP bytes received, including headers;
- bounded DNS, connect, TLS, request-write, response-header, and response-body
  monotonic phase evidence.

GeoNet returned HTTP 400 with `Content-Length` framing and media type
`text/plain; charset=utf-8`. The 410-byte body had SHA-256
`e0683c9e4a58cf4e937c036a652ef56de25e468375e26cc334f443183efe479f`.
There was no redirect location, authentication challenge, cookie, protocol
upgrade, or content encoding. Because 400 was not a registered successful or
no-data status, validation failed as `unexpected_http_status`; the failure is
recorded as non-retryable.

No inventory row was accepted. All four requested channel families therefore
remain unobserved, not absent.

## GEOFON outcome

The GEOFON request was not attempted. This is required stop-on-first-failure
behavior and is not evidence about GEOFON availability, inventory, or rights.

## Retention and diagnosis boundary

The raw HTTP response and certificate bytes were not persisted. The observation
retains the response-body hash, normalized transport/HTTP evidence, and failure
classification. It requested and retained no waveform, credential, or cookie,
and authorizes no public redistribution.

The official GeoNet documentation reviewed immediately before execution still
describes comma-separated channel selectors, wildcards, the station parameters
used here, and text output at channel level. It also warns that large requests
may fail and should be divided into smaller requests. Because the 410-byte error
body was intentionally not retained or normalized, the evidence cannot
distinguish a request-size limit, a current service defect, or another rejected
parameter combination. No specific root cause is claimed.

## Verdict and claim boundary

The transport reached the documented GeoNet host with authenticated TLS and
received a bounded HTTP response. The registered comparison itself failed, and
its evidence is insufficient for candidate comparison or Phase D viability.
The observation does not select a region, qualify a provider, establish a
real-time inventory, establish waveform rights, measure data age or latency, or
satisfy a scientific or public-candidate gate. No detector or warning capability
exists.

The next bounded action is to record an ADR for a successor comparison lineage.
It must preserve this adverse result, use smaller provider-documented metadata
requests, retain only bounded normalized error diagnostics rather than raw error
bodies, define whether an independent second candidate may still run after a
candidate-local HTTP rejection, and freeze new request hashes and output paths
before any further metadata endpoint contact.
