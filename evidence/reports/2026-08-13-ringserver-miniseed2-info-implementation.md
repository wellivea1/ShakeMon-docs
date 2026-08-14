# RingServer miniSEED 2 INFO extraction implementation

- Date: 2026-08-13
- Iteration: 0
- Evidence class: component-only synthetic, property, fault-injection,
  deterministic fuzz-smoke, and local AddressSanitizer evidence
- Decision:
  [ADR-0021](../../decisions/0021-ringserver-v2020-075-miniseed2-info-profile.md)
- Decision checkpoint: `d49905f20d3bb9520e5f7e75521c163a799cb874`
- Exact implementation checkpoint:
  `23fdbc63dc607ee4e048fefccf09ff7eaa75c4cd`
- Machine record:
  [`2026-08-13-ringserver-miniseed2-info-implementation.json`](2026-08-13-ringserver-miniseed2-info-implementation.json),
  14,177 bytes, SHA-256
  `b42655789b7ed6ff1db7bf1a8234b64c71737714bc8f79de600f7066eefe9f9d`
- Verdict: pass for the strict offline producer-specific extraction component
  only

## Scope and access boundary

The existing provider-audit parser now implements ADR-0021's exact EarthScope
RingServer `v2020.075` miniSEED 2 INFO log-record profile. This milestone made
no provider request, opened no provider socket, sent no INFO command, received
no provider byte, used no credential, retained no waveform, and added no
network reader. It changed only the `xtask` parser/tests, deterministic corpus
registry, and seven project-authored synthetic seeds.

Production crates, dependencies, and lockfiles are unchanged. No general
miniSEED decoder, XML grammar or semantic parser, station inventory,
acquisition path, capture path, scientific processing, or alerting behavior was
added. The extracted bytes remain opaque text for any later boundary.

## Implemented profile

The single-record entry point accepts exactly 512 bytes and returns a borrowed
fragment only after validating every field:

| Boundary | Accepted value |
|---|---|
| Sequence | six decimal digits, nonzero |
| Identity | `D`, space, `INFO `, two spaces, `INF` or `ERR`, `SL` |
| BTIME | big-endian, nonzero year, leap-aware day, bounded time/fraction, unused byte zero |
| Count | big-endian 1-456; exact fragment bytes |
| Rates / flags / correction | zero rates, zero flags, one blockette, zero correction |
| Offsets | data 56; first blockette 48 |
| Blockette 1000 | type 1000, next 0, ASCII, big-endian, exponent 9, reserved 0 |
| Fragment | tab, LF, CR, or printable 7-bit ASCII |
| Remainder | zero padding only |

The complete-response extractor composes ADR-0020's strict outer-frame
validator, then requires record sequence to equal one-based frame position,
identical BTIME across records, `INF` success records, and exactly 456 bytes in
every continued frame. It rejects an `ERR` record explicitly. Checked
accounting and a fallible exact reservation cap concatenation at 512 times 456
= 233,472 bytes. Fragments are copied in wire order only after the complete
response has passed validation.

This is not a generic miniSEED parser. Valid SeisComP 64/448 records, current
RingServer `XX` identities, little-endian records, other blockette chains, and
the reviewed `libslink` zero-sample transport fixture are intentionally outside
the accepted profile.

## Tests and failures covered

Seven new tests bring the focused parser module to 21 passing tests: six unit
tests and one property test, plus extension of the existing arbitrary-input
property test. They cover:

- borrowed single-record fragment equality and complete single/multipart byte
  equality;
- deterministic repeated extraction and arbitrary accepted text preservation;
- exact 512-record / 233,472-byte maximum success;
- short/long records and zero, nondecimal, or response-mismatched sequence;
- every fixed identity field;
- nonzero year, Gregorian leap-year and century-day boundaries, hour, minute,
  leap second, unused byte, and fraction limits;
- sample count, rates, flags, correction, blockette count, offsets, type, next
  offset, encoding, word order, exponent, and reserved byte;
