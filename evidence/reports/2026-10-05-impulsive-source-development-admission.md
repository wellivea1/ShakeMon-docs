# Exact impulsive-source development admission — 2026-10-05

## Result and scope

The exact CI.DJJ.--.HHZ provider P/onset-i reference for event 37829088 is now
bound to newly retained channel-day waveforms and StationXML. The development
exporter accepts an explicit one-station configuration, and the independent
count reference obtains its unit contract from the exact StationXML epoch.
Frozen registered configurations, source sets, profile signatures and results
remain unchanged. The initial DJJ export rejected 440 records outside the
qualified set. The follow-up below independently verifies those records and
adds explicit development pipeline /3; two fresh count replays now pass.
Gate A remains **insufficient evidence** pending the consolidated audit across
the consumed prior GSC/PASC representation and new DJJ scope.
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


## Profile-97 qualification and consumed-path follow-up — 2026-10-05

The new normalized signature is
39495b9151adc561130a2db7c6fa867c038366b144ae1cfe3651e3ce8974d128:
applied correction +97 us, retained reserved octet 70. Selection was fixed from
header bytes before waveform decoding: all 440 microsecond-97 records, first and
last day records, and the provider-reference-containing record and neighbors.
No network requests, new labels or protected inputs were used. The resulting
445 natural records / 182,088 samples match current Rust admission, pinned
libmseed 3.5.4 (commit d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8) and ObsPy 1.5.0
exactly for samples, source identity, start time and sample rate. Rust/libmseed
end boundaries also match. Reference execution retains binary/source/script
hashes, 512-byte records, per-case arrays/warnings and original object offsets;
448-case cap and ten-second subprocess deadlines. The reused current-ingest
probe is rebuilt from retained source against the debug dependency artifacts;
no production decoder change occurs in this increment.

Private reference-97-v1/execution.json SHA-256:
dc9c69271b88576d61c60defff038f29175fa0b2dac7bdf27c2a3820bc15bd93.
Private reference-97-v1/result.json SHA-256:
204a5b3ea2ee4d2dc7bdb58fdc34532414cc40c11ac2ee2f0ba4ee8bf86f1016.
The same retained acquisition/phase identities and rights above still apply.

### Explicit pipeline scope and engineering corrections

The registered six-profile classifier remains unchanged. Development header
inspection adds only the exact new signature after the same secondary-domain
checks. Authored tests prove registered rejection, development acceptance,
unknown correction/reserved-byte rejection, and unchanged quality/frame-count
limits. The count analyzer needed its own explicit opt-in: the earlier
supplemental export failed on an unavailable frame under its old six-profile
scope. QualifiedCountDetectorInputConfig::with_development_profile97 selects
pipeline eew-core/qualified-count-detector-input/3. Default configurations retain
v1/v2 identities and unavailable behavior. Its false flag is omitted from old
serialized configurations, preserving prior shapes. The causal filter,
initialization options, warmup, units and reset policy are unchanged.

The first /3 supplemental retry exposed an exporter check that still expected
the initialization-only /2 identity; it was corrected to bind the actual selected
configuration identity. Python product-statistics validation received an explicit
caller-bound identity while its registered default stayed unchanged. Older
v1/v2 development readers remain available. No failed output is overwritten.
Failure logs: djj-profile97-supplement-export-20261005.log and
 djj-profile97-supplement-repaired-export-20261005.log under target/validation.
These are logged engineering fixes, not a changed scientific threshold.

### Fresh natural comparisons

The arrival window is 17:10–17:20 UTC. Its consumed records happen to use old
qualified profiles, so a separate 16:05–16:15 UTC window also exercises profile
97 end to end. Both reuse the same immutable channel-day and metadata. The latter
configuration has hash
1a7ae6722a02dbe644cf0da3c32530a870e86d9c5778eccd0f0a6d7b994178af.
Both exports qualify all 20,326 headers before sample processing. Rust owns
production counts; independently parsed StationXML and SciPy own the reference.
The reference/inspection selection is frozen before opening candidate values.
Values remain digital counts: no scaling, response removal, orientation,
resampling, lookahead, fitted shift or latency claim is introduced.

