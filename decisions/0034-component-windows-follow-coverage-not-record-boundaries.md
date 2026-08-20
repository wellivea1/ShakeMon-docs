# ADR-0034: Component windows follow coverage, not record boundaries

- Status: accepted
- Date: 2026-08-18
- Supersedes: nothing. Corrects `ComponentAssembler` as built.
- Owning specification: `planning/08` (detector input), `planning/12` §9.1.
- Evidence: `evidence/reports/2026-08-18-archive-chain-reachability-and-component-assembly-finding.md`
- Superseded in part: ADR-0036 replaces the claim that current inputs already
  declare one unique instrument phase and tightens internal-boundary/reset and
  deterministic overlap semantics.

## Context

`ComponentAssembler` groups records into windows keyed by

```rust
struct WindowKey {
    start_utc: UtcTimestamp,
    end_exclusive_utc: UtcTimestamp,
    group: ComponentGroupKey,
}
```

Two records share a window only when **both** boundaries are exactly equal. The
key is the sole determinant of grouping: the reorder window decides *when* a
window closes, never *which* records are in it.

That works for every synthetic fixture in the suite, because the fixture
generator packetizes all three components identically — same start, same sample
count, same end. It does not work on real data.

Real records are packed per channel by compression efficiency. A Steim2 record
is emitted when its 512 bytes are full, and how many samples fit depends on the
signal on that channel. The three components of one station therefore carry
different sample counts and drift apart within seconds.

Measured on `CI.GSC..HN[ZNE]`, 2017-010, 1,200 records:

| Records sharing an exact `(start, end)` pair | Distinct pairs |
| --- | --- |
| 1 record | 1,104 |
| 2 records | 48 |
| **3 records** | **0** |

The pipeline output matches that distribution exactly: 1,104 one-component
windows, 48 two-component windows, zero complete windows, zero available frames.
The first three records of the day all start at the same instant and carry 452,
184 and 438 samples, so they end at three different times and land in three
different windows despite overlapping for 1.84 s.

Sweeping the reorder window from its 250 ms default through 1 s to the 5 s
architectural ceiling does not move the two-component count by one. It cannot:
waiting longer never makes two boundary pairs equal.

**This is not an archive-only problem.** Nothing about a live SeedLink feed
guarantees synchronized packetization either — the same compression behaviour
applies, and a data logger emits each channel's record when that channel's
record fills. The defect has been invisible because every test fixture
synchronizes packetization by construction.

## Decision

A component window is defined by a **time interval and the coverage of that
interval**, not by record boundaries.

A record contributes to a window when its sample interval covers the window,
whatever the record's own boundaries are. Three components assemble when all
three cover the same interval, which is the physical condition the rest of the
chain actually requires: canonical orientation rotates three simultaneous
samples, and simultaneity is a property of sample times, not of packet framing.

## The bounded implementation decisions

Settled before implementation, and deliberately not chosen to improve any count.

| # | Decision | Value | Why |
| --- | --- | --- | --- |
| 1 | Window grid | fixed, UTC-aligned | replay must not depend on record order, and equivalent legal packetizations must produce equivalent windows |
| 2 | Window duration | **1.000 s** | divides evenly at every legal rate; a natural detector cadence; short enough that it does not dominate latency, long enough that per-window overhead is small |
| 3 | Grid anchor | the **instrument's own sample phase**, not UTC midnight — see the correction below | measured: real samples do not land on a UTC-aligned grid, and forcing them there would require resampling before the validated resampling stage |
| 4 | Legal sample rates | integer hertz that divide the window into a whole number of samples | a rate that does not divide the window has no exact sample grid, and the existing resampling config is already integer-hertz |
| 5 | Sample identity | sample `j` of window `n` starts at exactly `phase + n × 10⁹ + j × 10⁹ / rate` ns, computed in integers | float sample times would make grid identity approximate, and two packetizations would land on different grids by rounding |
| 6 | Record slicing | a slice is `(record, first_sample_index, count)` | the record stays immutable evidence; a slice is a semantic reference into it and never a rewritten record |
| 7 | Partial coverage | a component that does not supply **every** sample of a window does not cover it | a frame assembled from a partly covered component would silently mix an interval with a shorter one |
| 8 | Late coverage | unchanged: `finalized_through` per group, arriving records classified `Late` | the existing rule is correct and is not what this ADR changes |
| 9 | Overlap ownership | the first record to supply a sample index owns it; a later record supplying the same index is retained as an overlap observation and does not replace it | replacing would make output depend on arrival order |
| 10 | Continuity and reset | a reset inside a window marks the window; a record boundary that is continuous does not | the two are different facts and the current code cannot distinguish them because it never looks inside a record |
| 11 | Bounds | windows per record and retained windows both capped by configuration | a record fanning out across a grid must not be able to allocate without limit |
| 12 | Deadline and latency | unchanged meaning: how long to wait for late records before finalizing | it was never the cause and must not be adjusted in response to this finding |

