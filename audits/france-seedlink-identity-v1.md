# France SeedLink identity preflight v1

## Status and purpose

This is an Iteration 0, component-only, identity-only audit protocol implementing
ADR-0019. Its sole purpose is to learn which numeric SeedLink protocol version
the documented endpoint currently advertises before any version-specific
metadata command or parser is selected.

The implementation, synthetic fixture, registration-integration gate, and one
registered live exchange are complete. The separately frozen
[machine registration](2026-08-13-france-seedlink-identity-registration-v1.json)
binds exact implementation/evidence checkpoints, a UTC validity window,
one-use output path, and this request. Its authority is consumed and must never
be retried. The strict
[machine](../evidence/reports/2026-08-13-france-seedlink-identity-v1.json)
and [human](../evidence/reports/2026-08-13-france-seedlink-identity-v1.md)
results record a SeedLink 3.1 identity-only observation. The protocol does not
establish public access, provider terms, raw capture rights, provider
qualification, live inventory, latency, continuity, scientific capability, or
warning capability.

## Frozen endpoint and wire operation

- source identity: `fr_realtime_seedlink_endpoint_identity`
- host: `rtserve.resif.fr`
- port: `18000`
- transport: plaintext TCP; the server is not authenticated
- command: exactly the seven bytes `HELLO\r\n`
- response: exactly two CRLF-terminated lines, at most 1,024 bytes per line
  including CRLF and 2,048 bytes combined
- per-operation timeout: 10 monotonic seconds
- total exchange timeout: 20 monotonic seconds

The executor performs one platform DNS resolution, de-duplicates at most 64
addresses while preserving resolver order, attempts only the first address,
and checks that the connected peer equals that selected address in memory. It
retains only the address count and equality booleans, never an address value.
It opens at most one connection and performs no retry, alternate-address
attempt, proxy, fallback, authentication, or credential operation.

The only allowed command count is one `HELLO`. Counts for `SLPROTO`,
`USERAGENT`, `INFO`, `STATION`, `SELECT`, `DATA`, `FETCH`, `TIME`, `END`,
`ENDFETCH`, heartbeat, credential/authentication, provider-data packet, and
waveform requests must all remain zero. The connection is dropped immediately
after the second bounded line; no INFO or data operation may be selected from
the observed greeting inside this authority.

## Greeting grammar

The parser accepts exactly two lines and no trailing parser input. Each line
must be non-empty printable ASCII (space through tilde) with CRLF framing. The
first line must begin with the case-sensitive bytes `SeedLink v`, followed by a
decimal `major.minor` token with one through three digits in each component.
The remainder of that line and the second organization/description line are
retained only after complete validation. Bare LF, an unpaired carriage return,
control or non-ASCII bytes, empty lines, missing/extra framing, more than two
lines, an unknown prefix, or an invalid/bounded-out version fails explicitly.

The strict failure artifact retains only stage, category, bounded generic
detail, byte/line counts, and phase/count evidence. It never retains partial
provider text. The success artifact retains the two validated lines, parsed
version components, combined response byte count, and SHA-256. No raw response
file is written.

## Attempt reservation and finalization

The exact output must be a new normalized directory below `target/`. The
executor reserves it before DNS or socket construction. Reservation consumes
or makes uncertain a live one-use authority even when transport, process, or
storage finalization fails. An existing or incomplete directory is never
reused or replaced.

The strict `attempt.json` is serialized to `attempt.json.partial` with
create-new semantics, flushed and synchronized, then renamed within the same
directory and read back through a `deny_unknown_fields` schema validator. The
reader accepts exactly one regular non-symlink `attempt.json`; a partial file,
extra entry, unsupported schema, changed hash, or inconsistent count/claim
fails.

Same-directory rename is atomic on ordinary supported local filesystems when
the platform/filesystem honors its documented rename contract. It is not a
cross-filesystem transaction, does not make remote/network filesystem
semantics identical, and does not guarantee survival of sudden power loss on
every filesystem because Rust does not provide portable directory `fsync`.
Windows can also deny finalization while another process holds a conflicting
handle. Any such failure leaves the reserved directory incomplete and
non-reusable rather than reporting success.

