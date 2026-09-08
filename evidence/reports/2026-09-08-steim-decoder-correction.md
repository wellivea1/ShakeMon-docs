# Steim decoder correction — 2026-09-08

## Result and scope

The corrected current Rust decoder matches pinned libmseed 3.5.4 on all accepted
cases in a 64-case development check. The suite contains 33 authored positive
cases, 18 malformed cases and 13 natural records totaling 6,520 samples.
ObsPy 1.5.0 also agrees on the accepted miniSEED 2 records. Exact samples, source,
record start/end and original content identities are checked. This is component
and historical input-reference evidence without a latency or detector claim.

The 13 natural records include six saved FR.ABJF.00.HHZ records, one record for
each of six observed CI.GSC.--.HNZ header profiles, and the first CI.PASC.00.HHZ
record of a previously consumed development window. The explicit legacy reader
differs from the references on 12 of these 13 records, including all seven
Southern California records. Existing conditioning results must therefore be
regenerated under the corrected parser; they are not current Gate A evidence.

## Implementation and regression coverage

[ADR-0084](../../decisions/0084-versioned-project-owned-steim-decoding.md) owns
the boundary and compatibility decision. Current admission uses the existing
strict header/CRC checks and project-owned Steim-1/2 sample decoding. It preserves
X0, ignores D0, fixes little-endian byte/halfword lane order, uses explicit 32-bit
wrapping and checks the last sample against Xn. It preserves original captures.
The selected parser identity is recorded in every admitted output.

Seven added Rust tests cover nonzero D0 in miniSEED 2/3, big/little byte order,
every Steim-2 packing width, signed endpoints, Steim-1 halfwords, wrapping,
frame boundaries, sample-count truncation, Xn/control/dnib failures, exact legacy
reproduction and bounded arbitrary packing. Existing miniSEED and normalization
tests pass. Source commit: 3ab1018f0038180dbd999823e8fb3d4ad88227b0;
tree: f316760e8e5c826aab2d9973a2f42a4029018d26. The complete local aggregate passes
1,808 Rust tests, 334 selected Python tests / one deselected schema test,
23 immutable-v1 and 30 current-v2 libmseed cases, and 43,785 parser smoke cases.
Log: target/validation/steim-correction-ci-20260908.log; SHA-256
f458fa6acde6e122d1ad149a7b40c7be4c1bc9006416b9aa9f48a77d8f50c0bb.
Windows x86_64 MSVC, Rust 1.97.0; one test worker. This finite check is not
independent review, sanitizer qualification or a scientific Gate A pass.

The external reference uses the same public admission API as production through
a small offline Rust probe. Its headers are copied from existing authored
conformance fixtures; compressed payloads are independently specified literal
words with nonzero D0. The dependency encoder does not author these payloads.
There is no fitted offset or oracle adjustment in any passing comparison.

## Negative cases and warnings

All 18 malformed cases are rejected by current Rust admission. Twelve are also
rejected by libmseed. The six stricter cases are Xn disagreement and reserved
control flags in the three tested format/order combinations. These stricter
dispositions are explicit; a libmseed warning is not interpreted as verified
sample integrity. Truncation and undefined packing remain unavailable.

ObsPy warns about inconsistent word order for authored miniSEED 2 cases with a
big-endian fixed header and little-endian payload. Exact warning strings are
retained with the case results; both software references agree on their samples.
The first execution printed that warning. A second execution records warnings
per case without changing inputs, decoder code, comparison criteria or verdicts.
Both executions are retained.

## Natural inputs and immutable evidence

No acquisition occurred. Original France capture manifests/envelopes and payload
hashes were verified before extracting the 512-byte miniSEED records. The same
provider rights, private storage and clock limits apply as in the retained
metadata integration. Receipt UTC remains unqualified.

Southern California selection uses the prior production manifest
778db4c2f69843070218474e2e9b3cbea880fbd5231d74bd7333468ee61c816f and admitted-count
artifact 29e9d8ee022dbd93e2f3596acee0c0f3d3c85579f1c31c1dab6bf0598b6db45a.
The 30 candidate source objects total 305,730,560 bytes. Required full-object
hashes and exact selected record hashes/offsets are verified before comparison.
This is permitted development reuse; no data is represented as an untouched
holdout, new exposure or independent human review.

Final private reference directory:
C:/Users/Guardian/Documents/seismic-corpus-private/steim-correction-20260908T152652Z.
Its result SHA-256 is
723a6f621ab142ee7e3181aed089c47ab7a6b1a151634cc4c736f212b9cdbfbb.
The execution record binds script, probe source/binary, source files, oracle
source/binary, library commit and limits; case records retain original inputs,
all decoded arrays, warnings and comparison outcomes. The preceding execution
20260908T152435Z has result
1bb9579533a579c0ab91beae601ba832e9e1a2960f181545c4d27e4405acf038.

The actual eewctl normalization path also reprocessed the three previously
failing France records. All 1,236 samples now match ObsPy with exact metadata
dates, rates, units, identity and timing. Result directory:
C:/Users/Guardian/Documents/seismic-corpus-private/epos-france/
stationxml-provider-conventions-20260908T151859Z; reference result
obspy-reference-20260908T151942Z.json has SHA-256
2987459f49ef8843df14da612a9f7ab5aec50fc632919916bfe12ce34206646c.
Physical calibration remains unavailable due to response_unit_chain_mismatch.

## Remaining work

Bind the selected decoder identity into qualified-count basis provenance and
reset logic, then rebuild and compare the development outputs under the corrected
parser. The current QualifiedCountInputBasis and StreamBasis omit that identity;
this downstream integration gap is not closed by an admitted-record parser tag.
Retain all older positive and negative artifacts. Gate A remains
insufficient; its exact-source impulsive morphology gap is also unchanged.
No detector tuning, protected comparison, prospective/operational qualification,
external review, public warning or protective action is established here.
