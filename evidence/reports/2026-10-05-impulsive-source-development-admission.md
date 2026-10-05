# Exact impulsive-source development admission — 2026-10-05

## Result and scope

The exact CI.DJJ.--.HHZ provider P/onset-i reference for event 37829088 is now
bound to newly retained channel-day waveforms and StationXML. The development
exporter accepts an explicit one-station configuration, and the independent
count reference obtains its unit contract from the exact StationXML epoch.
Frozen registered configurations, source sets, profile signatures and results
remain unchanged. Gate A remains **insufficient evidence**: DJJ's vertical
channel-day contains 440 records with signatures outside the existing qualified set, so the
export stops before its sample-processing step and emits no production bundle.
No detector tuning, protected access, independent human classification or
scientific performance claim occurred.

Evidence class: historical development input/metadata checks and authored
component/reference tests, without captured latency. Acquisition UTC and the
metadata CLI's local-file timestamp remain unqualified clock boundaries.

## Provider, source choice and bounded acquisition

The earlier cursor suggested CI.PASC.10.HHZ for this event. ADR-0031 limits the
pilot to one three-component family/location per station; the existing PASC00
family makes that choice unavailable within the pilot. The same retained phase
file supplies an exact DJJ blank-location HHZ reference, allowing one new station
and one day within the existing pilot boundary. No reference is transferred to
CI.PASC.00.HHZ or CI.GSC.--.HNZ.

