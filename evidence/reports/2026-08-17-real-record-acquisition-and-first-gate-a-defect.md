# Real-record acquisition and the first DSP Gate A defect

Date: 2026-08-17
Evidence class: 6 — direct observation of retrieved archive payloads and
locally validated implementation
Authorization: ADR-0031 standing authorization for the smoke corpus.

Purpose: record the campaign step from bounded metadata access to a private
real-record corpus, the first execution of real SCEDC bytes through the
production admission path, and the defect that execution exposed.

## 1. What was implemented

Public code, merged to `main`:

| Commit | Content |
|---|---|
| `c8ff423` | Streaming object acquisition, durable sink, acquisition executor, record inventory |
| `2330f59` | Sub-sample continuity tolerance |

The buffered HTTPS API was correct for listing metadata and wrong for archive
objects; raising `maximum_body_bytes` to fit a channel-day would have buffered
the payload in memory, 720 times over at Gate A scale. `execute_streaming` hands
decoded body bytes to a caller-owned sink while hashing and counting them. Both
APIs now share one body reader, so framing, bounds, and truncation handling
exist once rather than in two copies.

Three properties are worth preserving:

- the sink receives only decoded bytes, never header, chunk-size, CRLF, or
  trailer bytes;
- the sink is never told the transfer finished — the caller decides that from
  the returned result, which makes promoting a truncated transfer structurally
  impossible rather than merely avoided;
- chunked bodies are now read in bounded pieces. The previous reader resized a
  buffer to each declared chunk size, so a declared size forced an allocation of
  its own size.

`ImmutableObjectWriter` extends the existing capture durability contract rather
than introducing a second persistence framework.

## 2. Acquisition results

The complete accepted smoke plan was retrieved: `CI.GSC` and `CI.PASC.00`, two
UTC days, 12 continuous channel-day objects, 2 StationXML objects, 1 annual
catalog.

| Measure | Value |
|---|---|
| Objects requested | 15 |
| Retrieved | 14 |
| Already present and re-verified | 1 |
| Failed / skipped | 0 / 0 |
| Bytes on disk | **138,178,793** |
| Manifest measured total | 138,178,793 — exact match |
| HTTP object requests | 14 |
| Stop conditions | none |

Every identity came from the resolved manifest; none was constructed by hand.
An independent `sha256sum` of the first object matched the digest computed
during streaming. A second acquisition run reported `already_present` with
**zero HTTP requests**, rehashing from disk to the same value, which is the
required verify-rather-than-refetch behaviour.

Payloads live outside the repository and are not redistributable. Nothing raw
entered Git.

## 3. Admission results — a clean positive

Every waveform object was walked record by record through the production
`admit_miniseed` path.

**230,417 records admitted. Zero rejections.**

| Property | Observed |
|---|---|
| Channels | `CI.GSC..HN[ZNE]`, `CI.PASC.00.HH[ZNE]` |
| Sample rate | 100 Hz, uniform |
| Encoding | Steim2, big-endian, miniSEED v2 |
| Samples | 103,534,069 |

This is a real result in the production path's favour. It is also the limit of
what it establishes: record admission and identity, not metadata joins, DSP
correctness, or detector accuracy.

`admit_miniseed` requires a slice holding exactly one record and rejects
trailing bytes, so walking a day file required a new `declared_record_length`
that reads only the header fields carrying the length.

## 4. Finding — exact-equality continuity fails on real records

`compare_sample_times` required exact nanosecond equality to call two records
contiguous. miniSEED 2 stores the start-time fraction in units of 100
microseconds, so consecutive record start times are quantized: a run of exactly
contiguous records still reports alternating sub-microsecond gaps and overlaps.
Each one pushed a `PassbandResetReason`, resetting the causal filter.

| Measure | Value |
|---|---|
| Apparent discontinuities, whole corpus | **50,629** |
| ...on channel-days with exactly complete coverage | **24,182** |
| Mean artifact | 1,443 ns = **0.014% of one 10 ms sample** |
| Implied reset interval | one per **29 s** of continuous recording |
| Day invalidated at 1 s / 2 s / 5 s warmup | 3.4% / 6.8% / 17% |

All six channel-days on 2017-011 report coverage of exactly `1.000000` — zero
missing samples — and still produce 24,182 discontinuities between them.

Genuine outages in the same corpus:

| Channel | Day | Largest real gap |
|---|---|---|
| `CI.GSC..HNZ` | 2017-010 | 1.79 s |
| `CI.GSC..HNE` | 2017-010 | 2.30 s |
| `CI.GSC..HNN` | 2017-010 | 3.05 s |
| `CI.PASC.00.HHN` | 2017-010 | 404.29 s |
| `CI.PASC.00.HHZ` | 2017-010 | 446.06 s |
| `CI.PASC.00.HHE` | 2017-010 | 502.00 s |

Real outages are four to eight orders of magnitude above the artifact scale, so
the two separate cleanly.

**Fix:** records are contiguous when their timing differs by at most half a
sample interval — the point at which samples would land on a different position
of the sample grid. The tolerance follows the sample rate rather than being a
fixed constant.

