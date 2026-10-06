# Primary development candidate inspection packet — 2026-10-06

## Deliverable and scope

The private packet contains a waveform/context figure and detailed context JSON
for every one of the 93 method-specific DJJ records retained by the
[reference/exposure join](2026-10-05-primary-reference-exposure-join.md) and
[proximity census](2026-10-05-primary-development-proximity-and-warning-budget.md).
It also contains a local HTML index and a blank review worklist. This prepares
inspection; it does not supply human/adjudicated labels or select a detector.
All 93 records remain unreviewed, including the two nominal proximity assignments
to the same uncertain provider P point. No reviewer has yet been provided.

Evidence class is historical scientific replay data preparation, authored
engineering checks and automated visual layout inspection. Source-header sample
times are retained exactly; source-clock accuracy, provider-reference uncertainty
and local execution UTC accuracy remain unknown. Process monotonic durations are
execution records, not EEW latency. Post-emission context is inspection only and
does not enter the original causal detector's information budget.

Gate A retains its [declared /3 development scope](2026-10-05-impulsive-source-development-admission.md):
native 100 Hz observed vertical digital counts, first-sample constant prehistory
and seven exact GSC/PASC/DJJ profiles. C1 is not run and Gate B is not assessed.
No physical/vector, phase-picking, accuracy, false-pick-rate, protected,
prospective, warning-opportunity or public-use qualification is established.

Private root:
C:/Users/Guardian/Documents/seismic-corpus-private/scedc-ci/candidate-census-inspection-development-20261006.
The current entry point is packet-v2/index.html; packet-v2/review-worklist.csv
retains empty reviewer, classification and rationale fields. Rights remain
scedc-aws-direct-grant/2026-08-16, development only, without public redistribution.
No network, new waveform/phase acquisition, protected access, threshold tuning,
model inference or automated seismological classification occurred.

## Reproducible production values and provenance

Source commit is 99b78dcb219b48fa759e55965161ab7317b68dc3, tree
2fad9c677c9f9e8744b431daeb003145555f2f2e; source remains unchanged and clean.
`cargo build -p eew-core --example gate_a_coverage` passes. The existing Rust
`event-rich-qualified-count-development-export` command uses the original
receipt, configuration/request hashes and first_sample_anchor mode for each
block. Exact argv, binary/script hashes, rights, bounds and input identities are
retained in value-export-plan.json before execution. Both serial exports exit 0,
with a 300-second subprocess deadline, zero retries and an 80-MiB directory cap.
Each export is approximately 13 MiB. The five original objects totaling
45,396,095 bytes match their hashes before and after execution.

The packet script reuses the existing typed count and development sidecar
readers. It verifies schema, configuration, request, receipt, /3 producer,
conditioning, units, source and record topology against the original runs.
Exports use assembled-window frames; detector traces use split product frames.
Their join therefore requires raw-record identity, source sample index and exact
timestamp. It never assumes equal frame ordinals or interpolates missing values.
Every detector frame's original input i32 and output f64 bit hashes, including
the SOS coefficient design, are checked against the corresponding Rust-exported
vector slices. Candidate crossings and emissions must lie on the exact sample
grid with the recorded source ownership.

| Block | Frames verified | Frame samples verified | Candidate records |
| --- | ---: | ---: | ---: |
| First hour | 4,414 | 360,142 | 33 (28 Baer-family, 5 STA/LTA) |
| 17:00 hour | 4,460 | 360,493 | 60 (54 Baer-family, 6 STA/LTA) |
| Total | 8,874 | 720,635 | 93 |

These are complete recorded-frame slice/bit consistency counts, including
whole-record padding. They are not new independent numerical reference
comparisons or additional unique continuous exposure. Python performs no DSP,
normalization, resampling or physical calibration.

## Inspection content and checks

Each figure requests ten seconds before through twenty seconds after the
recorded first crossing. Available coverage and breaks remain explicit; empty
gaps or missing boundary coverage receive no invented samples. Panels show
admitted integer counts, Rust-conditioned counts and the two methods' recorded
states/noise updates. Warmup, reduced/excluded health, resets, crossing/emission
and available nominal references remain visible. Detailed JSON retains all
context frames and bases, health/validity, continuity, state epochs, reset and
source-ownership records, hashes and observations. Source-clock accuracy is
explicitly unqualified. Threshold scores stay in metadata rather than being
drawn in incompatible waveform units.

Version 1 is preserved. Layout inspection identified a concrete usability gap:
its metadata listed frame IDs without full frame/basis context, and the caption
did not explicitly name unknown source-clock accuracy. Version 2 adds those
fields and wording in a new script/output directory. Candidate records,
context-frame selections, original values, criteria and review state remain
unchanged; the worklist is byte-identical across versions.

