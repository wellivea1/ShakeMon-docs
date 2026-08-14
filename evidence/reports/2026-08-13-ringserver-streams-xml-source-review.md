# RingServer STREAMS XML source review

- Date: 2026-08-13
- Iteration: 0
- Evidence class: exact tagged implementation and dependency source review
- Decision:
  [ADR-0022](../../decisions/0022-ringserver-v2020-075-streams-xml-profile.md)
- Machine record:
  [`2026-08-13-ringserver-streams-xml-source-review.json`](2026-08-13-ringserver-streams-xml-source-review.json),
  13,460 bytes, SHA-256
  `31800bc5aac2aa05c8dcd46f8db50021c822dca4748db0371ce46a56d2fa4f3c`
- Verdict: sufficient evidence exists for one strict offline producer-specific
  structural `STREAMS` reader; implementation, live INFO authority, inventory
  acceptance, and every provider qualification remain separate

## Scope

This review addresses only the XML structure produced by the `INFO STREAMS`
branch of the exact RingServer tag whose version string matches the consumed
identity observation. It does not contact `rtserve.resif.fr`, send an INFO
command, receive inventory, use credentials, access waveforms, select a region,
or authorize capture.

ADR-0020 and ADR-0021 remain mandatory outer boundaries. They cap a complete
response at 512 frames and 233,472 extracted ASCII bytes and reject malformed
outer records, hidden bytes, inconsistent timestamps, and `ERR` records before
XML semantics are considered. The proposed structural reader does not replace
or loosen either validator.

## Exact producer grammar

EarthScope `ringserver` tag `v2020.075`, commit
`5739caf9ab6f4446556f613f7f9f6f91564f8209`, was reviewed at exact clean
source. Its `src/slclient.c` is 69,636 bytes with SHA-256 `294c9e53...`.
Supporting stream splitting, ordering, UTC conversion, and bundled Mini-XML
serializer files are individually sized and hashed in the machine record.

The producer uses Mini-XML 3.1 to create a declaration and one `seedlink` root.
Wrapping is disabled, no whitespace callback is installed, and the final
serializer newline is removed. A successful `STREAMS` document contains:

- root attributes `software`, `organization`, and `started`;
- zero or more `station` elements ordered by network then station;
- station attributes `name`, `network`, `description`, `begin_seq`, `end_seq`,
  and `stream_check`;
- one or more empty `stream` elements for every station, ordered by source
  stream identity; and
- stream attributes `location`, `seedname`, `type`, `begin_time`, and
  `end_time`.

The exact software value is `SeedLink v3.1 (2020.075 RingServer) ::
SLPROTO:3.1 CAP EXTREPLY NSWILDCARD BATCH WS:13`. The description is derived as
the network plus ` Station`; `stream_check` is `enabled`; and stream type is
`D`. Network, station, location, and channel are copied independently into
ten-byte buffers, leaving at most nine content bytes. Location may be empty.
Ring packet sequences are canonical uppercase hexadecimal with a minimum width
of six. Their numeric order cannot be treated as temporal order because the
configured ring identifier wraps.

All three producer times use the bundled libmseed UTC conversion and exact
`YYYY-MM-DD HH:MM:SS` text. The strings omit a `Z`, so ADR-0022 requires a
dedicated producer-UTC whole-second type rather than an unqualified string or a
monotonic/UTC subtraction. The fields establish no clock quality, data age, or
latency.

Mini-XML escapes ampersand, less-than, greater-than, and double-quote
characters in attributes. A zero-match success response is a self-closing root.
Unsupported or mid-stream requests use the miniSEED `ERR` identity and are
already rejected by ADR-0021.

## Parser dependency review

`quick-xml` 0.41.0 was selected for a slice-backed pull reader. The exact tag is
commit `4deda08abeffdc188c269360229cf47e12a77a9f`; the crates.io package is
SHA-256 `e660451e...`; its MIT license file is SHA-256 `5b2c207d...`. It requires
Rust 1.79, has no default features, and its crate root forbids unsafe code. The
reviewed source contains no unsafe block. With no features enabled, its only
runtime dependency is `memchr`, already present in the workspace lockfile.

Version 0.41.0 matters for this boundary because it replaces quadratic
duplicate-attribute checking with a linear strategy. The selected reader keeps
dangling ampersands, unmatched ends, and mismatched end names rejected and can
enable every available well-formedness check. The implementation will not use
Serde, a DOM, namespaces, alternate encodings, HTML entities, async support, or
the writer.

The accepted parser rejects DTDs, custom entities, namespaces, comments,
additional processing instructions, CDATA, mixed content, formatting text,
unknown elements/attributes, duplicate identities, invalid times, and trailing
content. It preserves decoded identity components separately and performs no
case folding, trimming, or synthetic canonical substitution.

## Bounds and failure containment

The extracted-byte bound is independently enforced by the direct XML test/fuzz
entry point. A streaming state machine retains no XML tree. Project-owned
vectors and strings use checked counters and fallible reservations. The
explicit 1,024-station and 2,200-stream caps are above the number of minimum-
size exact-schema elements that can fit in 233,472 bytes; they are security
bounds, not inventory expectations.

Every station must contain a stream, source tuples must be strictly ordered and
unique, each sequence must be canonical positive uppercase hexadecimal, every
calendar value must be valid, and a stream begin time cannot follow its end
time. Sequence begin/end numeric order is deliberately not checked across ring
rollover.

## Security, licensing, and cleanup

No external implementation, source file, fixture, or test body is committed or
copied. Project code will independently express the reviewed facts under
GPL-3.0-only and link the MIT parser only into private offline tooling and its
fuzz package. Dependency license, source, duplicate, and advisory policy must
pass before implementation is accepted.

Two ignored official-source review clones totaling 770 files, 44 directories,
and 34,454,407 bytes were deleted from `target/` and verified absent after the
facts were reduced to exact commits, file hashes, line references, and license
metadata. The Cargo package cache is machine-local and not repository content.

The sandboxed Cargo/Git Schannel backend lacked a Windows credential handle,
while in-app HTTPS, Git with its OpenSSL backend, and approved Cargo network
execution succeeded. This is a local backend/executor limitation, not evidence
of a provider or cybersecurity restriction.

## Limitations and next evidence

The matching greeting remains unauthenticated lineage evidence. The output is
not StationXML and cannot establish coordinates, response, units, sample rate,
metadata epoch, channel suitability, continuity, rights, or scientific value.
No provider XML has been observed, and successful synthetic parsing would not
prove live compatibility.

The next bounded action is to implement only ADR-0022's offline parser in the
existing provider-audit tooling, pin `quick-xml` 0.41.0 without features, add
unit/property/composition/malformed/corpus/fuzz coverage, and pass clean
dependency, aggregate, coverage, and sanitizer gates. It must not contact the
provider or add acquisition or scientific processing.
