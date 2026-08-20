# Benchmark report - component-window resource invariants

## Identity

- Date: 2026-08-20
- Gate IDs: ADR-0034 decision 11; SC-RA-05; SC-WN-01; SC-RS-01
- Code commit/build provenance:
  `beb5ae110219ce4be267309183dfcff1e68db1b1` on public-code branch
  `c0-coverage-windows-wip`
- Candidate lineage: `eew-core/component-assembler/1` after the ADR-0034
  coverage-window migration
- Model/preprocessing/calibration versions: no model, calibration, coefficient,
  or waveform transform changed
- Configuration/schema identity: `ComponentAssemblyConfig` now carries
  `max_pending_windows` and `max_windows_per_record`; existing
  `eew.component-assembly.statistics/1` counters remain value-free
- Corpus and split version: project-authored registered synthetic/fault cases;
  no train/test split
- Evidence class: class 5 registered synthetic/fault-injection and class 6
  component tests
- Reference-data version: no provider-derived or natural-event reference data

## Workload and hardware

- Region/provider/station inventory: synthetic `XF` stations only
- Channel/sample-rate profile: 100 Hz integer miniSEED fixtures; one-, two-,
  and three-window record fan-out
- CPU/GPU/RAM/OS: local x64 Windows CPU path; no GPU
- Toolchain: Rust 1.97.0 MSVC
- Queue/batch/reorder settings: production defaults are 4,096 pending records,
  4,096 pending windows, 64 windows per record, 1,024 groups, 3,072 streams,
  8,192 recent record IDs, and a 250 ms reorder wait
- Clock synchronization and uncertainty: injected monotonic test clocks; no
  wall-clock or latency claim

## Registered commands

```text
cargo test -p eew-core components::
cargo xtask ci
```

The first sandboxed full-gate attempt reached `cargo deny check` and stopped
because the sandbox made the user Cargo advisory lock read-only. The registered
command was rerun without that filesystem restriction and exited 0. No network
or dependency change was made.

## Primary results

| Metric | Threshold | Estimate | 95% interval | Sample/exposure | Verdict |
|---|---:|---:|---:|---:|---|
| Focused component tests | all | 29/29 | not applicable | 29 class-5/6 cases | pass |
| Full nextest suite | all | 847/847, 0 skipped | not applicable | complete workspace suite | pass |
| Record fan-out above configured maximum | zero retained mutation | 0 pending records; 0 pending windows | not applicable | 1 registered fault | pass |
| Pending-window overflow | zero retained mutation | 0 pending records; 0 pending windows | not applicable | 1 registered fault | pass |
| Later target window already full | earlier target remains absent | 1 pre-existing window retained; no new window | not applicable | 1 registered fault | pass |
| Multi-window record released by first window | record remains counted until last reference | 1 pending record after first of 2 windows flushed | not applicable | 1 registered fault | pass |

These are deterministic engineering invariants. Confidence intervals do not
apply, and finite tests do not establish an event-frequency or reliability
rate.

The complete gate also passed formatting, all-target/all-feature checks,
warning-denied Clippy, fuzz-crate checks, doctests, Rust documentation, the
22-case official-libmseed differential verifier, both dependency-policy graphs,
23,417 deterministic fuzz-smoke executions over 95 files, spelling, Actions
lint, and TOML formatting.

## Registered slices

| Slice | Required behavior | Result |
|---|---|---|
| One record covers more windows than configured | typed overload; no pending mutation | pass |
| One record would exceed total retained windows | typed overload; no pending mutation | pass |
| First target is new and later target is full | reject the entire fan-out before insertion | pass |
| One record is retained by windows with different deadlines | unique-record count persists until final reference | pass |
| Reset while a multi-window record remains | refuse reset with exact pending-record count | pass |
| Existing component suite | no regression | pass |

## Latency decomposition

Not measured. The configured reorder wait remains separate from processing
time. This report does not establish DP-6, DP-7, end-to-end latency, warning
time, throughput, or live deadline completion.

## Calibration and sharpness

Not applicable. No probabilistic output or scientific threshold changed.

## Failures and counterexamples

- Before this commit, a long admitted record had no configured fan-out bound
  and could create arbitrarily many one-second windows within input-size limits.
- Before this commit, the assembler checked each target window while mutating;
  a full later window could leave earlier windows partially modified.
- Before this commit, flushing any window removed a record from the unique
  pending set and subtracted every window-local reference from a global count.
  A record retained by a later-deadline window could therefore become uncounted.
- The correction does not yet solve within-window timing-grid residuals or
  metadata-epoch/session/rate transitions. Those remain C0 blockers and are the
  next bounded implementation package.

## Comparison with baselines and prior candidate

The direct baseline is parent commit
`6e7c9f873bda438d0484f1c66ea806556b4eeea1`. The comparison is code-path and
registered-fault based: the parent lacks the two configuration bounds,
transactional target preflight, and per-record pending-window reference counts.
No paired performance, resource, accuracy, or latency comparison was run, so no
improvement claim is made outside the named invariants.

## Reference limitations

- Class-5/6 evidence cannot close natural-data, prospective, R, S, or C gates.
- No peak allocation, RSS, CPU, sustained throughput, or long-run stability was
  measured; memory is structurally bounded by validated counts only.
- `ComponentAssemblyConfig::new` is an API change on the unreleased draft branch.
- Existing downstream basis-transition and grid-phase defects remain open.

## Resource regressions

No quantitative resource benchmark was run. The change adds two bounded maps/set
walks during admission and one `usize` reference count per unique pending record.
The registered tests prove bounded retained cardinality and atomic rejection,
not lower memory or CPU use.

## License/provenance/security changes

- No dependency, license, provider-terms, redistribution, patent/FTO, privacy,
  credential, network, model, coefficient, or raw-data boundary changed.
- The CLI exposes the two new limits with finite defaults.
- No provider-derived data or sample values enter this report.

## Verdict and next bounded action

**Pass for the registered ADR-0034 decision-11 engineering invariants.** Record
fan-out and total retained-window state are explicitly configured, overload is
typed, multi-window admission is preflighted before mutation, and unique pending
records remain counted until their final retained window releases them.

This does not close C0. Next, make window timing deterministic across the
observed microsecond representation residuals and surface every within-window
metadata epoch, response basis, sample-rate, and transport-session transition
before any downstream sample materialization or response correction.
