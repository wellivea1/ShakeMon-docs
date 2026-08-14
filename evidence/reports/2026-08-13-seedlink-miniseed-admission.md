# SeedLink framing and miniSEED admission milestone

- Local report date: 2026-08-13
- Final gate observation: 2026-08-14T03:39Z
- Evidence class: 6 — component tests and analytical reasoning
- Terminal status: Checkpoint — continuation required
- Decision: ADR-0027
- Completion row affected: SC-AD-01, `not_implemented` to `partial`

## Claim

The repository now has a pure-Rust, bounded parser boundary for exact SeedLink
3 and 4 data frames and strict miniSEED 2 and 3 waveform admission. This is not
a production network adapter and does not establish provider compatibility,
latency, continuity, warning performance, or operational qualification.

No provider payload, station metadata, waveform sample, credential, or network
observation was used or retained for this milestone. All passing inputs were
deterministic synthetic component fixtures generated in memory.

## Implemented boundary

`eew-ingest` now provides:

- exact 520-byte de facto SeedLink 3 framing with `SL`, six hexadecimal
  sequence digits, and a byte-identical 512-byte payload;
- exact SeedLink 4 framing with checked little-endian lengths, station identity,
  format, subformat, sequence, and the complete received bytes;
- rejection of v4 oversize declarations from the fixed header before payload
  allocation;
- one deadline spanning fragmented header and payload reads, with clean EOF,
  partial EOF, timeout, I/O, and semantic failure kept distinct;
- a bounded per-station sequence tracker with `first`, `contiguous`,
  `discontinuity`, `duplicate`, `reordered`, and legacy-v3 wrap outcomes;
- the FDSN rule that a numerical sequence discontinuity is not automatically
  classified as packet loss;
- strict miniSEED 2 record length, forward-only blockette chain/count,
  Blockette 100/1000/1001, byte-order, data-offset, sample-capacity, NSLC,
  timestamp, quality, fixed time-correction, and microsecond-correction checks;
- strict miniSEED 3 exact length, CRC-32C, FDSN waveform SID, signed
  sample-rate/period, extra-header JSON object, sample-capacity, and timestamp
  checks;
- independent 1 MiB record and 262,144-sample default bounds;
- panic containment around `miniseed-rs` 0.2.1 and cross-checks of every decoded
  field used by the admitted record;
- exact admitted raw bytes, SHA-256, original/canonical identity, timing flags,
  encoding, byte order, publication data, applied correction, and expected
  next-sample time;
- fail-closed agreement between SeedLink's declared miniSEED version/data
  subtype and the decoded payload;
- explicit rejection/quarantine errors for unsupported encodings, malformed
  fields, CRC failure, non-finite samples, and leap-second timestamps that the
  current Unix-nanosecond semantic type cannot represent exactly.

The reviewed `seedlink-rs-protocol` 0.4.0 parser runs only on a complete bounded
frame. The reviewed `miniseed-rs` decoder runs only after project preflight and
inside panic containment. Exact bytes remain authoritative.

## Registered component evidence

`cargo test -p eew-ingest` passed 23 tests and zero failed. The registered
slices include:

- SeedLink 3 exact bytes, zero sequence, invalid sequence, and concatenation;
- SeedLink 4 unknown future ASCII codes, header-only oversize rejection, and
  fragmented exact read;
- clean versus partial EOF and a single stalled-frame deadline;
- contiguous, discontinuous, duplicate, reordered, capacity-exhausted, and v3
  rollover sequence state;
- valid miniSEED 2 and 3, negative v3 period, v3 CRC/JSON/publication version,
  v2 timing quality and combined time correction;
- cyclic blockette, declared length, impossible sample capacity, unsupported
  encoding, leap second, trailing bytes, CRC corruption, malformed JSON,
  non-profile SID, non-finite sample, and independent resource-limit failures;
- injected dependency panic containment;
- valid and mismatched SeedLink-declared miniSEED format/subformat;
- 512 deterministic proptest cases over arbitrary byte strings of 0 through
  2,047 bytes, proving no panic escapes the admission boundary for those cases.

`cargo clippy -p eew-ingest --all-targets -- -D warnings` passed.

## Complete repository gate

The first `cargo xtask ci` execution passed compilation, lint, 260 tests,
documentation, dependency policy, and fuzz smoke, but correctly failed the
final Taplo check because the expanded Tokio feature list was not in canonical
TOML layout. `taplo format Cargo.toml` made only that mechanical layout change.

The complete rerun then passed:

- Rust and fuzz-workspace formatting;
- workspace check and warning-denied Clippy for all targets/features;
- locked fuzz-workspace check and warning-denied Clippy;
- 260/260 nextest cases with zero skipped or failed;
- one compile-fail doctest and all zero-test doctest binaries;
- workspace documentation with warnings denied by the command path;
- Cargo deny advisories, bans, licenses, and sources for both dependency graphs;
- 21,919 deterministic finite fuzz-smoke executions over 89 committed corpus
  files, explicitly non-network and non-sanitizer evidence;
- spelling, GitHub Actions lint, and final TOML formatting.

Cargo deny emitted existing non-fatal duplicate/unencountered-license warnings;
its four policy categories passed. No threshold was changed after seeing a
failure.

## Gate verdicts

| Gate | Class | Verdict | Scope |
|---|---|---|---|
| Exact bounded SeedLink framing | E | pass | Synthetic/component evidence only |
| Sequence diagnostic invariants | E | pass | Synthetic/component evidence only; no packet-loss inference |
| Strict miniSEED admission | E | pass | Supported synthetic v2/v3 encodings and registered faults |
| Parser panic containment | E | pass | Injected panic plus 512 arbitrary-byte cases |
| Complete local repository gate | E | pass | Final full rerun described above |
| Official libmseed differential corpus | E | insufficient evidence | No registered differential corpus/run yet |
| Live provider negotiation/capture/reconnect | E | insufficient evidence | Transport and capture integration do not exist yet |
| Provider latency/continuity | R/S | insufficient evidence | Not measured by this milestone |
| Scientific and public-candidate gates | R/S/C | not run | No scientific warning candidate exists |

## Remaining work and rollback

SC-AD-01 remains `partial`. The repository still lacks SeedLink negotiation,
TLS/plaintext endpoint integration, reconnect/resume, data-age state, configured
selectors, exact capture-before-forwarding, production queues, CLI/daemon
activation, StationXML epochs, official libmseed differential evidence, and a
provider-permitted retained conformance corpus.

Unknown encodings can be retained only after the exact-capture integration
exists; they are not scientifically admitted. If future differential evidence
finds a mismatch affecting an admitted format, disable that format, preserve
the raw-frame reader, and replace the narrow decoder boundary as specified by
ADR-0027. Released raw formats must not be rewritten.
