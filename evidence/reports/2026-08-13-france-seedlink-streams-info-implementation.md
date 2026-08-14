# France SeedLink `INFO STREAMS` implementation evidence

## Outcome

Exact implementation commit
`c6340df67e0e92ac969430edba3e0c570e901e1f` passes the local ADR-0023
implementation milestone. It adds one narrow `xtask` transport/audit caller,
strict temporary and promoted schemas, deterministic injected-clock fixtures,
failure seams, no-retention validation, and a fail-closed live entry. No
provider endpoint was contacted, no provider bytes were received, and the live
registration/checkpoint constants remain empty.

This is component-only synthetic, property, fault-injection, local sanitizer,
and coverage evidence. It does not select France, qualify Epos-France, accept
inventory, establish public access, authorize raw capture, or support latency,
continuity, scientific, warning, or operational claims. No earthquake detector
exists and no warning capability is claimed.

## Implemented boundary

The concrete path reserves a new attempt directory before any exchange, makes
one resolver call, de-duplicates at most 64 addresses, tries only the first,
checks the connected peer in memory, and uses one serial connection. It writes
exactly six-byte `HELLO\r`, requires the exact prior 171-byte greeting hash,
then writes exactly thirteen-byte `INFO STREAMS\r`. Reads stop at the exact
final 520-byte frame and are bounded to 512 frames / 266,240 wire bytes /
233,472 extracted XML bytes. Each operation has a ten-second bound and the
complete exchange has a thirty-second monotonic bound.

The implementation composes the already evidenced ADR-0020 outer framing,
ADR-0021 RingServer inner-record, and ADR-0022 XML readers. It does not decode
waveform samples. Retry, alternate-address, fallback, proxy, credential,
capability/protocol negotiation, selector, data, fetch, time-window, heartbeat,
and close commands are absent and forbidden by validation.

Success can retain only hashes, byte/frame counts, explicitly unqualified
station/stream element counts, local UTC and monotonic phases, bounded
booleans, lineage, and all-false qualification. Greeting text, INFO frames,
miniSEED records, XML, source identifiers, producer times, sequences, resolved
addresses, partial provider error content, credentials, and waveform bytes are
forbidden from durable output. Failures use bounded provider-content-free
categories and reasons.

## Deterministic fixture and live-disable evidence

The actual project-authored fixture command ran twice on the exact committed
implementation. Both promoted results were byte-identical: 8,818 bytes with
SHA-256
`962c57c9a1d1f114468968eb76f975df8c52d04784fb51061d5046eb044e7b01`.
Each nested attempt was 7,920 bytes with SHA-256
`8eb3260651d688d02f308914fecc444371f7f757dfcd3b0eb9209bf5fb3d45d5`.
The synthetic response traversed two frames / 1,040 wire bytes and 565 XML
bytes, yielding one unqualified station element and two unqualified stream
elements. The promoted result removed its temporary attempt; both ignored
result files were deleted after hashing.

The live command was also invoked with the future exact paths. It returned exit
1 because the compiled registration/evidence constants are empty and verified
that `target/france-seedlink-streams-info-v1` remained absent. The check returns
before registration loading, resolver construction, or socket construction.

## Tests and failures

`cargo test -p xtask france_streams_info` passes 15/15 tests. They cover:

- exact same-session command ordering, partial reads/writes, first-address and
  peer-match behavior, final-frame termination, and stream drop;
- greeting mismatch before INFO, DNS/connect/peer/read/write/operation/total
  timeouts, channel closure, and zero retry/fallback behavior;
- outer, inner, RingServer error-channel, and XML rejection separation;
- allocation failure, the 512-frame missing-final boundary, storage
  reservation/finalization failure, and nonreusable incomplete directories;
- strict schema/version/unknown-field/hash/retention validation, expiry,
  registration tamper, dirty-worktree rejection, and empty live constants;