Version 2 passes 13 embedded authored checks: exact signed-i32 encoding, f64
signed-zero distinction, a preserving frame join, valid candidate source/grid
admission, and rejection of missing/duplicate ownership, changed raw/conditioned
values, contradictory frame clock/count, off-grid crossing, wrong source index
and wrong emission ownership. Natural execution verifies the table above.
Read-only QA verifies all 188 manifest-listed artifact hashes/sizes, all 188
local HTML link targets, 93 figures at 1430 by 935 pixels, and 93 context records
with unreviewed state, false label/review flags and detailed unqualified-clock
context. All 93 thumbnails across four contact sheets and full-size figures
042/087 were inspected for clipping, labels and layout. This is automated visual
layout QA, not human seismological, blinded, independent or accessibility review.

Packet v2 contains 189 files including its manifest and totals 37,402,778 bytes,
within the recorded 128-MiB/512-file/128-candidate bounds; each PNG stays under
2 MiB. The final integrity record verifies 420 identity entries, including both
versions' 188 listed artifacts, original inputs, value exports and execution
anchors. Entries include repeated anchors; 420 is not a unique-file count.

## Artifact anchors and aggregate boundary

All SHA-256 values below refer to files relative to the private root.

| Artifact | SHA-256 |
| --- | --- |
| value-export-plan.json | a042912068cf3c5c42e1467ca58a5690945700ab83d66ee34b9a1088fa70ca71 |
| value-export-result.json | c881a919b77fcf54d263d71eb23b0c563f4d7883b5be7d6984567d4632b36608 |
| inspection-packet-v2.py | 50e49dde78a8bd1d54104991f54222696a5f5e841ab38442bc1b7a41907f5f0f |
| packet-plan-v2.json | 333697012d2b4a6e8f7a9395bcba56dff6ccf0bce031bfd7957e0700a57dcb55 |
| packet-execution-v2.json | febaaf4b2faa135afb689b5b7c600baabde33d62f3db964a75fe583869c5ac9c |
| packet-v1/manifest.json | bd2a476ab05a3f3c29065589ed6c70a479d46d8536f31fb214e5074487505658 |
| packet-v2/manifest.json | 4455c647396afafa4c2916cf052f1c294accd750b7039cae86f8cec5ee4c4f9f |
| packet-v2/index.html | 37b218284f31f11f4f1769652feb818b587383a45ce3a78f67d6d5014d95c8ce |
| packet-v2/review-worklist.csv | 459a4cfe4bc44693cd170232c8a2ffc601aec6ef6a12ada8dd11726e46d9e162 |
| qa-result-v2.json | f3d2c6859cbf75c6b46f6ba596ef654de5e6339ae1f0e396eb7685897cf55ff3 |
| final-integrity-record.json | a77c342dbb20e0eb5ce0f83c4dfb3609931c3c8f849fc0dae0f2d9b2f9f2833d |

The manifests inventory individual artifact hashes; execution records preserve
exact commands and script identities. Run the retained exporter orchestration
and packet scripts only with a fresh output root; existing outputs are immutable
and use exclusive creation. Python 3.14.7 and Matplotlib 3.11.1 run locally on
Windows; rendering uses Agg without display or remote service access.

No public source merge candidate changed. The latest complete `cargo xtask ci`
for this exact source tree remains valid: 1,931 nextest tests, one doctest, 375
selected locked Python tests, 23 immutable-v1/30 current-v2 libmseed cases and
43,785 deterministic parser cases, with the documented schema deselection.
Log SHA-256 is fbbb70e95e0cf96f88cb77408d33fe9c0ccaf129d1ceb26eb854dd7675e180ef.
Packet checks do not replace that aggregate or expand its scientific scope.
Documentation checks pass for all four changed documents: 179 local links resolve
and all 11 report hash anchors match their files. The completion assessment at
target/validation/candidate-inspection-completion-status-20261006.json retains
21 implemented / 29 partial / 46 not implemented / 1 superseded, zero invalid or
stale rows and software_complete=false; exit 1 is the expected incomplete-roadmap
result. The matrix's stale introductory counts are corrected to its parsed rows.

## Remaining dependency

Actual reviewer/adjudication input remains necessary for label yield, sampling
uncertainty, broader exposure sizing and detector calibration. The maintainer
has been asked who can supply it; no response or human review is recorded here.
SC-SP-01 stays partial. Picker-consumed physical/three-component qualification
also remains open in SC-WN-01. Continue independent qualification or lifecycle
work without promoting the current packet into human labels or Gate B evidence.
