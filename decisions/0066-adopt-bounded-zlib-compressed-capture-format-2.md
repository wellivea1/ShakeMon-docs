# ADR-0066 — Adopt bounded zlib-compressed capture format 2

- Status: accepted and implemented at component level; not live authority
- Date: 2026-08-28
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; G04, G06 through G10;
  SC-RA-05, SC-RA-06, SC-RA-08, SC-RA-09, SC-RA-12, SC-AD-01,
  SC-CR-09, SC-RS-03, SC-RS-09, SC-RS-10; R6 through R8, R12,
  R15, R16; SEC-001; TM-04, TM-07 through TM-10, TM-14, TM-18,
  TM-19
- Supersedes: format 1 as the intended format for a future registered RT0.
  It does not supersede any format-1 byte, name, reader, receipt, manifest,
  budget, or historical evidence object.

## Context

Format 1 preserves one exact opaque transport payload in one envelope plus one
manifest. Its strict readers and failure behavior are released and useful for
component evidence, but a 4,096-record run can create 8,192 finalized files and
the format carries no run-specific clock-quality, resume, reconnect, continuity,
or parser observation. The raw-capture feasibility gate G06 therefore requires
a bounded compressed successor with exact original payloads, causal transport
metadata, content-addressed chunks and manifests, strict compatibility, and
recovery-visible incomplete state.

ADR-0065 freezes a larger local RT0 ceiling of 4,096 records, 64 MiB original
payload, 96 MiB finalized bytes, 32 MiB temporary bytes, and 64 raw files. It
also prohibits sample decoding, provider qualification, warning/scientific
processing, retry, and scope widening. A format selected now must fit those
ceilings by construction without relying on an observed compression ratio.

The public lock already contains `flate2` 1.1.9 and `miniz_oxide` 0.8.9 through
the native console image stack. Making compression authoritative for raw
evidence is nevertheless a new direct dependency and compatibility boundary.
This ADR records the exact stream profile, backend feature, bounds, and reader
rules rather than accepting Cargo feature unification or implementation defaults.

This decision authorizes only project-authored component implementation and
fault evidence. It creates no activation instance, registered-live application
path, provider contact, raw provider bytes, deletion path, reference-host
qualification, or G01-G11 pass.

## Decision drivers

- Scientific effect: payloads remain opaque and byte exact. The format records
  provenance and transport observations but performs no waveform decoding or
  science.
- Critical-path latency: chunks amortize file creation and compression is off
  the future priority handoff, but no latency or throughput improvement is
  claimed without a registered paired reference-host benchmark.
- Reliability/failure containment: every allocation, record, header, chunk,
  decompression output, manifest, file, and whole-run budget is finite before
  untrusted bytes are consumed or immutable storage is mutated.
- Determinism/replay: fixed network-byte-order prefixes, canonical compact JSON,
  ordered entries, injected evidence, exact SHA-256 bindings, and a pinned
  compression profile make component results reproducible.
- Licensing/data/patent/FTO: `flate2` is `MIT OR Apache-2.0`; its selected
  `miniz_oxide` backend is `MIT OR Zlib OR Apache-2.0`. Both were already in the
  lock, but direct use is recorded here. No dependency-specific patent/FTO
  opinion is claimed.
- Security/privacy: the pure-Rust safe backend is selected explicitly; unknown
  fields, noncanonical JSON, trailing compressed bytes, concatenated members,
  dictionaries, over-expansion, path-bearing names, and hash disagreement fail
  closed.
- Operational cost: use immutable files in the modular monolith; add no broker,
  database, service, sidecar, cleanup daemon, native library, or compiler.
- Migration/compatibility: retain strict format-1 readers unchanged, add a
  versioned reader that can verify both formats without upgrading claims, and
  never rewrite existing objects.

## Options considered

### Option A — Keep format 1 for RT0

This avoids a new dependency, but violates the registered compressed-successor
gate, can exceed the 64-file ceiling after only 32 records, and lacks required
per-record operational context. Rejected for RT0; retained as a released
component format.

### Option B — Zstandard with a native `zstd-sys` backend

Zstandard is attractive for sustained compression, but the common Rust path
adds a C/FFI build and a larger unsafe/toolchain boundary. No registered RT0
workload yet justifies that boundary. Deferred rather than claimed inferior.

### Option C — Pure-Rust zlib-wrapped DEFLATE with a fixed profile

Use one zlib member per closed chunk, DEFLATE level 6, no preset dictionary, and
the explicitly selected `flate2` `miniz_oxide` feature. Store SHA-256 over the
exact original payloads, canonical record headers, uncompressed framed body,
complete compressed chunk, and canonical manifest. Selected.

