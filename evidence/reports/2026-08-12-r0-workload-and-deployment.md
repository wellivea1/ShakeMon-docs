# R0 workload and deployment envelope

- Date: 2026-08-12
- Release stage: `r0_offline_research`
- Deployment profile: `r0_local_single_host`
- Evidence class: synthetic/fault-injection and component-only
- Verdict: pass for deterministic R0 sizing and admission invariants;
  insufficient evidence for provider, throughput, CPU, RSS, retention, and
  operational-capacity claims
- Machine report:
  [`2026-08-12-r0-workload-estimates.json`](2026-08-12-r0-workload-estimates.json)
- Machine-report SHA-256:
  `601238ea553cf971337b6cc22eccd74c4d93daffb780bb5158cd3f84b9d97329`
- Input:
  [`../../workloads/r0-synthetic-workloads-v1.toml`](../../workloads/r0-synthetic-workloads-v1.toml)
- Input canonical-LF SHA-256:
  `15643df9f5bc31aded5435362d1fdd061f06f81f354f83a2ff61d81f569cf917`
- Decision:
  [`../../decisions/0005-r0-workload-and-deployment-envelope.md`](../../decisions/0005-r0-workload-and-deployment-envelope.md)

## Scope and claim limit

This report bounds only mechanics implemented in R0: one single-host Rust
process, one bounded queue, one serial capture consumer, at most one capture
`spawn_blocking` job from that consumer, format-1 envelope/manifest storage, and
finite synthetic fixtures. It does not connect to a provider, parse miniSEED,
process waveforms, run scientific algorithms, provide alerts, or demonstrate
continuous operation.

Every rate below is a registered arithmetic probe. None is an observed or
expected provider rate, supported throughput, station profile, regional
coverage statement, service-level objective, or capacity promise.

## Enforced deployment envelope

| Property | R0 decision |
|---|---:|
| Application topology | one single-host modular monolith |
| Tokio async workers | 2 |
| Capture consumers | 1 serial consumer |
| Concurrent capture blocking jobs from that consumer | at most 1 |
| Provider/scientific/GPU/broker/database/UI workers | 0 |
| Channel capacity | 1 through 4,096 slots |
| Format-1 payload maximum | 16 MiB |
| Queue payload product | at most 256 MiB |
| Committed example | 64 slots x 1 MiB = 64 MiB |
| Retention/capacity automation | none; continuous capture unauthorized |

Both typed configuration and direct `GroundworkPipeline::start` enforce the
slot, payload, and cross-product limits. The prior independent extrema could
describe 4,096 x 16 MiB = 64 GiB of payload slots; that combination now fails
explicitly.

The capture-owned buffer upper-bound calculation is:

```text
(channel capacity + 2) * maximum payload
+ 22-byte envelope prefix
+ max(64 KiB header + 64 KiB header,
      64 KiB header + 64 KiB manifest)
```

The two additional payloads conservatively represent the worker-owned record
and encoded envelope while a queue can refill. This is not a total RSS bound.
It excludes channel nodes, record metadata, response handles, allocator
behavior, runtime state, thread stacks, executable mappings, logs, verification
reads, storage-driver buffering, filesystem cache, and operating-system memory.

Format 1 has these conservative finalized-storage bounds:

```text
chunk <= payload + 22-byte prefix + 64 KiB header
manifest <= 64 KiB
final bytes per record <= payload + 131,094 bytes
final files per record = 2
```

Filesystem allocation units, directory metadata, temporary writes, caches, and
logs are additional.

## Registered synthetic arithmetic

| Scenario | Queue payload bytes | Capture-owned buffer upper bytes | Final storage upper bytes | Final files |
|---|---:|---:|---:|---:|
| exact 191-byte fixture, one record | 12,224 | 143,700 | 131,285 | 2 |
| committed 64-slot/1 MiB configuration maxima, one record | 67,108,864 | 69,337,110 | 1,179,670 | 2 |
| illustrative 1 KiB record/s for one day | 65,536 | 198,678 | 11,414,995,200 | 172,800 |
| illustrative 100 x 4 KiB records/s for one hour | 262,144 | 401,430 | 48,668,400,000 | 720,000 |
| 16 slots x 16 MiB admission boundary | 268,435,456 | 302,120,982 | 16,908,310 | 2 |
| 4,096 slots x 64 KiB admission boundary | 268,435,456 | 268,697,622 | 196,630 | 2 |

