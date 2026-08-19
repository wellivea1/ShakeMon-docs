# ADR-0034: Component windows follow coverage, not record boundaries

- Status: proposed
- Date: 2026-08-18
- Supersedes: nothing. Corrects `ComponentAssembler` as built.
- Owning specification: `planning/08` (detector input), `planning/12` §9.1.
- Evidence: `evidence/reports/2026-08-18-archive-chain-reachability-and-component-assembly-finding.md`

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
