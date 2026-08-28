# Bounded compressed capture format 2

Status: implemented closed-chunk component. Evidence classes: registered
synthetic/fault-injection and component-only. It is not a registered-live owner,
provider activation, filesystem qualification, or recovery claim.

Format 2 preserves ordered exact opaque transport payloads in bounded compressed
chunks. It records causal receipt, clock, parser, connection, resume, sequence,
gap/loss, continuity, and acquisition-exposure observations without decoding a
waveform sample. ADR-0066 owns the durable decision; this document is the exact
implementation contract at public tree
`00a440c9ffe0e28de3f851de92797a8a8716dec3`.

## Identities and dependency profile

```text
record envelope   eew.capture-envelope/2
compressed chunk  eew.capture-chunk/2
manifest          eew.capture-manifest/2
reader            eew.capture-reader/2
receipt           eew.capture-receipt/2
compression       eew.capture-compression.zlib-deflate/1
checksum          sha256
```

The writer uses `flate2` 1.1.9 with default features disabled and only the
pure-Rust `miniz_oxide` backend selected. One chunk contains one RFC-1950 zlib
wrapper around one RFC-1951 DEFLATE stream at level 6. Preset dictionaries,
concatenated members, and trailing compressed bytes are prohibited. Readers
verify this stream contract; another encoder does not gain writer authority
merely by producing semantically equivalent output.

## Registration and record boundary

`CaptureFormatV2Registration` binds a bounded run ID and its SHA-256, a
non-forgeable execution context, provider, endpoint, clock-profile SHA-256, and
parser-profile SHA-256. A stored registered-live context would also bind the
activation ID/hash and provider-contact fact. This component constructs and
executes only injected-local-fixture contexts; no application selects the
format-2 writer.

Each `CaptureFormatV2Record` contains a nonzero contiguous ingress ordinal, the
exact `RawTransportRecord`, a validated clock observation, and a validated
transport observation. The record identity tuple remains provider, endpoint,
transport session, original source ID, and sequence. Canonical source ID is
retained separately. Duplicate identity with the same payload is rejected;
duplicate identity with a different payload is an identity conflict. Neither
case overwrites or silently succeeds.

The canonical record header binds:

- ingress ordinal, record ID, provider, endpoint, session, original/canonical
  source IDs, transport sequence, authoritative receipt UTC, process-monotonic
  arrival, evidence class, payload length, and exact payload SHA-256;
- exact clock-profile hash, state, estimated offset and uncertainty, source,
  update age, holdover, and sleep/resume disposition; and
- parser-profile hash and outcome, connection/reconnect ordinal, requested and
  accepted resume disposition, sequence/gap/loss disposition, continuity
  generation, and acquisition-exposure event ordinal/hash.

Unknown or unavailable observations use explicit validated enum states. The
reader does not synthesize a favorable observation.

## Binary chunk

All prefix integers are network byte order.

| Offset | Width | Field |
|---:|---:|---|
| 0 | 8 | ASCII magic `EEWCHK02` |
| 8 | 2 | chunk format version `2` |
| 10 | 4 | canonical chunk-header JSON byte length |
| 14 | 8 | compressed body byte length |
| 22 | 8 | uncompressed body byte length |
| 30 | variable | canonical chunk header, then exactly one zlib member |

The uncompressed body is an ordered sequence of record frames:

```text
u32 canonical record-header length
u64 exact payload length
canonical eew.capture-envelope/2 header
exact original payload bytes
```

The chunk header binds run and execution context, activation reference when
registered-live, provider/endpoint, profile hashes, chunk and ingress ordinals,
record and original-byte totals, compressed and uncompressed lengths,
uncompressed-body SHA-256, exact compression profile, and conservative claims.
The chunk ID is SHA-256 over every prefix, header, and compressed-body byte. Its
only valid final name is `<chunk-id>.eewc`.

Every format-2 claim block requires `experimental=true` and fixes complete
exposure, scientific processing, warning capability, provider qualification,
latency/throughput, availability, and operational qualification to false.

## Canonical manifest and receipt

