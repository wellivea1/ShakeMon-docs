# SCEDC S3 route verification

Date: 2026-08-16
Evidence class: 6 — direct observation of a public archive listing
Authorization: ADR-0031, which selects `s3://scedc-pds` as the primary archive
route and requires no further approval within the accepted caps.

Purpose: confirm the load-bearing assumption of ADR-0031 §3 before the corpus
path is implemented against it. ADR-0031 was accepted on the basis that SCEDC S3
is reachable and preferable; that had not been observed.

## What was requested

Three anonymous HTTPS `GET` requests to the public bucket listing endpoint. No
credentials, no waveform payload, no object body.

```text
https://scedc-pds.s3.us-west-2.amazonaws.com/?list-type=2&prefix=continuous_waveforms/2017/2017_010/&max-keys=8
https://scedc-pds.s3.us-west-2.amazonaws.com/?list-type=2&prefix=continuous_waveforms/2017/2017_010/CIGSC&max-keys=6
```

Zero bytes of waveform data were transferred. This consumes no measurable part
of the ADR-0031 retrieval budget.

## Findings

### 1. The bucket is reachable and anonymous — confirmed

`s3://scedc-pds` in `us-west-2` responds to unauthenticated HTTPS listing
requests. ADR-0031 §3 and the terms review's "no credentials required" finding
both hold in practice, not only on paper.

### 2. No AWS SDK is required

A public bucket answers ordinary HTTPS `GET` on the REST endpoint. The project
already has `rustls`, `tokio-rustls`, and a bounded HTTP client pattern in
`xtask/src/provider_audit/https.rs`. The acquire path therefore needs **no new
dependency, no credential chain, and no AWS SDK** — it needs a bounded HTTPS
client, deadlines, and size caps, all of which already exist in-tree.

This materially reduces the cost of the manifest path in `STATUS.md` §4.1.

### 3. Key layout confirmed against real objects

```text
continuous_waveforms/<YYYY>/<YYYY>_<DOY>/<name>.ms
```

Observed names:

```text
CIGSC__HHZ___2017010.ms
AZBZN__BHE___2017010.ms
```

The name is fixed-width and underscore-padded: network, then station padded to
five, then channel, then location padded, then `YYYYDDD`. **Derive the exact
field widths from observed keys rather than from the documented description.**
The observed location padding is wider than a two-character SEED location code,
and a manifest built on an assumed width will generate keys that do not exist.

### 4. The bucket is multi-network — the plan does not account for this

The unfiltered day-prefix listing returned **`AZ`** objects, not `CI`. The
archive holds multiple networks under the same day prefix, ordered
alphabetically, so `AZ` sorts ahead of `CI`.

ADR-0031 §1 requires that "any non-`CI` network object carries that network's own
DOI and terms; a `CI` citation never substitutes for another operator's
citation." A day-prefix scan that does not filter by network would silently
acquire ANZA (`AZ`) alongside `CI` and inherit an attribution obligation the
manifest would not know it had taken on.

**Mitigation, verified:** network code is the leading field of the object name,
so the S3 prefix can carry it. `prefix=continuous_waveforms/2017/2017_010/CI`
returns only `CI`. The acquire path must filter at the prefix, and the manifest
must record the network per object and reject any object whose network is not
declared in the manifest.

This is the one substantive gap this verification found in the otherwise sound
ADR-0031 plan.

### 5. Object sizes measured — the byte cap is not the binding constraint

Observed one-channel one-day sizes for `CI GSC`:

| Channel family | Bytes | Approx |
|---|---|---|
| `HH?` broadband 100 sps | 11,463,168–11,744,256 | ~11.5 MB |
| `HN?` strong motion | 6,456,320–6,595,584 | ~6.5 MB |
| `BH?` (observed on `AZ BZN`) | 14,746,112 | ~14.7 MB |

Against the ADR-0031 Gate A pilot cap of 720 waveform channel-day objects:

- three-component `HH?` for 240 station-days ≈ **8.3 GiB**
- adding `HN?` for the same station-days ≈ **+4.7 GiB**

Both sit comfortably inside the 40 GiB transfer cap. **The binding constraint is
the 720-object count, not the byte budget** — roughly a 3× headroom difference.
Sizing decisions should be made against the object count, and the byte cap
functions as a backstop rather than a planning figure.

## Consequences for the immediate milestone

`STATUS.md` §4.1 through §4.3 remain sound. Three refinements:

1. the manifest must filter by network at the S3 prefix and validate the network
   of every acquired object, per finding 4;
2. field widths in the key builder must be derived from observed keys and
   covered by a fixture, per finding 3;
3. the acquire path is a bounded HTTPS client over existing dependencies, not an
   AWS SDK integration, per finding 2.

Nothing here changes the ADR-0031 caps, the artifact boundary, or the gated
list.

## Caveats

Listings were read through a summarizing fetch rather than retained verbatim.
Only day `2017_010` was inspected; layout consistency across years, and the key
layout for event waveforms, phases, catalog, and StationXML, were not verified
and must be confirmed before the manifest depends on them. No waveform object
was retrieved, so admission of a real SCEDC record through `DetectorInputPipeline`
remains unobserved.
