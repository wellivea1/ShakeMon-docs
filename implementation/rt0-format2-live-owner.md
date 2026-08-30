# Durable incremental RT0 format-2 owner

Status: implemented component. Evidence classes: registered synthetic/fault-
injection and component-only. It is not a provider run, application integration,
reference-host qualification, recovery mutation, complete-exposure result, or
operational capture claim.

ADR-0069 owns the decision. This document records exact public source commit
`5fa107fb43324d1c8aecee9d813e0e409198493d`, public PR #131 merge
`9811118cf322246913e9f67bd84a6fb23881c4d9`, and their common tree
`fe43ba43528cea5971da80be6a9b7c684f682986`.

## Public interfaces

`eew-capture` now exposes:

- `encode_capture_format_v2_record_frame` and
  `decode_capture_format_v2_record_frame`, the exact canonical frame codec used
  by both provisional and final format-2 storage;
- `CaptureFormatV2OwnerLimits` and `CaptureFormatV2OwnerRegistration`, the
  checked policy, capture/control, and raw/ledger identity binding;
- the narrow `CaptureFormatV2StagingStorage` and
  `CaptureFormatV2StagingObject` append/read/remove capabilities;
- `CaptureFormatV2IncrementalOwner`, which admits contiguous records, exposes a
  monotonic flush deadline, flushes, and finalizes one lifetime;
- provisional, acquisition-commit, owner-ledger, and finalization receipts;
- strict standalone readers for provisional and owner-ledger bytes; and
- `inspect_capture_format_v2_owner`, a read-only full-chain/raw inspection.

`eew-core` adds `PreparedRt0FormatV2Owner` and
`prepare_rt0_format_v2_owner`. Preparation consumes exact pre-contact
activation/control authority and validates format identities, limits, parser
evidence, feed policy, and storage identities. It remains provider-contact false.

The consuming `begin_registered_live_boundary` method creates the immutable
owner start and registered-live execution context. A production caller must call
it only at the actual contact boundary. No application invokes it, and the
module has no provider, socket, DNS, SeedLink command, credential, timer, retry,
or configuration-selection interface.

## Provisional format and durability

One target-bound append-only temporary object carries:

```text
8-byte EEWOPN01 magic
2-byte big-endian version 1
4-byte big-endian canonical-header length
canonical bounded provisional header
repeated exact format-2 frame || 32-byte SHA-256 chain head
```

The header binds schema, owner-start SHA-256, full capture registration, exact
staging/target names, chunk/first-ingress ordinal, opening monotonic time, flush
interval, chunk bounds, and conservative claims. It is limited to 16 KiB.

The chain begins with SHA-256 over the complete magic/version/length/header
prefix. Each next head is `SHA256(previous_head || exact_frame)`. A returned
provisional receipt binds the exact appended frame and resulting head.

The filesystem staging object checks that the opened file and current path still
identify the same regular non-link object, appends, flushes, calls `sync_all`,
clones and rereads the exact new range, and compares bytes before returning. It
never renames or promotes the provisional object.

The receipt proves only a synchronized provisional prefix. It does not authorize
acquisition advancement and is not a final capture receipt.

## Limits and inventory

The public owner accepts only limits within these ceilings:

| Quantity | Ceiling |
|---|---:|
| records/run | 4,096 |
| original bytes/run | 67,108,864 |
| original bytes/record and owner chunk | 8,388,608 |
| finalized bytes/run | 100,663,296 |
| concurrent temporary/staging bytes | 33,554,432 |
| raw files | 64 |
| stop free bytes | 100,663,296 |
| operator reserve bytes | 67,108,864 |
| flush interval | 1,000 ms |

For the maximum run, checked arithmetic derives:

| Derived bound | Bytes/count |
|---|---:|
| maximum conservative chunks | 24 |
| worst finalized bytes | 99,539,664 |
| maximum provisional object | 9,464,846 |
| maximum closed-chunk temporary object | 10,702,238 |
| worst concurrent temporary bytes | 20,167,084 |
| final raw files | 48 |

The 8-MiB limit deliberately narrows ADR-0065's 16-MiB per-payload ceiling so
one open provisional plus one closed-chunk temporary remains below 32 MiB. A
future activation must select the narrower value; the project SeedLink fixture
uses 4 KiB.

Start requires an empty raw root. Immutable raw, provisional staging, and the
inventory monitor must share the exact registered raw identity; ledger storage
must match the distinct registered ledger identity. Capacity checks inventory at
most 64 immediate objects and compare every exact name, kind, and byte length to
the owner state. A same-size foreign substitution therefore fails even when
aggregate counts and bytes are unchanged.

Available-space admission reserves worst remaining final output, worst
concurrent temporary bytes, and the operator reserve. It also enforces actual
finalized/temporary byte and file ceilings. This is conservative component
arithmetic, not reference-host capacity qualification.

## Flush and commit sequence

The owner flushes an open chunk when its 256-record limit, 8-MiB original-byte
limit, registered monotonic deadline, explicit request, or normal shutdown is
reached.

The sequence is fixed:

1. exact-inventory/capacity check;
2. bounded full provisional read and strict chain/frame/receipt comparison;
3. released format-2 chunk and manifest create-new writes and read-back;
4. exact provisional/final per-record mapping checks;
5. exact staging size/SHA-256 verification, one-name removal, directory sync
   where supported, and observed absence;
6. canonical chained owner chunk-commit create-new write and read-back;
7. internal owner counters/head advance; and
8. ordered acquisition-commit values return.

