# ADR-0059 — Require finite capacity-guarded capture runs

- Status: accepted
- Date: 2026-08-26
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; SC-CR-09; G07, G08, G10;
  R6, R7, R12, R15, R16; SEC-001
- Supersedes: the unbounded enabled-provider execution surface left by the
  bounded format-1 seam; it does not supersede ADR-0002's audit boundary,
  ADR-0026's provider disposition, or ADR-0028's capture/replay contract

## Context

The current public daemon validates a finite SeedLink reconnect policy and a
bounded queue, but an enabled provider is passed
`SeedLinkCaptureLimit::continuous()`. Once connected, the daemon has no
mandatory duration, record, original-byte, finalized-byte, temporary-byte,
file-count, or filesystem-capacity stop. It can therefore continue creating one
format-1 chunk and one manifest per accepted frame until Ctrl-C, reconnect
exhaustion, or an uncontrolled storage failure. `eewctl provider capture` has a
4,096-frame command bound, but it has the same absent byte, duration, file, and
capacity controls.

This contradicts the fail-closed storage contract already registered by
`eew.raw-capture-feasibility-plan/1`. It is a software safety defect even though
no live capture campaign is authorized. The smallest dependency-ordered repair
is a strict finite run policy, a quota-aware filesystem probe, structured
warning/stop state, and explicit accounting for a frame rejected after receipt.
It must not be misrepresented as completion of the provider-rights, retention-
tier, priority-tee, host-clock, format-2, recovery, incident-response, or
independent-review gates.

## Decision drivers

- Scientific effect: preserve exact admitted bytes and causal receipt identity;
  do not decode additional science or claim complete exposure after exclusion.
- Critical-path latency: one synchronous capacity/inventory check occurs before
  each format-1 write; an independently scheduled periodic check covers quiet
  transport waits. This is acceptable for the explicitly non-qualified
  format-1 seam and must be measured before any later live campaign.
- Reliability/failure containment: every enabled run is finite, checked
  arithmetic protects all budget relationships, and capacity uncertainty fails
  closed before provider contact or another chunk.
- Determinism/replay: numerical policy validation and injected capacity/timer
  tests are deterministic; actual available space remains execution-host
  evidence and is never treated as replay-stable.
- Licensing/data/patent/FTO: add one exact-pinned permissive Rust dependency for
  portable filesystem-space queries. No provider permission or redistribution
  right follows.
- Security/privacy: the monitor records counts and byte totals, never raw bytes,
  credentials, or the capture path. Enabled runs require an empty non-repository
  root so unrelated files are neither counted ambiguously nor overwritten.
- Operational cost and staffing: reuse the Rust modular monolith and existing
  filesystem storage rather than add a service, broker, database, or cleanup
  daemon.
- Migration/compatibility: retain configuration schema 1 for disabled-provider
  operation; require schema 2 and the new policy for any enabled provider.

## Options considered

### Option A — Keep Ctrl-C and finite reconnects as the run boundary

This adds no code, but neither condition bounds successful continuous capture.
Disk exhaustion remains an uncontrolled write error, a quiet feed has no
scheduled stop, and an operator cannot prove the authorized storage envelope.
Rejected.

### Option B — Check free space only after write failures

This is too late to preserve the registered operator reserve or worst-case
staging allocation. Platform error strings are not a capacity policy, and a
failed write does not provide an ordered pre-write exposure boundary. Rejected.

### Option C — Add finite policy validation and a capacity guard to format 1

Before provider contact, validate every run bound and the full authorized-space
inequality. During execution, check periodically and before every chunk; warn,
stop, and account explicitly. Keep the one-record format and serial persistence
unchanged, and retain all larger missing gates as `no_go`. Selected.

### Option D — Implement compressed multi-record format 2 and the priority tee now

Those changes affect raw-format compatibility, async ownership, recovery, loss
ledger semantics, and benchmark registration. They are necessary later but are
larger than the current defect and cannot be justified by the existing one-frame
proof. Deferred in dependency order.

## Decision

### Strict policy and compatibility

Configuration schema 1 remains accepted only when `provider.enabled = false`.
An enabled provider must use configuration schema 2 and supply one strict
`capture.run_safety` table. Unknown fields fail. The validated table binds:

- maximum duration in milliseconds;
- capacity-check interval in milliseconds;
- maximum accepted records;
- maximum original payload bytes;
- maximum finalized bytes;
- maximum temporary bytes;
- maximum total file count;
- maximum staging bytes;
- warning and stop free-byte thresholds; and
- reserved operator bytes.

