# Bounded compressed capture format 2

## Identity and scope

- Date: 2026-08-28
- Evidence classes: 5 for registered synthetic/fault inputs and 6 for component
  tests, deterministic corpus execution, exact-source review, and checked
  arithmetic
- Public base: `fb63e366c34b43a92431f468700cd6230b184dde`
- Public source commit: `f490d4cd2006725d133bd7f1fdae55a7fae283ed`
- Public PR: #128, merged at
  `656b6da4d19742e08c2746171fbc5f0fc81fda05`
- Exact source and merge tree:
  `00a440c9ffe0e28de3f851de92797a8a8716dec3`
- Internal evidence base: `9b8e7be0eb9edca075611f48900c215e66aac5d3`,
  tree `ea727f4f6fc16f95ca6eb137d1d37b609fd99287`
- Decision and implementation contract: ADR-0066 and
  `../../implementation/capture-format-v2.md`

This unit implements a bounded compressed closed-chunk format and strict
format-1/format-2 readers. It creates no open/incremental writer, registered-live
application owner, provider-specific activation, result, revocation, deletion,
tombstone, reference-host, or recovery campaign. Production configuration and
the SeedLink transport remain unchanged. No SeedLink endpoint was contacted and
no provider payload was requested, received, retained, decoded, or redistributed.

## Exact implemented contract

The public identities are:

```text
eew.capture-envelope/2
eew.capture-chunk/2
eew.capture-manifest/2
eew.capture-reader/2
eew.capture-receipt/2
eew.capture-compression.zlib-deflate/1
```

One `EEWCHK02` chunk uses network-byte-order length fields, a canonical compact
JSON header, and one zlib-wrapped DEFLATE member at fixed level 6. The exact
profile prohibits a preset dictionary, concatenated member, and trailing bytes.
`flate2` 1.1.9 is a direct dependency with default features disabled and only
the pure-Rust `miniz_oxide` backend selected.

The uncompressed body contains 1 through 256 ordered record frames. Each frame
is a 4-byte header length, 8-byte payload length, canonical
`eew.capture-envelope/2` header, and exact original opaque payload. Per-record
metadata binds ingress and transport identity, authoritative receipt UTC,
process-monotonic arrival, evidence class, payload identity, exact clock/parser
profile hashes, observed clock state, connection/reconnect/resume/sequence/gap-
loss/parser state, continuity generation, and the acquisition-exposure event.

The content-addressed manifest binds the complete chunk, chunk header, framed
body, exact sizes, profiles, and every ordered record identity/hash/offset. It
contains no raw payload. The writer creates chunk then manifest through the
existing no-clobber storage contract, reads both back through the production
reader, and returns a receipt only when the immutable plan and verified receipt
match exactly. A missing manifest leaves an explicit orphan and never succeeds.

Readers enforce allocation bounds before consuming variable data, exact
canonical JSON bytes, exact decompression size and input consumption, every
hash/length/ordinal/offset/cross-field binding, conservative claim flags, and
duplicate/conflict refusal. A bounded flat-directory reader admits released
formats 1 and 2, requires contiguous format-2 chunk and ingress ordinals, and
rejects temporary, orphan, unknown, missing, traversing, excessive, or
unsupported objects. Existing format-1 APIs and bytes are unchanged; old
format-1 readers reject format 2, while versioned readers verify format 1 without
rewriting or upgrading its evidence.

## Bounds and exact policy arithmetic

Implementation maxima are 256 records and 16 MiB original payload per closed
chunk, 16 MiB per record, 4 KiB per record header, 16 KiB per chunk header, and
128 KiB per manifest. The admission ceiling for a compressed body is
`body + ceil(body / 8) + 64 KiB`. Observed compression never widens admission.

At ADR-0065's 4,096-record/64-MiB-original ceiling, checked arithmetic returns:

```text
conservative chunks                     20
uncompressed framed bodies      83,935,232 bytes
compressed-body reservation     95,737,856 bytes
chunk prefixes/headers              328,280 bytes
manifests                        2,621,440 bytes
finalized reservation           98,687,576 bytes
finalized headroom                1,975,720 bytes
largest temporary object        20,139,422 bytes
finalized files                         40
```

These remain below the frozen 100,663,296 finalized bytes, 33,554,432 temporary
bytes, and 64 files. This is conservative component arithmetic, not a measured
compression, CPU, RSS, latency, throughput, capacity, or filesystem result.

## Exact artifacts

- ADR-0066 SHA-256:
  `0c76615f0ca70394981077fb821705eec6a01700b370b060597cccd7ce047267`
- Implementation contract SHA-256:
  `bce6d50c662a445a4960fac77807fa6425745df8d8b955ba1f0191d70e0c7b99`