No acquisition commit exists before step 6 completes. A final raw write failure
leaves the provisional object. An owner-commit failure after staging removal
leaves verified final raw chunk/manifest objects unreferenced. Either path
poisons the owner and returns no commit from the failing call.

Normal finalization flushes any open chunk and requires admitted and committed
record/original-byte totals to match. It then creates and reads back a canonical
owner final with the exact chunk/record/raw-object accounting and zero remaining
provisional objects.

## Owner-ledger schemas

The new canonical identities are:

- `eew.capture-format2-owner.start/1`;
- `eew.capture-format2-owner.chunk-commit/1`;
- `eew.capture-format2-owner.final/1`;
- `eew.capture-format2-provisional/1`; and
- `eew.capture-format2-owner.inspection/1`.

Owner objects are at most 256 KiB, deny unknown fields, require exact canonical
JSON, use content hashes and no-clobber names, and retain conservative false
claims for complete exposure, science, warning, provider qualification,
latency/throughput, availability, and operations. At most 256 compact record
mappings fit one chunk commit; final manifests remain authoritative for the full
released per-record receipts.

The owner start is named by the run-ID SHA-256. It binds the exact capture and
optional live-control identities, raw and ledger storage digests, derived limits,
schemas, policy, and contact-context fact. A cloned authority cannot create a
second lifetime because the start write refuses clobber.

## Read-only restart disposition

The standalone readers validate all context-free canonicality, names, hashes,
counts, sizes, mapping order, and exact final mapping frontier. Full inspection
also verifies:

- the owner start and contiguous chunk-commit hash chain;
- the identity-bound bounded raw inventory;
- every committed manifest/chunk through the released format-2 reader;
- full registration and per-record mapping equality;
- final owner accounting; and
- any target-bound provisional object's complete prefix/partial tail.

Only an exact normal final with no temporary, corrupt, foreign, or unreferenced
raw object is `finalized_normal`. Every open, partial, corrupt, orphaned, gapped,
or ambiguous state is `recovery_required`.

Inspection never writes, truncates, promotes, finalizes, deletes, or resumes.
The caller must first establish process/handle quiescence. Exact reference-host
behavior under concurrent local-administrator mutation is not claimed.

## Deliberately absent composition

This component does not replace or currently compose:

- the released production SeedLink adapter;
- the existing capture-run-ledger or acquisition-exposure ledger;
- `eewd` application ownership; ADR-0074's separately constructible typed
  ordinary-log adapter exists but is not composed here;
- the RT0 result/revocation/deletion/tombstone writer/executor;
- reference-host capacity/ACL/filesystem/clock monitoring;
- real abrupt-process-exit recovery mutation or long-duration drills; or
- independent security/operations review.

The structural registered-live test calls the consuming boundary with
project-authored values to validate exact activation/control/endpoint identity
and duplicate-start refusal. The resulting context records
`provider_contacted=true` because that is the semantic contract of the boundary;
the test performs no DNS, socket, SeedLink, or provider action and is not live
contact evidence.

Errors expose a bounded top-level operation and category. Nested filesystem
sources can contain local paths and must not be emitted by ordinary application
logs. ADR-0074 now enforces the typed redacted ordinary-log boundary and a
preopened-file adapter, but this owner still does not construct that adapter or
prove its host file, retention, or deletion state.

## Deterministic evidence

Twelve owner tests cover policy arithmetic, exact frame equivalence, durable
provisional/final mapping, record/deadline flush, registered-live structural
binding, exact inventory and same-size substitution, abrupt prefix/partial tail,
corrupt temporary preservation, final-raw failure, owner-commit failure, maximum
record chunk size, canonical readers, and normal final inspection.

The existing `capture_v2` fuzz boundary now also invokes the exact record-frame,
provisional, and owner-ledger readers. Three reviewed project-authored seeds add
a fixed provisional prefix, valid provisional record, and valid owner start. The
target has 10 files, 221 corpus bytes, 1,878 deterministic executions, and corpus
SHA-256 `4702394ace196c73d50b74b27683d8c51b2ad5d3515e68d810cc2bba0f463b7f`.

One exact committed-tree `cargo xtask ci` invocation passed:

- 1,686/1,686 Rust Nextest cases;
- 251/251 selected locked Python cases, with one explicit external-XSD marker
  deselected;
- 22/22 EarthScope libmseed differential cases; and
- 38,975 deterministic fuzz-smoke executions over 177 reviewed corpus files and
  74,258 bytes, corpus-set SHA-256
  `de7c1abfa0f46ec3edda2460a4636160554af33c4199806190394975e028dda5`.

Formatting, workspace/fuzz checks, warnings-denied Clippy and rustdoc, doctests,
both dependency policies, bundled-context verification, Ruff, mypy, spelling,
workflow, and TOML gates also passed. GitHub run `33219029894` created 16 jobs,
all refused before executing a step by the account billing/spending-limit state.

Exact validation is recorded in
`../evidence/reports/2026-08-28-rt0-format2-live-owner.{md,json}`.

## Remaining activation boundary

Only this local component subcheck passes at evidence classes 5 and 6. G04
remains `no_go` without owned sanitizer and independent security evidence. G06
remains `no_go` without reference-host storage/clock continuity and long-run
evidence. G07/G09 remain `no_go` without named operations authority,
filesystem/ACL/destructive/abrupt-exit/recovery drills. G08/G10 remain `no_go`
without application/provider composition and one immutable all-pass activation.
G11 and every other gate remain `no_go`.

The next dependency is reference-host capacity/filesystem/ACL/clock preparation
and registered recovery/long-run drills. The separately registered no-retention
preflight remains later; no waveform payload request is permitted until every
G01-G11 gate passes in one immutable activation.