### Option D — One independently compressed immutable object per record

This preserves immediate per-record finalization, but compression does not fix
the two-file-per-record directory explosion. Rejected for format 2.

### Option E — Implement a live append/finalization owner in the same unit

An open chunk needs explicit provisional-receipt, crash, flush, acquisition-
commit, and final content-address mapping semantics. Combining that with the
byte format would obscure which invariant failed. Deferred to the next
registered-live ownership unit; the present writer accepts only a complete,
closed, bounded chunk.

## Decision

### Format identities and dependency profile

1. The exact public identities are:

   ```text
   record envelope   eew.capture-envelope/2
   compressed chunk  eew.capture-chunk/2
   manifest          eew.capture-manifest/2
   reader            eew.capture-reader/2
   receipt           eew.capture-receipt/2
   compression       eew.capture-compression.zlib-deflate/1
   checksum          sha256
   ```

2. Add direct workspace dependency `flate2 = 1.1.9` with default features
   disabled and only `miniz_oxide` selected. The format profile is one RFC-1950
   zlib wrapper containing one RFC-1951 DEFLATE stream, compression level 6, no
   preset dictionary, no concatenated member, and no trailing bytes. A later
   writer implementation may change only through a new registered writer
   profile; readers verify the stream contract rather than assuming identical
   compressed bytes from another encoder.
3. The crates.io archive checksums in `Cargo.lock` are
   `843fba2746e448b37e26a819579957415c8cef339bf08564fe8b7ddbd959573c`
   for `flate2` 1.1.9 and
   `1fa76a2c86f704bdb222d66965fb3d63269ce38518b83cb0575fca855ebb6316`
   for `miniz_oxide` 0.8.9. Packaged VCS commits are respectively
   `19ddb18bf11199858fbc6504d079448fafd1606e` and
   `44e43c7786e379b2b1a7fde4aa0e63be719e583d`.
4. Packaged license hashes are:

   ```text
   flate2 LICENSE-APACHE  a60eea817514531668d7e00765731449fe14d059d3249e0bc93b36de45f759f2
   flate2 LICENSE-MIT     025436edff4cfcdde17a5811fdea78892d8482efd1abdec5a17872d07a4f2112
   miniz LICENSE          4108245a1f2df9d4e94df8abed5b4ba0759bb2f9b40a6b939f1be141077ae50b
   miniz LICENSE-APACHE   0d542e0c8804e39aa7f37eb00da5a762149dc682d7829451287e11b938e94594
   miniz LICENSE-MIT      799e9ca9d179295ef372f25d3769cdda7d25bb2668add6a6a1e22d1e4c678b8d
   miniz LICENSE-ZLIB     0a54e647fe54104658b5e563c04c6f9edf251710e47bce692e0bd990a4ddaa39
   ```

### Closed chunk and record framing

5. One chunk begins with network-byte-order fields:

   | Offset | Width | Field |
   |---:|---:|---|
   | 0 | 8 | ASCII magic `EEWCHK02` |
   | 8 | 2 | chunk format version `2` |
   | 10 | 4 | canonical chunk-header JSON bytes |
   | 14 | 8 | compressed body bytes |
   | 22 | 8 | uncompressed body bytes |
   | 30 | variable | canonical chunk header, then one zlib member |

6. The uncompressed body is an ordered sequence of record frames. Each frame is
   `u32 canonical-header-length`, `u64 exact-payload-length`, the canonical
   `eew.capture-envelope/2` header, and the exact original payload. No payload
   byte is normalized, decoded, reordered, or copied into a manifest.
7. Each record header binds ingress ordinal, record identity and SHA-256,
   provider, endpoint, session, original and canonical source IDs, transport
   sequence, authoritative receipt UTC, process-monotonic arrival, evidence
   class, payload length/hash, exact clock-profile hash and observed clock state,
   connection/reconnect ordinal, requested/accepted resume disposition,
   sequence/continuity/gap-loss disposition, parser-profile hash and stable
   accepted-frame outcome, continuity generation, and acquisition-exposure
   event ordinal/hash. Invalid or missing observations remain explicit enums;
   the reader never invents them.
8. The chunk header binds run ID/hash, execution context and activation reference
   when registered-live, provider/endpoint, chunk ordinal, first/last ingress
   ordinal, counts and original bytes, framed-body SHA-256, compression profile,
   compressed/uncompressed lengths, and conservative claim flags. Chunk ID is
   SHA-256 over the complete prefix, header, and compressed body. Its immutable
   filename is `<chunk-id>.eewc`.

### Content-addressed manifest and reader

