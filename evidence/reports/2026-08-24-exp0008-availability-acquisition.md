# EXP-0008 availability, acquisition, and receipt binding — 2026-08-24

## Verdict and scope

The exact EXP-0008 availability, integrity, and structural-admission engineering
gate is **E: pass**. All 33 frozen objects resolved, the manifest became
transfer-ready, all 33 object bodies were retrieved and hash-verified, and an
offline resume pass rehashed the complete object set without a network request.
The exact request, resolved manifest, acquisition receipt, every object hash,
metadata/catalog admissions, registered execution criteria, and claim limits
are now frozen in an additive corpus receipt binding.

This is direct bounded public-archive transport observation plus class-6
component/provenance evidence. Structural admission proves record identity,
bounded parsing, exact metadata joins, and raw continuity accounting. It does
**not** prove candidate-valid exposure, morphology, detector or picker quality,
response-correction accuracy, captured or modeled latency, warning time, or
operational suitability. Stage 1 and Stage 2 remain unrun, and DSP Gate A and C1
remain `insufficient evidence`.

## Frozen lineage

Internal PR #51 merged the pre-access EXP-0008 registration as
`e961421c4efa6ae245347374f145a29be5735eba` before any EXP-0008 listing or
selected-day waveform access. The execution used public code
`32f39ebec1e0cd6579e523dea3a684fbc169072a`, tree
`ce4cf799c71756a34e8e38c82bb63eff0b60c5be`.

The frozen identities and caps were:

- request SHA-256
  `32bb77231bdf3b685ab527d4671d48af178e77a96a2def03f42d273eaf878606`;
- execution-registration SHA-256
  `9767634ef9660b262ee9bf4283e02a795750afd7127f9e6ef3d205b6d05dfcb6`;
- plan `ci-gate-a-development-2017-010-011-041-046-073-v1`;
- GSC empty-location `HN[ZNE]` and PASC location `00` `HH[ZNE]` on
  2017-010, 011, 041, 046, and 073;
- 30 waveform objects, two StationXML objects, one annual catalog, 33 total
  objects, and 13 exact listing requests;
- 46 listing-plus-object operations before retries against the 1,000-operation
  cap and 40 GiB transfer cap; and
- catalog-selected events `37580807`, `37583871`, and `37828544`, with every
  Stage-1 floor, interval, edge, ordering, equality, output, and privacy rule
  unchanged.

No selected-day sample value, continuity result, corrected value, reference
value, detector output, candidate-valid count, or scientific result was
observed before that freeze.

## Exact availability result

At `2026-08-24T13:19:09Z`, the bounded fetcher issued all 13 registered
`ListObjectsV2` requests. Every response was HTTP 200 XML over TLS 1.3 with
`TLS13_AES_128_GCM_SHA256`. All pages reported peer-certificate SHA-256
`02a57013852996d8db484013c1fc733a17f23558e705f596c7ded196fee0f765`.
There were no redirects, retries, proxy uses, plaintext fallbacks, or object-body
requests during listing.

The reconciliation found all 33 planned objects, zero absent objects, and 138
additional observations under the bounded prefixes. Those unplanned objects
were counted but never substituted or admitted. The exact planned object set
totals 325,935,849 bytes, remains below the frozen cap, and produced
`transfer_ready: true`. The 13 listing bodies remain private; their ordered
non-reconstructive page-set SHA-256 is
`bc3f40c7162aca0031398ba7637536c6b3d2d572b164f86cb01c95da743d46ad`.

## Exact acquisition and offline verification

From `2026-08-24T13:20:13Z` through `13:20:55Z`, the authorized acquisition
issued exactly 33 HTTPS object requests. All 33 returned HTTP 200, their strong
listing and response ETags agreed, and their received sizes and SHA-256 values
matched the receipt. The run transferred exactly 325,935,849 bytes with zero
skips, failures, redirects, retries, proxy uses, or plaintext fallbacks.

The resolved manifest SHA-256 is
`4fa52685b6ce90753294c65b48cfea821d6bcf3dd38ca99b0749d58a69b4a6fe`.
The acquisition receipt SHA-256 is
`8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`.
The ordered `key|size|content-sha256` object-set SHA-256 is
`a078d918778a225da5ba16817072ad712f8e3f028cbb2f1b7651662900e50154`.

A second acquisition invocation used the receipt-bound resume path. It rehashed
all 33 retained payloads, issued zero HTTP requests, transferred zero bytes, and
reported zero failures. Its verification-receipt SHA-256 is
`fbe8649d999391b56d90713a1febbbbc9c09f8eb8d689064ec4124e2407e63bf`.
All provider payloads remain outside every Git worktree and are not authorized
for public redistribution.

## Structural admission

The bounded public parser produced one private inventory per waveform object:

```text
waveform objects:                 30
waveform bytes:                   305,730,560
records admitted / rejected:      597,130 / 0
samples described:                259,054,072
raw gap / overlap transitions:    63,415 / 63,410
minimum component-day coverage:   0.993034
```

The inventory-report set SHA-256 is
`ea6d12c306eb561d1177c2bd200f0a5de2882218a915f2cf8c65a562cac10136`.
Gap, overlap, sample, and coverage counts are structural recordization facts
only. They are not detector-eligible denominators, morphology labels, or a
scientific quality verdict.