The illustrative day/hour rows show that one-record-per-chunk format 1 creates
large byte and file counts even before filesystem overhead. They are evidence
that a continuous capture successor needs measured recordization, chunking,
retention, quota, and capacity-alarm design; they are not evidence that the
serial writer can sustain those inputs.

## Exact local fixture observation

On the Windows x86-64 development host, `eewctl fixture capture --json` wrote
the committed 191-byte synthetic payload outside the repository and verified
byte equality. The finalized chunk was 751 bytes and the manifest was 430 bytes:
two files totaling 1,181 bytes. `eewctl fixture verify --json` then reported one
verified capture and one exact fixture match. The temporary observation directory
was removed after verification.

This is a storage-size observation, not a timing, CPU, RSS, durability, or
throughput benchmark. The filesystem type could not be established without
additional host privilege and is not assumed.

## Determinism and failure evidence

- Two fresh generator outputs had identical SHA-256
  `601238ea553cf971337b6cc22eccd74c4d93daffb780bb5158cd3f84b9d97329`.
- Reusing the committed output path exited 1, left its hash unchanged, and
  reported immutable-output refusal.
- An output path under `internal/workloads/` exited 1 and created no file.
- Unit tests cover the exact 256 MiB admission boundary, rejection immediately
  above it, checked-arithmetic overflow, stable ASCII scenario identifiers,
  format-overhead arithmetic, typed configuration rejection, direct pipeline
  rejection, and the fixed runtime worker count.
- Existing capture, corruption, incomplete-write, storage-failure, channel,
  and graceful-shutdown tests remain applicable.

## Deferred canonical profiles

The canonical future regional baseline (1,000 stations, up to three components,
mixed 50/100/200 sample/s, realistic miniSEED recordization/compression, at
least three providers) and stress profile (5,000 three-component stations at
100 sample/s equivalent plus reconnects and future event/GPU faults) both remain
`insufficient evidence` for record rate, byte rate, CPU, RSS, disk, and
retention. No region/provider/reference hardware is selected, and no scientific
pipeline exists.

## Platform limits and residual risks

- The two-thread runtime is a conservative R0 concurrency choice, not an
  optimization result or scientific worker pool.
- `spawn_blocking` uses Tokio's runtime blocking pool, but the serial consumer
  starts and awaits no more than one capture job at a time.
- Atomic no-clobber and crash-durability guarantees remain filesystem-specific;
  Windows directory-entry power-loss durability is not asserted.
- R0 has no retention deletion, quota, capacity alarm, disk-pressure recovery,
  24-hour run, throughput benchmark, CPU budget, or total RSS budget.
- Provider recordization, compression, bursts, reconnects, and data rights are
  unknown. Continuous raw capture is not authorized.
- No earthquake detector exists and no warning capability is claimed.

## Commands and gate outcomes

The following evidence commands were run during this milestone:

```text
cargo fmt --all
cargo check --workspace --all-targets --all-features
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo xtask workload --input internal/workloads/r0-synthetic-workloads-v1.toml --output internal/evidence/reports/2026-08-12-r0-workload-estimates.json
cargo run -p eewctl -- --json fixture capture --output <system-temporary-directory>
cargo run -p eewctl -- --json fixture verify --capture-dir <system-temporary-directory>
```

Formatting, check, Clippy, generation, capture, and verification passed. Final
`cargo xtask ci` passed formatting, all-target check, warning-denied Clippy, 55
nextest tests, the compile-fail doctest, warning-denied Rustdoc, dependency
policy, spelling, workflow lint, and TOML validation. The first sandboxed CI run
reached `cargo deny` and failed only because Cargo's advisory lock was read-only;
the intended local-filesystem run passed. `cargo llvm-cov nextest --workspace
--all-features --profile ci --lcov --output-path target/coverage/lcov.info`
passed the same 55 tests and wrote the ignored local LCOV artifact. Coverage is
engineering diagnostics, not scientific evidence.

At exact implementation/evidence commit `175e137`, `git archive` extracted 69
entries with exactly one Markdown file (`README.md`) and no `AGENTS.md`,
`internal/`, or `docs/` path. The first bare extraction passed through
dependency policy but `actionlint` correctly refused to run without Git
repository metadata. After `git init --quiet`, matching a future public
checkout, `cargo xtask ci` passed all 55 tests and remaining gates. Both
temporary rehearsal directories were removed.