The existing exact `provider.seedlink.reconnect_maximum_attempts` remains the
single reconnect bound and is copied into run evidence. Command-line frame
limits may narrow `max_records` but cannot widen any registered bound.

All values are positive and capped by implementation constants. Validation uses
checked integer arithmetic. It requires:

```text
warning_free_bytes > stop_free_bytes
max_temporary_bytes >= max_staging_bytes
max_staging_bytes >= format_1_worst_case_temporary_bytes(max_payload_bytes)
stop_free_bytes >= max_staging_bytes + reserved_operator_bytes
```

The runtime preflight then requires an empty capture directory and:

```text
available_bytes >= max_finalized_bytes + max_staging_bytes
                 + reserved_operator_bytes
```

Format-1 worst-case finalized and temporary arithmetic uses its released prefix,
header, manifest, and payload ceilings. Registered staging may be larger to
cover filesystem allocation overhead; the software does not invent a universal
filesystem-overhead factor.

### Capacity monitor and stop behavior

`eew-capture` exposes a narrow read-only monitor implemented by
`FilesystemCaptureStorage`. It reports caller-available bytes plus immediate
finalized/temporary byte and file counts. It rejects non-file entries and
metadata/probe failures instead of guessing. It neither deletes nor moves data.

The enabled daemon and provider-capture command run the same preflight before
network contact. The acquisition path rechecks capacity on an independently
scheduled monotonic interval, immediately before every candidate chunk, and
after each durable receipt. A result below the warning threshold is structured
degraded state. A result at or below the stop threshold refuses the next chunk
and ends intake. Probe failure also ends intake fail closed.

The run checks projected original bytes, conservative format-1 finalized bytes,
and two finalized files before submitting a record. A frame already received
when a bound or capacity stop occurs is counted as excluded with its wire
sequence and byte count but never logged or persisted. Any excluded frame,
unexplained sequence discontinuity, temporary object, or storage inconsistency
makes complete-exposure state false.

The duration deadline is process-monotonic and is present while connecting,
waiting for a frame, and waiting through reconnect backoff. UTC is not used for
deadline arithmetic. An already accepted persistence operation is allowed to
finish; this milestone does not claim that arbitrary blocking-filesystem failure
can be cancelled safely.

### Evidence and claim boundary

The capture summary advances to a new schema and records the registered limits,
actual received/captured/excluded counts, original/finalized/temporary bytes,
file counts, minimum observed available space, warning state, termination, and
an explicit complete-exposure boolean. Events distinguish capacity health and
exclusion from transport failure. All evidence remains component-only,
experimental, non-scientific, and non-operational.

This decision does not authorize provider contact. `live_raw_retention_permitted`
and free-text `retention_basis` remain fail-closed operator assertions, not legal
evidence. G01 through G11 still require the committed activation registration
and reviews in `eew.raw-capture-feasibility-plan/1`.

### Dependency

Use `fs4` exactly at 1.1.0 with default features disabled and only `sync`
enabled. The selected `available_space(path)` API reports bytes available to the
calling identity and honors per-user quota semantics on supported Windows and
Unix platforms. No lock API or async backend is used.

The exact crates.io archive SHA-256 is
`7e72ed92b67c146290f88e9c89d60ca163ea417a446f61ffd7b72df3e7f1dfd5`.
The packaged VCS commit is
`df476ee1de2926ae4599607c325a5aa1d334501d`; release tag `1.1.0` points to
`5f81cf254d3e1db4a98a9a49723b7405a4d3e383`. Both identify source tree
`6a0abb374ecc8abddb459cecf5c346ad49ed3f07`. The crate declares
`MIT OR Apache-2.0`; packaged license SHA-256 values are respectively
`7b63ecd5f1902af1b63729947373683c32745c16a10e8e6292e2e2dcd7e90ae0`
and `a60eea817514531668d7e00765731449fe14d059d3249e0bc93b36de45f759f2`.
No dependency-specific patent/FTO opinion was obtained.

## Consequences

### Positive

- No enabled provider can enter the released acquisition path without a finite
  duration and storage envelope.
- Startup refuses insufficient capacity before provider contact, and run-time
  pressure cannot silently consume the registered operator reserve.
- Capacity, limit, and excluded-frame behavior become injectable component tests
  rather than incidental operating-system failures.
