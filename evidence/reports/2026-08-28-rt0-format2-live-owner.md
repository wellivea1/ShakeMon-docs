# Durable incremental RT0 format-2 owner

## Identity and scope

- Date: 2026-08-28
- Evidence classes: 5 for registered synthetic/fault inputs and 6 for component
  tests, exact-source review, and checked ownership/recovery invariants
- Public base: `7ae078ef2763b76315e050e127e3f702d1047fea`
- Public source commit: `5fa107fb43324d1c8aecee9d813e0e409198493d`
- Public PR: #131, merged at
  `9811118cf322246913e9f67bd84a6fb23881c4d9`
- Exact source and merge tree:
  `fe43ba43528cea5971da80be6a9b7c684f682986`
- Internal evidence base: `221f80313faf3a06220daa52f08b8d2f36c9457b`,
  tree `9f8a904dacb68a483bff67bcecace6c3b5ff4087`
- Decision and implementation contract: ADR-0069 and
  `../../implementation/rt0-format2-live-owner.md`

This unit implements the durable incremental format-2 ownership boundary
deferred by ADR-0066/0067. It does not add an application/provider composition,
provider-specific activation instance, reference-host qualification, recovery
mutation, result/deletion execution, or live campaign. No SeedLink endpoint was
contacted and no INFO or waveform command was sent.

## Exact implemented contract

The closed format-2 writer and incremental owner share one canonical record-
frame encoder/decoder. The owner persists those exact uncompressed bytes in one
target-bound append-only provisional object. Every frame advances a SHA-256
chain. A provisional receipt returns only after append, flush/sync, stable
opened-file/path checks, and exact-range read-back.

The provisional receipt cannot advance acquisition. On record/byte/deadline/
explicit/shutdown flush, the owner rereads and verifies the provisional prefix,
creates and verifies the released compressed chunk and manifest, removes only
the exact staging object by name/size/hash and observes absence, creates and
reads back one chained no-clobber owner commit, and only then returns ordered
acquisition commits.

A final-raw failure preserves provisional bytes and returns no commit. An owner-
commit failure leaves verified final raw objects unreferenced and returns no
commit. Both poison the lifetime. Normal finalization requires all admitted
records committed and zero provisional objects before a final owner record is
created/read back.

Raw immutable storage, staging, and the detailed inventory monitor must share
the registered raw identity; ledger storage must match the distinct registered
ledger identity. Start requires an exact empty raw root. Each later capacity
check compares exact bounded inventory name, kind, and length, detecting a
same-size finalized-object substitution that aggregate counters would miss.

Checked policy ceilings are 4,096 records, 64 MiB original bytes/run, 8 MiB
original bytes/record and owner chunk, 96 MiB finalized bytes, 32 MiB
temporary/staging bytes, 64 raw files, and a 1,000-ms flush interval. The maximum
derived shape is 24 chunks, 99,539,664 finalized bytes, 9,464,846 provisional
bytes, and 20,167,084 concurrent temporary bytes. The 8-MiB value deliberately
narrows ADR-0065's broader 16-MiB policy ceiling and must be selected by any
future activation.

New strict canonical readers cover:

- `eew.capture-format2-owner.start/1`;
- `eew.capture-format2-owner.chunk-commit/1`;
- `eew.capture-format2-owner.final/1`;
- `eew.capture-format2-provisional/1`; and
- `eew.capture-format2-owner.inspection/1`.

Owner JSON is capped at 256 KiB and denies unknown fields. Full inspection
cross-checks chain, exact raw inventory, released manifests/chunks, per-record
mappings, exact provisional frontier, and final accounting. It never mutates,
truncates, promotes, deletes, finalizes, or resumes. Open, partial-tail, corrupt,
foreign, orphaned, gapped, or ambiguous state is `recovery_required`.

The RT0 wrapper verifies exact activation formats, feed restrictions, limits,
parser evidence, control identity, and storage roots while pre-contact. Its
consuming registered-live method is documented for invocation only at the
actual provider-contact boundary. No application calls it; the module contains
no provider, socket, DNS, command, credential, timer, retry, or selection path.
The structural test's registered-live contact fact is a type-shape assertion over
project-authored values and is not provider-contact evidence.

## Exact artifacts

- ADR-0069 SHA-256:
  `0b563cd8de4cb4d9cd8ee6e510231c4e590e30406087f467ff259dda86ea2f0a`
- Implementation contract SHA-256:
  `ffdb605698619c2adb1d8201c194071041620fefc6e40d2dee598dc730090147`
- Public format-2 source SHA-256:
  `24e768698a6996a3bd7b6df8f80693411341b89b2399508b9d64b8282bd83c09`
- Public format-2 owner source SHA-256:
  `4939328875387885907772d12c0c73aa45e05f55e347644a2c1acdda6afd9878`
- Capture public API SHA-256:
  `ae8ec78985efe55281e990d3c8158a1de4a40a865fa7805dcb3732fefcba36ae`
- Capture storage source SHA-256:
  `6dbbb52b924d015cf7dbfe3e9bee8bbb63cf79a357b93e584b71b3e717935b5e`
- Public RT0 owner wrapper SHA-256:
  `15c8c8f765193f598dad9a654e2e59a04c6bfef3aeb10e4be19cb17ecc747749`
- Public RT0 control tests SHA-256:
  `26a5859871d9aa700d7083a8556177c3949ac9e054541fb92d7ca9755866887c`
