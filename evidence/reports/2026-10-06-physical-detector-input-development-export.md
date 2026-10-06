# Picker-consumed physical development export — 2026-10-06

## Implementation and scope

The station picker consumes the canonical three-component DetectorInputFrame
path. The prior count-domain exports cannot qualify that path. The new
event-rich-physical-detector-input-development-export command reuses the existing
product-owned coverage-watermark replay: normalization, component assembly,
health, response correction, resampling, orientation and coherence. It retains
the exact corrected inputs used by the resampler in completed frames; it does
not recompute or change any DSP operation, stage order, summary identity or math.

The distinct configuration/runner/result identities are
eew.physical-detector-input-development-run-configuration/1,
eew-core/physical-detector-input-development/1 and
eew.physical-detector-input-development-production/1. They authorize ordinary
exposed development reuse, not a registered Stage 2 trial or scientific gate.
The existing registered exporters, count profiles, released readers, immutable
results and qualification criteria remain intact. Shared request validation
preserves the previous count export's checks and declaration semantics.

The new atomic, no-clobber JSON export must be outside Git. Limits are two
intervals, one or two stations, native 100 Hz / target 50 Hz, 16,384 frames,
32,768 retained records, 16,384 samples per record and 128 MiB. Existing archive
replay bounds also apply. Cumulative value serialization and final output size
are checked. Records are cached by a domain hash over object key/content,
archive ordinal, receipt and metadata epoch. Every consumed slice carries its
owner, raw record hash, source/window indices and observed time grid. Rejected
inputs and readiness barriers remain in the replay ledger.

Exports retain original integer values or exact f32/f64 bit arrays, scalar
sensitivity values, joined metadata/response models, corrected and resampled
series with bases, canonical Z/N/E values with validity, stage summaries and
unavailable states. Derived nonfinite values are refused. The new archive hash
formatter preserves the existing empty capture_manifest_sha256 marker; it does
not invent a transport capture. The registered formatter stays strict and all
other hash fields retain their validation.

## Checks and retained natural attempts

Fifteen product invariance tests check that retained correction summaries and
value identities are the exact inputs consumed by resampling across existing
packetization, interleave, restart, gap, component, unit and timing cases. Four
export tests pass: full synthetic pipeline values/ownership and claim limits;
no-clobber, hash/protected-role refusal; original floating-point bit preservation;
byte/overflow refusal and the narrowly scoped archive absence marker.
Synthetic success is component/fault evidence, not natural qualification.

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/physical-detector-input-development-20261006.
The same five retained SCEDC objects (45,396,095 bytes), original acquisition
receipt, exposed development request and source-terms identity
scedc-aws-direct-grant/2026-08-16 are reused. No provider contact, protected
access, acquisition, public redistribution, threshold tuning or selection occurs.
Each export plan is saved before execution with exact argv, configuration, source,
binary/script and input hashes, a 300-second deadline and fixed export bounds.
All planned inputs and eight source files match their hashes afterward.

1. V1 declares 2017-03-14 17:08–17:23 UTC and retains the copied 8.300 ms station
   phase. It exits 0 with zero frames: all 712 selected records meet a
   phase_mismatch barrier, plus three end-of-input barriers. This negative
   result remains unchanged.
2. A header-only inventory finds 8.394 ms and 8.396 ms phases. V2 uses their
   8.395 ms midpoint, within the existing 1 microsecond residual semantics for
   both bins. Original sample times, timing tolerance, metadata, waveforms and
   criteria are unchanged. V2 exits 1 at the unchanged 128 MiB value budget;
   no partial production file is published. Its plan, execution and error remain.
3. V3 takes the first 120 seconds of that same declared block, 17:08–17:10 UTC,
   without amplitude-based selection or a relaxed limit. It exits 0 and exports
   22,985,714 bytes: 96 records, three metadata epochs, 125 frames including
   complete-record boundary padding and 465 owner-linked slices. The 119
   fully-inside windows remain unavailable and fail the unchanged 30,000-sample
   readiness floor. The replay records 122 coverage-ready / 125 decided windows,
   three unavailable windows and two end-of-input barriers.

ObsPy 1.5.0 independently decodes all 96 records (32 HHE / 34 HHN / 30 HHZ).
All 37,231 integer samples, raw record hashes, source/header times, 100 Hz rates,
end times and original bit hashes agree. Independently read sensitivity metadata
and count/sensitivity arithmetic reproduce every scalar m/s bit and complete
value hash. All 465 slice owners resolve within the original arrays. The
StationXML reader emits one existing invalid-URI warning for network code CI;
there are no raw record decoder warnings. Integrity checks pass and originals
remain unchanged.

Every one of the 373 response-correction channel rows refuses DJJ's declared
0.03 Hz sensitivity frequency under the existing 0.5–20 Hz correction profile.
Corrected/resampled samples and canonical vectors are absent, with typed reasons
retained through downstream stages. Scalar values retain response_removed=false.
This is a concrete limitation of the current consumed path, not a physical or
vector Gate A pass. No tolerance, response model or scientific criterion was
changed to force admission. Full response/resampling/orientation qualification
has insufficient evidence on these inputs.