Provider documentation checked: [SCEDC cloud archive](https://scedc.caltech.edu/data/cloud.html)
and [AWS registry](https://registry.opendata.aws/southern-california-earthquakes/).
Source terms remain scedc-aws-direct-grant/2026-08-16, private development only;
SCEDC DOI 10.7909/C3WD3xH1 and SCSN DOI 10.7914/SN/CI. No redistribution is
established. Three bounded listing requests plus five object GETs acquired
45,396,095 bytes from scedc-pds in us-west-2. All five objects were retrieved;
zero failed/skipped objects, retries, redirects or plaintext fallback. The
receipt retains object hashes, ETags, TLS/source identity and timing. This is an
increment of eight operations, not a fabricated all-campaign request census.
Existing pilot caps remain eight stations, 240 station-days, 720 waveform
objects, 1,000 remote operations and 40 GiB.

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/qualified-count-impulsive-development-20261005.
Normal eew-scedc-manifest plan/fetch-listings/acquire/metadata commands were used.
The first metadata invocation used an incorrect guessed storage path; the
receipt-bound path repaired that local invocation without another acquisition.
Logs are target/validation/impulsive-{listings,acquisition,metadata,metadata-repaired}-20261005.log.

## Exact reference and integrity

Retained phase 37829088.phase (earlier acquisition) SHA-256:
07d9437c87320242583deb076c182f0366b7886791c3ad4c513b74ea0ea6ef0e.
Its event origin is 2017-03-14T17:16:45.720Z and DJJ HHZ P offset is 0.968 s,
yielding the uncertain provider reference 2017-03-14T17:16:46.688Z. The exact row
has blank location, onset i and quality 1.0; this is provider provenance, not an
independent pick or human classification. integrity-and-provider-reference.json
retains the original rows, source path, reference derivation and five successful
size/hash checks. The 2017 catalog matches the earlier retained catalog hash
912c84f31fd062450fc5269293b751edbfbeded15419dcfa5e0359808dfe000d.

Metadata admission: 21,243 HHE, 22,939 HHN and 20,326 HHZ records, 64,508 total;
all uniquely resolved, no unresolved/ambiguous joins and one consumed epoch per
channel. Exact vertical epoch: [1488492000000000000,1493913600000000000), 100 Hz,
azimuth 0, dip -90, declared input M/S, output COUNTS, sensitivity 6.273686e8 at
0.03 Hz, four response stages. The native grid phase is 8,300,000 ns; this is
unrelated to the provider P arrival. No sensitivity application or response
removal is claimed by the count comparison.

| Artifact relative to private root | SHA-256 |
| --- | --- |
| request.json | ba062e7dd4a3c012416a7f85a77d9bbab33c2bcd1ac8d186f8c613c72ac6b0da |
| manifest.json | 214b95031c68830962dbce5e23edf6d764ba1912d13df14ed82e9b0eb1ee0344 |
| acquisition-receipt.json | ccc410db032fa85a20d8ef5181f6ad581cbd94b2d7cd2701f6d0644447feba1c |
| configuration.json | 76c5b63e453ca7133f01fca30ead928c98d5ed43cfa1488ecb56dff562b1985e |
| admission/metadata.json | d9c3c00a224414486bd9c411040211485dd3082dada0d675c90903c3644a1a71 |
| integrity-and-provider-reference.json | f415670088a82e57f5bb84745be70955cea1a3652c35936bedab0fd138cd1e19 |

## Development interface and rejection

The new eew.qualified-count-development-run-configuration/1 identity supports
one or two stations; legacy configurations remain readable. Numerical limits,
claim prohibitions, exact source/object/receipt/request bindings and three
component declarations remain required. One station has one isolated run; two
retain the four prior orders. Processing uses the same native 100 Hz count
pipeline; the inherited target_sample_rate_hz=50 field does not resample this
path. Registered Rust/Python entry points retain their exact two-stream defaults.
Python independently parses StationXML units and validates every admitted basis
against the epoch. Unsupported physical units fail; channel suffixes do not
supply units. Existing sidecar schema readers remain compatible.

The new DJJ interval is 17:10–17:20 UTC. Whole-object header inspection finds
19,886 qualified records and 440 unqualified profile signatures. Sixteen failure
identities are retained, with 424 further failures explicitly counted. First
failed archive ordinal: 13793, raw record SHA-256
57f3e9a537ebecd50b5703f72a05b171587b4f665fe5200b344a3d6c736382a3.
A header-byte-only private inventory attributes all 440 records to blockette
1001 microsecond octet 97: 434 have timing-quality octet 100 and six have 90;
reserved octet 70 and frame-count octet 7 are retained. This is raw-octet
inspection, not waveform decoding or profile qualification. The inventory hash
is 70dcc28400f4ca4f5ed04798bda52bb818f79bb38d4bdd5dab078038d3c6ee70.
No row was silently removed. The bounded diagnostic log is
target/validation/djj-export-diagnostic-20261005.log, SHA-256
5e8d4961e8b95fa23dd70cd830aebbe6861209bbfcd1f4db129198483fdc0184.
The initial rejection log is target/validation/djj-export-20261005.log.
No production directory, SciPy natural comparison or new morphology plot exists.
Old immutable evidence was not rewritten.

## Checks and next action

Five focused Rust configuration checks pass. Seventeen development Python tests
pass, including actual Rust single-station export/reference reconstruction,
metadata unit mismatch rejection, unchanged frozen comparison defaults,
request/split/channel failures, deterministic outputs and no-clobber behavior.
Full cargo xtask ci passes: 1,842 Rust tests, 336 selected locked Python tests
(one registered-schema test deselected), 23 immutable-v1 / 30 current-v2 pinned
libmseed cases and 43,785 deterministic parser cases. Formatting, strict Clippy,
Rustdoc/doctests, dependency policy, Python lint/types, typos, actionlint and
taplo pass. Windows x86_64 MSVC, Rust 1.97.0, one test worker.
Source commit: e9bdb489c42ef4ffa225943293c6e6e7d2ff0e10.
Tested/committed source tree: 246b1c29ae0ed47c56ada0aedad602c157ce0c44.
Log: target/validation/djj-development-ci-20261005.log, SHA-256
88871dd8bed4d9b551fc05f26f620fc8ebd254ddd076ff0926e76c220bb99b6f.
No push or merge occurred. Completion assessment retains 21 implemented,
26 partial, 49 not implemented and one superseded row; zero invalid/stale rows,
software_complete=false. Its expected incomplete exit status does not negate the
passing focused/aggregate checks. Retained assessment:
target/validation/djj-development-completion-20261005.json.

Next inspect the rejected header signatures and independently decode representative
natural records, then add only justified development qualification and repeat in
a fresh private output directory. This is an engineering dependency, not grounds
to relax frozen EXP-0017 qualification or to label the Gate A input accepted.
