# SeedLink 3 INFO framing source review

- Date: 2026-08-13
- Iteration: 0
- Evidence class: official source and implementation review
- Decision: [ADR-0020](../../decisions/0020-strict-seedlink3-info-outer-framing.md)
- Machine record:
  [`2026-08-13-seedlink3-framing-source-review.json`](2026-08-13-seedlink3-framing-source-review.json),
  7,498 bytes, SHA-256
  `7c40c00809df2101a5f637c4a27f74ca5fb4919f16dd2a03b33aaa2067550fe4`
- Verdict: enough de facto evidence exists for a strict offline outer-framing
  parser; no formal SeedLink 3 specification or live INFO authority exists

## Scope and discrepancy

The consumed France identity audit observed SeedLink 3.1 and ADR-0019 required
preserving an official version-3 specification before implementing its INFO
framing. The reviewed FDSN version-4 document explicitly says that no formal
specification exists for earlier versions. That prerequisite cannot be
satisfied literally and is superseded by ADR-0020 rather than silently treated
as complete.

This review accessed only official FDSN/EarthScope source repositories and
official SeisComP documentation. It did not contact `rtserve.resif.fr`, send an
INFO command, access a provider data endpoint, receive provider bytes, use a
credential, or access a waveform. No external source body was committed.

## Exact tagged sources

| Publisher/source | Exact revision | License | Reviewed file hashes |
|---|---|---|---|
| FDSN `SeedLink` | `v4.0-d0`, `b81f22cafa759398e8a0c03eb4deb40f3751990c` | CC0-1.0 | `protocol.rst` `d94ea7fa...`; `versions.rst` `93b4fff8...`; license `f4e7f373...` |
| EarthScope `libslink` | `v2.7.1`, `75f3eae9c4da80b4c4128d137006e11bdfe82f83` | Apache-2.0 | `libslink.h` `ff79dedf...`; `slutils.c` `adcf9c75...`; license `1eb85fc9...` |
| EarthScope `libslink` | `v4.3.0`, `ffd13678b250e062ba1e6f8fbd3b5c8dec16ffc5` | Apache-2.0 | `libslink.h` `1b88b4c1...`; `slutils.c` `bba16c6b...`; internal test `da51cc34...`; fuzz seed source `d9f37b...` |

The adjacent machine record preserves every reviewed byte count, full SHA-256,
and relevant source line. The FDSN source establishes the absence of a formal
legacy specification, historical INFO support, and the packet/encoding changes
introduced in version 4. Both EarthScope tags agree on the eight-byte legacy
header, six-byte `SLINFO` signature, and star continuation marker. The modern
tag's own tests construct an ASCII-space filler and an ASCII-space final marker.

The fixed [SeisComP 4.9.3 implementation documentation](https://docs.gempa.de/seiscomp/4.9.3/apps/seedlink.html)
was used only as mutable contextual corroboration: it describes an eight-byte
header followed by a default 512-byte miniSEED record and XML INFO content in a
miniSEED log record, while warning that another record size requires rebuilding
the server. Its body was not retained and no immutable content hash is claimed.

## Accepted de facto profile

ADR-0020 accepts only these outer-wire facts:

- exact header `SLINFO *` for a continued frame;
- exact header `SLINFO  ` for the final frame;
- exactly 512 opaque record bytes after each header;
- one through 512 frames, with the final marker exactly once and last; and
- at most 262,144 opaque record bytes and 266,240 total wire bytes.

The project intentionally rejects `libslink`'s permissive treatment of every
non-star final byte. It also rejects non-512 record profiles until separately
supported by evidence and decision. The parser will borrow and preserve record
bytes exactly but will not decode miniSEED, extract XML, parse inventory, or
perform network I/O.

## Licensing and cleanup

No `libslink` dependency, C/FFI boundary, copied function, test body, or source
file enters the project. The implementation will independently express the
reviewed wire facts in GPL-3.0-only Rust. The FDSN source is CC0-1.0 and both
EarthScope revisions are Apache-2.0; their license file hashes remain in the
machine record.

The three ignored clones were inspected at exact clean tags, then deleted and
verified absent: 511 files and 12,039,808 bytes across only
`target/reference-fdsn-seedlink-v4.0-d0`,
`target/reference-libslink-v2.7.1`, and
`target/reference-libslink-v4.3.0`.

## Limitations and next evidence

This review does not establish that the France endpoint emits the selected
profile, that its INFO document is valid miniSEED or XML, that station metadata
is available, or that public access/provider terms/capture rights exist. The
endpoint is still plaintext and unauthenticated. All thirteen qualification
fields remain false.

The next bounded action is to implement the accepted outer-framing parser in
the existing provider-audit parsing boundary, add unit/property/malformed and
reviewed fuzz-smoke coverage, and pass a clean full repository gate without any
provider contact.