Evidence class is historical natural-record/component reference checking with
source-header sample times, synthetic archive processing clocks and record-end
availability. Header precision does not qualify source-clock accuracy. Local
UTC, observed transport arrivals, receipt latency and warning opportunity remain
unqualified; monotonic process duration is not EEW latency. No human, blinded
or independent scientific review, picker labels, accuracy, public warning or
operational qualification is claimed. The 93-candidate review dependency remains.

| Private artifact | SHA-256 |
| --- | --- |
| execution-plan-v1.json | d17f90285719e3a6fa88814a65b909f264ce3b3686a862e538dab977463d1ede |
| production-v1.json | f55bed01aa6ec9b2dd1627a81a548defb2e32e9a493c65cfebcc2f69a02eb1bd |
| header-phase-inventory-v1.json | dea62c39aebd66f42769a8db5bcd0d2bf44b8c763a5cbbddba43ee6c76a7e1a5 |
| execution-plan-v2.json | 5e9835b1b79342ef3f425578e02b391ea917ffd576a442ab7587cf41d22d3ef3 |
| execution-v2.json | 89aaadc9fa9ee6850b1beddfa43f9bd0c35914b725e81466deb7c895a260c464 |
| execution-plan-v3.json | acb12d07467f3b8103aa8cf2628e99eab3766cd2ea01e27c3f43253d41bdd489 |
| configuration-v3.json | 256d705b2744c13255d6d0f6026deeaaa3e7d7ce686667d9bd8062c8aef33822 |
| production-v3.json | e83c51f586140cd3eb2abd6fd453154846acb3724d8c22a4e632fcf8f9ce9dce |
| natural-check-plan-v3.json | 26d5d820bd79bc9e4c86ce59e787e3daff376a09d01419e0c7951031ce3a38dc |
| natural-check-result-v3.json | 3af498ee8cd01fafa2fed4f3aad0d220e61120db99c60de4a7c9c120ef906077 |

The plans inventory source/input identities. Binary SHA-256:
02c52b33a79573e93786dd7a132d09b0b1a823227a014ccede49bf6b51d96195.
Acquisition receipt SHA-256:
ccc410db032fa85a20d8ef5181f6ad581cbd94b2d7cd2701f6d0644447feba1c.

## Integrated candidate and continuation

Parent source commit: 3a007b564025add15df67c73faa2ea97d8d9fbf1.
Committed source: f2c27f404fca9526b1c05b033bfca5dfe475be27.
Tested/committed tree: 6c4aa8b1a1007b1ac575a3a038dd384f99c458af.
The source worktree is clean. No push or merge occurred.

The final cargo xtask ci exits 0: 1,933 nextest tests, one doctest, 375 selected
locked Python tests / one schema-dependent test deselected, 23 immutable-v1 /
30 current-v2 libmseed 3.5.4 cases and 43,785 deterministic parser cases.
Formatting, strict Clippy/Rustdoc, dependency policy and repository lints pass.
Platform is Windows x86_64 MSVC, Rust 1.97.0, one nextest worker. Separately,
all 60 gate_a_coverage example tests pass, including the new exporter tests,
registered format/claim boundaries, development scope and existing replay paths.
Fifteen extended product invariance tests also pass in the aggregate.

Log: target/validation/physical-development-final-ci-20261006.log; SHA-256
a2fad90d179e8ea2c175aa5b0538f7a658f7bcfa4ba2b7e0ec871d7cb1a44cbe.
Example log: target/validation/physical-development-example-20261006.log; SHA-256
0aebee5bb7941f35eaf89e7ad34355a36a3069e5b4b79b5f565784eb4095b1f3.
The completion assessment at
target/validation/physical-development-completion-status-final-20261006.json retains
21 implemented / 29 partial / 46 not implemented / 1 superseded, 97 total /
96 required, zero invalid/stale rows and software_complete=false. Its exit 1 is
the expected incomplete-roadmap result. The campaign remains active.

Private final-candidate.json SHA-256:
25a011a4afb4365489f8d5c09417b335f0838c1b1cd39ac7445f409d47d97130.
It rechecks eight source files, eight planned inputs and preserved version 1,
inventories the retained artifacts and binds the tested tree, both terminal
test logs, completion assessment and locked reference environment. Ten artifact
table hashes and 181 local document links pass checks; STATUS is 148 lines.

SC-WN-01 remains partial, count-domain Gate A keeps its previous scoped verdict,
C1 is not run and Gate B is not assessed. Next inspect and implement a defensible,
versioned response-correction treatment for the observed out-of-passband
sensitivity anchor, with analytical/reference and failure checks before repeating
the unchanged natural block. Do not expand a qualification verdict merely
because exact unavailable states can now be exported.
