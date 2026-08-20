# Benchmark report — causal archive availability and final flush

## Identity

- Date: 2026-08-20
- Gate IDs: ADR-0040; EXP-0004; EXP-0002; DSP Gate A; C0; SC-RA-07;
  SC-CR-04; SC-WN-01; SC-WN-02; SC-RS-01; SC-RS-09
- Registration provenance: internal commit
  `96dd69a6c170337f375be8d4c7492f946f167617`, before implementation and
  private successor execution
- Code/build provenance: implementation commit
  `a6ca449f30fcde636e640973aa93d9c4ab3b8ebd`; exact validated public head
  `6aece2df7fb7d18bfc162f05f785b5862ae98483` on branch
  `c0-coverage-windows-wip`
- Candidate lineage: `eew-core/causal-archive-detector-input-replay/1`
- Result schemas: `eew.causal-archive-detector-input-replay.summary/1` and
  private wrapper `eew.gate-a-causal-archive-spike/3`
- Evidence class: class 4 historical scientific replay without a latency claim,
  class 5 registered synthetic/fault injection, and class 6 component tests and
  analytical reasoning
- Corpus/split: unchanged EXP-0002 acquisition receipt, exact first 400
  admitted record ordinals per component for `CI.GSC..HN[ZNE]` and
  `CI.PASC.00.HH[ZNE]`

## Workload and hardware

- Platform: local x64 Windows `10.0.26200`, 12 logical processors, CPU only;
  RAM quantity was not collected
- Toolchain: Rust/Cargo 1.97.0
- Input rate/target: six 100 Hz channels, causal 50 Hz output
- Component deadline: unchanged 250,000,000 ns
- Runner defaults/hard ceilings: 10,000/100,000 records, one hour/seven days
  availability span, and 100,000/200,000 output frames
- Private result ceiling: 16 MiB, absolute no-clobber output outside every Git
  worktree
- Clock boundary: decoded complete-record end-exclusive UTC mapped to its exact
  non-negative offset from the earliest complete-record end in a fresh
  monotonic domain

Complete-record end is a conservative event-time availability boundary. It is
not provider emission time, network receipt, queue delay, captured latency,
modeled latency, or warning time.

## Registered commands

```text
cargo test -p eew-core archive_replay --no-fail-fast
cargo xtask ci

EEW_GATE_A_RESULT_PATH=<private-absolute-output> cargo run -p eew-core \
  --example gate_a_spike -- \
  <private-corpus-root> <GSC-pattern> <GSC-StationXML>

EEW_GATE_A_RESULT_PATH=<private-absolute-output> cargo run -p eew-core \
  --example gate_a_spike -- \
  <private-corpus-root> <PASC-pattern> <PASC-StationXML>

# The same wrapper was run with both station pairs in each argument order.
```

The private executions made no network request. The paired machine report
retains only value-free counts, bounds, identities, and hashes. It contains no
provider sample array, StationXML payload, reconstructive derivative, or local
private path.

## Execution contract

The runner validates the archive evidence class, exact end-exclusive arrival,
and absence of a historical monotonic receipt before execution. It rejects
duplicate capture IDs and duplicate immutable record identities. It sorts by:

1. complete-record availability UTC;
2. provider, endpoint, and session;
3. canonical and original source;
4. archive record sequence; and
5. capture ID as a defensive final tie-breaker.

Duplicate record identity rejection makes the final capture-ID tie unreachable
for semantically repeated input. A fresh product-owned detector-input pipeline
receives no record before the scheduled clock. After the last delivery,
`finish` runs exactly once at the same clock instant and emits all remaining
incomplete-tail evidence. Planning and hashing may inspect the bounded plan,
but later records are never visible to the pipeline early.

## Primary results

All four registered version-3 executions completed. A statistical interval is
not applicable to exact deterministic counts and hashes.

