# ADR-0005 — R0 workload and deployment envelope

- Status: accepted
- Date: 2026-08-12
- Decision owners: project maintainers (unassigned)
- Related iteration/gates/risks: Iteration 0; DP-7, DP-8, DP-9; R2, R6,
  R12, R16, R17
- Supersedes: none

## Context

The canonical evaluation plan defines provisional future regional and stress
profiles in station/component/sample-rate terms. No region, provider stream,
recordization distribution, compression ratio, reference hardware, retention
right, storage budget, or operations owner is selected. Converting those future
profiles into records per second, bytes per second, CPU utilization, or required
disk would fabricate missing evidence.

The implemented R0 path is much narrower: one provider-disabled single-host Rust
process receives synthetic opaque records through one bounded Tokio channel and
serially persists one chunk and one manifest per record. The example configuration
uses 64 queue slots and a 1 MiB payload limit, but configuration previously
validated each field independently. The allowed cross-product of 4,096 slots and
16 MiB records would permit 64 GiB of queued payload before metadata, encoding,
runtime, allocator, and operating-system overhead. That is not a credible
cross-platform safety envelope.

Format 1 is deliberately one record per chunk and one manifest per record. It is
appropriate for the synthetic vertical slice but can create prohibitive file and
metadata counts under even illustrative continuous rates. No automatic retention,
capacity alarm, or live persistence tee exists.

## Decision drivers

- Scientific effect: resource sizing must not imply that the future regional or
  stress scientific workload has been measured or is supportable.
- Critical-path latency: persistence must remain off the async executor, but no
  throughput or latency target may be claimed from arithmetic sizing.
- Reliability/failure containment: queue payload reservation, concurrency, file
  count, disk accumulation, overflow, and shutdown behavior need explicit bounds.
- Determinism/replay: sizing calculations must use integer checked arithmetic and
  versioned machine-readable inputs and outputs.
- Licensing/data/patent/FTO: only synthetic/project metadata is used; no provider
  data, model, coefficient, or scientific method enters this decision.
- Security/privacy: bounded memory and disk calculations reduce denial-of-service
  ambiguity; no user/provider data is introduced.
- Operational cost and staffing: R0 remains a local researcher-operated process;
  no funded reference hardware, retention service, broker, database, or on-call
  operation exists.
- Migration/compatibility: keep capture format 1 readable and preserve existing
  configuration schema 1 while tightening an unsafe cross-field combination.

## Options considered

### Option A — Freeze future production budgets from station/sample counts

Translate the canonical 1,000- and 5,000-station profiles directly into CPU,
memory, record, and disk budgets. Rejected because record lengths, packetization,
compression, reconnect behavior, provider mix, algorithms, hardware, and
retention rights are unknown. The result would look quantitative but would not be
evidence.

### Option B — Defer all bounds until a provider and hardware are selected

Leave the independent queue and payload maxima unchanged. Rejected because the
64 GiB queue-payload cross-product is a current local denial-of-service risk, not
a future scientific question. R0 can bound what it already implements.

### Option C — Bound implemented R0 mechanics and preserve future unknowns

Define one R0 deployment envelope, enforce a conservative queued-payload ceiling,
and add checked synthetic storage/memory arithmetic. Retain the regional and
stress profiles as future provisional definitions with `insufficient evidence`
for records, bytes, CPU, memory, and disk. Selected.

## Decision

### R0 deployment profile

The only active deployment profile is `r0_local_single_host`:

- one local host and one modular-monolith application process;
- local filesystem capture outside the Git worktree;
- provider connections disabled and no network service required;
- two Tokio async worker threads;
- one serial capture consumer and at most one capture `spawn_blocking` job in
  flight from that consumer;
- zero scientific, GPU, inference, database, broker, distribution, and UI
  workers;
- explicit backpressure on a full queue, explicit failure on closure, and drain
  of accepted work on shutdown;
- no availability, throughput, latency, or continuous-operation claim.

The diagnostic CLI is a separate short-lived local process when invoked. It is
not a second service tier.

### Queue and memory admission

The format payload maximum remains 16 MiB and queue capacity remains configurable
from 1 through 4,096, but the product

```text
channel_capacity × max_payload_bytes
```

must not exceed 256 MiB. Both typed configuration and direct pipeline construction
enforce this invariant. The example remains 64 × 1 MiB = 64 MiB.

For sizing only, the current capture-owned payload/serialization buffer envelope
is conservatively bounded by:

```text
(channel_capacity + 2) × max_payload_bytes
+ fixed envelope prefix
+ max(max header + max header, max header + max manifest)
```