## Deterministic validation

The project-authored fixture uses injected clock, resolver, connector, and
in-memory stream implementations. It proves resolver order/de-duplication,
first-address-only selection, peer equality, the exact seven command bytes,
two-line v3.1 parsing, canonical read-back, and repeated byte-identical output
without network access or wall-clock sleep.

Unit/property/failure tests cover v3 and v4 greetings, arbitrary bounded
version round trips, malformed framing/control/version input, DNS/connect/read
timeout classes, peer mismatch, second-address non-use, incomplete output,
unknown/unsupported/corrupt evidence, create-new refusal, simulated storage
failure, dirty worktree, registration validity, and live fail-closed behavior.
The greeting parser is part of the existing `provider_audit` fuzz target with
reviewed valid and invalid corpus seeds. Local fuzz smoke is deterministic
finite coverage. ADR-0020 later added the strict version-3 INFO outer-framing
profile to the same target; exact parser commit
`0c08b1c1884a524df2721bcaf3238195452ec6a2` passes a 100,000-run local
AddressSanitizer campaign and the full 180-test gate. That parser remains
offline and does not authorize an INFO command.

## Result-dependent next action

The endpoint advertised SeedLink 3.1. FDSN documents that no formal
pre-version-4 specification exists, so ADR-0020 records a strict de facto
profile instead of silently satisfying ADR-0019's literal prerequisite.
ADR-0020's outer frame, ADR-0021's exact RingServer miniSEED 2 record, and
ADR-0022's exact `STREAMS` XML profile are now implemented and pass their
offline deterministic, fuzz, clean-gate, coverage, and local sanitizer
evidence. ADR-0023 separately governs implementation and later registration
eligibility for one no-retention same-session `HELLO`/`INFO STREAMS`
compatibility observation. It does not revive or retry this consumed identity
authority, and it authorizes no request by itself. Do not apply the existing
SeedLink 4 `JI`/`JE` parser by assumption and never retry this identity
authority.

Every outcome remains experimental and all qualification fields remain false.

## Provenance

- [`../decisions/0019-france-seedlink-identity-first-provider-preflight.md`](../decisions/0019-france-seedlink-identity-first-provider-preflight.md)
- [`../decisions/0020-strict-seedlink3-info-outer-framing.md`](../decisions/0020-strict-seedlink3-info-outer-framing.md)
- [`../decisions/0021-ringserver-v2020-075-miniseed2-info-profile.md`](../decisions/0021-ringserver-v2020-075-miniseed2-info-profile.md)
- [`../decisions/0022-ringserver-v2020-075-streams-xml-profile.md`](../decisions/0022-ringserver-v2020-075-streams-xml-profile.md)
- [`../decisions/0023-france-seedlink-streams-info-compatibility-preflight.md`](../decisions/0023-france-seedlink-streams-info-compatibility-preflight.md)
- [`../evidence/reports/2026-08-13-seedlink3-info-framing-implementation.md`](../evidence/reports/2026-08-13-seedlink3-info-framing-implementation.md)
- [`../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json`](../evidence/reports/2026-08-13-france-seedlink-documentation-clarification-v2.json),
  SHA-256 `c4047ff86d459db467e651a7f0c4d4a71c0c8fd1c6e1cc375cd7f07c5c234985`
- exact result commit `5cc9e09447cbcd663704361ad618301dbf92dc61`
- accepted decision commit `30f50296f0d6b3a6280e2f06f68aac0e0b9bd65b`
- identity implementation commit
  `25cb5b82f545ed983e394196326da5a6442e979d`
- identity implementation evidence commit
  `b086bd4f37ccedce349763d1785370bc86575951`
- identity registration integration commit
  `022e8cb3be4aef671ce78cfd1bb9b40e7a280117`
- consumed identity machine result SHA-256
  `8ad524a3cbbbb7891ef8ef3fcf3b34c9aefdd8cd1c3566af00feb7670e4c0427`
- exact clean consumed-result commit
  `f0f1dd0c3e3cfab5a482ef0f5503496d0659c87a`