| Station | UTC day | Objects | Bytes | Records | Samples | Raw gaps | Raw overlaps | Minimum coverage |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| GSC | 2017-010 | 3 | 19,569,664 | 38,222 | 25,919,286 | 4,492 | 4,490 | 0.999965 |
| PASC | 2017-010 | 3 | 39,150,080 | 76,465 | 25,774,783 | 8,734 | 8,731 | 0.993034 |
| GSC | 2017-011 | 3 | 19,655,680 | 38,390 | 25,920,000 | 4,217 | 4,217 | 1.000000 |
| PASC | 2017-011 | 3 | 39,598,080 | 77,340 | 25,920,000 | 7,874 | 7,874 | 1.000000 |
| GSC | 2017-041 | 3 | 19,582,464 | 38,247 | 25,920,000 | 4,653 | 4,653 | 1.000000 |
| PASC | 2017-041 | 3 | 42,262,528 | 82,544 | 25,920,000 | 8,859 | 8,858 | 1.000000 |
| GSC | 2017-046 | 3 | 19,630,080 | 38,340 | 25,920,000 | 5,006 | 5,005 | 1.000000 |
| PASC | 2017-046 | 3 | 42,504,192 | 83,016 | 25,920,000 | 6,198 | 6,198 | 1.000000 |
| GSC | 2017-073 | 3 | 20,685,824 | 40,402 | 25,920,000 | 4,876 | 4,876 | 1.000000 |
| PASC | 2017-073 | 3 | 43,091,968 | 84,164 | 25,920,003 | 8,506 | 8,508 | 0.999989 |

The two exact StationXML admissions resolve every admitted record uniquely:

| Station | Waveform joins | Records | Unique | Unresolved | Ambiguous | Rate mismatch | Report SHA-256 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| GSC | 15 | 193,601 | 193,601 | 0 | 0 | 0 | `74b9b68e88e7ba6c401dad8b96e4f05a79ae325114618541a048b929447fab29` |
| PASC | 15 | 403,529 | 403,529 | 0 | 0 | 0 | `4baefc60a673c405a1e6212069b8f6a61a55b5d4097d0de0139248809939cf18` |

The acquired annual catalog retains SHA-256
`912c84f31fd062450fc5269293b751edbfbeded15419dcfa5e0359808dfe000d`.
Its admission parsed 16,344 events with zero rejected rows and reproduced the
three pre-registered selected event identities. The admission-report SHA-256 is
`4dbe2325eb5607fb561be5327cfe39deed466e5169cd01d90e18fc890cead072`.
Catalog proximity remains context, not phase truth or detectability evidence.

## Receipt-bound execution registration

The additive machine binding is
`evidence/experiments/EXP-0008-early-epoch-event-rich-gate-a-receipt-binding.json`,
SHA-256
`d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`.
It records all 33 exact keys, kinds, sizes, and content hashes; every private
artifact identity; the structural totals; the acquisition environment; the
registered four-run Stage-1 order; and unchanged claim limits. It contains no
private path or provider payload.

The same binding records a necessary stop before scientific execution: public
commit `32f39eb` does not implement
`eew-core/event-rich-coverage-watermark-gate-a-replay/1`, and no exact Stage-1
command is frozen. The existing `gate_a_coverage` example is EXP-0005-specific:
it hard-binds a different receipt and plan, admits only the first 400 records per
channel, and lacks the registered five-interval filtering contract. It cannot
be relabeled or used for EXP-0008. A public runner implementation plus additive
commit/tree/command/package binding is required before any Stage-1 invocation.

An exhaustive local reconciliation passed 82 assertions and rehashed every one
of the 33 retained objects. It checked the request, registration, public tree,
Cargo lock, toolchain, all private artifact hashes, every listing and object
transport receipt, exact counts and bytes, the manifest/receipt/resume chain,
object-set identity, all inventory aggregates, metadata joins, catalog
selection, stage state, claim limits, and absence of private paths.

The exact current public tree also passes all 60 focused
`eew-scedc-manifest` tests. Its earlier complete uninterrupted local gate remains
green at 1,397 nextest tests and 28,107 fuzz-smoke cases. This milestone changes
no public source.

## Rights, publication, and claims

The request remained within ADR-0031 and the accepted
`scedc-aws-direct-grant/2026-08-16`, SCEDC dataset DOI `10.7909/C3WD3xH1`, and
CI network DOI `10.7914/SN/CI` boundary. No credential, dataselect polling,
Japan artifact, new provider, dependency, model, coefficient, signing material,
or publication exception entered the run.

Only non-reconstructive hashes, counts, sizes, transport facts, structural
aggregates, source identities, and claim limits enter Git. No waveform value,
StationXML/catalog body, local path, phase label, corrected value,
reconstructive derivative, or protected scientific output is published.

## Decision and next action

Availability, exact acquisition, offline re-verification, structural admission,
and receipt binding pass. This authorizes only the already registered Stage 1;
it is not a Stage-1 or scientific pass. No software-completion row changes
state: the matrix remains 20 implemented, 26 partial, 50 not implemented, zero
externally blocked, and one superseded.

Merge this corpus receipt binding. Then implement and synthetically validate the
registered event-rich runner without changing the frozen stations, days,
intervals, phase, floor, edge rule, equalities, limits, or claim boundary.
Publish its public commit and freeze an additive exact commit/tree/command/
package binding. Only after that merge may the four value-free Stage-1
invocations run in their frozen order—GSC isolated, PASC isolated, GSC then
PASC, and PASC then GSC—with atomic private outputs and no partial-result
inspection. Stage 2 remains prohibited unless both stations meet the frozen
floor and every Stage-1 invariant passes.