- unsupported control/high-bit text and nonzero padding;
- explicit `ERR`, cross-record timestamp mismatch, and short continuation;
- reviewed corpus success/failure paths; and
- panic-free, fail-closed arbitrary bounded records and responses.

The full nextest run passed 187/187 tests with zero skipped. The existing
compile-fail monotonic/UTC doctest passed. Tests use no wall-clock sleep or
external service.

Seven reviewed project-authored corpus additions cover single and multipart
success plus blockette, padding, count, text, and error-channel failures. The
provider-audit corpus now has 30 files / 14,475 encoded bytes, exercises 7,290
deterministic cases, and hashes to
`bc7d049b873d1ffb82c65362f907adb0286bb4829197815b217a579c8fa4bf73`.
All five targets total 75 files / 26,243 bytes / 18,445 cases with corpus-set
SHA-256
`73cd0e204b59532973d7312f78ae863b91d424c532b653dd05ee5ae0bf46bf0a`.

## Sanitizer and coverage evidence

The exact implementation commit ran through the shared production parser entry
points under pinned `nightly-2026-08-11`, cargo-fuzz 0.13.2, libFuzzer, and
Windows x86-64 AddressSanitizer:

```text
cargo +nightly-2026-08-11 fuzz run provider_audit target/fuzz-campaign-ringserver-info-23fdbc6 -- -runs=100000 -max_len=524292 -timeout=5 -rss_limit_mb=1024 -print_final_stats=1
```

It completed 100,000 executions in 7 reported seconds using libFuzzer seed
`1715259597`, final coverage 1,526, 3,002 features, 14,285
executions/second, 2,028 new units, zero-second slowest unit, and 369 MiB
reported peak RSS. It produced no crash, hang, timeout, or failure artifact.
The disposable corpus grew to 736 files / 140,891 bytes and was deleted with
the empty artifact directory after exact-path verification. The reviewed
30-file corpus remained unchanged.

Coverage ran all 187 tests successfully. Workspace line coverage was 68.09%;
the shared provider-audit parser reported 89.11% lines, 93.51% functions, and
86.37% regions. The ignored 633,354-byte LCOV diagnostic had SHA-256
`50794b4896c703cd85078e0b7c72285f1025ba42e3c555237458c943d20d02f6`
and was deleted after hashing. Coverage and one finite sanitizer campaign do
not prove vulnerability absence or scientific correctness.

## Quality gates

The exact clean implementation commit passed `cargo xtask ci`, including:

- root and fuzz formatting checks;
- workspace and fuzz-package all-target checks;
- warning-denied workspace and fuzz-package Clippy;
- 187/187 nextest tests, zero skipped, and one doctest;
- warning-denied Rustdoc;
- root and fuzz dependency advisories, bans, licenses, and source policy;
- the 18,445-case deterministic fuzz-smoke gate;
- spelling, explicit GitHub Actions lint, and TOML formatting validation.

`cargo deny` retained only the previously configured non-failing duplicate and
unmatched-allowance warnings. No new dependency or lockfile change exists.
Hosted Linux/Windows/macOS execution for this exact commit was not observed.

## Platform and evidence limitations

- The strict reader intentionally rejects other valid miniSEED 2 and legacy
  INFO producer profiles.
- The exact greeting/tag match does not authenticate the endpoint or deployed
  source lineage.
- This is a complete in-memory slice parser, not a TCP reader.
- Extracted bytes are not established as grammatical XML or valid inventory.
- Local Windows sanitizer execution requires the matching external MSVC ASan
  runtime on `PATH`.
- Hosted Linux, Windows, and macOS results remain unobserved because this
  checkout has no configured remote.

Every qualification field remains false. No region or provider is selected,
no public access or rights are established, no raw capture is authorized, no
earthquake detector exists, and no warning or operational capability is
claimed.

## Next bounded action

Review the exact RingServer `v2020.075` SeedLink 3 INFO XML grammar and
`STREAMS` response schema, then decide the smallest offline-only structural
parsing profile. Do not contact the provider, register a live INFO command,
accept station inventory, add acquisition, or begin scientific processing
until that separate ADR passes.
