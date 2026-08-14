# France SeedLink identity preflight v1 result

## Outcome

The one registered provider identity exchange passed its executor boundary and
observed a `SeedLink v3.1` greeting from the documented
`rtserve.resif.fr:18000` endpoint. The greeting identifies `2020.075
RingServer`, advertises `SLPROTO:3.1`, and names the service as the Epos-France
Ring Server.

This is a component-only identity observation over unauthenticated plaintext
TCP. It does not establish public access, provider terms, provider
qualification, station or stream inventory, capture rights, latency,
continuity, scientific capability, or warning capability. The consumed
authority permits no retry and this result authorizes no further provider
contact.

Machine evidence:
[`2026-08-13-france-seedlink-identity-v1.json`](2026-08-13-france-seedlink-identity-v1.json)

- Machine bytes: `7,493`
- Machine SHA-256:
  `8ad524a3cbbbb7891ef8ef3fcf3b34c9aefdd8cd1c3566af00feb7670e4c0427`

## Registered preflight

- Registration commit:
  `022e8cb3be4aef671ce78cfd1bb9b40e7a280117`
- Registration bytes: `2,880`
- Registration SHA-256:
  `e033489dcf8b7352935dff18c83fdf4fca94ca35ed451ca652ade67fcf181bd7`
- Final preflight UTC: `2026-08-13T11:59:56.8623847Z`
- Worktree: clean
- Registration: active
- Temporary path: absent
- Exact clean `cargo xtask ci`: pass, including 174/174 nextest tests, zero
  skipped, one doctest, and every configured local gate
- Hosted Linux/macOS/Windows execution: not observed

The registration binds ADR-0019, implementation commit `25cb5b82...`, private
implementation evidence commit `b086bd4f...`, and the consumed official-page
result at `5cc9e094...`. It permits one exact seven-byte `HELLO\r\n` write and
two bounded response lines. It permits zero INFO, station, selector, data,
waveform, heartbeat, authentication, proxy, fallback, alternate-address, or
retry operations.

## Exchange result

| Field | Observation |
| --- | --- |
| Start / completion UTC | `2026-08-13T12:00:18.1006516Z` / `2026-08-13T12:00:19.8085436Z` |
| Monotonic duration | `1,707,866,600 ns` |
| DNS / address attempts / connections | `1 / 1 / 1` |
| Selected-first / peer match | `true / true` |
| Command writes / completed lines | `1 / 2` |
| Response bytes / SHA-256 | `171` / `db7090c1...bf53` |
| Advertised protocol | `SeedLink 3.1` |
| Server software | `2020.075 RingServer` |
| Retries / alternate addresses / fallback / proxy | `0 / 0 / false / false` |
| INFO / station / selector / data commands | `0 / 0 / 0 / 0` |
| Waveform or provider-data requests | `0` |

The validated server line is:

`SeedLink v3.1 (2020.075 RingServer) :: SLPROTO:3.1 CAP EXTREPLY NSWILDCARD BATCH WS:13`

The validated organization line is:

`Epos-France Ring Server | https://seismology.epos-france.fr | sismo-help@resif.fr`

The executor retained no resolved address or peer value and no raw response
file. The two identity lines were retained only after exact CRLF, printable
ASCII, version-token, line-count, and aggregate-size validation. The response
hash was rederived during strict read-back.

## Interpretation

The result resolves only the narrow protocol-selection question: this endpoint
advertises SeedLink 3.1. The existing SeedLink 4 `JI`/`JE` parser must not be
used by assumption. Before any INFO authority can be drafted, a later offline
milestone must preserve an official SeedLink 3 protocol specification and
implement, bound, test, and fuzz the corresponding legacy INFO packet framing.

No station-list or metadata command is authorized by this result. In
particular, the observed capability token is not evidence that any specific
INFO request will be accepted, complete, public, legally retainable, or
compatible with future capture. Plaintext transport also leaves server
identity unauthenticated.

## Temporary evidence and cleanup

Before cleanup the strict temporary directory contained exactly one file:

- `attempt.json`: 4,703 bytes; SHA-256
  `56e469b29f6c15cdff859bd394da49fec4f471274cb170989fa9a5fe44105c5f`.

The draft machine result passed 36 explicit bindings against that file and the
frozen registration. The exact file and directory were then deleted by literal
verified path at `2026-08-13T12:05:06.3966458Z`; 1 file / 4,703 bytes were
removed and the directory was verified absent. Cleanup is not recoverable.

The raw response was never written separately, and no partial line, address,
credential, provider packet, or waveform data is retained.

Exact clean result commit
`f0f1dd0c3e3cfab5a482ef0f5503496d0659c87a` passes `cargo xtask ci`, including
174/174 nextest tests, zero skipped, one doctest, and every configured local
gate. Hosted Linux/macOS/Windows execution remains unobserved.

## Next bounded action

Preserve an official SeedLink 3 specification and implement and fuzz only the
legacy INFO framing offline. Do not contact the provider or draft INFO
authority until that offline compatibility boundary passes.
