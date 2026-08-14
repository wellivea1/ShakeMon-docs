# EarthScope inventory-only observation

## Identity and verdict

- Date: 2026-08-12
- Iteration: 0
- Protocol: `eew.provider-inventory-query-protocol/1`
- Audit ID: `iteration-0-earthscope-iu-anmo-inventory-2026-08-12`
- Original frozen protocol and registration commit:
  `0efbf31a34001365a3b2a5e24c89fd28ccd2b6f6`
- Deadline-bound resolver fix commit:
  `6cdea86baa1dcb7b3cd69d3455f7919f81e3fb89`
- Internal-layout move commit:
  `3c93de292c1613d093eab95548c020ce099c36de`
- Evidence class: component-only, live provider inventory only
- Machine observation:
  [`2026-08-12-earthscope-provider-inventory-observation.json`](2026-08-12-earthscope-provider-inventory-observation.json)
- Observation outcome: **no station match**

The one pre-registered query negotiated SeedLink 4 with the EarthScope Ring
Server and received a valid bounded `INFO STREAMS IU_ANMO *` response containing
no matching station. The empty station array was retained as the registered
`no_station_match` outcome. It was not broadened, converted into success, or
retried.

This result is negative provider-inventory evidence. It does not establish that
`IU_ANMO` is absent from EarthScope's archives, that another EarthScope endpoint
does not carry it, or that EarthScope is unsuitable for a future regional audit.
It does establish that this exact station was not advertised by this endpoint in
this single observation.

## Frozen inputs and execution

The protocol and registration were committed before contact. Their SHA-256
digests at execution were:

| Artifact | SHA-256 |
|---|---|
| `provider-inventory-query-v1.md` | `c76bc98ab6c2aefc2fe84f4c50d29b03b593f49769403fed3c002de2bf80ffe5` |
| `2026-08-12-earthscope-provider-inventory-registration.json` | `c1e7ef5de92704a3a5bec0eb3391b48b8ff536b572476af68c6693d201ea30bd` |
| Machine observation | `95b590584e0ad5a51d728859a7a3e5ebc12259959405dd9ef2655c49d0f5153f` |

Exact command, run once:

```text
cargo xtask provider-audit earthscope-inventory --output internal/evidence/reports/2026-08-12-earthscope-provider-inventory-observation.json
```

The connection began at `2026-08-12T19:51:18.5198504Z` and completed at
`2026-08-12T19:51:20.2770646Z`. The process-monotonic duration was
1,757,217,900 ns. The server identified itself as RingServer 4.5.5 and the
EarthScope Ring Server.

Observed execution stayed inside every registered bound:

| Item | Registered | Observed |
|---|---:|---:|
| Successful connections | at most 1 | 1 |
| INFO requests | exactly 1 after negotiation | 1 |
| INFO payload | at most 262,144 bytes | 137 bytes |
| Heartbeats | 0 | 0 |
| Retries | 0 | 0 |
| Station commands | 0 | 0 |
| Select commands | 0 | 0 |
| Data requests | 0 | 0 |
| Waveform packets requested | 0 | 0 |

No credentials were used. The original INFO JSON bytes were discarded after
validation. No waveform payload was requested or retained. The structured
observation preserves only validated inventory fields, receipt metadata,
execution counters, and the INFO payload SHA-256.

## Terms recheck

Immediately before execution, the official sources named in the registration
were rechecked. The [EarthScope terms](https://www.earthscope.org/terms-of-service/)
still require acknowledgement, responsible automated access, and acceptance of
IP-address logging. The [SeedLink service documentation](https://docs.earthscope.org/service/seedlink)
still lists `rtserve.earthscope.org:18000`, allows no more than five concurrent
connections, asks clients to minimize load, and makes no availability,
continuity, completeness, or latency guarantee. The query used one short
connection and no heartbeat.

EarthScope still describes the [Global Seismographic Network](https://www.earthscope.org/gsn/)
as free, real-time, open-access data. The [FDSN IU registration](https://fdsn.org/networks/detail/IU/)
identifies DOI `10.7914/SN/IU`, and EarthScope's [citation guidance](https://www.earthscope.org/how-to-cite/)
requires service and network attribution. The [SeedLink 4 protocol](https://docs.fdsn.org/projects/seedlink/en/v4.0-d0/protocol.html)
defines the bounded INFO response used here.

These sources permit this respectful inventory observation. They do not establish
permission to retain or redistribute raw waveform payloads, so those activities
remain blocked pending provider- and network-specific rights evidence.

## Risk and gate disposition

| Item | Verdict | Evidence effect |
|---|---|---|
| R1 public real-time data sufficiency | insufficient evidence | The exact station was not advertised; no regional channel census exists. |
| R2 provider packetization/latency | not run | No data packet or packet-specific sample time was requested. |
| R6 storage sustainability | not run | No waveform byte rate was observed. |
| R7 rights/distribution | partial access terms only | Inventory access was permissible; raw retention and redistribution remain unresolved. |
| R15 clock validity | not run | UTC and monotonic audit boundaries exist, but no provider data-age claim was attempted. |
| R16 provider change/compatibility | negative inventory observation | The endpoint and SeedLink 4 negotiation worked; `IU_ANMO` returned no match. |
| DP-1, DP-5, DP-14 | insufficient evidence | No production provider, packet-processing, or ledger path was exercised. |
| Scientific and public-candidate gates | not run | No scientific candidate, warning path, or prospective operation exists. |

No accuracy, warning-time, latency, availability, continuity, or qualification
claim follows from this observation. No earthquake detector exists.

## Limitations and next bounded action

- The public-data inventory connection was plaintext and unauthenticated.
- One endpoint, one station pattern, and one instant cannot characterize a
  provider or region.
- The original INFO bytes were intentionally not retained, limiting independent
  re-parsing to the stored hash and validated fields.
- An archive/network registration is not evidence that a station is currently
  advertised by a particular real-time endpoint.
- SEC-001 still blocks provider bytes from the production capture path until the
  untrusted parser boundary is fuzzed and reviewed.

The next bounded action is an Iteration 0 charter ADR that fixes the initial user,
operator, deployment mode, and R0/R1 claim boundary before additional provider
or region work.
