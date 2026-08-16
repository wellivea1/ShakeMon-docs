# SCEDC bounded availability snapshot

Date: 2026-08-16
Evidence class: 6 — direct observation of public archive listings, plus
locally validated implementation
Authorization: ADR-0031 §4. Listings only; no object body retrieved.

Purpose: implement the availability-first requirement of ADR-0031 §4, which
states that the acquire-only manifest must be built from "SCEDC station metadata
and S3 object listings" before any waveform object is downloaded.

## 1. The gap this closes

The merged manifest could already *consume* an `AvailabilitySnapshot` —
`PlanRequest.availability`, `Projection.resolved_transfer_bytes`, and
`transfer_ready` all existed — but nothing could *produce* one. Every manifest
therefore carried projected sizes and enforced its ADR-0031 byte budget against
an estimate presented as a gate.

`network_access_performed` was additionally hardcoded `false`. Since sizes and
ETags can only come from a listing, that flag would have become a live falsehood
the moment a producer existed. It is now derived from whether the request
carries a snapshot, and `verify` reports the observed value rather than a
constant.

## 2. What was implemented

All three parts are pure — nothing in this change opens a connection, so every
behaviour below is covered by fixtures rather than by network access.

| Function | Responsibility |
|---|---|
| `plan_listings` | Derive the exact bounded `ListObjectsV2` request set a plan implies |
| `parse_listing_page` | Read one bounded listing response |
| `reconcile` | Compare observed against planned; emit snapshot and absence accounting |

Two CLI subcommands expose this. `listings` states precisely what will be asked
of the archive, and what share of the stage budget that consumes, before
anything is asked — the mechanical review ADR-0031 §4 describes. `snapshot`
reconciles captured listing responses into a request that is ready to plan.

Listing requests are derived from the deterministic manifest rather than
recomputed, so the set of keys looked up cannot drift from the set later
acquired.

### Network filtering is carried into the prefix

Per the route verification's finding 4, the continuous prefix carries the
network code and the station:

```text
continuous_waveforms/2017/2017_010/CIGSC__
```

This is narrower than the day-level `.../CI` mitigation previously recorded: it
returns one station's objects rather than the whole network's, which reduces
both the response size and the unplanned-object count. `reconcile` additionally
rejects any observed continuous object whose name does not lead with `CI`, so
the ADR-0031 §1 attribution guarantee does not rest on the prefix alone.

### Budget accounting now includes the listings themselves

ADR-0031 budgets "total remote objects/requests" against one cap, so each
listing consumes headroom the acquisition needs. `plan_listings` enforces
`listing_request_count + planned_object_count <= max_total_objects`.

## 3. Validation

`cargo xtask ci` exits 0. The workspace runs **471 tests, all passing**, up from
454; 17 are new. Every new test was confirmed sensitive by injected fault:

| Injected fault | Caught by |
|---|---|
| Prefix drops the `CI` network code | 13 tests, with an exact key/prefix diagnostic |
| Prefix station padding 5 → 4 | 1 test — only the pinned exact value |
| Foreign-network guard neutered | 1 test — the `AZ` rejection |
| Unplanned keys admitted to the snapshot | 1 test — present count 16 vs 15 |

The padding case is worth noting: a too-short prefix is still a valid prefix of
its keys, so the "is a prefix of" property cannot detect it. Only the pinned
exact value does, which is why that assertion is not redundant with the
property.

Rust 1.97.0 became available on this machine during this session, so unlike the
three preceding merges this work is compiler- and Clippy-validated locally.
Hosted CI remains unable to start jobs.

### Live end-to-end run

Seven anonymous listing requests against `s3://scedc-pds`, rate-limited to the
ADR-0031 cap of 2 requests per second. Zero object bodies retrieved.

| Product | Keys returned |
|---|---|
| `CI GSC` continuous, one day | 9 |
| `CI PASC` continuous, one day | 24 |
| StationXML, per station | 1 |
| Year catalog | 1 |

