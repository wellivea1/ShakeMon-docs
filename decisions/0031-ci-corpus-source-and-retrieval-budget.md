# ADR-0031 — CI corpus development uses source-specific SCEDC terms and staged archive budgets

- Status: accepted
- Date: 2026-08-16
- Decision owner: maintainer (`wellivea1`)
- Related decision: ADR-0030 scientific corpus regions
- Supersedes: the unresolved `CI`-license and aggregate-retrieval-volume questions in ADR-0030 and `evidence/reports/2026-08-16-earthscope-scedc-terms-review.md`

## Context

ADR-0030 selected Southern California network code `CI` as the primary scientific
corpus region. The subsequent terms review established the relevant provider
limits and citations but left two maintainer decisions open:

1. whether `CI` may be treated as CC BY 4.0; and
2. how much archived waveform data the project may retrieve before another
   approval or provider contact is required.

Those questions blocked the representative real-record set required by DSP Gate
A. They are resolved here without asserting broader rights than the official
sources support.

This decision is a project-governance interpretation, not legal advice and not a
representation by Caltech, USGS, SCEDC, EarthScope, AWS, or FDSN.

## Findings

### The FDSN registry does not publish a `CI` license

The current FDSN `CI` entry identifies the Southern California Seismic Network,
its Caltech/USGS operators, DOI `10.7914/SN/CI`, citation note, and access paths.
It does not display an owner-declared license.

Source: <https://www.fdsn.org/networks/detail/CI/>

The absence of a visible license is not itself a grant and is not recorded as
CC BY 4.0.

### The EarthScope sponsored-bucket default is not the `CI` license

EarthScope documents that, for its sponsored open-data bucket, network owners
specify licenses through FDSN and that the facility applies CC BY 4.0 when an
owner has declared none. The same page lists the networks in that bucket; `CI`
is not in the current list.

Source: <https://docs.earthscope.org/sponsored-open-data>

The project therefore does not extend that bucket-specific default to every copy
of `CI` data available through every EarthScope or SCEDC service.

### SCEDC publishes a direct license for its AWS public dataset

The AWS Open Data registry entry for the Southern California Earthquake Data
states that SCEDC grants a non-exclusive, royalty-free, non-transferable,
worldwide right and license to use, reproduce, and publicly display public SCSN
data, with SCEDC and SCSN citations requested for research publications.

Sources:

- <https://registry.opendata.aws/southern-california-earthquakes/>
- <https://scedc.caltech.edu/data/cloud.html>

That direct source license is sufficient for the project's internal development,
reproducible scientific processing, and attributed public display of results.
It is not relabeled as CC BY 4.0. The words `non-transferable`, and the absence of
an express sublicensing, modification, or general distribution grant, require a
conservative public-artifact boundary.

### SCEDC provides a bulk-oriented archive path

SCEDC asks users to consider its AWS Open Dataset before FDSN web services. The
bucket is `s3://scedc-pds` in `us-west-2`, is updated daily, and contains
continuous channel-day miniSEED objects, `CI` StationXML, event waveforms, event
phases, and the SCSN catalog.

Source: <https://scedc.caltech.edu/data/cloud.html>

SCEDC's FDSN dataselect service prohibits polling for real-time data, recommends
the AWS dataset, limits web-service use to three concurrent sessions, and warns
that excessive downloads may result in IP blacklisting.

Source: <https://service.scedc.caltech.edu/fdsnws/dataselect/1/>

EarthScope separately publishes limits of five concurrent web-service
connections, ten new connections per second, five sustained SeedLink
connections, and no polling of dataselect for real-time data. Its dataselect
service recommends at most one station for a 24-hour period per query.

Sources:

- <https://ds.iris.edu/ds/nodes/dmc/services/usage/>
- <https://service.earthscope.org/fdsnws/dataselect/1/>

## Decision

### 1. License and provenance are source specific

There is no project-wide statement that “network `CI` is CC BY 4.0.” Every
acquired object records:

- provider and endpoint or bucket;
- exact object key or FDSN query;
- access date;
- network, station, location, and channel identity;
- content hash and byte count;
- the applicable source-terms identifier and retrieval-date snapshot;
- required citation identifiers.

For `s3://scedc-pds`, use the internal terms identifier:

```text
scedc-aws-direct-grant/2026-08-16
```

Required attribution includes:

- SCEDC dataset DOI `10.7909/C3WD3xH1`;
- `CI` network DOI `10.7914/SN/CI`;
- the AWS Open Data access citation and access date when applicable.

Any non-`CI` network object carries that network's own DOI and terms; a `CI`
citation never substitutes for another operator's citation.

### 2. Public and private artifact boundary

The following may be public when they contain no restricted or reconstructive
payload:

- project code;
- acquisition manifests, exact queries, S3 keys, object hashes, and citations;
- aggregate metrics and confidence intervals;
- non-reconstructive diagnostic plots and summaries with attribution;
- project-authored synthetic fixtures.

The following remain outside public source and release artifacts by default:

- raw SCEDC waveform, phase, catalog, or StationXML payload copies;
- extracted labeled waveform windows;
- packaged or mirrored CI corpora;
- artifacts that sublicense or redistribute the underlying provider data;
- public model weights trained or fine-tuned on CI data until a separate
  training-data and output-rights review is accepted.

This conservative boundary does not prevent internal training, testing, or Gate
A/Gate B evaluation. It limits publication claims and payload redistribution.

### 3. SCEDC S3 is the primary archive route

Archived development and protected-corpus retrieval uses `s3://scedc-pds`
whenever the required object exists. FDSN dataselect is a bounded fallback for
missing or unsuitable objects, not the primary bulk path.

