# Qualified-count decoder lineage and renewed development comparison

Started: 2026-10-04; final validation: 2026-10-05 (America/New_York).
Scope: the completion campaign's
count-input integration after [ADR-0084](../../decisions/0084-versioned-project-owned-steim-decoding.md).
This is historical scientific replay without latency claims plus authored
component/failure tests. The comparison clock is the retained sample timestamp;
the processing clock is injected. No arrival latency or runtime speed is scored.

## Implemented boundary

`QualifiedCountInputBasis` and internal `StreamBasis` now carry
`miniseed_parser_identity` from the admitted record. The field participates in
the existing serialized basis content hash. Raw/profile identities alone cannot
distinguish two interpretations of the same bytes. Decoder changes produce
`decoder_identity_changed`, clear causal state and restart warmup and the
first-sample anchor. Existing reset ordering remains stable.

The development manifest declares the current decoder and the independent
reader checks each input basis against it before reconstructing references or
opening candidate values. The field is an additive extension: released bases
and manifests without it remain readable, with unknown decoder lineage rather
than an inferred identity. Known legacy/current identities remain explicit.
Filter/pipeline identities, coefficients, passband, warmup, sample timestamps,
units and numerical tolerances are unchanged. `zero_state` chooses initialization,
not legacy decoding. Immutable outputs and released reader paths are retained.

Authored checks switch between `LegacyV1` and `CurrentV2` in both directions,
under both initialization modes. They retain identical raw/profile hashes for
alternate interpretations, observe the public decoder reset, restart warmup
and replace the anchor with exact source ownership. Python checks cover
decoder disagreement, explicit lineage requirements and the released field shape.
The updated evaluator also reads the unchanged old main production directory:
815,715 eligible legacy-decoded samples still pass its conditioning comparison,
with `miniseed_parser_identity=null`. Its fresh compatibility result does not
qualify corrected admission. The log retains ObsPy's inventory warning that
`CI` is not a valid URI; no warning or old artifact was suppressed or replaced.

## Development input and retained execution

The same 33 SCEDC development objects were rehashed: 325,935,849 bytes, no
discrepancy. Rights remain `scedc-aws-direct-grant/2026-08-16` under
[ADR-0031](../../decisions/0031-ci-corpus-source-and-retrieval-budget.md).
The request selects the already exposed development population. No provider
acquisition/contact, protected access, redistribution or named frozen run occurred.
Payloads, sample sidecars and diagnostics remain outside Git.

The fresh private run is `qualified-count-decoder-development-20261004` under
the existing SCEDC namespace. It records source base `3ab1018f0038180dbd999823e8fb3d4ad88227b0`,
candidate file/executable hashes, exact inputs and prior artifact hashes.
The export precedes the TLS dependency update described below. Subsequent changes
were test formatting, documentation and those TLS dependency pins; count/DSP
processing is unchanged and no provider/TLS path is exercised by this replay. The
[previous anchor result](2026-09-05-first-sample-anchor-development-review.md)
and all 86 artifacts in its private run are verified unchanged.

Main processing qualified 197,683 headers and consumed 2,134 records;
supplemental processing consumed 900 records from the same two configured
header-selected intervals. No slice or threshold was dropped or changed.

## Numerical result and effect of corrected admission

The independent SciPy realization reconstructs constant-prehistory SOS state
from admitted raw counts; it does not independently decode the waveform.
The [Steim correction evidence](2026-09-08-steim-decoder-correction.md)
owns independent decoder checks on 13 natural records/6,520 samples and authored
cases. This renewed comparison qualifies the consumed conditioning realization,
not an additional independent decoder check across every selected sample.

| Selection / stream | Eligible samples | Maximum absolute error, counts | Tolerance violations | Best lag, samples |
| --- | ---: | ---: | ---: | ---: |
| Main GSC HNZ | 424,006 | 2.74655e-10 | 0 | 0 |
| Main PASC 00 HHZ | 391,709 | 2.77942e-9 | 0 | 0 |
| Supplement GSC HNZ | 168,600 | 2.64454e-10 | 0 | 0 |
| Supplement PASC 00 HHZ | 166,754 | 8.45986e-10 | 0 | 0 |

All four stream comparisons pass existing tolerances, totaling 1,151,069
eligible samples. Coefficient maximum absolute error is 2.22045e-16.

The retained legacy/current comparison verifies identical frame ordinals,
intervals, native timestamps, owner runs excluding the changed basis hash,
comparison ranges, continuity occurrences and eligible-sample totals. Among
all exported samples (including warmup/ineligible samples), the main changed
384,953/452,202 GSC counts and 450,430/451,483 PASC counts; the supplement changed
165,366/181,253 and 180,646/180,646 respectively. Maximum conditioned-value change
is 134.399 counts (main GSC), 22,210.156 (main PASC), 26.490 (supplement GSC),
and 4,001.723 (supplement PASC). These are decoding effects on this development
selection, not detector accuracy or improvement claims.

The fresh main/supplement runs emit 20/14 private PNGs. Codex inspected all
20 main plots and supplemental profile plots 05/08, renewing the previous
22-plot selection. Production/reference traces overlay across quiet/noisy,
catalog-context, profile and reset panels; residuals are small, and raw offsets
and ineligible reset ranges remain visible. This is automated visual inspection,
not independent human assessment. No phase/morphology label was assigned.
Both machine results retain insufficient review-selection evidence
and `gate_a=pending_development_review`.

## Identities, checks and remaining gate

