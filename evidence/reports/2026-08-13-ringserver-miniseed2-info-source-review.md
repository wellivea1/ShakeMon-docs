# RingServer miniSEED 2 INFO source review

- Date: 2026-08-13
- Iteration: 0
- Evidence class: official standard and exact tagged implementation review
- Decision:
  [ADR-0021](../../decisions/0021-ringserver-v2020-075-miniseed2-info-profile.md)
- Machine record:
  [`2026-08-13-ringserver-miniseed2-info-source-review.json`](2026-08-13-ringserver-miniseed2-info-source-review.json),
  10,691 bytes, SHA-256
  `95d00c01f4fde951576a45c18e52c4ccb0663618244d4d15d671e8cd024427a0`
- Verdict: sufficient evidence exists for one strict offline producer-specific
  fragment extractor; implementation, live INFO authority, XML semantics, and
  every provider qualification remain separate

## Scope

This review addresses only how to recover the producer-declared text bytes from
an already framed synthetic SeedLink 3 INFO record. It does not implement a
general miniSEED reader, parse XML, contact `rtserve.resif.fr`, send an INFO
command, access a provider data endpoint, use credentials, receive provider
bytes, or access waveforms.

The consumed identity result advertised `SeedLink v3.1 (2020.075 RingServer)`.
The EarthScope `ringserver` tag `v2020.075` defines that exact greeting. This is
strong lineage evidence for choosing a bounded compatibility profile, not proof
that the plaintext endpoint is authentic or that its deployed binary is the
tagged source.

## Normative format facts

The official [FDSN SEED 2.4 reference manual](https://www.fdsn.org/pdf/SEEDManual_V2.4.pdf)
was retrieved as 4,428,799 bytes with SHA-256
`aa64b4a4a101e27e7edbfcdc1e3baf8dfd679ea56ca424729916003294f09ce1`.
PDF pages 37, 112-113, 127, 131, and 200-201 were textually and visually
reviewed. They define:

- the exact 48-byte fixed section data header and ten-byte BTIME layout;
- sequence, identity, sample count, rate, flags, correction, and offset fields;
- blockette 1000's exact eight bytes;
- encoding 0 as ASCII text, explicit word order, and a power-of-two record
  length exponent;
- data beginning at the explicit fixed-header offset after the final
  blockette; and
- the requirement that Data Only SEED records carry blockette 1000 and use its
  word order for the fixed header.

The manual does not define one SeedLink-server INFO identity, offset, fragment
size, or response-order profile. Those facts must come from the producer.

## Exact producer profile

EarthScope `ringserver` tag `v2020.075`, commit
`5739caf9ab6f4446556f613f7f9f6f91564f8209`, was reviewed at exact clean
source. `src/slclient.c` is 69,636 bytes with SHA-256 `294c9e53...`;
`src/slclient.h` is 4,407 bytes with SHA-256 `396abd22...`; and the Apache-2.0
license is 11,558 bytes with SHA-256 `1eb85fc9...`.

The source builds one zero-initialized 512-byte template before partitioning
the XML string. Each record is big-endian and contains:

| Property | Exact tagged-source value |
|---|---|
| Sequence | `000001`, then one decimal increment per record |
| Identity | `D`, space, `INFO `, two spaces, `INF` or `ERR`, `SL` |
| BTIME | one current-time value reused for the complete response |
| Rates / flags / correction | zero; one blockette |
| Offsets | blockette 1000 at 48; data at 56 |
| Blockette 1000 | type 1000, next 0, ASCII, big-endian, exponent 9, reserved 0 |
| Fragment | sample count exact; at most 456 bytes beginning at 56 |
| Continuation | every non-final fragment is exactly 456 bytes |
| Final fragment | 1-456 bytes |
| Unused bytes | zero padding |

ADR-0021 binds complete-response order more tightly: the record sequence must
equal its one-based outer-frame position, every timestamp must match, `ERR`
must fail explicitly, and concatenation is capped at 512 times 456 = 233,472
bytes with checked accounting and fallible reservation.

## Variants rejected

This review deliberately sought counterexamples rather than treating the first
implementation as universal:

- current EarthScope RingServer retains the 56/456 layout but changed the
  synthetic network identity from `SL` to `XX`;
- SeisComP `seedlink` commit `4d9e076e...` aligns its log-record payload at
  byte 64, leaving 448 bytes in a 512-byte record; and
- a `libslink` v4.3.0 transport-test helper places text at byte 56 but leaves
  its sample-count field at zero and uses a generic identity.

These are excluded profiles, not malformed source projects. Their differences
show why a generic payload offset, zero-count fallback, or trailing-zero trim
would be unauditable. The adjacent machine record preserves their exact
revision, file size, SHA-256, line range, and license context.

## Security, licensing, and cleanup

No external implementation, source file, PDF, function, fixture, or test body
is committed, copied, linked, or redistributed. The project will independently
express the reviewed facts in GPL-3.0-only Rust. No dependency, C/FFI boundary,
unsafe code, XML library, or production crate is added.

The ignored review cache was deleted and verified absent after the record was
reduced to provenance: 2,609 files, 246 directories, and 80,009,168 bytes under
only `target/miniseed2-source-review`.

The accepted extractor will reject all bytes outside tab, LF, CR, and printable
7-bit ASCII. This is intentionally stricter than accepting arbitrary bytes:
the selected record declares ASCII encoding, and hidden controls or high-bit
data must not silently enter a later XML boundary.

## Limitations and next evidence

This result does not establish that the France endpoint emits the profile,
that a response is grammatical XML, that station metadata is available, or
that public access, provider terms, capture rights, latency, or continuity are
acceptable. The endpoint remains plaintext and unauthenticated. Every
qualification field in the machine record is false.

The next bounded action is to implement only ADR-0021's offline fragment and
complete-response extractors in the existing provider-audit parser, add exact
unit/property/malformed/fuzz coverage, and pass the clean repository and local
sanitizer gates without provider contact.
