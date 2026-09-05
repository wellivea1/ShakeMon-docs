# First-sample conditioning: development comparison and review

Date: 2026-09-05. Campaign milestone 1. **Numerical comparison: pass. Gate A:
insufficient evidence.** Versioned constant-prehistory conditioning resolves
the demonstrated raw-offset reset artifact, and integrated count-path
invariants pass. Exact-source impulsive-arrival review coverage remains
unestablished. Detector tuning remains gated. This is inspectable development
under [ADR-0081](../../decisions/0081-proportionate-development-and-bounded-task-completion.md),
not a registered EXP-0018 execution, C1 verdict or independent human review.

## Identity and changed convention

Source commit `982ecff8c9463ffab1b728692c32aa96a15cf667`, tree
`7a8b1c8d047d42e3c4616ba6f1312979286ccdd9`, on
`codex/qualified-count-causal-anchor`. All 14 source/lockfile hashes bound by the
natural execution match the committed candidate. No push or merge occurred.

[ADR-0082](../../decisions/0082-first-sample-constant-prehistory-for-development-counts.md)
selects a first-sample anchor per uninterrupted state segment. Rust subtracts
the first raw i32 count in f64 before the existing zero-state recurrence.
SciPy independently filters uncentered counts with `sosfilt_zi(sos) * first_count`.
The latter is the documented constant-prehistory initialization; their
equivalence for this zero-DC-gain cascade is the project's numerical
interpretation. See SciPy's [SOS initialization reference](https://docs.scipy.org/doc/scipy/reference/generated/scipy.signal.sosfilt_zi.html).

The product identity is `eew-core/qualified-count-detector-input/2` and the
conditioning identity is `first_sample_constant_prehistory/1`. Every available
basis carries the anchor's count, raw-record hash, source index and sample time.
The station adapter selects its mode explicitly, refuses contradictory versions
and carries v2 lineage into unselected engineering candidates. New development
artifacts use v2; zero-state v1 export and reading remain supported. The frozen
EXP-0018 entry point still explicitly selects zero state.

Native 100 Hz vertical digital counts, the causal second-order 0.5 Hz high-pass
and 20 Hz low-pass, 150-sample warmup, raw hashes, metadata/units, qualification
and reset rules are retained. No response removal, physical scaling, resampling,
orientation, detector thresholds or time shift was introduced.

Evidence class: **historical scientific replay without latency claims**, plus
authored/component engineering tests. The comparison boundary is native sample
time; injected processing clocks do not establish arrival, wall-clock or warning
latency. CPU throughput, calibration, event accuracy and false-alarm rates were
not evaluated; confidence intervals are inapplicable to these deterministic
agreement measurements. Windows x86_64 MSVC, Rust 1.97.0; CPython 3.14.7,
NumPy 2.5.2, SciPy 1.18.0 and ObsPy 1.5.0.

## Inputs and numerical result

The [retained zero-state review](2026-09-05-qualified-count-development-gate-a.md)
owns the unchanged 33-object request/receipt/configuration identities, five main
15-minute intervals and two header-selected supplemental intervals. All 33
objects, totaling 325,935,849 bytes, were rehashed and size-checked with no
discrepancy. Waveform replay was local and acquired no waveform data. The later
phase-metadata retrieval below is separate and did contact the provider.

The same streams, records, validity counts and six qualified profiles were
retained. The main run processes 2,134 records after 197,683 qualified headers;
the supplement processes 900 after 80,015 headers from a subset of those
objects. Header counts are not additional unique exposure. No protected inputs
were accessed. Private payloads, sidecars, plots and detailed execution records
remain outside Git under the existing SCEDC source/terms boundary.

All four comparisons pass unchanged criteria: per-sample absolute tolerance
5e-9 plus relative tolerance 5e-12, normalized RMSE at most 1e-9, amplitude
ratios in [0.999999999, 1.000000001] and at least 30,000 compared samples.
All have zero tolerance violations, best lag zero, and coefficient maximum
absolute error 2.220446049250313e-16.

| Run / exact source | Compared samples | Maximum absolute error, counts | Normalized RMSE | Verdict |
| --- | ---: | ---: | ---: | --- |
| Main / CI.GSC.--.HNZ | 424,006 | 2.817948097089129e-10 | 7.970083955170836e-12 | pass |
| Main / CI.PASC.00.HHZ | 391,709 | 2.790329745039344e-9 | 2.888956333815045e-14 | pass |
| Supplement / CI.GSC.--.HNZ | 168,600 | 2.5292101746288154e-10 | 3.9905564598211836e-11 | pass |
| Supplement / CI.PASC.00.HHZ | 166,754 | 9.113705345953349e-10 | 2.298726007381585e-13 | pass |