- Core public API SHA-256:
  `91d516284be21ada4a1e7e30ec3e1875930bb2e13ea9f6327350c4e49999ded9`
- Shared capture-v2 fuzz source SHA-256:
  `18849888f106a1a734643e483294fe0eaa9bdf515562d4ffda1ac28e050f29a2`
- Fuzz-smoke registry SHA-256:
  `c904bb8d103e8b891a83de6e5584eace9a3f39185888c062b0c0ad418b38a573`
- Fuzz manifest SHA-256:
  `c83859aeb026ca534776a8931bcc12cb52bc5db11561b2950db2d35b2d7cd038`
- Fuzz lockfile SHA-256:
  `b104a3b018580106d93eb0711425ea17aff85386d91b94cdca03e6587b360e21`

Git records 14 changed files, 4,913 additions, and 57 deletions. The fuzz crate
now directly declares `sha2` 0.10, already selected transitively, so the shared
harness compiles under both `xtask` and the standalone locked fuzz manifest.
Both dependency-policy gates report advisories, bans, licenses, and sources OK,
with pre-existing allowed duplicate/unmatched-policy warnings.

## Exact local validation

One final complete `cargo xtask ci` command exited 0 on exact committed source
`5fa107fb43324d1c8aecee9d813e0e409198493d`,
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,686/1,686 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python cases passed, with one registered
  caller-supplied-XSD boundary explicitly deselected;
- 22/22 EarthScope libmseed differential cases completed with 12 equivalent
  accepts, 3 common rejects, 6 project-stricter rejects, and 1 contained
  reference-crash/project-reject case;
- 38,975 deterministic fuzz-smoke executions ran over 177 reviewed corpus files
  and 74,258 bytes, corpus-set SHA-256
  `de7c1abfa0f46ec3edda2460a4636160554af33c4199806190394975e028dda5`;
  and
- format, workspace/fuzz checks, warnings-denied Clippy, doctests, warnings-
  denied rustdoc, both dependency policies, bundled-context verification, Ruff,
  mypy, spelling, workflow, and TOML gates passed.

The aggregate adds 15 Rust cases relative to ADR-0068: 12 owner tests, one core
RT0 binding test, and two shared fuzz-harness success-path tests. Focused cases
cover frame identity, maximum budget, durable provisional/final mapping,
deadline/record flush, exact normal final, duplicate owner start, exact inventory
and same-size substitution, partial tail, corrupt temporary preservation,
final-raw failure, owner-commit failure, canonical object readers, and no
provider construction.

The `capture_v2` deterministic target now has 10 reviewed files, 221 corpus
bytes, 1,878 executions, and SHA-256
`4702394ace196c73d50b74b27683d8c51b2ad5d3515e68d810cc2bba0f463b7f`.
Its three new project-authored inputs reach fixed provisional-prefix, valid
provisional, and valid owner-start paths. This finite smoke evidence is not a
sanitizer campaign.

## Hosted observation

GitHub Actions run `33219029894` targeted exact source commit
`5fa107fb43324d1c8aecee9d813e0e409198493d` and created 16 jobs. Every job
completed in two to four seconds without executing a workflow step. The run
annotation states that recent account payments failed or the spending limit
must be increased.

The hosted run supplies no Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. Its failure conclusion is an account-level
runner refusal, not a code-test result, under ADR-0045. The complete local gate
does not replace that missing evidence.

## Recovery and security limitations

- Windows directory synchronization uses the existing portable limitation;
  exact directory-handle durability is unqualified.
- Windows hard-link counts, ACL enforcement, supported filesystem/mount rules,
  local-administrator races, inventory/read quiescence, disk-full/permission
  loss, and real abrupt-process-exit recovery remain reference-host gates.
- Inspection is read-only and cannot repair or resume. Provider bytes, if later
  authorized, remain preserved for manual disposition after an ambiguous stop.
- The nested filesystem error source may contain a local path. A future
  application must emit only the bounded top-level category/operation; no
  application logging path exists in this unit.
- No capture-run-ledger/acquisition-exposure/result/deletion application
  composition exists. The acquisition-commit value is a seam, not end-to-end
  live evidence.

## Gate and claim impact

The exact ADR-0069 incremental-owner subcheck passes at evidence classes 5 and
6. Overall G04 remains `no_go` because owned sanitizer and independent security
review are absent. G06 remains `no_go` because no reference-host clock/storage
continuity or long-duration campaign ran. G07/G09 remain `no_go` because named
operations authority, reference-host ACL/filesystem/destructive, real abrupt-
exit, and recovery drills remain absent. G08/G10 remain `no_go` because no
application/provider composition or immutable all-pass activation exists. G11
and every other hard gate remain `no_go`; aggregate activation remains `no_go`.

No completion-matrix row changes state: counts remain 21 implemented, 25
partial, and 50 not implemented. This unit establishes no provider permission or
qualification, complete exposure, registered-live end-to-end qualification,
reference-host durability/recovery, latency, throughput, availability, science,
warning, public-candidate, or operational claim.

The next bounded action is reference-host capacity/filesystem/ACL/clock
preparation followed by registered abrupt-exit/recovery and long-duration
drills. Owned sanitizer, application logging/composition, named and independent
review, an exact activation, and the separately registered no-retention preflight
remain later. A waveform payload request remains prohibited until one immutable
activation genuinely passes every G01-G11 gate.
