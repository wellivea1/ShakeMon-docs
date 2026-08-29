# ADR-0069 — Require durable provisional mapping before format-2 acquisition commit

- Status: accepted and implemented as a component; not live authority
- Date: 2026-08-28
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; G04, G06, G07, G08, G09,
  G10, G11; SC-CR-09, SC-RS-03, SC-RS-10; R7, R8, R12, R15, R16;
  SEC-001; TM-01, TM-04, TM-07, TM-08, TM-09, TM-10, TM-12, TM-18,
  TM-19
- Supersedes: no released reader or immutable artifact. It narrows the
  incremental owner deferred by ADR-0066/0067 and preserves all format-1,
  format-2 closed-chunk, activation, control, and deletion readers.

## Context

ADR-0066 supplies a bounded compressed format-2 only after a complete chunk is
available. A live owner cannot hold up to five minutes or 64 MiB only in memory,
and it cannot acknowledge acquisition before the exact raw bytes have a durable
identity. Conversely, a provisional append alone is not a released immutable
capture object: after interruption it may contain only a verified prefix plus a
partial tail, and it does not yet have the content-addressed compressed chunk or
manifest identities required by the released reader.

The acquisition boundary therefore needs two distinct facts:

1. an exact record frame has reached a synchronized, read-back-verified
   provisional frontier; and
2. that provisional identity has been mapped to a verified final chunk and
   manifest, the staging object has been removed exactly, and the mapping has
   been committed to an immutable ownership chain.

Only the second fact may advance acquisition. The owner must remain bounded
under ADR-0065, preserve non-guessing recovery, and keep provider construction
unreachable in this component unit.

## Decision drivers

- Scientific effect: none; payloads remain opaque and no scientific decoder is
  invoked.
- Critical-path latency: per-record synchronization is deliberately conservative
  for RT0 evidence and is not a performance claim.
- Reliability/failure containment: a crash or write failure must leave a
  classifiable prefix/orphan, never a falsely committed record.
- Determinism/replay: provisional frames must be byte-identical to the
  uncompressed frames used by the released format-2 chunk writer.
- Licensing/data/patent/FTO: no provider bytes enter source, tests, reports, or
  GitHub; retention remains governed by ADR-0065 and an all-pass activation.
- Security/privacy: storage identities, exact inventory, finite allocations,
  no-clobber writes, conservative error/log handling, and read-only inspection
  are mandatory.
- Operational cost and staffing: reference-host filesystem, ACL, clock,
  capacity, abrupt-exit, long-run, and named-owner evidence remains separate.
- Migration/compatibility: all released format-1/2 readers remain unchanged;
  new owner artifacts use new schema identities.

## Options considered

### Option A — Buffer the open chunk only in process memory

Rejected. An abrupt exit loses admitted bytes, and the maximum authorized run
is too large to treat memory retention as durable capture evidence.

### Option B — Finalize one immutable format-2 chunk per record

Rejected. It avoids an open staging object but creates excessive file and
manifest overhead and does not preserve the selected bounded chunk profile.

### Option C — Append exact frames to one durable provisional chunk and delay
acquisition commit until final ownership is immutable

Selected. Each append is synchronized and read back before returning a
provisional receipt. Final chunk/manifest verification, exact staging removal,
and a chained owner commit occur before acquisition commits are released.

### Option D — Treat a provisional receipt as an acquisition commit and repair
the mapping after restart

Rejected. A provisional object may have a partial tail or may never receive a
final content-addressed identity. Restart repair would have to guess whether a
record was externally visible and would violate the existing durable-commit
ordering.

## Decision

### Exact frame and provisional contract

1. Expose one canonical format-2 record-frame encoder/decoder. The closed-chunk
   writer must use the same encoder so the bytes persisted provisionally are
   exactly the bytes compressed in the final chunk.
2. An open provisional object has fixed magic/version, a canonical bounded
   header, and then exact record frames in contiguous ingress order. Each frame
   is followed by `SHA256(previous_head || frame)`; the initial head hashes the
   complete prefix and header.
3. Return a provisional receipt only after append, file flush/sync, stable
   opened-file/path identity checks, and exact appended-range read-back. The
   receipt binds run/start/chunk/ingress identity, staging name, frame offset,
   size and SHA-256, chain head, record identity, payload identity/size, and
   record-header SHA-256.