The canonical compact manifest is named `<manifest-sha256>.manifest.json`. It
does not contain its own hash. It binds the chunk ID/name/size, chunk-header and
uncompressed-body hashes, format/reader/compression identities, run and chunk
identity, exact compressed/uncompressed/original totals, and one ordered record
entry. Each entry contains ingress ordinal, record ID, payload hash/size,
record-header hash, and exact frame offset/size. A manifest contains no raw
payload, credential, local path, peer address, unrestricted error, or scientific
product.

The verified receipt is returned only after immutable chunk and manifest writes
and production-reader read-back. It returns exact run/chunk identities, object
names and sizes, record/original-byte counts, and ordered per-record identity,
payload, and header hashes. It does not acknowledge an incremental record or
prove acquisition commitment.

## Bounds and allocation rules

```text
records per closed chunk                   256
original payload per record                 16 MiB
original payload per closed chunk           16 MiB
canonical record header                      4 KiB
canonical chunk header                      16 KiB
canonical manifest                         128 KiB
record-frame prefix                         12 bytes
compressed body     uncompressed + ceil(uncompressed / 8) + 64 KiB
run records                                4,096
run original payload                        64 MiB
```

Prefixes and declared lengths are checked before variable allocation. The
decoder writes into explicit bounded storage, admits at most the registered
uncompressed size plus one detection byte, requires exact output length and
compressed input consumption, and rejects over-expansion, a second member, or
trailing input. Canonical JSON is re-serialized and compared byte-for-byte;
unknown fields are rejected.

At the ADR-0065 maximum, checked conservative arithmetic reserves 20 chunks,
83,935,232 uncompressed framed-body bytes, 95,737,856 compressed-body bytes,
328,280 chunk prefix/header bytes, and 2,621,440 manifest bytes. The resulting
98,687,576 finalized bytes, 20,139,422 largest temporary object, and 40 files
remain below the frozen 100,663,296 finalized-byte, 33,554,432 temporary-byte,
and 64-file ceilings. Observed compression never widens admission.

## Finalization, verification, and compatibility

`prepare_capture_chunk_v2` accepts only a nonempty complete closed chunk. It
requires contiguous record ordinals, exact registration/provider/endpoint and
evidence-class agreement, finite totals, canonical headers, and no duplicate or
conflicting record identity before returning bytes plus an immutable object
plan.

`CaptureFormatV2Writer` writes the chunk first and manifest second through the
existing no-clobber storage seam, then reads both through
`verify_capture_manifest_v2_file`. The returned receipt must equal the prepared
plan. A manifest-write failure leaves an explicit orphan chunk and is never
reported as success. Existing storage finalization and platform caveats from
format 1 still apply; this component does not qualify a filesystem or sudden-
power-loss guarantee.

The byte and storage readers validate every name, length, canonical encoding,
hash, ordinal, offset, identity, and cross-field binding. The bounded directory
reader:

- dispatches only released manifest versions 1 or 2;
- retains the original strict format-1 readers unchanged;
- requires one run ID plus contiguous chunk and ingress ordinals for format 2;
- rejects duplicate/conflicting identities across both formats;
- rejects unknown entries, temporary writes, orphan chunks, missing chunks,
  traversal-bearing names, unsupported versions, and over-limit inventories.

An old format-1 reader rejects format 2. The new reader verifies format 1 without
rewriting or upgrading its bytes, evidence class, or claims. Released immutable
objects are never migrated in place.

## Evidence and live-ownership boundary

The exact public implementation is source commit
`f490d4cd2006725d133bd7f1fdae55a7fae283ed`, merged through PR #128 at
`656b6da4d19742e08c2746171fbc5f0fc81fda05`; both resolve to tree
`00a440c9ffe0e28de3f851de92797a8a8716dec3`. Canonical validation is recorded in
`../evidence/reports/2026-08-28-capture-format-v2.{md,json}`.

This implementation has no open-chunk durable admission, incremental receipt,
provisional-to-final mapping, acquisition commit, flush policy, capacity monitor,
application selection, registered-live owner, result/tombstone/revocation path,
reference-host campaign, or recovery mutation. Those are later gates. No
provider contact or raw provider byte occurred, and G06 plus aggregate G01-G11
remain `no_go`.
