# France SeedLink documentation clarification v1 result

## Outcome

The one registered documentation request reached the exact official
Epos-France URL over verified HTTPS and received HTTP 200, but the executor
failed its own transport invariant. Windows PowerShell dropped the empty native
argument intended as curl's explicit proxy value. Curl consequently shifted
the following option arguments: the separately resolved address was not applied
as the registered pin, an extra malformed pseudo-URL produced curl error 3,
and the exact page body was not routed to the registered review file.

The authority is consumed and was not retried. The executor verdict is
**fail** and the clarification verdict is **insufficient evidence**. No page
content, SeedLink endpoint, selector, protocol, access condition, or provider
behavior is inferred. This is a local native-argument encoding failure, not a
cybersecurity restriction or a provider rejection.

Machine evidence:
[`2026-08-13-france-seedlink-documentation-clarification-v1.json`](2026-08-13-france-seedlink-documentation-clarification-v1.json)

- Machine bytes: `6,450`
- Machine SHA-256:
  `daf99254eeac10f9adfcbd83cc6567afd67595a0e5c8da016a572e7f24eac5e1`

## Registered preflight

- Decision commit: `8e65869a2121bc81b346283776b23260c1cc1e3a`
- Registration commit: `6eec5095578643aca213004ddb3560fbcd8b80af`
- Registration bytes: `8,676`
- Registration SHA-256:
  `c0d6bfb4e68b3d430b57030c8ad1daae7ec3b8b5eaf0fb78cb70e15f7f58984f`
- Preflight time: `2026-08-13T09:42:17.2997394Z`
- Worktree: clean
- Registration: unexpired
- Machine, human, and temporary output paths: absent
- Proxy environment variables: absent
- Exact clean `cargo xtask ci`: pass, including 141/141 nextest tests and
  every local repository gate

The preflight reproduced the exact one-source URL and found a default-port HTTPS
human-facing page, no query or fragment, zero provider endpoint authority, and
all qualification fields false.

## Observed execution

| Field | Observation |
| --- | --- |
| Registered documentation requests | `1` |
| Exact HTTP responses | `1` |
| Status / final URL | `200` / exact registered URL |
| TLS verification / HTTP | pass / `1.1` |
| Monotonic duration | `810,232,000 ns` |
| Connections / redirects / retries | `1 / 0 / 0` |
| Content type / transfer encoding | `text/html; charset=UTF-8` / chunked |
| Header bytes before cleanup | `1,385` |
| Registered body file | absent |
| Provider endpoint / waveform requests | `0 / 0` |

The bounded header review found no `Location`, authentication challenge, or
protocol-upgrade header. It found the response-cookie name `pll_language`.
Because the body was unavailable for the registered review, ADR-0016's
directly-available-content condition could not be verified; the cookie remains
`unclassified_due_missing_body_review`. No cookie was sent, stored, persisted,
or reused, and its value and attributes were deleted.

## Failure diagnosis

The PowerShell command supplied curl's `--proxy` option followed by an empty
array element and then `--resolve`. In this Windows PowerShell environment, the
empty native argument was discarded. Curl therefore treated `--resolve` as the
proxy value and treated the host-port-address token as another URL. The exact
registered request still bypassed proxy use through `--noproxy *` and completed,
but the registered first-address pin was not proven and the output association
did not create the registered body file.

An offline, no-network reproduction passed `--proxy`, an empty array element,
and `--version` to curl. It exited 2 with “no URL specified,” demonstrating that
`--version` had been consumed as the proxy value. The explicit `--proxy=` form
exited 0 and printed curl 8.21.0 version information. This isolates the defect
to native argument encoding; it does not establish anything about the
Epos-France service beyond the bounded HTTP header observations above.

## Retention and claim limits

- Temporary directory:
  `target/france-seedlink-documentation-clarification-v1`
- Files deleted: `1`
- Bytes deleted: `1,385`
- Deleted at: `2026-08-13T09:46:22.4860762Z`
- Path verified absent: yes
- Recoverable: no
- Raw or decoded documentation retained: no
- Headers, cookie values/attributes, certificates, or resolved addresses
  retained: no
- Provider-derived data retained: no

The response body may have existed transiently in captured process output, but
it was not reviewed, hashed, retained, or used as evidence. No provider data
endpoint was contacted. No region or provider is selected, no capture right or
live inventory is established, no earthquake detector exists, and no warning
capability is claimed.

Strict post-result validation passed with zero errors: exact registration
identity, one attempted documentation request, fail/insufficient-evidence
verdicts, null body evidence, unclassified cookie, consumed authority, zero
provider requests, false qualification fields, no retained material, and an
absent temporary path.

Exact clean result commit
`fa6cbe1249d9aaba9be9bbac0c09ad0c47c4c305` passes `cargo xtask ci`, including
141/141 nextest tests, zero skipped, and every local repository gate.

## Next bounded action

Accept and implement a version-2 successor that avoids empty native arguments
or uses the reviewed Rust HTTPS transport, proves exact argument and body
routing offline, and obtains a new single-use registration before any
documentation request. Do not contact a provider endpoint or begin scientific
processing.