| Artifact | SHA-256 |
| --- | --- |
| Execution | `b483451863a5bedb5716a45950d6d3d42acd4d0b3f026d4525e8184912d05e9d` |
| Main manifest | `d07aa3a688ea48e4eb7144a97d4c18b0403e46161c9cd0769b3a9f8a2cb215e2` |
| Main result | `a3f58da5510095acbdf7a9f2a9e7e0eb2b26831712d98d7cf6150cc9f7828e0c` |
| Supplement manifest | `6a37fc2cbda869ec41f92e58d5e820b63189bfafbeeb5ebbbce5097e5dbe3406` |
| Supplement result | `beed6b1f8858892b928ec3ca14503ecc6be7c8b01f5a57dc44274885a284c25c` |
| Legacy/current comparison | `6e43a851dbe77d009ec4b3341d0e035d2a181b6282c13cbd6e26ee064fbd9b0c` |
| Released-reader main compatibility result | `5bfdbd7adf68868c76d353d095331cb91f5b6152d03f4ca007ac3dcea1d1f86d` |
| Automated 22-plot review | `cba7f82400167e0f38298e786d4187aba1071c3bd24e37aee7fa35042135afe8` |

Focused checks pass: 12 Rust count-input tests; 25 Python development/count
tests; strict core/example Clippy; Python lint and formatting. The final
integrated aggregate result is recorded below.

The first aggregate passed 1,809 Rust tests, doctests and Rustdoc, then failed
`cargo deny check` on the newly reported RUSTSEC-2026-0285. The
[upstream advisory](https://github.com/rustls/rustls/security/advisories/GHSA-2mjx-qc3c-rqvc)
identifies rustls 0.23.13–0.23.44 as affected by TLS handshake messages accepted
across encryption levels and 0.23.45 as patched. The workspace pins 0.23.45;
both workspace/fuzz lockfiles retain exact checksums, with workspace webpki
updated to the required 0.103.15. No advisory exemption was added.
Network use was limited to public advisory/package retrieval and the normal
dependency check; this is separate from the offline development replay.
`cargo deny check` now passes. The failed aggregate is retained at
`target/validation/decoder-lineage-ci-20261004.log`, SHA-256
`e4557b7ffe6c8a42a8e89ed66304690107ee803bb44b812ac5a8dcdb9add510c`.
All 28 focused TLS/HTTPS integration tests pass, including authentication,
certificate/hostname/trust rejection, truncated/framing failures and no plaintext
fallback. A second aggregate passed Rust, docs, dependency/reference/parser
checks, then caught a strict typing error in the new Python test's implicit
module export. Its log is `target/validation/decoder-lineage-patched-ci-20261004.log`,
SHA-256 `644c6d38ad09d500b609b3eebfc9cab50f8b8705309d12ecf347d3f32ac5380a`.
The test now imports the helper module directly; strict types, lint and formatting
pass. Production/reference processing is unchanged.

The final `cargo xtask ci` passes on source commit
`9d8f835ed2e4bdfc9ee5b946c863bb8322e9a313`, tree
`86b84d782098a76b3045826996bbbb924d69f199`: 1,809 Rust tests, 335 selected
locked Python tests / one registered-schema test deselected, 23 immutable-v1
and 30 current-v2 libmseed checks, and 43,785 deterministic parser cases.
Platform: Windows x86_64 MSVC, Rust 1.97.0, one test worker. Formatting, strict
Clippy, docs, dependency policy, Python lint/types, typos, actionlint and taplo
pass. Log: `target/validation/decoder-lineage-final-ci-20261005.log`, SHA-256
`904196cdc4f8fb76f0522f4b5c2246e7a95c279298a08b73c3e446973d30bed0`.

Decoder lineage and consumed numerical conditioning are implemented and checked.
Gate A remains insufficient: the exact-source impulsive morphology gap is
not closed. Detector tuning, protected selection, C1/EXP-0018,
physical calibration, RT0 and operational qualification remain separately gated.
The software-completion campaign is active; this increment is not its completion.

## Bounded morphology metadata follow-up — 2026-10-05

A development-only follow-up retained 32 additional SCEDC phase files from the
same five admitted days, including local earthquakes below the earlier M1.5
search floor. Candidates were ranked by catalog distance to PASC, then origin
and event identity; requests were sequential, capped at 32, with a 20-second
timeout, no retries, 262,144 bytes per object and an 8 MiB aggregate ceiling.
All requests returned HTTP 200: 108,931 bytes. None mentions PASC or GSC; no
exact-source impulsive reference was found. This bounded negative search does
not establish absence. No waveform acquisition, protected access, detector
tuning or registered RT0 activation occurred.

Provider configuration remains the direct SCEDC AWS grant
`scedc-aws-direct-grant/2026-08-16`, with SCEDC DOI 10.7909/C3WD3xH1 and SCSN
DOI 10.7914/SN/CI. The [SCEDC cloud documentation](https://scedc.caltech.edu/data/cloud.html)
and [STP phase format](https://scedc.caltech.edu/data/stp/STP_Manual_v1.01.pdf)
were rechecked. Onset labels belong to the exact network/station/location/channel;
another channel cannot close this gap. Raw files and the bounded plan/result
are retained at
`C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/qualified-count-morphology-development-20261005`.
Plan SHA-256: `706ababb64558164d10bfa6d925959abf040d112c8bd2523e5a755a0485b9c82`.
Result SHA-256: `6ccf1d1b002687b531b12a07d726eb1e77c1f8d8059f62d8c863b105fcec5ba2`.
The retained catalog SHA-256 is
`912c84f31fd062450fc5269293b751edbfbeded15419dcfa5e0359808dfe000d`.
Gate A remains insufficient; the next independent engineering increment owns
event lifecycle bookkeeping without scientific association or warning claims.
