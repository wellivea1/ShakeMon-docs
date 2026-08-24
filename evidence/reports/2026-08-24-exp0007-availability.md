# EXP-0007 availability-first result — 2026-08-24

## Verdict and scope

The listing transport and deterministic reconciliation engineering gate is
**E: pass**. The exact EXP-0007 corpus-availability gate is **fail/stop**:
21 of 27 frozen objects resolve, while all six GSC strong-motion objects for
2017-234 and 2017-262 are absent. The resolved manifest is not transfer-ready,
so no acquisition command, new object-body request, Stage 1, or Stage 2 ran.

This is direct observation of bounded public archive listing metadata plus
class-6 component/provenance evidence. It is not waveform availability at
another key, scientific suitability, detector performance, transport latency,
warning time, or operational evidence. DSP Gate A and C1 remain `insufficient
evidence`; no software-completion row changes state.

## Frozen lineage

Internal PR #49 merged the pre-access registration as
`564516a3de81c13af71da4c07cac388db55a3712` before the network request.
The execution used public code `32f39ebec1e0cd6579e523dea3a684fbc169072a`,
tree `ce4cf799c71756a34e8e38c82bb63eff0b60c5be`.

The exact inputs were:

- request SHA-256
  `291481bc04b1050a13100b5065c3731f9fa6794688f216185be54d21d2ffc187`;
- execution-registration SHA-256
  `654721565b4d4f56a60f6303baff2ce8961f52c05361f0ff483ff4875028a033`;
- plan `ci-gate-a-development-2017-010-011-234-262-v1`;
- two stations, four UTC days, eight station-days, 24 waveform objects, two
  StationXML objects, one annual catalog, 27 total objects, and 11 listings;
- 38 listing-plus-object operations before retries against the frozen 1,000-
  operation cap.

No station, location, channel, day, event, interval, floor, edge rule, reference
threshold, or claim boundary changed after the listing result.

## Listing execution

At `2026-08-24T12:38:10Z`, the bounded fetcher issued all 11 exact
`ListObjectsV2` requests over platform-trust TLS. Every response was HTTP 200
and `application/xml`. The run retained 33,314 bytes of exact listing XML
privately, representing 117 listed objects, and recorded:

```text
TLS:                         TLS 1.3
ciphers observed:            AES-128-GCM and ChaCha20-Poly1305 TLS 1.3 suites
HTTPS requests:              11 planned / 11 actual
redirects / retries:         0 / 0
proxy / plaintext fallback:  false / false
object payload requests:     0
warning capability:          false
```

All pages reported the same peer-certificate SHA-256
`02a57013852996d8db484013c1fc733a17f23558e705f596c7ded196fee0f765`.
The client validated request/response identity, TLS evidence, exact prefix,
media type, body bounds, non-truncation, and reconciliation before atomically
promoting the private output directory.

## Exact reconciliation result

The snapshot found 21 planned objects and six absent planned objects. It also
observed 96 objects under the narrow station/day prefixes that were not planned;
they were counted but never admitted or used as alternatives.

| Station | UTC day | Planned streams | Resolved | Resolved bytes |
| --- | --- | ---: | ---: | ---: |
| GSC | 2017-010 | 3 | 3 | 19,569,664 |
| GSC | 2017-011 | 3 | 3 | 19,655,680 |
| GSC | 2017-234 | 3 | **0** | 0 |
| GSC | 2017-262 | 3 | **0** | 0 |
| PASC | 2017-010 | 3 | 3 | 39,150,080 |
| PASC | 2017-011 | 3 | 3 | 39,598,080 |
| PASC | 2017-234 | 3 | 3 | 40,664,064 |
| PASC | 2017-262 | 3 | 3 | 46,370,816 |

The six absent identities are GSC empty-location `HNE`, `HNN`, and `HNZ` on
both 2017-234 and 2017-262. StationXML and the annual catalog resolve. The 21
resolved objects total 225,213,673 bytes, below the 40 GiB cap, but a partial
byte total cannot override exact-key absence.

The deterministic manifest verifier returns `ok` for manifest identity while
also reporting six unresolved objects and `transfer_ready: false`. That `ok`
is not an acquisition approval. The resolved request matches the canonically
sorted frozen request except for the added observed availability block.

## Exact private evidence identities

The listing bodies and complete outputs remain outside every Git worktree. The
non-reconstructive identities retained here are:

| Artifact | SHA-256 |
| --- | --- |
| fetch report | `92777b13756298372425cf98c0b45f41d9ba7cb1f3b5bd7a5a40b4fa0c19cf49` |
| listing plan | `17ed85b2beff3d91bc0f0def83251f8c5c7460b54375dbcd57f578935b994883` |
| snapshot report | `0c5ecf10c654148fa397ad42556648b839914fc9a10f547ff649bb152b34b0f7` |
| resolved request | `1e3ad0dc9cb64e60184011caabd09821c2f65ffec74acad7ddca0e75f69f65dc` |
| unresolved manifest | `b8c2fe8b4ce88e9d54bd484edbf573ab353b4c59b9363e80007210898c9c4a40` |

The paired JSON report retains each page's response-body hash, byte count, and
listed-object count without copying the XML or a local path.

## Stop behavior and validation

The registered rule says an unavailable exact key kills acquisition for this
request and does not authorize a nearby day, channel, station, or unplanned
object. The implementation behaved accordingly. `acquire` was not invoked;
zero new waveform, StationXML, or catalog body requests occurred.

The exact current public tree passes all 60 focused
`eew-scedc-manifest` tests, covering deterministic planning, listing coverage,
TLS/request refusal, missing/unplanned keys, transfer budgets, acquisition stop
conditions, private storage, hash/receipt resume, metadata/catalog admission,
and no-clobber behavior. The earlier complete `cargo xtask ci` at the same
public tree remains green; this internal evidence-only update changes no public
source.

## Rights, publication, and claims

The request remained within ADR-0031 and used the accepted
`scedc-aws-direct-grant/2026-08-16`, SCEDC DOI `10.7909/C3WD3xH1`, and CI
network DOI `10.7914/SN/CI` boundary. No credentials, dataselect polling,
Japan asset, new provider, dependency, model, coefficient, signing material, or
publication exception entered the run.

Exact listing XML remains private. This report records only source identities,
hashes, counts, sizes, and the negative availability result. It contains no
private path, waveform value, StationXML/catalog body, phase label, corrected
value, reconstructive window, or detector output.

## Decision and next action

EXP-0007 stops at availability. Do not acquire its partial 21-object result and
do not substitute any of the 96 unplanned observations. Its event-rich PASC
objects being present does not satisfy the registered paired broadband/strong-
motion corpus.

Retain the private listing evidence and this negative result. The next bounded
action is to register a separate replacement event-rich strong-motion station/
day request before any additional listing query. Candidate selection may use
this listing result and already acquired catalog/metadata, but the replacement
must have its own exact station, channels, days, events, intervals, rights,
limits, and stop rules before access.
