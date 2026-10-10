# Direct observed-motion development integration — 2026-10-10

Engineering integration of planning/13's authored local envelope, independent of
source association. The opt-in schema-6 consumer produces separate PGA/PGV grids,
with explicit hard/extrapolation radii, distance exponent, sample-age deadlines,
original motion revisions/payload hashes, clipped/ambiguous-input refusal,
missing versus supported zero, correlation and unknown spatial/total uncertainty.
Optional cell MMI exposes published relation scatter and unknown total MMI sigma.
The backend owns revisions and expiry; the client renders and inspects actual
products. Released readers and omitted/default configuration identities remain.

Evidence class is historical development replay with modeled complete-record/
frame-ready availability. These checks establish numerical and provenance
conformance only. They do not establish spatial accuracy, calibrated station/site
response, independent exposure, protected performance, captured/prospective
latency, JMA PLUM, official equivalence or warning qualification.

The first natural attempt refused preparation after its initial 30 s bound;
`target/validation/direct-motion-natural-replay-initial-deadline-failure-20261010.log`
retains the failure. The engineering correction removed redundant producer-side
cell recomputation and uses a bounded 120 s offline preparation cap. Superseded
window age timers are skipped; current timers still revise eligibility. The
scientific operator, declared data-age thresholds and development records were
unchanged. Work/input/grid/product limits still refuse the complete run.

The two actual consumed contexts retain 5,436 frames, 68 candidates and 19
original picks (0 P / 7 S / 12 indeterminate), with zero sources under the unchanged
four-station minimum. Independent checks cover 6,008 emitted field revision/expiry
records, 96,128 cells and 17,996 original-input revision/hash references. Maximum
SI-value and distance differences are zero; 19,410 supported and 76,718 missing
cell outcomes remain distinct. Supported zero is covered by authored checks,
not these natural records. There were 3,319 superseded age timers skipped.

Client regressions preserve unknown sigma and native geometry: another grid's
cell index is never used to report an arrival or motion at the selected location.
A mismatched native grid is explicitly unavailable at that cell; no display-time
scientific interpolation is invented. Private raw exports remain outside both repositories.

Validation is complete: `cargo xtask ci` exits zero with 2,087 Rust tests / eight
opt-in skips, one doctest, 392 locked Python tests / one deselected, 23 legacy /
30 current libmseed cases and 43,785 parser smoke cases. Strict Clippy/Rustdoc,
dependency, format and repository checks pass. The final native-grid fix then
passes strict Clippy and all 335 affected client tests / one opt-in skip; the
retained suites cover 2,088 distinct Rust tests. Both JUnit artifacts have zero
failures/errors. This is Windows x86_64 MSVC / Rust 1.97.0 / one worker evidence.

`target/validation/direct-motion-natural-20261010/validation.json` retains context
counts, original hashes and artifact SHA-256 identities; aggregate and final
client logs/JUnit are in target/validation with the direct-motion prefix.
The roadmap assessment remains software_complete=false: 20 implemented /
42 partial / 34 not implemented / one superseded, with zero invalid/stale rows.
Source candidate: 40ad31d220dc3a178513c769da999cf4f60b698c; tree c09d178ec4bedf5b512ff576d491a36743815cb2. Private GitHub
publication uses the existing draft PR #174; no merge, public release, live
activation, new acquisition, warning or protective action is authorized by this
engineering result.
