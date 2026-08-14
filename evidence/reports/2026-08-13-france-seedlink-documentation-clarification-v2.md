# France SeedLink documentation clarification v2 result

## Outcome

The one registered official-page request passed its executor boundary and the
bounded page review is **ready for a future provider registration**. The page
publishes the exact SeedLink endpoint `rtserve.resif.fr:18000`, metadata-only
`slinktool -I`, `-L`, and `-Q` examples, eleven permanent network codes, and a
temporary-campaign exclusion. It also gives buffer and polling guidance.

This verdict authorizes only drafting and clean-gating a different,
single-use metadata-only observation. No provider endpoint was contacted. No
region or provider is selected, no stream inventory or rights are established,
no earthquake detector exists, and no warning or operational capability is
claimed.

Machine evidence:
[`2026-08-13-france-seedlink-documentation-clarification-v2.json`](2026-08-13-france-seedlink-documentation-clarification-v2.json)

- Evidence class: component-only official-documentation observation
- Machine bytes: `9,904`
- Machine SHA-256:
  `c4047ff86d459db467e651a7f0c4d4a71c0c8fd1c6e1cc375cd7f07c5c234985`

## Registered preflight

- Registration commit:
  `eb5943a7ee0356d4f1849716874b3c23904f1038`
- Registration bytes: `2,977`
- Registration SHA-256:
  `25f588be6ac63a2c07b69bc1ad153dc2545ac5d4faca1dd652b882b7b9a78553`
- Preflight UTC: `2026-08-13T10:56:30.5962588Z`
- Worktree: clean
- Registration: active
- Temporary path: absent
- Exact clean `cargo xtask ci`: pass, including 156/156 nextest tests, zero
  skipped, and every configured local gate
- Hosted Linux/macOS/Windows execution: not observed

The registration bound ADR-0018, hardened implementation commit `f4aaf857...`,
implementation-evidence checkpoint `15c4e449...`, and the consumed v1 result.
It authorized one official documentation GET and zero provider endpoint,
follow-up, retry, redirect, proxy, credential, or request-cookie operations.

## Transport result

| Field | Observation |
| --- | --- |
| Registered documentation requests | `1` |
| HTTP result | `200`, exact URL, HTML, identity, chunked |
| Request bytes / SHA-256 | `205` / `bcab2c55...c407` |
| Body bytes / SHA-256 | `60,319` / `1f397131...02d8` |
| Monotonic duration | `1,335,508,700 ns` |
| DNS / address attempts / connections | `1 / 1 / 1` |
| Selected-first / peer match | `true / true` |
| TLS / ALPN | `TLS 1.3` / `http/1.1` |
| Redirects / retries / proxy | `0 / 0 / false` |
| Provider endpoint / waveform requests | `0 / 0` |

The executor retained neither resolved nor connected address values. It
retained no raw header, certificate byte, credential, cookie value or
attribute, or provider data. The only response-cookie evidence is the name
`pll_language`. The exact page was fully available without redirect, challenge,
denial, login, consent action, follow-up, or required state, so bounded review
classifies that name `ignored_non_access_control`. No cookie was sent, stored,
or reused.

## Bounded page facts

The review followed no link and contacted no endpoint named by the page.

- SeedLink endpoint: `rtserve.resif.fr:18000` on a dedicated TCP port.
- Permanent network codes: `FR`, `RD`, `RA`, `MT`, `G`, `WI`, `ND`, `CL`,
  `MQ`, `PF`, and `GL`.
- Published metadata/INFO examples: `slinktool -I`, `-L`, and `-Q` against the
  exact endpoint.
- Published selection examples include `RA_UBNA:HN?.D`, `FR_*:HH?.D`, and six
  named `RD` stations.
- The page states that temporary-campaign data are normally excluded from
  real-time distribution except for a post-seismic campaign.
- It points to `https://seisdata.epos-france.fr/fdsnws/station/1` for complete
  metadata associated with broadcast streams. That service was not contacted.
- It recommends SeedLink for continuous retrieval instead of repeated web
  service polling.
- It gives both an approximately 15-minute dispense-buffer lifetime and an
  approximately three-hour SeedLink buffer without defining their
  relationship.
- It mentions a plaintext HTTP websocket interface. That interface is excluded
  from the next registration.

The page does not state a numeric SeedLink protocol version, numeric
connection/fair-use maximum, explicit public label for the endpoint, or
capture/redistribution terms. It contains direct examples without credentials
or state, but a later observation must still treat any authentication,
unsupported protocol, or access-control behavior as a fail-closed result.
RENAG and authenticated GNSS scope are not mentioned and are not inferred.

These limitations do not prevent a narrowly registered identification and
station-list observation because the exact host, port, standard metadata-only
commands, permanent-network boundary, and exclusion are available. They do
prevent provider qualification, capture activation, or performance claims.

## Retention and cleanup

Before cleanup the temporary directory contains exactly:

- `body.bin`: 60,319 bytes; SHA-256 `1f397131...02d8`;
- `transport.json`: 4,159 bytes; SHA-256 `96423dfa...c9ec`.

The draft result validated against both temporary hashes and every critical
transport/count invariant before cleanup. The exact directory was then deleted
by literal verified path at `2026-08-13T11:01:31.2761088Z`: 2 files / 64,478
bytes were removed and the path was verified absent. The cleanup is not
recoverable, and the raw page is not retained in repository history.

Exact clean result commit
`5cc9e09447cbcd663704361ad618301dbf92dc61` passes `cargo xtask ci`, including
156/156 nextest tests, zero skipped, and every configured local gate. Hosted
Linux/macOS/Windows execution remains unobserved.

## Next bounded action

Accept a separate decision and implement a deterministic single-use
metadata-only SeedLink identification/station-list preflight for
`rtserve.resif.fr:18000`. Exclude waveform commands, the plaintext websocket,
temporary campaigns, GNSS, credentials, retry, and scientific processing.
