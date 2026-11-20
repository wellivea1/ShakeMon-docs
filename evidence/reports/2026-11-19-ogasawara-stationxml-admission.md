# EarthScope StationXML admission in the retained Ogasawara replay — 2026-11-19

The standard historical daemon at `3310d91` reproduced the four original
StationXML root refusals and normalized zero of 645 admitted miniSEED records.
With the opt-in profile at `aaedf0f`, the same verified replay admits all 12
channel epochs and normalizes all 645 records. The prior map-stress evidence
and original input bytes remain pinned.
[Original stress test](2026-11-18-ogasawara-map-stress.md) ·
[Baseline daemon snapshot](../../../target/validation/ogasawara-stationxml-admission-20261119/baseline/snapshot.json) ·
[Candidate daemon snapshot](../../../target/validation/ogasawara-stationxml-admission-20261119/candidate-final/snapshot.json)

## Admission contract

The original StationXML 1.1 root declares `xmlns:iris` with the exact URI
`http://www.fdsn.org/xml/station/1/iris`. Each document uses one
`iris:alternateNetworkCodes` attribute on its Station. All four documents
also use timezone-free UTC date-times, which the existing explicit provider
conventions handle. The profile `stationxml-rs/0.2.4+eew-preflight/5`
inherits those date-time and count-unit conventions and admits only the named
IRIS declaration and Station annotation. Existing root/schema requirements,
bounds, count checks and calibration semantics apply. Prefixed elements,
other qualified attributes and nested namespace redeclarations are refused
under the new profile. The annotation remains in the original hashed bytes.
Source identity continues to come from the FDSN network, station, location
and channel codes.

The schema-6 verified descriptor selects the parser identity explicitly.
Omitting it continues to select the legacy profile. On the candidate daemon
the original descriptor reproduces every baseline product payload, including
all four root refusals. The selected descriptor differs from the original
only in the session-wide parser identity, while every original file hash
and metadata URL remains identical.
[Parser contract](../../decisions/0027-production-seismic-standards-boundary.md#decision) ·
[Replay setting](../../../guide/historical-replay.md#metadata-retrieval-provenance) ·
[Verified legacy parity](../../../target/validation/ogasawara-stationxml-admission-20261119/legacy-profile-parity.json)

## Exact channel and record accounting

| Station and location | Admitted metadata channels | Normalized waveform records | Samples inside 11:22–11:34 UTC |
| --- | --- | ---: | ---: |
| JP.JCJ, blank | BHE, BHN, BHZ | 317 | 41,960 |
| PS.OGS, blank | BHE, BHN, BHZ | 0 | 0 |
| IU.MAJO, 00 | BH1, BH2, BHZ | 296 | 43,200 |
| II.ERM, 00 | BH1, BH2, BHZ | 32 | 43,200 |

All 12 epochs declare 20 Hz and have an admitted complete response, with
velocity input and digitizer counts output. PS.OGS has metadata for all three
channels. The original archive request returned no waveform for that station.
There is no waveform exposure there.

ObsPy independently parsed the original epochs and miniSEED records. The
exact source, original payload digest, epoch interval, orientation, rate and
sensitivity agree. Independent counts and counts divided by the declared
sensitivity match the native original-sample and scalar-sample digests
for all 645 records and 128,363 full-record samples. The native archive
clipped three samples at the replay bounds, so the nine raw-count viewport
payloads still match the baseline at 128,360 samples. The reproduced
physical input is sensitivity-scaled metres per second with the instrument
response retained.
[Paired archive and independent numeric audit](../../../target/validation/ogasawara-stationxml-admission-20261119/comparison.json) ·
[Exact epoch and record summaries](../../../target/validation/ogasawara-stationxml-admission-20261119/candidate-metadata-final.json)

## Scientific boundary and checks

The session declares no expected-stream registry. Both replays report zero
scientific station frames, candidates and picks. A subsequent scientific
profile would need an admitted 20 Hz path. Those waveforms have a 10 Hz
Nyquist frequency, while the existing compensated historical profile
declares a 20 Hz upper band edge and 50 Hz canonical rate. The historical
viewport serves raw counts and explicitly refused both physical-scaled and
response-corrected requests on every waveform channel.

Both daemons publish the same reviewed catalog source, zero ground-motion
grids and disabled warning capability. The recorded BA08 result places
this deep subduction event outside its western North America shallow-crust
domain. The replay clock is archival sample time. Original EarthScope
connections were unused.
[Model scope receipt](../../../target/validation/adaptive-event-footprint-20261118/ogasawara-model-eligibility.json)

The focused checks passed 32 StationXML tests, 18 external-reference and
historical replay tests, the frozen XSD fixture comparison and 13 core profile
and store tests. The final committed build repeated both new parser cases
and the schema-6 normalization case. Strict Clippy passed for the ingest,
backend, daemon and CLI packages. The final daemon and paired metadata
probe reproduced the candidate product payloads and archive summaries.
[Focused ingest](../../../target/validation/ogasawara-stationxml-admission-20261119/ingest-tests-v2.log) ·
[Focused historical replay](../../../target/validation/ogasawara-stationxml-admission-20261119/backend-tests.log) ·
[XSD fixtures](../../../target/validation/ogasawara-stationxml-admission-20261119/xsd-fixtures.log) ·
[Core profile and storage](../../../target/validation/ogasawara-stationxml-admission-20261119/core-profile-tests.log) ·
[Strict Clippy](../../../target/validation/ogasawara-stationxml-admission-20261119/clippy-v2.log) ·
[Exact committed verification](../../../target/validation/ogasawara-stationxml-admission-20261119/final-validation.json)

[Daemon probe](../../../target/validation/ogasawara-stationxml-admission-20261119/probe.py) ·
[Independent audit](../../../target/validation/ogasawara-stationxml-admission-20261119/audit.py)