4. A provisional receipt is not an acquisition commit, complete exposure, or a
   released capture object. It cannot advance resume, downstream visibility, or
   any scientific state.

### Bounded owner and storage identity

5. The owner requires pairwise-distinct raw and ledger identities. Immutable raw
   writes, provisional staging, and the exact inventory monitor must all resolve
   to the activation's raw identity; the ledger writer must resolve to the
   activation's ledger identity. A new owner requires an exact empty raw root.
6. The owner narrows one record and one chunk to at most 8 MiB original payload,
   while retaining the ADR-0065 maxima of 4,096 records, 64 MiB original bytes,
   96 MiB finalized bytes, 32 MiB temporary/staging bytes, and 64 raw files.
   The checked conservative ceiling is 24 chunks, 99,539,664 finalized bytes,
   9,464,846 bytes for one maximum provisional object, and 20,167,084 bytes for
   a provisional object plus one closed-chunk temporary object.
7. Before admission and flush, compare the identity-bound bounded inventory by
   exact name, final/temporary kind, and byte length—not only aggregate counts.
   Reserve remaining conservative output, concurrent temporary space, and the
   operator reserve. Any unknown, substituted, missing, or drifted object makes
   the owner recovery-required.
8. Flush no later than the registered monotonic interval and also at record,
   original-byte, explicit, and normal-shutdown boundaries. A monotonic
   regression poisons the owner.

### Final ownership and commit ordering

9. On flush, reread and strictly verify the complete provisional object and its
   in-memory receipts. Create and read back the final format-2 chunk and
   manifest through the released writer/reader.
10. Verify every provisional/final record identity and exact frame mapping.
    Remove only the owned target-bound staging object after checking its exact
    size/SHA-256 and observe absence.
11. After staging removal, create and read back one canonical no-clobber
    `eew.capture-format2-owner.chunk-commit/1` object chained to the owner start
    and prior chunk commit. Only then return ordered
    `CaptureFormatV2AcquisitionCommit` values.
12. A final-raw failure preserves the provisional object and returns no commit.
    An owner-commit failure leaves verified final raw objects unreferenced and
    returns no commit. Either failure poisons the owner and requires inspection;
    it is never retried or silently resumed.
13. Normal finalization requires every admitted provisional record to have a
    durable owner commit, zero remaining staging objects, exact counters, and a
    canonical no-clobber `eew.capture-format2-owner.final/1` read-back.

### Readers and non-guessing recovery

14. Add strict standalone readers for owner start, chunk-commit, final, and
    provisional objects. Owner JSON is canonical, denies unknown fields, is
    bounded to 256 KiB, and carries conservative claim limits.
15. The full inspector cross-checks the owner chain, exact registered raw
    inventory, final manifests/chunks, per-record mappings, and any preserved
    provisional object. Final mapping offsets must be contiguous and end at the
    exact registered provisional frontier.
16. Inspection is read-only. A complete prefix with a partial tail, corrupt or
    foreign temporary object, unreferenced final object, open owner, gap, or
    ambiguous state is `recovery_required`. Inspection never truncates,
    promotes, finalizes, deletes, or resumes an object. The caller must first
    establish that the prior process and staging handle no longer exist.

### RT0 boundary and claim limits

17. `PreparedRt0FormatV2Owner` validates the exact activation format identities,
    limits, no-credential/no-failover policy, parser-evidence profile, and raw/
    monitor/staging/ledger identities while remaining pre-contact.
18. Its consuming registered-live boundary writes the immutable owner start and
    derives the exact provider/endpoint/control identities. A future production
    caller may invoke it only at the actual provider-contact boundary. No
    current application calls it, and the module contains no provider, DNS,
    socket, command, credential, timer, or retry constructor.
19. Structural registered-live tests exercise the type/identity boundary with
    project-authored values. Their `provider_contacted=true` execution context
    is not evidence that a provider was contacted.
20. The component is not integrated with the existing application,
    capture-run-ledger, acquisition-exposure ledger, provider adapter, result
    writer, or deletion executor. The returned acquisition-commit value is a
    later integration seam, not proof of end-to-end live ownership.
21. Ordinary application logs must use the bounded top-level error category and
    must not print/debug the nested filesystem source, which may contain a local
    path. Provider bytes, receipts containing sensitive local names, and raw
    object paths remain outside GitHub and ordinary logs.

