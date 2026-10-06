# Versioned StationXML count-unit normalization — 2026-10-06

## Defect and implementation

The retained FR.ABJF.00.HHZ provider snapshot declares overall output `counts`,
then `count` at digitizer output and the three FIR stages. The v3 parser
uppercases those into different strings, producing response_unit_chain_mismatch
and unavailable physical values. This is an unsupported spelling convention,
not evidence of a physical-unit change. [FDSN guidance](https://docs.fdsn.org/projects/stationxml/en/latest/overview.html)
recommends singular lowercase count for digital counts; the public documentation
was checked on 2026-10-06. No provider waveform or metadata retrieval occurred.

New explicit ProviderV4 admission uses
stationxml-rs/0.2.4+eew-preflight/4. It retains v3 ASCII/UTC/wide-epoch conventions
and maps explicitly declared COUNT to the existing canonical COUNTS after the
same bounded validation and case normalization. It adds no conversion factor,
unit inference or broader alias table. Missing, scaled, rate and incompatible
units remain unsupported. Raw XML and decoded response identities stay exact;
retained normalized response models and epoch hashes carry the new generation.

Offline waveform normalize/assemble expose --stationxml-admission provider-v4;
legacy-v2 stays their default and provider-v3 stays available. New bounded
development metadata refresh selects v4 and binds it into the retrieval-profile
hash. Stored v2/v3 snapshots reopen under their own identities and reproduce
their old unit interpretation. An existing same-content snapshot cannot be
relabeled or overwritten under another generation.

## Checks and natural records

Two new admission regressions cover a mixed singular/plural chain, supported
spellings, missing/scaled/rate/different units, genuine chain mismatch, raw and
decoded identity preservation, distinct normalized-model/epoch identities and
old-profile behavior. Existing stored-generation tests now reopen v4 and reject
v3 relabeling without changing bytes. The development configuration test checks
that its profile hash selects v4 and differs from v3. Focused results are two
admission, eleven store and two development-configuration tests passing.
The existing bounded arbitrary-byte test also exercises all three
profiles. The terminal aggregate result is recorded below.

The existing eewctl executable runs six serial offline checks: v3 and v4 for
each of the three retained captures. All exit 0 within a 30-second per-process
deadline and 128-KiB output bound. V3 output hashes are byte-identical to the
original September 8 outputs. V4 preserves source, raw/capture/metadata
identities, epoch bounds, sample count, time grid, rate, admitted units and all other
unchanged summary fields; its model and epoch hashes identify the new semantics.

ObsPy 1.5.0 independently reads the exact payloads and metadata. All 1,236
integer sample bits, source times and rates agree. For v4, each declared
481,000,000-count-per-m/s sensitivity produces typed m/s values whose complete
f64 bit hash matches the reference count/sensitivity arithmetic. Each result
retains response_removed=false. This checks the sensitivity-normalization
boundary, not a frequency-dependent response removal or calibrated ground
motion claim. Three 412-sample records are 1,236 unique samples; six runs do not
double the exposure.

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/epos-france/count-unit-normalization-development-20261006.
The execution plan is written before execution and binds exact argv, source
file/binary/script identities, inputs, limits and conventions. All retained
inputs match their pre-execution hashes afterward. Prior results remain intact.
Rights remain Epos-France (1962), RLBP, DOI 10.15778/RESIF.FR, CC BY 4.0 and exposed
development reuse. Evidence is natural-record/component reference checking;
receipt, source-clock accuracy and local UTC quality are unqualified. Monotonic
process duration is not EEW latency. No protected, human/blinded/independent
review, detector accuracy, response-removal, warning or public-use claim follows.

| Private artifact | SHA-256 |
| --- | --- |
| execution-plan.json | 76f324842d2f1ed52f40b87e25c7b4722de5dbf60ce1d3e59a136291963387ee |
| result.json | 1279992b037e33587408e6a549cd8b18eb5f74547e55e9e24c565240d4adc2cd |
| final-candidate.json | b3c67c5ab9b57d8a4f36a25fe8368b5c9cb7b624245476494bf1eca8333e116a |

The result inventories every output hash and exact physical bit hash; the plan
retains source/configuration/input and execution provenance. The original
snapshot SHA-256 is dbf227e7ea7642df3c3e6cd6601a17adf4be00f06d60064ce8a8291edd3b5999.
The original [Steim correction report](2026-09-08-steim-decoder-correction.md)
retains its earlier unavailable verdict; this new result does not rewrite it.

## Integrated candidate and remaining work

Parent source commit: 99b78dcb219b48fa759e55965161ab7317b68dc3.
Committed source: 3a007b564025add15df67c73faa2ea97d8d9fbf1.
Tested/committed tree: d89ea2cdab86feaa64f2ae76a061adf7d6fce80d.
Source changes are confined to versioned admission, its CLI/development consumers,
compatibility/failure tests and the README behavior description. `cargo xtask ci`
exits 0: 1,933 nextest tests, one doctest, 375 selected locked Python tests / one
registered-schema test deselected, 23 immutable-v1/30 current-v2 libmseed cases
and 43,785 deterministic parser cases under the existing smoke configurations.
Formatting, strict Clippy/Rustdoc, dependency policy and repository lints pass.
Platform is Windows x86_64 MSVC, Rust 1.97.0, one nextest worker. The final record
rechecks all 13 planned inputs, six source files and three byte-identical v3
outputs against their anchors.
Log: target/validation/count-unit-final-ci-20261006.log; SHA-256
e7ba3d95539c1dfafa350948193a667791add34913ce9416916c836ab13b2430.
The completion assessment at target/validation/count-unit-completion-status-20261006.json
retains 21 implemented / 29 partial / 46 not implemented / 1 superseded, zero
invalid/stale rows and software_complete=false. Exit 1 is the expected
incomplete-roadmap result.

SC-WN-01 stays partial. The existing count-domain Gate A verdict does not expand
to v4 metadata or a physical/vector path through this check. C1 is not run and
Gate B is not assessed. Full response, resampling, orientation and
picker-consumed physical/three-component qualification remain separate work.
The [93-candidate packet](2026-10-06-candidate-census-inspection-packet.md) still
requires actual human/adjudication input before detector evaluation.