9. The canonical manifest lists the chunk identity, filename, exact lengths,
   body hash, profile IDs, and one ordered bounded entry per record. Each entry
   binds ingress ordinal, record ID, payload hash/bytes, record-header hash, and
   exact frame offset/length. It contains no raw payload, credential, local path,
   peer address, unrestricted error, or scientific product.
10. Manifest ID is SHA-256 over the complete canonical manifest bytes and its
    immutable filename is `<manifest-id>.manifest.json`. The manifest does not
    contain its own hash, avoiding a circular identity.
11. The reader rejects before allocation when prefix, version, header,
    compressed, uncompressed, record, payload, or manifest bounds are exceeded.
    It permits exactly one zlib member, decodes at most registered expected
    output plus one byte, requires exact output length, exact compressed-byte
    consumption, canonical JSON byte equality, contiguous ingress ordinals,
    nonoverlapping exact frame offsets, all cross-field identities, and every
    SHA-256.
12. The existing format-1 APIs remain unchanged. A new explicit versioned reader
    dispatches only after a bounded manifest-version probe and returns a tagged
    format-1 or format-2 result. A format-1 reader must reject format 2 as
    unsupported/invalid rather than reinterpret it. No reader upgrades format-1
    evidence or rewrites an object.

### Bounds and ADR-0065 arithmetic

13. Implementation maxima are:

   ```text
   records per closed chunk                 256
   original payload per record              16 MiB
   original payload per chunk               16 MiB
   canonical record header                  4 KiB
   canonical chunk header                   16 KiB
   canonical manifest                       128 KiB
   record-frame prefix                      12 bytes
   compressed body                          body + ceil(body / 8) + 64 KiB
   ```

   The compression bound is a project admission ceiling, not a claimed DEFLATE
   theorem or expected ratio. A writer whose output exceeds it refuses the
   chunk before immutable write.
14. For any run, the conservative chunk bound is
   `ceil(records / 256) + ceil(original_bytes / 16 MiB)`. The sum deliberately
   overcounts a boundary chunk. At ADR-0065 maxima, exact worst-case arithmetic
   is:

   ```text
   uncompressed framed bodies       83,935,232 bytes
   conservatively bounded chunks    20
   compressed-body reservation      95,737,856 bytes
   chunk prefixes/headers               328,280 bytes
   manifests                         2,621,440 bytes
   finalized reservation            98,687,576 bytes
   finalized headroom                1,975,720 bytes
   largest temporary object         20,139,422 bytes
   finalized files                          40
   ```

   Those are below 100,663,296 finalized bytes, 33,554,432 temporary bytes,
   and 64 files. Checked budget code and boundary tests must reproduce these
   values; observed compression savings cannot widen admission.
15. The writer accepts only a complete closed chunk. It writes the chunk first,
   then the manifest, both no-clobber, synchronizes under the existing portable
   storage contract, reads both back through the production reader, and returns
   a version-2 receipt only after exact verification. A manifest-write failure
   leaves an explicit orphan chunk; it is never called success.

### Execution and claim boundary

16. Format structures may carry the existing validated `injected_local_fixture`
   or `registered_live` execution context. This unit constructs and executes
   only injected local fixtures. No application, configuration, transport, or
   provider path selects the version-2 writer.
17. Every format-2 component result remains experimental and fixes scientific
   processing, warning capability, complete exposure, provider qualification,
   latency/throughput improvement, availability, and operational qualification
   to false.
18. A later ADR-0064 ownership unit must define incremental/open-chunk durable
   admission, provisional-to-final receipt mapping, flush triggers, abrupt-exit
   inspection/recovery, capacity checks, and ordered acquisition commitment.
   It must not infer those guarantees from this closed-chunk component.

## Consequences

### Positive

- exact payloads and causal operational observations travel together;
- directory/file growth and decompression allocation are bounded independently
  of observed compressibility;
- the entire ADR-0065 maximum fits the frozen finalized/temporary/file ceilings;
- manifests and chunks are independently content addressed and read back; and
- format-1 compatibility remains explicit and executable.

### Negative

- a closed-chunk writer cannot yet acknowledge an incremental live record;
- the manifest duplicates record hashes and offsets, increasing bounded
  metadata;
- conservative admission may reject an unusually expanding valid stream even
  when free space exists; and
- direct evidence use of `flate2` adds a dependency boundary even though the
  crate was already present transitively.

### Unknown/residual risk

- compression CPU/RSS and ratio on registered provider recordization are
  unmeasured;
- no reference host/filesystem proves durability, disk-full, permission-loss,
  abrupt-exit, or recovery behavior;
- no live owner yet reconciles open chunks with the acquisition-exposure and
  capture-run ledgers;
- provider rights and the exact no-retention inventory remain unreviewed by
  named people; and
