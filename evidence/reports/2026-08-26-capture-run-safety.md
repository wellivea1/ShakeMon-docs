# Finite capacity-guarded capture-run engineering slice

## Identity

- Date: 2026-08-26
- Gate IDs: SC-CR-09 software-only slice; G07, G08, and G10 partial
  engineering evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/code review
- Public implementation commit:
  `055a112134e75ae1ed87b1a00e59fbd303c1567f`
- Public PR and merged main: PR #115 at
  `fa27d1c85f2448d6864c4f33cc5899e8e3d36c0e`, exact tree
  `9e4c750845706a19fbcc867a450aad2ecb5cf174`
- Governing decision: ADR-0059, retaining ADR-0028's capture/replay boundary,
  ADR-0026's provider disposition, ADR-0002's provider-audit boundary, and
  ADR-0045's temporary hosted-run policy
- Machine report SHA-256:
  `7cd386364a2e49f89018589bbacc06b2f1ca6c8c7f75bb152fc99ad9e0e36411`
- Provenance inventory SHA-256:
  `6600406a7ca5ea4ad41f1b127f67bf6943da07a1db9a22b2940d0a83c655c160`

## Implemented boundary

Every enabled SeedLink provider configuration now requires strict schema 2 and
a finite `capture.run_safety` table. Schema 1 remains readable only while the
provider is disabled. Unknown fields fail. The validated policy binds positive,
implementation-capped duration, capacity-check interval, records, original
payload bytes, finalized logical bytes, temporary logical bytes, total files,
staging bytes, warning and stop free-space thresholds, and operator reserve.
The existing reconnect maximum remains the total reconnect bound. A CLI frame
limit may narrow but cannot widen the registered record bound.

Checked validation enforces the ADR-0059 threshold relationships and computes
the full startup requirement:

```text
available_bytes >= max_finalized_bytes + max_staging_bytes
                 + reserved_operator_bytes
```

The format-1 budget uses the released prefix, header, payload, and manifest
ceilings. It conservatively admits one maximum configured payload, one complete
record's finalized bytes, exactly two finalized files, and the larger temporary
chunk/manifest object before an enabled configuration can run.

`FilesystemCaptureStorage` now exposes a narrow, read-only, quota-aware storage
observation. It reports bytes available to the calling identity and the exact
logical bytes/file counts of immediate finalized and recognized temporary
objects. Non-files, non-UTF-8 names, metadata failures, and capacity-probe
failures are explicit errors. The monitor never deletes, moves, or exposes raw
bytes or the configured path.

Before any provider contact, the shared acquisition path requires an empty
capture root, the complete startup-space inequality, and free space above the
stop threshold. It then checks storage on an independent process-monotonic
interval during quiet connection/frame/backoff waits, immediately before every
candidate record, and after every durable receipt. It refuses a new write for a
capacity stop, probe failure, abandoned temporary object, file-count or byte
budget, or inventory disagreement. A received non-overlap frame refused before
write is counted with exact wire sequence and byte length but is neither logged
as raw content nor persisted.

The process-monotonic duration is active during connect, frame wait, and
reconnect backoff. An accepted persistence operation is allowed to finish; the
implementation does not falsely claim safe cancellation of an arbitrary
blocking filesystem call. Total reconnects remain bounded even after a
successful session resets the consecutive-backoff state.

The run summary advances to `eew.seedlink.capture.summary/2` and records the
registered limits, termination/stop reason, elapsed monotonic duration,
received/captured/excluded exposure, original and storage bytes, file counts,
capacity checks/failures/minimum, warning state, unresolved transport
boundaries, sequence/reconnect state, and explicit claim limits. It always says
`complete_exposure = false` because format 1 still lacks a durable ordered loss
ledger and priority tee.

## Deterministic tests and failure modes

The registered component/fault tests cover:

- schema-1 disabled compatibility and schema-1 enabled rejection;
- schema-2 omission and threshold-relationship rejection;
- checked format-1 logical storage arithmetic;
- empty-root and complete startup-capacity preflight;
- exact warning, degraded, and stop threshold boundaries;
- real local caller-available-space and flat-inventory observation;
- non-file and temporary-object fail-closed behavior;
- projected original-byte, finalized-byte, and file-count stops;
- quiet-feed duration stop without wall-clock sleep;
- quiet-feed periodic capacity stop without cancelling the pending read;
- received-frame exclusion accounting before write;
- durable write/read-back, overlap suppression, sequence reset/resume, malformed
  frame, and clean disconnect regressions; and
- strict configuration/CLI/daemon wiring with no live provider contact.

No provider was contacted, no provider bytes were read, and no live filesystem,
quota, retention, or clock campaign was executed. These tests are evidence
classes 5 and 6 only.

## Exact local aggregate

The implementation commit and merge commit have the same exact tree. That tree
completed one uninterrupted `cargo xtask ci` on
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,483/1,483 registered Rust nextest cases passed, zero failed or skipped;
- the broader all-target inventory lists 1,506 Rust cases;
- 251/251 self-contained locked Python tests passed, zero skipped, with one
  designated caller-supplied-XSD test explicitly deselected;
- Ruff format/lint over 35 files and strict mypy over 33 source/test files
  passed;
- 22 EarthScope libmseed differential cases passed;
- 28,107 deterministic offline fuzz-smoke executions over 125 corpus files
  passed, with corpus-set SHA-256
  `f10e057cbb4168c03799cf2ec42f87c776fda250949a7c82dff5597d5754b4a8`;
  and
- root/fuzz format, checks, strict Clippy, doctests, rustdoc, dependency policy,
  bundled-context verification, spelling, workflow, and TOML gates passed.

The aggregate used no network and no provider or private raw data. The separate
caller-supplied StationXML XSD test was not rerun for this Rust-only slice; its
prior exact-tree-independent reference boundary remains documented by the
SC-QG-03 report and is not silently counted here.

## Dependency and provenance

The only new third-party package is exact-pinned `fs4` 1.1.0 with default
features disabled and only `sync` enabled. Its crates.io archive SHA-256 is
`7e72ed92b67c146290f88e9c89d60ca163ea417a446f61ffd7b72df3e7f1dfd5`.
The packaged VCS commit, release-tag commit, and source tree are bound in
ADR-0059 and the machine report. The crate declares `MIT OR Apache-2.0`; the
packaged license hashes are also bound. No dependency-specific patent/FTO
opinion was obtained.

The fresh immutable provenance inventory at
`evidence/reports/2026-08-26-capture-run-safety-provenance.json` is schema 2,
1,211,169 bytes, and contains 568 records:

| Class | Records |
|---|---:|
| Locked Cargo packages | 505 |
| Locked Python packages | 35 |
| Curated records | 22 |
| Internal reference records | 6 |

It is not a release SBOM, legal opinion, notice bundle, or reproducible-build
attestation.

## Hosted observation

GitHub Actions run `32967083037` created all 13 expected jobs for public PR
#115. Every job completed within three seconds with zero steps and the account
payment/spending-limit annotation. No runner was assigned and no repository
code executed. The run therefore supplies no Linux, macOS, additional-Windows,
sanitizer, or coverage evidence and is not interpreted as a code-test failure
or pass.

## Verdict, limits, and next action

The bounded SC-CR-09 software engineering slice passes at evidence classes 5
and 6. SC-CR-09 remains `partial`; completion counts stay 21 implemented, 25
partial, and 50 not implemented. No R, C, scientific, live-capacity, warning-
time, or operational gate is satisfied.

Provider rights and redistribution review, registered retention tiers and
deletion, the priority capture tee, a durable ordered loss ledger, a reference
host/filesystem capacity drill, long-run clock/continuity evidence, format 2,
abrupt-exit recovery, incident ownership, and independent review remain absent.
No live capture campaign is authorized, no complete exposure is claimed, and no
equivalence to an official alert system follows.

The next dependency-ordered bounded action is a software-only priority raw-
capture tee with a durable ordered loss/exclusion ledger and deterministic
overload, shutdown, recovery, and replay evidence. It must not contact a
provider or claim complete exposure.