Near-real-time continuity always uses SeedLink; dataselect polling is forbidden.

### 4. Availability-first workflow

Before downloading waveform objects, the corpus builder must create an
acquire-only manifest from:

- SCEDC station metadata and S3 object listings;
- candidate channel/location families;
- exact UTC days;
- expected object count and estimated bytes;
- catalog/phase intersections;
- source terms and citations.

The manifest is reviewed mechanically against the caps below. It is not a new
manual approval step when it remains within them.

### 5. Gate A smoke retrieval

The first real-data operation is deliberately small:

- at most 2 stations;
- at most 2 UTC days per station;
- one selected three-component family and location per station;
- StationXML and the relevant catalog/phase references;
- no more than 25 objects and 2 GiB transferred.

It must verify object identity, hashes, miniSEED admission, StationXML joins,
provider attribution, and end-to-end execution through `DetectorInputPipeline`
before the pilot expands.

### 6. Gate A development-pilot cap

After the smoke retrieval succeeds, development may continue without another
maintainer decision up to the first limit reached:

- 8 `CI` stations;
- 30 distinct UTC days per station;
- one three-component family and location per station;
- 240 station-days;
- 720 waveform channel-day objects;
- 1,000 total remote objects or requests, including metadata, catalog, and phase
  files;
- 40 GiB transferred.

S3 client limits:

- at most 4 concurrent GET operations;
- at most 2 newly initiated requests per second;
- at most 3 bounded retries for transient failures, with exponential backoff and
  jitter;
- no retry of authorization, permanent-not-found, integrity, or terms failures.

These are project caps, not claims about AWS service maxima.

### 7. FDSN fallback limits

When an object cannot reasonably be obtained from SCEDC S3:

- at most one station per 24-hour dataselect request;
- at most 2 concurrent FDSN requests;
- at most 2 new connections per second;
- no timer-based polling for current data;
- bounded response size, deadline, retry, and integrity checks;
- immediate stop and incident record on 403, 429, repeated TCP reset, explicit
  provider warning, or evidence of blacklisting.

These limits are below the published SCEDC and EarthScope ceilings.

### 8. Development expansion cap

After a pilot report measures bytes per station-day, usable exposure, gaps,
metadata joins, event/phase yield, and processing throughput, development may
expand in tranches of no more than 240 station-days. No further maintainer
approval is required while all cumulative development retrieval remains below:

- 1,440 station-days;
- 200 GiB transferred;
- 6,000 remote objects or requests;
- the connection and request-rate limits above;
- no provider warning or repeated throttling.

This cap is intended to permit a multi-month 8-station development corpus while
preventing an accidental national or multi-year mirror.

### 9. When provider contact or a new decision is required

Contact SCEDC/EarthScope and record the response, or accept a successor ADR,
before:

- exceeding any cumulative expansion cap;
- using FDSN web services for a plan projected above 500 station-days or 50 GiB;
- automating continual archive synchronization;
- mirroring a substantial fraction of the network;
- publishing raw or packaged provider payloads;
- releasing model weights whose redistribution depends on the input-data terms;
- continuing after provider throttling, blacklisting, or a request to stop.

Courtesy contact is optional for the bounded S3 development plan above; the
provider explicitly offers that public dataset as the preferred bulk route.

### 10. Protected evidence still requires a freeze, not a new license decision

The protected chronological block may be retrieved under this ADR after its
station/time split, expected yield, access controls, and statistical plan are
frozen under planning documents 09 and 11. Within the cumulative caps, a new
license or volume approval is not required.

The unresolved preconditions for protected comparison remain scientific and
provenance work, including exact SCEDC/SeisBench versions, per-stratum yield, and
ShakeAlert comparator availability. They do not block the development corpus or
DSP Gate A real-record review.

### 11. California and Japanese artifacts remain physically separable

SCEDC/CI and NIED/Japan payloads, labels, derived windows, caches, models, and
manifests use separate storage namespaces and provenance lineages. They are not
combined into a redistributable corpus or model artifact without an explicit
rights review.

A mixed artifact inherits every applicable constraint; permissive rights on one
input do not remove NIED's stricter restrictions on another.

## Consequences

### Positive

- The CI license uncertainty no longer blocks internal development or scientific
  evaluation.
- The project avoids the unsupported assertion that every CI copy is CC BY 4.0.
- SCEDC's bulk-oriented public S3 path avoids unnecessary dataselect load.
- Concrete aggregate caps prevent accidental over-retrieval while allowing the
  4–8 station Gate A corpus to be built.
- Public/restricted and California/Japan artifact boundaries are explicit.

### Negative

- Raw CI corpora and CI-trained model weights are not presumed redistributable.
- Source-specific terms and citation metadata must travel with every object and
  derived artifact.
- The initial station/time coverage is intentionally smaller than the eventual
  protected corpus may require.

## Validation and rollback

The corpus builder must fail closed when:

- a source-terms identifier or required citation is absent;
- an object exceeds the manifest, request, or byte budget;
- the downloaded hash or identity differs from the manifest;
- a provider limit or stop signal is encountered;
- California and Japan storage/provenance namespaces would be merged.

After the smoke retrieval, record one concise acquisition report containing:

- requested and received object counts and bytes;
- elapsed time and retries;
- provider responses and throttling;
- waveform/metadata join success;
- usable and excluded exposure;
- exact citations and terms identifiers;
- whether expansion remains within this ADR.

Rollback is to stop retrieval, retain the immutable manifest and logs, and use a
smaller station/time set or the Italy fallback from ADR-0030. Previously acquired
bytes are not silently republished or reclassified under another license.