Total: 1,151,069 samples. This is downstream independent reconstruction from
Rust-admitted integers, not an independent natural-payload decode. Existing
profile conformance/differential evidence supplies the decoder boundary.
The existing ObsPy StationXML source-URI warning remains visible; no warning
was suppressed. Old frozen results and the old zero-state outputs are unchanged.

## Stateful correctness and visual inspection

| Consequential boundary | Evidence and residual limit |
| --- | --- |
| Arbitrary count offset | Real encoded/admitted authored constants 0, -5,000 and both i32 limits produce exactly zero output, with the same warmup and original raw ownership. The previous -5,000 zero-state case remains about +145 counts at first eligibility. |
| Packetization, time and prefix | Offset-plus-onset traces match bitwise in values, sample times and eligibility across 70/140/560-sample qualified records, representable translations and a shorter prefix. No future sample is used. |
| Station identity and order | Two actual station identities match isolated, interleaved and grouped replay; the anchor remains per stream. |
| Reset and metadata lineage | Gap, profile, sensitivity/unit-basis changes and explicit reset refresh the anchor at its actual raw owner/index/time; warmup restarts. Unsupported input emits unavailable and clears state before recovery. |
| Failure atomicity and restart | Late clock failure after processing rolls back filter, anchor and counters; retry matches the retained clone. Explicit restart matches cold replay in values/eligibility with distinct continuity labels. No checkpoint/resume format is claimed. |
| Versioned detector seam | Actual anchored frames reach the unselected STA/LTA adapter; wrong-mode input is refused atomically, and candidates carry the v2 identities without warning/event authority. |

Codex inspected all 20 main PNGs and supplemental profile plots 05 and 08:
22 artifact hashes are retained in the detailed review. The generated sets are
20 PNGs / 808,793 bytes and 14 PNGs / 604,301 bytes. Main quiet/noisy selections,
all six catalog contexts, reset classes and all six profile cases across the
two runs are represented. Both broadband and strong-motion count streams are
visible. Rust/reference tracks overlay within the numerical criteria.

The large raw-offset reset shape identified in the baseline is absent from the
new reviewed reset tracks. Natural changes still produce filter transients.
Changed RMS/peaks are consequences of conditioning, not evidence of better
noise rejection, fewer false picks or greater detection accuracy. An anchor
observed during an event, clipping or noise is uncertain prehistory; it cannot
recover an onset before acquisition. Warmup remains in force.

This is automated implementer inspection. Codex assigned no phase or morphology
labels. The unchanged machine results retain `gate_a=pending_development_review`
and their individual `required_selection_status=insufficient_evidence`.
Joint development coverage is not the old frozen single-run contract.

## Morphology metadata and remaining Gate A gap

