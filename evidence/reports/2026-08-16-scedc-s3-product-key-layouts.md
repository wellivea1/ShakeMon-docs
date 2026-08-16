# SCEDC S3 product key layouts

Date: 2026-08-16
Evidence class: 6 — direct observation of public archive listings
Authorization: ADR-0031. Listings only; no object body retrieved.

Purpose: close the caveat left by
`2026-08-16-scedc-s3-route-verification.md`, which verified only the
continuous-waveform layout for a single day. `STATUS.md` §4.2 requires catalog,
phase, and StationXML joins, and those depend on key layouts that had not been
observed.

## Method

Anonymous HTTPS listing requests against `s3://scedc-pds`. No credentials, no
object bodies, zero waveform bytes transferred. No measurable consumption of the
ADR-0031 retrieval budget.

## Top-level layout

```text
FDSNstationXML/      earthquake_catalogs/   event_waveforms/   indexmap/
continuous_waveforms/ event_phases/         Malibu_Nodal/      Ridgecrest_DAS/
README
```

## Verified layouts

| Product | Observed key | Manifest builder |
|---|---|---|
| Continuous waveform | `continuous_waveforms/2017/2017_010/CIGSC__HHZ___2017010.ms` | matches |
| StationXML | `FDSNstationXML/CI/CI_GSC.xml` | matches `stationxml_key` |
| Year catalog | `earthquake_catalogs/SCEC_DC/1932.catalog` | matches `year_catalog_key` |
| Event phases | `event_phases/2017/2017_001/37149772.phase` | **not implemented** |
| Event waveform | `event_waveforms/2017/2017_001/37149772.ms` | **not implemented** |

The three builders already in `apps/eewctl/src/bin/scedc_manifest/planner.rs`
are confirmed correct against real objects.

## Finding 1 — event products are keyed by event ID, not by station

Continuous waveforms, StationXML, and catalogs are keyed by identifiers the
project already holds: station, channel, location, day, year. Their keys are
**constructible offline**, which is what makes the current acquire-only manifest
possible with `network_access_performed: false`.

Event waveforms and phases are keyed by the SCEDC event identifier:

```text
event_phases/<YYYY>/<YYYY>_<DOY>/<evid>.phase
event_waveforms/<YYYY>/<YYYY>_<DOY>/<evid>.ms
```

`37149772` is an SCEDC `evid`. The project cannot construct these keys from a
station-and-day plan, because it does not know which event IDs exist.

**This is a structural dependency the current design does not have.** Acquiring
event products requires a resolution stage:

1. retrieve the year catalog, whose key *is* offline-constructible;
2. parse event IDs and origin times from it;
3. construct event keys from the resolved IDs;
4. only then acquire event objects.

The acquire-only manifest therefore cannot be fully transfer-ready for event
products in one pass. Either the manifest covers continuous, StationXML, and
catalog only — with event products deferred to a second manifest generated after
the catalog is read — or catalog retrieval is promoted ahead of manifest
construction. The first is more consistent with ADR-0031's staged budgets and
with keeping `network_access_performed` meaningful.

## Finding 2 — event waveform objects are large and station-bundled

Observed sizes for `event_waveforms/2017/2017_001/`:

| Key | Bytes |
|---|---|
| `37150084.ms` | 43,846,656 |
| `37149772.ms` | 30,041,600 |
| `37387765.ms` | 18,960,384 |
| `37387757.ms` | 1,646,080 |

Eight objects ranged from 1.6 MB to 43.8 MB, roughly 18 MB mean — larger and far
more variable than a continuous channel-day, which is 6.5–14.7 MB and tightly
clustered.

One object holds one event across the stations that recorded it, so size scales
with event magnitude and network response rather than with a fixed duration.
Budget arithmetic that assumes a per-object size will be wrong for event
products; the object count is a poor proxy for bytes here, in the opposite
direction from continuous data where bytes were the loose constraint.

## Finding 3 — event objects cannot be network-filtered by key

The multi-network hazard recorded in the route verification was mitigated for
continuous waveforms because the network code is the leading field of the object
name, so an S3 prefix can carry it.

**That mitigation does not extend to event products.** An event object is named
only by `evid`; the network appears nowhere in the key. Since one object bundles
whatever stations recorded the event, and the archive demonstrably holds `AZ`
alongside `CI`, an event object very likely contains multiple networks.

That last point is a strong inference from the archive's composition and the
object sizes, **not an observation** — confirming it requires reading record
headers from a retrieved object, which this review deliberately did not do.

If it holds, the consequence is concrete: for event products, network
composition and therefore the ADR-0031 §1 citation set must be derived from
miniSEED record headers **after** retrieval, not from the key beforehand. A
manifest cannot promise the attribution set for an event object in advance; it
can only record what was actually received.

## Finding 4 — product coverage epochs differ

| Product | Earliest observed |
|---|---|
| Event phases | 1932 |
| Year catalog | 1932 |
| Event waveforms | 1977 |
| Continuous waveforms | 1999 per SCEDC documentation |

A station-day plan that assumes uniform availability across products will
generate keys that do not exist for older intervals. Any interval selection
should be validated per product rather than once.

## Consequences for the next phase

`STATUS.md` §4 describes obtaining a bounded metadata-only availability
snapshot, rebuilding the manifest as transfer-ready, and implementing a
2-station × 2-day acquisition executor. Against these findings:

1. the availability snapshot must filter by network at the S3 prefix for
   continuous products, and must not assume that mitigation exists for event
   products;
2. event products need a catalog-first resolution stage before their keys exist;
   plan the manifest in two passes rather than one;
3. event-object byte budgeting cannot use a nominal per-object size;
4. attribution for event objects is determinable only after retrieval, so the
   manifest schema needs a place to record post-retrieval network composition;
5. per-product interval availability should be checked rather than assumed.

None of this changes the ADR-0031 caps, the artifact boundary, or the gated
list. Findings 1 and 3 change the *shape* of the acquisition path.

## Caveats

Listings were read through summarizing fetches, not retained verbatim. Only
`2017_001` and `2017_010` were inspected. Finding 3's multi-network claim for
event objects is inference, not observation. No object body was retrieved, so
admission of a real SCEDC record through `DetectorInputPipeline` remains
unobserved.