- owned sanitizer campaigns and independent security/operations review remain
  absent.

## Validation and rollback

- Registered gate: G06 software-only component subcheck; SC-RA-05, SC-RA-06,
  SC-RA-08, SC-RA-09, SC-RA-12, SC-CR-09, SC-RS-03, SC-RS-09, and SC-RS-10;
  evidence classes 5 and 6.
- Success criterion: exact/golden multi-record round trip, format-1 byte and
  reader regression, new-reader/old-writer compatibility, old-reader/new-writer
  fail-closed behavior, random/incompressible maximums, every length/hash/
  canonicality/identity/ordinal/offset/trailing-member corruption, no-clobber,
  orphan/incomplete directory classification, checked policy arithmetic,
  deterministic corpus smoke, owned fuzz target, dependency/license gates, and
  the complete local aggregate all pass.
- Failure/rollback trigger: any payload changes; decompression allocates before
  its bound; extra members/trailing bytes pass; a manifest or chunk can alias a
  path; a writer exceeds the registered reservation; format 1 regresses; unsafe
  or native compression enters; a live path becomes constructible through
  configuration; or any claim becomes stronger than the evidence. Remove the
  format-2 writer/integration while retaining the reader and negative artifact.
- Compatibility plan: never edit or migrate immutable format-1 or format-2
  objects. Add successor version probes/readers and a new ADR for any semantic
  or bound change.

## Implementation record — 2026-08-28

The component is implemented by exact public source commit
`f490d4cd2006725d133bd7f1fdae55a7fae283ed`, tree
`00a440c9ffe0e28de3f851de92797a8a8716dec3`, and merged through public PR #128
at `656b6da4d19742e08c2746171fbc5f0fc81fda05` with the same exact tree. The
authoritative implementation description and evidence are
`../implementation/capture-format-v2.md` and
`../evidence/reports/2026-08-28-capture-format-v2.{md,json}`.

The public component adds the closed-chunk writer, strict byte and storage
readers, content-addressed manifests, checked worst-case run arithmetic,
format-1/format-2 version dispatch, mixed-directory verification, deterministic
fuzz boundary, dependency pin, and hosted sanitizer registration. Applications,
production configuration, the SeedLink transport, and registered-live ownership
remain unchanged. The only exercised execution context was project-authored
`injected_local_fixture`; no activation registration was created or consumed.

One complete local `cargo xtask ci` aggregate passed 1,655 Rust cases, 251
selected locked Python cases, 22 EarthScope libmseed differential cases, and
37,059 deterministic fuzz-smoke executions. The format-2 target contributed
1,265 executions over seven project-authored corpus files. GitHub Actions run
`33193801415` created 15 jobs, including `capture_v2` AddressSanitizer, but every
job executed zero steps under the account billing/spending-limit refusal. It
therefore supplies no hosted, sanitizer, cross-platform, coverage, or independent
execution evidence.

The local format-2 component subcheck passes at evidence classes 5 and 6. G06
and every aggregate G01-G11 activation gate remain `no_go`: the component has no
incremental live owner, reference-host recovery or duration evidence, owned
sanitizer campaign, provider observation, exact activation, or independent
review. No provider was contacted and no raw provider byte was requested,
received, retained, decoded, or redistributed.

## Gate and claim impact

ADR acceptance alone passes no hard gate. A complete public component plus
registered evidence may pass only the local format-2 reader/writer subcheck.
G06 remains `no_go` until the exact activation, live ownership, reference-host
recovery, owned parser/security campaigns, and review evidence exist. Every
G01-G11 gate and aggregate activation remain `no_go`; no provider contact or
waveform payload request is authorized.

## Provenance

- `../implementation/capture-format-v1.md`
- `../implementation/capture-format-v2.md`
- `../audits/raw-capture-feasibility-spike-plan-v1.md`
- `0059-require-finite-capacity-guarded-capture-runs.md`
- `0060-version-the-priority-capture-tee-and-run-ledger.md`
- `0062-require-target-bound-reservations-before-multi-inflight-capture.md`
- `0063-distinguish-cancellation-and-storage-integrity-withholding.md`
- `0064-require-claim-aware-exposure-ledger-before-production-multiflight-capture.md`
- `0065-freeze-conservative-rt0-local-data-lifecycle-and-observability.md`
- `../policies/SECURITY.md`
- `../policies/THREAT_AND_PRIVACY_MODEL.md`
- `../policies/PUBLISHING.md`
- [`flate2` 1.1.9 documentation](https://docs.rs/flate2/1.1.9/flate2/)
- [`flate2` 1.1.9 release](https://github.com/rust-lang/flate2-rs/releases/tag/1.1.9)