| Current /3 comparison | Arrival context | Profile-97 context |
| --- | --- | --- |
| Planned records | 151 | 150 |
| Eligible comparison samples | 53,700 | 54,300 |
| Tolerance violations / failed conditions | 0 / none | 0 / none |
| Best lag (samples) | 0 | 0 |
| Maximum absolute error (counts) | 4.838511813431978e-10 | 5.694378302223413e-11 |
| Normalized RMSE | 4.494486253996162e-14 | 2.812377613358224e-13 |
| Numerical verdict | pass | pass |

The 108,000 eligible samples are historical DSP evidence, not detector accuracy,
continuous exposure or independent waveform decoding of every consumed sample.
The all-440 new-profile reference above is the separate raw-decoder comparison.
No claim that prior v2 GSC/PASC comparisons automatically qualify the new /3
scope is made; consolidate their current representation audit next.

| Artifact relative to private root | SHA-256 |
| --- | --- |
| production-97-v2/manifest.json | 5e3b3dfdacb1791d91aa586965aecabc743778defbdd5a92dd99e195f4a0a201 |
| comparison-97-v2.json | 5693065a38f880fd12d3902ac27fceb283096436b7a904313a370f3331af3fbc |
| production-profile97-v3/manifest.json | 4a89ab0df86a417a655080f075cb2268c196f5f2b455482323cbfc2ef8d53c0a |
| comparison-profile97-v3.json | 26326d800e0c9ec9c61904986e0fd16fb419af26bdf2d46f2b656c108a6e67f3 |
| inspection-97-v1/context-provenance.json | 872bdd9ce4618109af47c9bb21f648fce94935ad95c3f5fa998cb87a649306a4 |

The two reference freezes are af28c8957f427082b2a3d53a12acae61dc549d25c314c137745b68f8524f676b
and bfdbe087b955f2a61a97ed7d53f2ec886ac97a9bd69eccef2bbf6517efd2700f.
The intermediate production-97-v1/comparison-97-v1 artifacts are retained;
current /3 evidence uses the fresh v2/v3 directories above.

### Inspection and limits

Codex performed automated implementation inspection of all 13 current diagnostic
PNGs: seven arrival-window and six profile-window plots, covering quiet/noisy,
catalog context, old/new profile examples and continuity resets. One additional
3,000-sample close-up marks only the uncertain provider P reference (onset code
i), with 2,700 eligible samples. It is derived from the bound native owner times,
with no rounding, picking or morphology inference. Plot SHA-256:
76394fb2481299e5809675fa2b961db0bbb550c2cd5fdb345311de52c2b4c4b9.

Rust/SciPy traces overlap; residuals match the numerical scales above. Eligibility
exclusions after profile/gap resets remain visible, including two 1.5-second
exclusions after the provider-reference time in the close-up. This inspection is
not human, blinded or independent review. Provider onset provenance is retained
without reclassifying the waveforms. No new clipping, physical-motion, warning,
prospective, operational, C1/H2 or protected-evaluation claim is established.

Focused checks: 13 core count tests (including new scope, old anchored
packetization/prefix/station order/restart/reset and atomic failure checks), one
header-classifier regression and 18 development Python tests pass. The latter
includes the explicit owner-profile reader and unchanged registered rejection.
Full cargo xtask ci passes: 1,843 Rust tests, 337 selected Python tests (one
registered-schema test deselected), unchanged 23 v1 / 30 v2 libmseed cases and
43,785 deterministic parser cases. Formatting, strict Clippy, Rustdoc/doctests,
dependency policy, Python lint/types, typos, actionlint and taplo pass.
Source commit: ddf67b09f7535849ef2efce1c05e46b451d9413c.
Tested/committed tree: 39c74f057668b270bf311d38efaa1c486cecd0a3.
Log: target/validation/djj-profile97-final-ci-20261005.log, SHA-256
87f5b265869417ed6f295cb6183240350ef544588d41e9318506cb661ddb775f.
Original six acquisition/configuration artifacts and five downloaded objects
were rehashed unchanged. No push or merge occurred. The initial aggregate above
remains historical. Next consolidate the prior GSC/PASC and current DJJ consumed
scope, then audit Gate A's requirements; no detector tuning precedes that pass.

Current completion assessment: 21 implemented / 26 partial / 49 not implemented /
one superseded, zero invalid/stale rows, software_complete=false. Retained JSON:
target/validation/djj-profile97-completion-20261005.json. Its expected incomplete
exit status does not fail this completed increment or satisfy the full campaign.