## Consequences

### Positive

- Every returned acquisition commit is behind synchronized provisional bytes,
  verified final format-2 objects, exact staging removal, and a durable mapping.
- Crash/failure states are preserved and classified without guessing.
- Exact inventory comparison detects same-size object substitution.
- Released capture readers remain compatible.

### Negative

- Per-record synchronization is expensive and intentionally unqualified.
- A failed ownership write can leave verified but unreferenced final raw
  objects that require manual recovery.
- The 8-MiB per-record/chunk ceiling is narrower than ADR-0065's 16-MiB policy
  ceiling and must be frozen in the activation.
- The component adds three owner-ledger schemas and one provisional schema that
  require permanent reader compatibility.

### Unknown/residual risk

- Windows directory-sync, hard-link/ACL behavior, exact filesystem durability,
  local-administrator races, inventory/read quiescence, abrupt process exit,
  disk-full/permission loss, long-duration clock behavior, and recovery drills
  remain reference-host work.
- No owned sanitizer, hosted platform, coverage, or independent execution
  evidence exists for the new owner paths.
- Application composition, log emission/redaction, and exact provider-bound
  activation remain absent.

## Validation and rollback

- Registered gate: local G04/G06/G07/G08/G09/G10 component subchecks and
  SC-CR-09/SC-RS-03/SC-RS-10; evidence classes 5 and 6.
- Success criterion: exact frame equivalence; durable provisional receipt;
  final chunk/manifest read-back; staging removal before owner commit; commit
  before acquisition return; normal exact final; strict standalone/full
  readers; identity-bound exact inventory; bounded policy arithmetic; and no
  provider/application construction.
- Required fault cases: capacity/inventory drift including same-size
  substitution, deadline flush, maximum record chunk, partial tail, corrupt
  temporary object, final raw write failure, owner-commit failure, duplicate
  start, noncanonical/overbound/corrupt reader input, and exact mapping frontier.
- Failure/rollback trigger: a provisional receipt advances acquisition; staging
  removal precedes final raw verification; an acquisition commit precedes owner
  commit read-back; inspection mutates state; a provider/application path becomes
  reachable; an unbounded allocation or local path/provider byte enters ordinary
  logs or GitHub; or format-1/2 compatibility regresses. Remove the owner and
  RT0 wrapper while retaining every released reader and negative artifact.
- Compatibility plan: retain all format-1/2, activation, control, deletion, and
  owner readers. Any incompatible owner change requires successor schemas and an
  ADR; never rewrite provisional, commit, or final evidence in place.

## Implementation record — 2026-08-28

The component is implemented by exact public source commit
`5fa107fb43324d1c8aecee9d813e0e409198493d`, merged through public PR #131 at
`9811118cf322246913e9f67bd84a6fb23881c4d9`; both resolve to tree
`fe43ba43528cea5971da80be6a9b7c684f682986`. The authoritative implementation
description and evidence are `../implementation/rt0-format2-live-owner.md` and
`../evidence/reports/2026-08-28-rt0-format2-live-owner.{md,json}`.

One exact committed-tree `cargo xtask ci` aggregate passed 1,686 Rust tests,
251 selected locked Python tests, 22 EarthScope libmseed differential cases,
and 38,975 deterministic fuzz-smoke executions over 177 reviewed corpus files.
GitHub Actions run `33219029894` created 16 jobs; all 16 executed zero steps
under the account billing/spending-limit refusal and supply no hosted,
sanitizer, coverage, cross-platform, or independent execution evidence. No
SeedLink endpoint was contacted and no INFO or waveform command was sent.

Only the local incremental-owner component subcheck passes at evidence classes
5 and 6. Every G01-G11 gate and aggregate activation remain `no_go`.

## Provenance

- `0065-freeze-conservative-rt0-local-data-lifecycle-and-observability.md`
- `0066-adopt-bounded-zlib-compressed-capture-format-2.md`
- `0067-require-activation-bound-rt0-control-artifacts-before-live-ownership.md`
- `0068-require-an-intent-bound-single-object-deletion-capability.md`
- `../implementation/rt0-format2-live-owner.md`
- `../audits/raw-capture-feasibility-spike-plan-v1.md`
- `../policies/SECURITY.md`
- `../policies/THREAT_AND_PRIVACY_MODEL.md`
- `../policies/PUBLISHING.md`