| Slice | Records | Availability span (ns) | Pre-flush | Flush | Frames | Available | Unavailable | Hard | Poison |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| GSC isolated | 1,200 | 2,740,000,093,000 | 2,741 | 1 | 2,742 | 0 | 2,742 | 0 | no |
| PASC isolated | 1,200 | 1,216,170,094,000 | 1,214 | 3 | 1,217 | 22 | 1,195 | 0 | no |
| Combined, GSC first | 2,400 | 2,741,350,093,000 | 3,958 | 1 | 3,959 | 22 | 3,937 | 0 | no |
| Combined, PASC first | 2,400 | 2,741,350,093,000 | 3,958 | 1 | 3,959 | 22 | 3,937 | 0 | no |

GSC accepted 1,179 records and classified 21 as late. Its 2,742 unavailable
frames comprise 1,867 one-component and 875 two-component windows. PASC
accepted 1,010 records and classified 190 as late. Its 1,195 unavailable frames
comprise 948 one-component, 234 two-component, and 13 typed
`record_span_off_input_grid` cases. Neither station reported overload, hard
failure, poison, or a pending window after finalization.

PASC's 22 available frames comprise 15 eligible and seven degraded frames. GSC
had no available frame. These counts describe this exact archive packetization
at this event-time deadline only. They are not estimates of live availability,
completion probability, reliability, or warning performance.

## Determinism and isolation

The two combined argument orders have the same:

- schedule hash
  `7c9ef021e17eed2c6ecc8e9c592eb1a2608ef476e00130dbda8fc53ddbd9ecf5`;
- global output hash
  `af7227f8125406d78ed9bfa0b8edd62f49e1727c02d6b24e80761d802e71ad67`;
- pipeline statistics and station counts; and
- GSC and PASC station-local scientific hashes.

GSC's station-local scientific hash is
`a2da5634ec10ac51312e04d2d3327b040a5e291ad0d2416734c385668f96d902`
in both isolated and combined execution. PASC's is
`ac7770ac41163e3ec6695b851114ca4fd8d97757d4d3b8bf1a1864209f1a8eef`
in both. This proves the registered argument-order and unrelated-station
isolation cases for the value-free detector-input representation; it is not a
claim that different stations share a physical sample grid.

The four private wrapper SHA-256 values are:

| Slice | Wrapper bytes | SHA-256 |
|---|---:|---|
| GSC isolated | 696,135 | `f880243980918a87f45180bee031f26e76354477add41d32b331669e590d9f18` |
| PASC isolated | 706,530 | `292239541f2abc3149c2a096c3fcb5e5963915f36b1138afdda5fec8d10e17d4` |
| Combined, GSC first | 1,398,306 | `ef09e24e58fcfbd118745af963f33120c8c5296c436b04a88f749a554ed503b8` |
| Combined, PASC first | 1,398,306 | `8771a761e00fae9d4103b2517a4aa1d167dabdbcc9ff0355b049c8854c2ad34f` |

Earlier version-2 wrapper outputs are retained outside Git and marked
`metric_incomplete_not_promoted`. They lacked the station-local scientific
digest needed to establish isolated/combined equality and do not substitute
for these results.

## Recordization observation

Observed complete-record durations are multi-second:

| Channel | Minimum (s) | Median (s) | Maximum (s) |
|---|---:|---:|---:|
| GSC HNZ | 4.52 | 6.86 | 6.91 |
| GSC HNN | 1.84 | 6.86 | 6.92 |
| GSC HNE | 4.38 | 6.86 | 6.91 |
| PASC HHZ | 2.14 | 3.10 | 3.55 |
| PASC HHN | 0.49 | 2.99 | 3.49 |
| PASC HHE | 2.14 | 2.92 | 3.51 |

This explains why a complete-record-only archive seam and a 250 ms
three-component deadline produce many late or incomplete windows. It does not
by itself authorize a longer deadline, stream exclusion, partial-record
interface, or live-latency claim.

## EXP-0002 exposure disposition

EXP-0002 froze a minimum of 30,000 matched valid 50 Hz samples per station
before natural-record comparison. Even if every sample in every available
one-second frame survived validity and edge exclusions, this run supplies an
upper bound of:

- GSC: 0 × 50 = 0 samples;
- PASC: 22 × 50 = 1,100 samples.

Both upper bounds are below 30,000 before the registered 60-second-plus-taper
edge guard is applied. An ObsPy execution cannot turn this exposure into a
valid comparison. No ObsPy/evalresp output or natural-waveform disagreement was
therefore inspected. EXP-0002 attempt 2, DSP Gate A, and C0 are **insufficient
evidence**.