No listing was truncated. Every returned object was `CI`; no foreign network
appeared under the network-filtered prefixes.

## 4. Finding 1 — the planned station selection was wrong, and was caught before any payload

The first reconciliation against real listings reported **6 of 15 planned
objects absent**. All six were `PASC`:

```text
continuous_waveforms/2017/2017_010/CIPASC_HHZ01_2017010.ms   absent
```

`PASC` publishes location codes **`00` and `10`**. It has no `01`. The plan
carried in the existing manifest test fixture, and used for the smoke selection,
asked for a location that does not exist. `GSC`'s empty location was correct.

This is exactly the failure the availability step exists to prevent. Without it
the acquisition executor would have issued six `GET` requests returning 404 and
either failed opaquely partway through a transfer or silently produced a
9-object corpus described by a 15-object manifest.

Correcting the location to `00` resolved all 15 objects. **No re-listing was
required**, because the location code appears after the channel in the object
name, so the station-day prefix is location-independent. That property makes
availability-first cheap to iterate on: a mis-specified location, channel
family, or component set costs one reconciliation, not one round of listings.

## 5. Finding 2 — measured bytes, and StationXML is not negligible

The plan's projected sizes are now measured:

| Component | Bytes | Share |
|---|---|---|
| Continuous waveforms (12 objects) | 117,973,504 | 85.4% |
| StationXML (2 objects) | 18,864,258 | 13.7% |
| Year catalog (1 object) | 1,341,031 | 1.0% |
| **Total** | **138,178,793** | ~132 MiB against a 2 GiB cap |

`FDSNstationXML/CI/CI_GSC.xml` is **15,126,315 bytes** — larger than any single
waveform channel-day in this plan. The route verification treated waveform
objects as the sole budget driver; that holds for the cap, but StationXML is
about one seventh of this transfer and should not be assumed to be rounding
error. `CI_PASC.xml` is 3,737,943 bytes, so per-station StationXML size varies
by roughly 4×.

Measured continuous sizes also refine the earlier per-family figures: `PASC`
`HH?` runs 12.9–13.5 MB against the 11.5 MB observed for `GSC` `HH?`, so a
nominal per-family size is a poor planning constant even within one channel
family.

## 6. Finding 3 — Gate A full-scale budget headroom is 2.2%

At the exact ADR-0031 Gate A pilot cap of 8 stations × 30 days:

| Quantity | Count |
|---|---|
| Listing requests | 249 |
| Planned objects | 729 |
| **Total remote operations** | **978** |
| Stage cap | 1,000 |

Availability-first is affordable at Gate A scale, but only just — 22 operations
of headroom. A retry, an extra channel family, or a second catalog year consumes
a meaningful fraction of it. This is a pinned test rather than a projection.

## 7. Scope deliberately excluded

- **No fetcher.** Listings were captured with an external HTTPS client and fed
  to `snapshot` as files. A bounded in-tree client is the next slice; the route
  verification established it needs no AWS SDK, and
  `xtask/src/provider_audit/https.rs` already has the pattern.
- **Event waveforms and phases.** Per the key-layout review, these are keyed by
  SCEDC `evid`, are not constructible offline, and need a catalog-first
  resolution stage. Folding that into this slice would have mixed two problems.
- **Truncated pages are rejected**, not stitched. At station-day granularity a
  prefix returns tens of keys, so truncation would mean the prefix or the
  archive layout is not what the plan assumes — a condition that should stop the
  operator rather than silently shrink the corpus. The fetcher will handle
  continuation properly.

## 8. Caveats

The live run covered two stations and two days in 2017. Layout consistency
across other years is still unverified. No object body has been retrieved, so
admission of a real SCEDC record through `DetectorInputPipeline` remains
unobserved and DSP Gate A's representative-real-record requirement is still
open. The `CI` licence question from the terms review is untouched by this work.
