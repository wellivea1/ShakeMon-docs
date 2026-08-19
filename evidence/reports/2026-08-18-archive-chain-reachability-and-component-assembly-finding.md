# Archive chain reachability, and why the chain emits nothing usable

Date: 2026-08-18
Evidence class: 6 — direct observation of retrieved archive payloads through the
production implementation.
Public commit: `ed2ca71` (PR #36). `cargo xtask ci` exit 0, 815 tests.

Lane E step one. **Lane E is not complete.** This report records what now works,
one design error real data found within minutes, and one open defect that blocks
the rest of the lane.

## 1. The acquired corpus could not reach the code it was acquired to test

The production chain — normalization, health, causal filtering, response
correction, resampling, component assembly, canonical orientation, coherence,
detector input — is fed from verified captures. The only entry was
`normalize_verified_seedlink_capture`, which requires a SeedLink frame, a
transport sequence, and a configured live subscription to check the record
against. An archived channel-day object has none of the three.

So the 230,417 records the 2026-08-17 run admitted could be *admitted* and then
went nowhere. Every claim about the DSP path rested on synthetic fixtures, and
the representative-real-record requirement was unmet not because nobody had run
the data but because there was no way to.

`crates/eew-core/src/archive_ingest.rs` closes this without a second trust path.
An archive record becomes a capture in the same immutable ledger, through the
same `CaptureWriter`, with the same payload hashing, manifest, and no-clobber
rules; it then meets `normalize_admitted_waveform`, which is the same boundary
the SeedLink path reaches once it has stripped its transport framing. Nothing
downstream changed.

What differs is what a record *claims*, and the types carry it:

- evidence class fixed to `HistoricalScientificReplay`, not a caller parameter,
  because an archive record supports no latency claim and a batch run over 2017
  data must not be able to assert one;
- arrival is the record's own end instant — the earliest moment a complete
  record could exist. Provenance, not receipt. A test holds it in the past so a
  later change cannot substitute a wall clock;
- monotonic reading zero, because no process was running when the record was
  recorded and a synthesized reading would measure nothing.

Re-ingest is idempotent. The ledger's `DuplicateRecord` verdict compares the
payload hash *and* the identity before it is issued, so reusing it is safe;
`IdentityConflict` — same identity, different payload — stays fatal.

## 2. Real data found a design error in the new module immediately

`ComponentGroupKey` includes the waveform endpoint. The first design made the
endpoint the object key, which reads sensibly: the object is where the bytes
came from, and it is exactly what the acquisition manifest authorized.

A station's three components live in **three different objects**. Every
component therefore landed in its own group, and three-component assembly could
never complete. The first real run emitted 1,199 frames of which every single
one reported `IncompleteComponentCount { observed: 1, required: 3 }`.

Fixed: the endpoint is the archive endpoint, shared by every object it served.
The object key is provenance, reached through the session, which names the
acquisition receipt. A test now asserts the three components of one station
share a groupable identity while remaining distinguishable by source.

Worth noting how cheap this was to find and how invisible it was otherwise. The
module's own unit tests passed. It took one run against three real objects.

## 3. What now works on real records

| Check | Result |
| --- | --- |
| Records normalized against real StationXML | **200 / 200** |
| StationXML admitted | 15,126,315 bytes, real epoch resolution |
| Three-component records driven through the whole pipeline | **1,200** per station |
| Stations | `CI.GSC` (strong motion, HN) and `CI.PASC.00` (broadband, HH) |
| Pipeline errors | **0** |
| Hard failures / poisoning | **0** / none |

Two different instrument classes, two different response paths, no errors.

## 4. The finding: the chain emits nothing a detector could use

**Every emitted frame is unavailable.**

```text
detector frames emitted: 1199
  available:   0
  unavailable: 1199
  unavailable because:  1101  IncompleteComponentCount { observed: 1, required: 3 }
  unavailable because:    48  IncompleteComponentCount { observed: 2, required: 3 }
```

Availability is `orientation.canonical().is_some()`, and canonical orientation
requires a complete three-component window. None is ever formed. Some windows
reach two components; none reaches three.

### It is not the reorder window

The component assembler's bounded deadline is the obvious suspect, and it is
not the cause. Swept across its entire legal range:

| Reorder window | Frames | Available | 2-component windows |
| --- | --- | --- | --- |
| 250 ms (default) | 1,199 | 0 | 48 |
| 1 s | 1,150 | 0 | 48 |
| 5 s (architectural ceiling) | 1,149 | 0 | 48 |

Above five seconds the assembler refuses the configuration outright:
`reorder window exceeds the five-second configured ceiling`.

The two-component count does not move. A timing bound that mattered would show a
monotonic improvement across a twentyfold range; this shows none.

### Record geometry, measured

Archive records are packed per channel by compression efficiency, not aligned
across components:

| Station | Per-channel record cadence | Samples per record |
| --- | --- | --- |
| `CI.GSC` HN[ZNE] | median **6.86 s**, max 6.92 s | ~686 |
| `CI.PASC.00` HH[ZNE] | median **2.92–3.10 s**, max 3.55 s | ~300 |

The three channels share only their first record start; thereafter their
boundaries drift by seconds. The first three records of `CI.GSC` start at the
same instant and carry 452, 184 and 438 samples respectively, so they end at
three different times while overlapping for 1.84 s.

PASC's cadence fits inside the five-second ceiling with room to spare and still
yields zero complete windows, which is the second reason the deadline is not the
explanation.

### Root cause, established in PR #37

`WindowKey` is `(start_utc, end_exclusive_utc, group)`. Two records share a
window only when **both** boundaries are exactly equal, and the key is the sole
determinant of grouping — the reorder window decides when a window closes, never
which records are in it. That is the whole explanation for the deadline sweep
above: waiting longer cannot make two boundary pairs equal.

Counting exact `(start, end)` pairs across the same 1,200 records:

| Records sharing a pair | Distinct pairs |
| --- | --- |
| 1 | 1,104 |
| 2 | 48 |
| **3** | **0** |

That distribution is the pipeline's output, one for one.
`real_packetization_defeats_exact_boundary_windows` pins the mechanism, and its
control makes the claim specific: identical packetization assembles into one
window immediately, so the end boundary is the only variable.

ADR-0034 proposes the fix.

### What was established before the root cause was found

Established: the group key is identical across the three channels of a station
(provider, endpoint, network, station, location, channel family, metadata
snapshot hash, metadata provider and endpoint all match), the records are
continuous and mutually overlapping in sample time, and grouping does occur —
48 windows reach two components, which could not happen if grouping were broken.

Not established: why a third component never joins. The remaining explanation
lies in the assembler's window formation and emission logic — it emits
approximately one window per ingested record, which is the shape of a component
set being closed on arrival rather than on coverage.

**This is deliberately left as an open investigation rather than a guess.** The
next step is to read `components.rs` window formation against this record
geometry, not to adjust a constant until a number improves.

## 5. What this blocks

Campaign §24 requires per-stream verdicts from an independent differential
comparison of decoded counts, timestamps, epochs, units, response processing,
passband, resampling, group delay, orientation, ground-motion measures,
continuity, and detector-ready frames.

Nine of those twelve dimensions are measured **on the detector-ready frame or on
the canonical orientation product**, and neither exists on real data today.
Comparing them against ObsPy or SciPy is not possible: there is no output to
compare. Issuing per-stream verdicts now would mean recording
`insufficient_evidence` twelve times over, which is true but is a description of
this defect rather than a review.

So the ordering is forced: fix component assembly on real record geometry, then
run the differential comparison, then issue verdicts.

## 6. Reference harness feasibility, checked

`uv` resolves both independent references offline-installable into a separate
research environment, per the review plan §4:

- SciPy 1.18.0 — one package on top of the existing NumPy;
- ObsPy 1.5.0 — twelve packages including matplotlib, sqlalchemy, and requests.

Neither is installed yet, because there is nothing for them to compare against.
When they are, the environment must be separate from `research/eew-reference`
(which is deliberately NumPy-only) and must be offline: ObsPy pulls `requests`
and can fetch from FDSN services, and a reference harness that reached the
network would be comparing against something nobody recorded.

## 7. Lane E status

| Section | State |
| --- | --- |
| §22 quiet smoke corpus | acquired, admitted, and now **reachable by the chain** |
| §23 Ridgecrest block | **not started** — needs live acquisition under the ADR-0031 budget, newly unblocked by issue #19 |
| §24 independent DSP comparison | **blocked** by the component-assembly finding above |
| §25 direct station ground-motion observations | **not started** |

Software complete: **false**. Operationally qualified: **false**.
Warning capability: **absent**.