## Registered failures and counterexamples

- Non-historical evidence, end-mismatched arrival, and a nonzero historical
  monotonic receipt fail before execution.
- Duplicate capture IDs and duplicate record identities fail before sorting.
- Forward, reverse, fixed shuffled, and equal-availability plans produce the
  same canonical schedule under their registered equivalent inputs.
- A 240 ms separation reaches completion before expiry; exact 250 ms observes
  the existing `deadline <= now` expiry boundary.
- Incomplete EOF state emits once during the final flush without a clock
  advance or quiet-exposure fiction.
- Empty input, invalid/hard count limits, one-hour/seven-day span bounds, and
  output-frame caps are typed. The valid UTC domain prevents a raw signed-time
  overflow; the bounded span rejection is tested.
- Output paths must be absolute, outside Git, no-clobber, bounded to 16 MiB, and
  atomically promoted. No partial result is promoted after a hard execution or
  serialization failure.

## Latency decomposition and calibration

No transport, receipt, queue, compute-latency distribution, arrival-to-output,
warning-time, throughput, or SLO measurement was made. The exact virtual-clock
offset is scheduling provenance, not elapsed processing time. Existing filter
and resampler signal delays remain distinct from recordization and transport.

The runner emits no probability, detector decision, pick, event hypothesis, or
calibration curve. Exact hashes and counts need no confidence interval. Sparse
availability prevents a Gate A pass/fail comparison and must not be interpreted
as a zero false-alert or zero detection rate.

## Comparison with baselines

EXP-0002 attempt 1 remains invalid because it exposed complete records at
record start, sorted on that start, and omitted finalization. Its counts are
defect evidence only. The version-2 phase-preserving resampler remains promoted
for its own bounded scope, but its explicitly noncausal five-second reachability
diagnostic cannot replace the registered 250 ms causal result.

ADR-0040 fixes the execution semantics without changing the waveform,
correction, resampling, orientation, coherence, deadline, or corpus. It passes
the registered archive-boundary invariants while revealing insufficient
three-component exposure for the next scientific comparison.

## Resource and repository gates

Exact public head `6aece2df7fb7d18bfc162f05f785b5862ae98483`
passes `cargo xtask ci` with 882/882 nextest tests, zero skipped, one
compile-fail doctest, Rustdoc, the 22-case official-libmseed comparison, both
dependency-policy graphs, 23,417 deterministic fuzz-smoke executions over 95
files, formatting, warning-denied Clippy, spelling, Actions lint, and TOML
formatting.

GitHub run `32376997570` was triggered for the exact head after publication.
All 12 declared jobs contain zero steps and were rejected before execution
because GitHub reported recent failed account payments or an Actions spending
limit. This is infrastructure state, not hosted test evidence and not a code
failure. PR #40 remains draft and unmerged.

## License, provenance, and security

No dependency, provider request, credential, signing, privacy, network,
provider-terms, model, coefficient, patent/FTO, or redistribution boundary
changed. Public code remains `GPL-3.0-only`. The unchanged SCEDC rights lineage
and dataset/network DOIs remain recorded in EXP-0004. Raw waveform and
StationXML bytes, sample arrays, and private output paths remain outside both
repositories. No patent or legal-clearance claim is made.

## Verdict and next bounded action

- ADR-0040 causal archive execution: **pass for the registered class-4/5/6
  boundary**.
- EXP-0004: **complete; promote the bounded runner contract**.
- EXP-0002 attempt 2: **insufficient evidence**.
- DSP Gate A and C0: **insufficient evidence**.
- Natural-waveform accuracy, live latency, warning time, reliability, and
  operational qualification: **not evaluated**.

The result contradicts the planning assumption that complete multi-second
archive records can supply enough three-component exposure under a 250 ms
deadline. The next bounded action is to pre-register a successor ADR and
experiment that compare causal recordization/reorder choices—such as
per-channel watermarks, explicit supported-stream treatment, or legally
permitted partial-record/transport capture—while retaining all late and
unavailable exposure. Do not weaken the deadline after observing this result.