The two extra payloads represent a concurrently refilled full queue plus the
worker-owned record and encoded envelope. This is **not** a total RSS bound: it
excludes Rust/Tokio/allocator metadata, stacks, executable mappings, logs,
filesystem cache, storage-driver buffering, verification reads, and the operating
system.

### Disk and file-count arithmetic

Format 1 exposes these stable upper bounds:

```text
chunk bytes ≤ payload bytes + 22-byte prefix + 64 KiB header
manifest bytes ≤ 64 KiB
final bytes per record ≤ payload bytes + 131,094 bytes
final files per record = 2
```

The workload calculator uses checked integer arithmetic and refuses an existing
report, an out-of-scope output path, invalid identifiers, unsupported schemas,
zero values, implementation-limit violations, and arithmetic overflow.

Synthetic scenarios are arithmetic probes, not expected provider rates,
benchmarks, capacity promises, or scientific coverage claims. They demonstrate
how quickly the one-record-per-chunk format accumulates bytes and files.

### Retention and continuous use

R0 has no automatic deletion, tiering, quota enforcement, or capacity alarm.
Synthetic fixtures are operator-controlled and finite. Continuous capture remains
unauthorized. Before R1, a provider- and filesystem-specific ADR must define
retention rights, hot/warm/cold policy, capacity thresholds, explicit loss
accounting, recovery, and the compatible successor to single-record format 1.

### Deferred canonical profiles

The canonical regional baseline (1,000 stations, up to three components, mixed
50/100/200 sample/s, at least three providers) and stress profile (5,000
three-component stations at 100 sample/s equivalent plus reconnects and future
event/GPU faults) remain provisional future test definitions. Their record rate,
byte rate, compression, CPU, RSS, disk, and retention budgets are `insufficient
evidence` until registered provider sampling and reference hardware measurement.

## Consequences

### Positive

- Current queue memory exposure is bounded across all validated configurations.
- Async and blocking concurrency are explicit and small.
- Storage and file-count consequences can be audited without pretending to have
  a provider workload.
- Future provider measurements can replace synthetic inputs without changing the
  calculation schema or weakening historical evidence.
- No broker, database, service topology, or scientific worker is introduced.

### Negative

- Some schema-1 configurations that were previously accepted are now rejected
  when their queue/payload cross-product exceeds 256 MiB.
- The two-thread Tokio choice is conservative groundwork, not an optimized
  production setting.
- Upper-bound storage estimates are intentionally loose because format header and
  manifest maxima exceed their ordinary encoded sizes.
- One record per two files remains unsuitable for continuous high-rate capture.

### Unknown/residual risk

- Total process RSS and CPU utilization are not measured or bounded by these
  buffer/concurrency calculations.
- Filesystem cache, antivirus, indexing, sync cost, directory scaling, and crash
  durability vary by platform and storage stack.
- No 24-hour baseline, stress, disk-pressure, or recovery run exists.
- Provider recordization, compression, traffic bursts, reconnects, and rights are
  unknown.
- Reference hardware, storage budget, energy use, and operations staffing are
  unselected.

## Validation and rollback

- Registered benchmark/gate: Iteration 0 synthetic workload arithmetic and local
  component tests; evidence class `synthetic_fault_injection` / `component_only`.
- Success criterion: cross-field queue admission rejects over-budget
  configurations and direct starts; runtime construction reports two workers;
  versioned sizing output is deterministic apart from observation time; arithmetic
  and immutable-output failures are explicit; all repository gates pass.
- Failure/rollback trigger: overflow, silent acceptance above the memory ceiling,
  more than one capture job in flight, output replacement, provider-derived
  values mislabeled synthetic, or regression of capture/shutdown behavior.
- Compatibility plan: retain configuration schema 1 and format-1 readers; reject
  unsafe configurations with a field-specific error; supersede this ADR when
  measured provider/hardware evidence supports an R1 deployment profile.

## Provenance

- [`../planning/02-evaluation-goals.md`](../planning/02-evaluation-goals.md),
  workload profiles and DP-7 through DP-9
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md),
  Iteration 0 workload/deployment deliverable and later measured-capture rules
- [`0001-groundwork-repository-architecture.md`](0001-groundwork-repository-architecture.md),
  modular monolith, queue, async/blocking, and format-1 decisions
- [`0004-initial-users-operator-and-release-boundary.md`](0004-initial-users-operator-and-release-boundary.md),
  R0 local operator and release-stage boundary
- [`../implementation/capture-format-v1.md`](../implementation/capture-format-v1.md)
- [`../policies/THREAT_AND_PRIVACY_MODEL.md`](../policies/THREAT_AND_PRIVACY_MODEL.md),
  TM-07, TM-09, and TM-19

No external implementation, provider data, model, coefficient, scientific method,
or new licensing decision is used by this ADR.