## Correction: the grid is anchored to the instrument, not to UTC

The first draft of decision 3 anchored windows to UTC midnight, following the
handover's stated preference. That was written before it was checked against
real records, and it is wrong.

Sub-second start offsets across 1,200 real `CI.GSC..HN[ZNE]` records:

| Offset past the UTC second | Records |
| --- | --- |
| 8,300,000 ns | 3 |
| 8,391,000 ns | 22 |
| **8,393,000 ns** | **1,119** |
| 8,394,000 ns | 56 |

The sample period at 100 Hz is 10,000,000 ns. **Not one of those offsets is a
multiple of it.** A UTC-anchored grid would reject every real record in the
corpus, because a digitizer free-runs at an arbitrary phase relative to UTC and
has no reason to start a second on a sample.

The ±1 µs spread is not phase drift. It is the miniSEED 100-microsecond start-
time quantization, the same representation limit that produced the 2026-08-17
continuity defect.

What makes a grid possible at all is that the three components share the phase,
because one digitizer clock samples all three:

| Channel | Modal phase | Records |
| --- | --- | --- |
| `CI.GSC..HNE` | 8,393,000 ns | 373 |
| `CI.GSC..HNN` | 8,393,000 ns | 378 |
| `CI.GSC..HNZ` | 8,393,000 ns | 368 |

So the grid is anchored to the instrument's sample phase. The four properties
the handover asks a fixed grid to provide all hold at the scope where sample
alignment is physically meaningful — one instrument:

- replay stays independent of record order;
- equivalent legal packetizations produce equivalent windows;
- runs remain comparable for the same instrument, because the phase is declared
  and carried with the grid identity rather than inferred per run;
- downstream products get a stable time identity.

Cross-*station* sample alignment is not available at this stage and must not be
manufactured here. Two digitizers have independent clocks, so putting their
samples on one grid requires resampling — which is the existing validated
resampling stage's job, and which the handover explicitly warns against doing
before it.

## Consequences

This is a real design change to a 2,338-line module with extensive tests, and it
must be done deliberately rather than by adjusting the key in place.

Open questions the implementation must answer, none of which should be settled
by whichever choice makes a number improve:

1. **Where does the window grid come from?** A fixed grid aligned to the UTC
   epoch is deterministic and makes windows comparable across stations and runs;
   a grid derived from the data is adaptive but replay-order dependent. The
   determinism requirement of `planning/14` §2.7 and the golden-frame contract
   both point at a fixed grid.
2. **Records must be sliced.** A record covering three windows contributes
   samples to each, so the assembler stops passing whole records through and
   starts passing sample ranges. That changes what downstream stages receive and
   is the largest part of the work.
3. **Partial coverage.** A window covered by two components and half of a third
   is not a three-component window. It must remain unavailable with a reason,
   and the existing `IncompleteComponentCount` reporting already expresses that.
4. **The reorder window keeps its present meaning** — how long to wait for late
   records before finalizing an interval — and its five-second ceiling is
   unaffected. It was never the cause and must not be adjusted in response to
   this finding.
5. **Continuity and reset interact.** A gap inside a window is not the same as a
   record boundary inside a window, and the current code cannot distinguish them
   because it never sees inside a record.

## What is not decided here

The sample-slicing contract, the grid interval, and the migration of the
existing tests. Those belong to the implementation, which is the next Lane E
work item.

## Status of the surrounding work

Until this lands, `DetectorInputPipeline` emits zero available frames on real
records. Campaign §24's differential comparison is blocked behind it: nine of
its twelve dimensions are measured on the detector-ready frame or the canonical
orientation product, and neither exists on real data.