**Why the synthetic suite could not find it.** Every synthetic gap and overlap
was at least one whole sample. The failure exists only in the sub-sample regime
that real quantized timestamps occupy. All 504 pre-existing tests still pass
after the fix, which is itself the evidence that the tolerance does not weaken
any property already established — it reclassifies only deltas no existing test
asserted on.

This is the first defect found by the representative-real-record requirement,
and it is the reason that requirement exists.

## 5. Second observation — station record geometry differs sharply

`PASC` produces roughly twice the records of `GSC` for the same 8,640,000
samples per channel-day: ~25,000 records of ~336 samples against ~12,700 of
~685. Record length is a station/datalogger property, not a corpus constant.

The consequence is that per-record overheads — continuity evaluation, component
assembly bookkeeping, health observation — scale with the station's packetization
rather than with its data volume. Any latency budget derived from one station
will misestimate another by about a factor of two.

## 6. Metadata admission — two further defects, one of them blocking

Running the acquired StationXML through the production path found two more
problems, in sequence.

**Defect 2 — the admitted schema version was too narrow.** `validate_root`
required `schemaVersion` to be exactly `1.2`. Every SCEDC
`FDSNstationXML/CI` document declares **`1.1`**. 1.2 is the current FDSN
schema; 1.1 is what operators publish. Admitting only 1.2 rejected the
metadata for every station in the corpus, so the entire metadata path was
untested against real data because it failed at the first check. Both versions
are now admitted and the snapshot records the version observed rather than a
constant. Fixed at `24c7fc9`.

**Blocker — the pinned decoder cannot read real SCEDC StationXML.** With the
version check passed, admission fails inside the reviewed decoder:

```text
reviewed StationXML decoder rejected the preflighted snapshot:
XML parsing error: duplicate field `Type`
```

FDSN StationXML defines `Channel/Type` with `maxOccurs="unbounded"`, and SCEDC
uses it — `<Type>CONTINUOUS</Type><Type>HEALTH</Type>`. `CI_GSC.xml` contains
**1,743 `Type` elements across 580 channels**, so this is the norm rather than
an edge case. The pinned `stationxml-rs` `=0.2.4` models `Type` as a single
field, and 0.2.4 is the latest published version.

This was not worked around. Pre-processing the document would mutate the bytes
the snapshot hashes, defeating the provenance the admission path exists to
establish.

**Classification: a difficult bug, not an external blocker.** An earlier
revision of this report called it externally blocked and asked the maintainer
for a dependency decision. That was wrong. The campaign rules list genuine
external blockers as credentials, provider prohibitions, hardware, legal
decisions, unavailable labels, and account limits, and state that a difficult
bug is not a valid stopping reason. Dependency evaluation is ordinary in-scope
work. No maintainer input is required.

**The correct next action** is to remove the dependency on `stationxml-rs` for
decoding. The project already preflights the whole document with `quick-xml`, a
pinned dependency, and retains only a narrow field set: channel epochs, response
stages, units, sensitivity, orientation, sample rate, and epoch bounds. A
bounded in-tree reader over `quick-xml` covers that set without adding a
framework for a narrow function, which is what the dependency guidance asks
for.

**Root cause located — it is one field.** `stationxml-rs-0.2.4`
`src/fdsn/types.rs:186`:

```rust
#[serde(rename = "Type", default, skip_serializing_if = "Option::is_none")]
pub channel_type: Option<String>,
```

FDSN defines `Channel/Type` with `maxOccurs="unbounded"`; the field should be
`Vec<String>`. Nothing else in the crate is implicated. The neighbouring
`FdsnEquipment::equipment_type` at line 204 has the same shape but is not
affected, because SCEDC publishes a single `DataLogger/Type`.

The project never reads `channel_type`. Its consumed surface is `code`,
`location_code`, `start_date`, `end_date`, `latitude`, `longitude`,
`elevation`, `depth`, `azimuth`, `dip`, `sample_rate`, and `response`. So
widening the field to `Vec<String>` changes no call site here.

**Licensing:** the crate is Apache-2.0, which is one-way compatible with this
project's GPL-3.0-only licence, so vendoring or forking is permitted. The crate
is 5,568 lines.

**The remaining choice is a licensing and dependency-posture decision**, which
is the category the campaign rules reserve for an ADR:

1. vendor the crate into the tree under `[patch.crates-io]` and carry the
   one-field change — self-contained, but adds 5,568 lines of third-party code
   to a GPL-3.0-only repository and makes this project responsible for it;
2. fork upstream, patch, and depend by git revision — smaller in-tree
   footprint, but adds a network dependency on a personal fork and needs a
   GitHub account decision;
3. send the one-line fix upstream and pin the released version — cleanest, but
   the timeline is not ours to set;
4. replace the decode with a bounded in-tree `quick-xml` reader over the
   consumed surface above — no third-party decode at all, at the cost of owning
   a StationXML reader.