- provider-content-free failure reasons and exact temporary cleanup; and
- 48 property cases spanning partial reads of 1-64 bytes and writes of 1-13
  bytes without wall-clock sleeps.

The full clean aggregate passes 219/219 nextest tests, zero skipped, and one
compile-fail doctest. Ordinary tests use no external service.

## Sanitizer and coverage diagnostics

The first cargo-fuzz launch found the external MSVC AddressSanitizer runtime
missing from the child process `PATH` and exited `0xc0000135` before executing a
case. The rerun added only the installed Visual Studio 18 Community Hostx64 x64
runtime directory to that process and used a fresh disposable path:

```text
cargo +nightly-2026-08-11 fuzz run provider_audit target/fuzz-campaign-france-streams-info-c6340df-retry1 -- -runs=100000 -max_len=524292 -timeout=5 -rss_limit_mb=1024 -seed=230823 -artifact_prefix=target/fuzz-artifacts-france-streams-info-c6340df-retry1/
```

Pinned nightly 1.99.0, cargo-fuzz 0.13.2, libFuzzer, and Windows x86-64
AddressSanitizer completed 100,000 executions in nine reported seconds. Final
coverage was 2,553, feature count 5,475, rate 11,111 executions/second, and
peak reported RSS 438 MiB. No crash, hang, timeout, or artifact occurred. The
disposable directory contained 1,012 files / 271,532 bytes after the campaign
and was deleted with the empty target artifact directory. The committed
44-file / 19,856-byte corpus remained unchanged.

The shared fuzz target exercises the composed untrusted frame/record/XML parser
boundary. It does not fuzz the socket state machine; deterministic injected
partial-I/O property and fault tests cover that separate boundary.

LLVM coverage ran all 219 tests. Workspace line coverage was 70.07%; the new
audit module covered 2,195 of 2,894 measured lines, or 75.85%. The ignored
764,451-byte LCOV file had SHA-256
`b806f166e916e2424a433d986b2ec5dc6b070d251d40899a44c8c46e32432e72`
and was deleted after hashing. One finite sanitizer campaign and line coverage
do not prove vulnerability absence, provider compatibility, or scientific
correctness.

## Quality and dependency gates

The exact clean implementation commit passes `cargo xtask ci`, including root
and fuzz formatting; workspace/fuzz all-target checks; warning-denied Clippy;
219/219 nextest tests; the doctest; warning-denied Rustdoc; root/fuzz advisory,
ban, license, and source policy; the deterministic 21,919-case fuzz smoke;
spelling; explicit GitHub Actions lint; and TOML formatting.

No dependency or lockfile changed. `cargo deny` retained only the previously
configured non-failing duplicate and unmatched-allowance warnings. Hosted
Linux, Windows, and macOS execution for this exact commit was not observed.

## Platform and evidence limitations

- The transport is plaintext and unauthenticated. Exact greeting equality does
  not authenticate the remote endpoint.
- Resolver order and socket timeout behavior vary by platform and network. The
  implementation deliberately never tries a second address.
- Same-directory rename has useful local-filesystem atomicity, but network
  filesystems, power loss, directory-entry durability, and Windows open handles
  do not provide identical guarantees. Portable directory `fsync` is absent.
- Local Windows sanitizer execution requires the matching external MSVC ASan
  runtime on `PATH`; hosted Linux sanitizer evidence remains unobserved.
- The fixture is synthetic. Its unqualified counts are not inventory,
  completeness, availability, rights, latency, or continuity evidence.
- Raw-capture and redistribution rights remain unresolved and no capture is
  authorized.

## Next bounded action

Commit this implementation evidence and rerun the exact clean aggregate. Only
then may a separate expiring one-use registration bind the ADR, source review,
implementation and evidence commits, predecessor result, three parser-evidence
records, exact command bytes, deadlines, retention exclusions, and a new
create-only output path. Do not contact the provider until that registration is
committed and its integration gate passes.