- Public format-2 source SHA-256:
  `da62c6b9571625552c714728436640ffcf8671611a5901676e69fd45e363d54c`
- Deterministic fuzz harness SHA-256:
  `5cf5707de6489de894cff56da1e621dc938d9ef8c7870748ddc598b9b12f2f6e`
- Public workflow SHA-256:
  `4a5f7bc30a785b2807915182e1abc3b1849122bb1288ac6690eb8dd11261f87f`
- Root `Cargo.lock` SHA-256:
  `5676ed29bbd5f521aa355b8e85799e16bf58ba66725211f7952054d975c4cdb9`
- Fuzz `Cargo.lock` SHA-256:
  `adca5ae8e1b129fc27819819bfe73d6e2054caec8c9ee40d713035ff5a848045`
- Public README SHA-256:
  `c6f2a426eac5e44e8b3a522d1df6db0f7aaed9637cd6377b31453dbec08d11a0`
- Golden chunk SHA-256:
  `22c4dc018756d0927f6fac1bd1c26b9a127cb9db7c1611a426717a9124175e00`
- Golden manifest SHA-256:
  `ab5a69f8c3278d33f78fc39afe05ab463cafddf836659f849cf6005311702d5b`

GitHub reports 22 changed files, 3,363 additions, and 7 deletions. The seven
format-2 corpus files total 150 bytes and are project-authored structural seeds;
they contain no provider response or waveform payload.

## Exact local validation

One final complete `cargo xtask ci` command exited 0 on
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,655/1,655 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python cases passed, with one registered
  caller-supplied-XSD boundary explicitly deselected;
- 22/22 EarthScope libmseed differential cases completed with 12 equivalent
  accepts, 3 common rejects, 6 project-stricter rejects, and 1 contained
  reference-crash/project-reject case;
- 37,059 deterministic fuzz-smoke executions ran over 165 reviewed corpus
  files and 74,041 bytes, corpus-set SHA-256
  `edec26b154adfeb50663f27e532f004bf737da6b53abcb31f975c917b9ab3c77`;
- the format-2 target contributed 1,265 executions over 7 files and 150 bytes,
  corpus SHA-256
  `fd405dc978376843b1e9e95765ace6936d1784bac1f345c9af5768fb3dfe5e21`;
  and
- format, workspace/fuzz checks, warnings-denied Clippy, doctests, warnings-
  denied rustdoc, both dependency policies, bundled-context verification, Ruff,
  mypy, spelling, workflow, and TOML gates passed.

Tests include deterministic golden output, maximum and incompressible records,
corrupt lengths/hashes/canonical JSON/identities/ordinals/offsets, zlib trailing
data and concatenated/over-expanding streams, duplicate/conflict handling,
no-clobber and orphan state, exact policy arithmetic, format-1 regression, old-
reader/new-writer refusal, new-reader/old-writer verification, and mixed
directory behavior.

The fuzz smoke is finite, deterministic, non-sanitized class-5/6 evidence. No
local `cargo-fuzz` or nightly sanitizer campaign ran; none is claimed.

## Hosted observation

GitHub Actions run `33193801415` targeted exact source commit
`f490d4cd2006725d133bd7f1fdae55a7fae283ed` and created 15 jobs, including the
new `fuzz-sanitizer-linux (capture_v2)` job. Every job completed with zero steps.
GitHub annotated the format-2 job that it was not started because recent account
payments failed or the spending limit must be increased. No step log exists.

The hosted run supplies no Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. Its failure conclusion is an account-level
refusal, not a code-test result, under ADR-0045. The local gate does not replace
that missing evidence.

## Gate and claim impact

The exact closed-chunk format-2 writer/reader component subcheck passes at
evidence classes 5 and 6. Overall G06 remains `no_go`: there is no incremental
registered-live ownership, activation-specific clock profile, provider campaign,
reference-host recovery/long-run evidence, owned sanitizer campaign, or
independent review. G04 likewise remains `no_go`; the fuzz target exists but no
owned sanitizer or independent security review has run. All other gates are
unchanged. Because every gate is hard, G01-G11 and aggregate activation remain
`no_go`.

No completion-matrix row changes state: counts remain 21 implemented, 25
partial, and 50 not implemented. This unit establishes no provider permission or
qualification, complete exposure, live format-2 qualification, recovery,
latency, throughput, availability, science, warning, public-candidate, or
operational claim.

The next bounded action is to implement registered-live incremental format-2
ownership together with strict activation/result/revocation/deletion/tombstone
enforcement, while keeping provider construction unreachable. No INFO preflight
or waveform request is part of that unit. A waveform request remains prohibited
until one immutable activation instance genuinely passes every G01-G11 gate.