Options 1 and 2 are mechanical from here. Option 4 is the largest and was the
action `STATUS.md` previously named; the one-field root cause found since makes
it harder to justify as the first move.

Rejected alternative: normalizing the document before handing it to the third
party. The snapshot would still hash the original bytes, so provenance would
survive, but the decoder would then be reading something the archive never
published, and the next schema variation would fail the same way.

## 7. Catalog screening — the corpus has no detection target

The annual catalog path needs no StationXML, so it was completed while the
decoder blocker stands. `2017.catalog` parsed to **16,344 events with zero
rejections**.

Screened against the smoke window 2017-01-10 to 2017-01-12, within 200 km of
`CI.GSC` and `CI.PASC`:

| Measure | Value |
|---|---|
| Events with origin in window | 69 |
| Events with a plausible arrival at a corpus station | 57 |
| **Largest magnitude** | **M1.92** |
| **Nearest epicentre** | **68 km** |

**The smoke corpus contains no usable detection target.** M1.92 at 127 km is
not a signal a station-level detector should be expected to find, and nothing
larger or nearer occurs in the window.

This does not invalidate the corpus. It was selected for DSP validation and is
doing that job, having already exposed two real defects. But it means Phase F
cannot use it: a detector benchmark on this material would report near-zero
recall for reasons of corpus selection rather than detector quality, and the
result would be uninterpretable.

**Consequence for planning.** The Gate A pilot corpus must be selected against
the catalog for event content, not only for metadata completeness and coverage
as `planning/09` currently frames it. The `catalog` screening command added at
`f7cb5ad` is the tool for that selection and should be run before the pilot
station-days are fixed.

Arrival times in that screen are constant-velocity plausibility bounds, not
picks, and the catalog is incomplete below its completeness magnitude. A
catalog-unmatched interval in this corpus is not established as noise.

## 8. What remains unverified

No StationXML epoch join, no catalog parse, no `DetectorInputPipeline`
execution on real records, and no independent DSP comparison have been performed.
DSP Gate A remains **open**. Detector, picker, associator, magnitude, intensity,
alert policy, and UI remain absent. Software complete is **false**, operationally
qualified is **false**, warning capability is **absent**.

Hosted GitHub Actions still cannot start jobs, so all evidence here is local and
Windows-only, not hosted cross-platform evidence.

## 9. Caveats

The corpus is two stations and two UTC days in 2017. The continuity artifact was
measured on 100 Hz Steim2 miniSEED 2 records from one network; the tolerance is
derived from sample rate and should hold generally, but has been observed only
on this material. The 502 s, 446 s, and 404 s `PASC` outages on 2017-010 are
recorded as observed and have not been checked against an operator log.


## 10. Addendum, 2026-08-17 — review outcome and a second decoder mismatch

The campaign review recorded at internal `d30b37b` raised three findings against
this work. Two are accepted without reservation.

**The half-sample continuity tolerance was wrong.** It is a fraction of the
sample interval, so it scales with rate: 5 ms at 100 Hz but 500 ms at 1 Hz,
against a measured artifact of about 1.4 microseconds. The justification given
in section 4 — that half a sample is the point at which samples land on a
different grid position — is a resampling argument applied to a data-loss
question, and the two need different bounds. The correct successor is a
format-precision-aware bound derived from the miniSEED timestamp quantum,
Blockette 1001 correction precision, and sample-duration rounding, retaining the
measured residual in evidence rather than discarding it. Public draft PR #17
restores exact comparison in the interim, which is noisy on this corpus but
fails closed.

**Private-destination enforcement was incomplete.** The acquisition check
rejected only paths beneath `<cwd>/.git` and not ordinary directories elsewhere
inside a Git worktree.

**The third finding's remedy does not work.** PR #17 answers the StationXML
decoder mismatch with a deterministic projection that omits repeated
`Channel/Type` elements. Validated on Rust 1.97.0, it passes `Type` and then
fails on the next field:

```text
XML parsing error: missing field `Azimuth`
```

`stationxml-rs-0.2.4` `src/fdsn/types.rs:182` models `Azimuth` as required;
FDSN declares it `minOccurs="0"`. **135 of the 580 channels in `CI_GSC.xml`
omit it** — state-of-health channels such as `ABT`, typed `CONTINUOUS`/`HEALTH`.

This is structural, not incremental. The projection works by omitting elements
the decoder mishandles, and that cannot repair a field the decoder wrongly
requires and the document legitimately lacks. Two mismatches of the same kind —
the crate's model stricter than the schema — were found in two attempts, so more
should be expected.

The remaining options are the two that fix the model rather than the document:
vendor or fork the Apache-2.0 crate and correct the field types, or write a
bounded in-tree reader over the consumed surface. The vendor route now looks
better: the defects are small, local, and upstream-reportable, whereas the
in-tree route means owning a StationXML reader to work around two type errors.

Gate results for PR #17 as reviewed: compiles, Clippy clean under warning-denied,
517 tests pass, and `cargo fmt --all` reported four files dirty, which was
corrected on the branch.