- Disabled schema-1 configurations and all released capture readers remain
  available.

### Negative

- Format 1 performs an extra metadata/capacity query before each write and can
  create many files; it remains unsuitable for a qualified continuous campaign.
- Requiring an empty capture root prevents append/resume operation until a
  durable run-registration and recovery design exists.
- The guard uses logical file sizes plus an operator-supplied staging reserve;
  it cannot prove physical allocation overhead on an unregistered filesystem.

### Unknown/residual risk

- Filesystem availability can change immediately after any probe because other
  processes share the volume.
- A blocking filesystem call may outlive the scheduled deadline. The accepted
  record is not cancelled or falsely reported as rejected; bounded worker
  shutdown remains G08/G09 work.
- No reference host/filesystem, quota drill, permission-loss drill, abrupt-exit
  recovery, clock-quality monitor, live priority tee, or ordered durable loss
  ledger is selected.
- Provider rights, retention tiers/deletion, access identity, encryption,
  backups, incident ownership, and independent review remain unresolved.

## Validation and rollback

- Registered gate: SC-CR-09 software-only slice; engineering invariant tests for
  schema compatibility, arithmetic boundaries/overflow, empty-root preflight,
  available-space inequalities, exact warning/stop thresholds, periodic quiet-
  feed stop, record/byte/file limits, exclusion accounting, and real local
  filesystem probing. Full root/fuzz/Python quality gates remain required.
- Success criterion: schema 1 cannot enable a provider; schema 2 cannot omit or
  weaken a bound; insufficient/unknown capacity stops before contact; no frame
  crosses a registered budget; scheduled and capacity stops are explicit; all
  existing format-1 readers and disabled workflows pass unchanged.
- Failure/rollback trigger: hidden unbounded execution, unchecked arithmetic,
  capacity continuation after stop/probe failure, unaccounted received frame,
  raw-path/byte logging, deletion, released-reader regression, dependency-policy
  failure, or cross-platform build failure. Disable provider execution, retain
  the ADR and negative evidence, and revert the new runtime surface without
  rewriting capture artifacts.
- Compatibility plan: retain schema-1 parsing with disabled-provider semantics;
  schema 2 is additive and strict. Capture envelope/manifest version 1 is
  unchanged. The new summary uses a distinct schema identifier.

## Implementation record — 2026-08-26

Public commit `055a112134e75ae1ed87b1a00e59fbd303c1567f` implements this
decision and merged through PR #115 at
`fa27d1c85f2448d6864c4f33cc5899e8e3d36c0e`, exact tree
`9e4c750845706a19fbcc867a450aad2ecb5cf174`. The exact tree passes the
complete local aggregate gate with 1,483 registered Rust tests, 251
self-contained locked Python tests plus one explicit external-XSD deselection,
and 28,107 deterministic fuzz-smoke cases. GitHub Actions run `32967083037`
executed zero steps because all 13 jobs were refused before runner assignment
under the account payment/spending-limit condition; it adds no hosted evidence.

The canonical evidence is
`../evidence/reports/2026-08-26-capture-run-safety.{md,json}` with provenance at
`../evidence/reports/2026-08-26-capture-run-safety-provenance.json`. The bounded
engineering slice passes at evidence classes 5 and 6. SC-CR-09 remains
`partial`; no live campaign, complete-exposure, scientific, warning-time, or
operational claim follows.

## Provenance

- [`../audits/raw-capture-feasibility-spike-plan-v1.md`](../audits/raw-capture-feasibility-spike-plan-v1.md)
- [`0002-iteration-0-provider-audit-boundary.md`](0002-iteration-0-provider-audit-boundary.md)
- [`0026-initial-region-and-provider.md`](0026-initial-region-and-provider.md)
- [`0028-canonical-capture-replay-and-ledger-v1.md`](0028-canonical-capture-replay-and-ledger-v1.md)
- [`../implementation/capture-format-v1.md`](../implementation/capture-format-v1.md)
- [`../policies/SECURITY.md`](../policies/SECURITY.md)
- [`../policies/THREAT_AND_PRIVACY_MODEL.md`](../policies/THREAT_AND_PRIVACY_MODEL.md)
- [`fs4` 1.1.0 release](https://github.com/al8n/fs4/releases/tag/1.1.0)
- [`fs4::available_space` source](https://github.com/al8n/fs4/blob/df476ee1de2926ae4599607c325a5aa1d334501d/src/lib.rs)