Planning/10 section 9 requires impulsive and emergent local arrivals. Catalog
origin contexts alone cannot establish that coverage. A bounded metadata-only
search used SCEDC's documented [AWS phase-file layout](https://scedc.caltech.edu/data/cloud.html)
and the existing [source grant](https://registry.opendata.aws/southern-california-earthquakes/),
terms ID `scedc-aws-direct-grant/2026-08-16`. Cite SCEDC, DOI
10.7909/C3WD3xH1, and SCSN, DOI 10.7914/SN/CI. The
[STP manual](https://scedc.caltech.edu/data/stp/STP_Manual_v1.01.pdf) documents
the impulsive/emergent onset codes. Full source identity remains decisive.

Retrieved 29 phase files, 220,582 bytes, for local catalog events of magnitude
at least 1.5 within the same five development days. Four origins are in the
existing windows; remaining catalog candidates were ordered by distance to
PASC and origin, with a recorded stop at the first exact target impulsive
reference. The bounded search exhausted its list. All 29 sizes/hashes were
verified. Sequential HTTPS requests used concurrency 1, 20-second deadlines
and 262,144-byte object caps; receipts retain URLs, times, ETags, last-modified
headers and hashes. No credentials, waveform acquisition, protected access,
live-capture execution, host mutation or redistribution was involved.

| Provider reference | Disposition |
| --- | --- |
| Event 37828544, CI.PASC.00.HHZ, P onset `e` | Exact tested source; provider emergent reference at 2017-03-14T05:07:08.565Z lies in the reviewed catalog context. It is a reference, not certain truth or independent waveform classification. |
| Event 37583871, CI.GSC.--.HHZ, P onset `i` | Different channel from tested HNZ; do not transfer its morphology label. |
| Event 37829088, CI.PASC.10.HHZ, P onset `i` | Different location from tested 00; no additional waveform window was opened for this case. |

No exact target impulsive reference was found in this bounded search. This
does not establish absence across other magnitudes, days or sources. Required
remaining evidence is an inspectable impulsive local arrival with defensible
morphology provenance on an exactly admitted and numerically validated source,
or qualified analyst classification of an existing exact-source case. Do not
invent a label or relax the review-set requirement to promote Gate A.

## Reproduction and retained identities

Use the commands and input-role placeholders in the prior review, adding
`first_sample_anchor` as the export's final argument. The development exporter
also defaults to that mode. Main evaluation retains its review-criteria binding;
supplemental evaluation uses its same two intervals without added catalog
contexts. `zero_state` reproduces the v1 convention. No named frozen registration
was executed. The export/result/diagnostic caps remain unchanged.

| Artifact | SHA-256 |
| --- | --- |
| Execution, source base 494f05c plus all candidate file hashes | `84eba7be591ab38bf790581dc27c76da9b5e617ba578502b2ebe71f0a3244aa0` |
| ADR-0082 at execution | `0375016bc49fed10bbc155a48a1e3f5b2158055d917aafc3483028773ee3889f` |
| Main production manifest | `778db4c2f69843070218474e2e9b3cbea880fbd5231d74bd7333468ee61c816f` |
| Main evaluation execution | `4d34e5a6fb5af5491cc544705a44294257b9a0a236d064130c833a6230d6d52e` |
| Main result | `f54cec5f7701fdc5cfa2a7eca1c418d73fa8aadb687a3a6c034cb42daf93a9a1` |
| Supplemental production manifest | `c03a38a51666d070c067b5a83db24fe8fa313729cf8f988db72bb928649304d6` |
| Supplemental evaluation execution | `dd58187f26deb941cfd4aec242998b0fc3296429884d3b840f933ce3810a68b5` |
| Supplemental result | `795da055fcebc36e556155d7b191a3f63d9ecbc6ba5801c6468c3c5c6b46f668` |
| Initial three phase retrievals | `f4703f4c943049b95c693ad89993ba58e66fbba9ec971fb6757183576d46483e` |
| Fourth in-window phase retrieval | `6db693aa5185c3a8ab298ea613a5ec9f361974e5a716cd106ff633102b60b607` |
| Nearest catalog impulsive-reference retrieval | `cbefc4c572489795dd91c8024c68f3c5651dbd43137085bf7253a3ff0243c76c` |
| Remaining 24-event metadata search plan | `53783a3fa109192df9711464b9452643fce7334ad8bc9f32cf3cb0dbe20a1ebc` |
| Remaining metadata search result | `8d2d3a20aab1936fb3ca07d9250ed1f5545bc4e5ea22308cb0cc8b2a422ebd7e` |
| Detailed review and 22 inspected plot hashes | `e777ce96e241585e1d12e1d966223c600c4531a67b38045f10d16164ea7fdc67` |

## Validation and next bounded action

Focused checks pass: 11 core count tests, 4 station tests, 32 combined Python
development/profile-plan tests, Clippy and Python formatting/lint/type checks.
`cargo xtask ci` passed once on this integrated source candidate: 1,781 Rust
tests, 334 selected Python tests / 1 registered-schema test deselected,
23 immutable-v1 and 30 current-v2 libmseed cases, and 43,785 deterministic parser
cases. Formatting, strict Clippy, docs, dependency policy, Python lint/types,
typos, actionlint and taplo passed. Aggregate log SHA-256:
`9aede03effd0e741870e3279067a666ab052f6de428051a923213d0c172ab56a`.

Completion remains false: 97 total / 96 required rows, 21 implemented,
25 partial, 50 not implemented, 1 superseded and zero invalid/stale rows.
The incomplete assessment exit is expected. Hosted CI and operational
qualification were not evaluated here.

The conditioning/invariant deliverable is implemented and checked; Gate A
remains insufficient for the specific morphology gap above. The next independent
campaign deliverable is application/configuration integration of bounded
development acquisition with focused failure tests and a permitted read-back
smoke run. Existing runtime activation restrictions apply until that development
mode is implemented. Detector tuning, protected selection and warning claims
remain gated; unrelated integration can proceed.
