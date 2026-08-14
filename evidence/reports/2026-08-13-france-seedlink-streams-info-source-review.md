# France SeedLink `INFO STREAMS` source review

## Outcome

One metadata-only RingServer `INFO STREAMS` compatibility path is eligible for
offline implementation and, only after clean implementation evidence, a
separate expiring one-use registration. This review and ADR-0023 authorize no
provider request. No DNS query, provider connection, greeting, INFO command,
waveform access, provider-byte receipt, or provider-byte retention occurred in
this review.

The decision is supported by three independent evidence layers. Previously
retained official Epos-France pages publish `rtserve.resif.fr:18000` and
credential-free `slinktool -I`, `-L`, and `-Q` examples; the retained policy
describes network metadata as public; and the retained terms cap a user at five
active streaming connections. Exact tagged EarthScope client source maps `-Q`
to `INFO STREAMS`, while the exact RingServer source matching the consumed
greeting defines command termination and legacy INFO framing. ADRs 0020-0022
already implement the complete strict offline parser chain.

This is component and compatibility groundwork only. It does not select France,
qualify a provider, accept inventory, establish stream availability or
completeness, authorize capture, or support latency, continuity, scientific,
warning, or operational claims.

## Preserved official-document evidence

No official page was fetched again. The review uses immutable machine records
from the earlier bounded documentation observations:

- the 60,319-byte Epos-France real-time page, SHA-256
  `1f3971317e59b94ab5a44f14930032183bb9d059e02e913f99a0ee71e44a02d8`,
  published the endpoint and `slinktool -I/-L/-Q` examples;
- the 55,243-byte data-policy page, SHA-256
  `ea882b863fa36d06e8539b0642c4838031d73792061750cff3f0d406c9cd295a`,
  described network metadata as always public while separately identifying
  restricted temporary-network data; and
- the 12,135-byte service-terms page, SHA-256
  `aae454f2e35bc2f5a928a361305b7dec54cdeeb100bd1ea8c77f6cb8e898edf0`,
  required fair use, directed continuous access to streaming, limited users to
  five active stream connections, and disclosed operational IP logging.

The proposed observation uses one connection, no retry, no recurring stream,
no temporary-network selector, and no waveform command. Raw-capture and
redistribution rights remain a separate unresolved gate.

## Exact implementation-source findings

The review pinned and deleted three temporary source trees:

| Source | Exact revision | Relevant fact |
|---|---|---|
| EarthScope `libslink` | `v2.7.1`, `75f3eae9...` | sends `HELLO\r` and `INFO STREAMS\r` |
| EarthScope `ringserver` | `v2020.075`, `5739caf9...` | accepts CR with optional LF, accepts `INFO STREAMS` in initial state, emits `SLINFO *`/`SLINFO  ` |
| EarthScope `slinktool` | `v4.5.0`, `735eeca2...` | maps published `-Q` to INFO level `STREAMS` and exits after listing streams |

No source code was copied, linked, or added as a dependency. The source review
deleted 932 files in 58 directories totaling 35,315,868 bytes and verified all
three exact `target/` paths absent. A second exact `slinktool` clone verified
the source, manpage, and 43,842-byte `LGPL-3.0-only` license file hashes, then
deleted 113 files / 16 directories / 736,981 bytes and verified its disposable
path absent.

## Selected wire and resource contract

The future implementation must use exactly one plaintext, unauthenticated TCP
connection and this serial exchange:

1. reserve a new output directory before DNS;
2. make one DNS query, de-duplicate at most 64 addresses, connect only the first,
   and compare the peer in memory without retaining either address;
3. write exactly `HELLO\r` (6 bytes, SHA-256
   `696bec79555cd7b260d44057b7a36f23a22f4601a497e0f878b19eef707f6a7f`);
4. require the complete 171-byte greeting to match SHA-256
   `db7090c1c60e527183c7fa06ef21954596b61c46b7a56a7157c8232d5ad7bf53`;
5. only after that match, write exactly `INFO STREAMS\r` (13 bytes, SHA-256
   `7e869b32caa827ec98c350508b11b4faf7028822959af4b2c38ecb7788ca4e4f`);
6. read at most 512 exact 520-byte frames, 266,240 wire bytes and 233,472
   extracted XML bytes, through the existing ADR-0020/0021/0022 parsers; and
7. drop the connection immediately after the exact final frame.

Every operation is bounded by ten monotonic seconds and the complete exchange
by thirty monotonic seconds. No retry, alternate address, fallback, proxy,
credential, capability negotiation, protocol negotiation, selector, data,
fetch, time-window, heartbeat, or close command is permitted. A mismatch or
failure consumes or makes uncertain the distinct future authority and stops;
the consumed identity authority is never retried.

## Evidence and retention contract

Provider greeting text, INFO frames, miniSEED records, XML, source identifiers,
provider timestamps, and sequence values remain memory-only and are discarded.
The only permitted durable success fields are schema/registration identities,
local UTC and monotonic phases, bounded counts/booleans, hashes and byte counts,
an exact-greeting-match boolean, parser classification, explicitly unqualified
station/stream counts, and all-false qualification fields. Failure evidence is
typed, bounded, and provider-content-free.

Same-directory create-new temporary writing, synchronization, atomic rename,
strict read-back, and cleanup have the same platform caveats as the identity
audit: ordinary local-filesystem rename does not provide identical network-
filesystem or power-loss guarantees, portable directory `fsync` is absent,
and Windows may reject rename while a conflicting handle is open.

## Decision and next boundary

ADR-0023 accepts the implementation contract but does not authorize live
execution. The next bounded action is to implement only the narrow audit caller,
streaming reader, schemas, deterministic fixture, failure seams, strict
read-back, and tests. A live request can become eligible only after a clean
committed implementation/evidence checkpoint and a separate versioned
registration with an active UTC window and exact hashes.

## Provenance

- adjacent machine source-review record
- [`2026-08-13-france-seedlink-documentation-clarification-v2.json`](2026-08-13-france-seedlink-documentation-clarification-v2.json)
- [`2026-08-13-provider-candidate-document-screen-v2.json`](2026-08-13-provider-candidate-document-screen-v2.json)
- [`2026-08-13-france-seedlink-identity-v1.json`](2026-08-13-france-seedlink-identity-v1.json)
- [`../../decisions/0020-strict-seedlink3-info-outer-framing.md`](../../decisions/0020-strict-seedlink3-info-outer-framing.md)
- [`../../decisions/0021-ringserver-v2020-075-miniseed2-info-profile.md`](../../decisions/0021-ringserver-v2020-075-miniseed2-info-profile.md)
- [`../../decisions/0022-ringserver-v2020-075-streams-xml-profile.md`](../../decisions/0022-ringserver-v2020-075-streams-xml-profile.md)
- EarthScope `libslink` `v2.7.1`, Apache-2.0
- EarthScope `ringserver` `v2020.075`, Apache-2.0
- EarthScope `slinktool` `v4.5.0`, LGPL-3.0-only
