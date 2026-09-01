# Experiment Records

Create experiments from
[`../../templates/EXPERIMENT_RECORD_TEMPLATE.md`](../../templates/EXPERIMENT_RECORD_TEMPLATE.md).

Register hypotheses, data/splits, metrics, and promote/continue/kill criteria before protected evaluation. Retain killed experiments and negative results.

Current records:

- `EXP-0001` — bounded full-response correction;
- `EXP-0002` — corrected-waveform ObsPy Gate A comparison;
- `EXP-0003` — phase-preserving integer resampling;
- `EXP-0004` — causal archive availability;
- `EXP-0005` — coverage-watermark scientific replay;
- `EXP-0006` — detailed local-context package format and parser-security
  comparison (complete negative result: PMTiles semantic fail/stop; GeoPackage
  steady-query fail beyond continuation allowance after all preceding
  standalone gates pass; neither format selected or adopted).
- `EXP-0007` — event-rich Southern California Gate A development corpus and
  coverage-watermark successor (complete negative availability result: all six
  frozen GSC strong-motion objects on the two event days are absent, so the
  partial manifest is not acquired and neither Stage 1 nor Stage 2 runs).
- `EXP-0008` — early-epoch event-rich Southern California Gate A successor
  (registered before any new listing; all 33 exact objects then resolved,
  acquired, rehashed, structurally admitted, and receipt-bound before Stage 1;
  all four value-free Stage-1 runs and the evaluator pass and authorize Stage 2.
  The first bound Stage-2 exporter attempt emits zero artifacts after a
  static-versus-interval timing-basis refusal. The replacement-bound version-2
  attempt also emits zero artifacts after an interval-versus-frame refusal. The
  replacement-bound version-3 exporter then emits one sealed artifact, but the
  evaluator fails before an aggregate result on a tuple-versus-hexadecimal hash
  contract. The publicly merged version-4 correction passes locally and
  is replacement-bound before another sealed export, but its evaluator fails on
  an integer-versus-text production timestamp contract. The publicly merged
  version-5 correction is replacement-bound before a third sealed export, but
  its evaluator rejects a boundary-overlap frame absent from the frozen Stage-1
  denominator. The publicly merged version-6 correction passes locally and
  is replacement-bound before a fourth sealed export, but its evaluator rejects
  the remaining text consumer of the integer interval observation time. The
  publicly merged version-7 correction passes locally and requires a new
  observation-time binding before a seventh attempt. That exact-bound attempt
  completes: all six response-grid comparisons pass, but both stations have
  zero exact natural-record timestamp joins and no required physical-review
  artifact. EXP-0008 is complete at preregistered `insufficient_evidence`, with
  no detector/picker selection or warning claim).
- `EXP-0009` — pre-access metadata-derived semantic production-grid reference
  successor. It reuses only the exact verified EXP-0008 development corpus and
  unchanged production/scientific limits, but replaces exact timestamp equality
  with ADR-0047's value-independent one-to-one semantic sample identity while
  retaining both timestamps and their precision-bounded residual. Registration
  is frozen before implementation or private reaccess; interpolation, fitted
  shifts, timestamp relabeling, old-artifact reuse, new objects, protected
  access, and detector/latency/warning claims remain prohibited. Public PR #99
  and its initial execution binding preceded one invalid target-set attempt:
  the evaluator emitted no aggregate or diagnostic and no scientific outcome
  was observed. Public PR #100 corrects stale cross-station candidate selection
  and invalid warm-up-prefix admission with 24 focused tests and the complete
  local gate. Its additive replacement binding is frozen at SHA-256
  `2152585c2b80f867449365adfbb62e12352001028ded6cd7dab15238e5c4cb24`;
  it merged before corrected reaccess, and the first sealed production artifact
  is not reusable. The next Cargo wrapper stopped on a normal native stderr
  progress line before an exporter-binary start was observed; its distinct
  parent remains empty. A different-parent exporter then completed, but the
  evaluator rejected value-dependent disagreement between header-only and
  decoded overlap topology before metrics or output. Public PR #101 preserves
  immutable trace segments and leaves overlaps explicitly ambiguous; its new
  path-free binding is frozen at SHA-256
  `98a9826d2ebb965913537d12aadab80c3aca14cb3583c8f688b3c8031c75f302`
  before another entirely fresh private attempt. That exporter/evaluator
  completes: all six response grids pass, but all 346,800 semantic targets have
  -93,000 ns residual against the frozen 2,001 ns allowance. Natural comparison
  and every physical-review class are unavailable. EXP-0009 is complete at
  `insufficient_evidence`; no same-lineage retry, detector selection, latency,
  warning, or operational claim is authorized.
- `EXP-0010` — completed raw-record content/source-sample successor. A public
  two-record miniSEED fixture reproduces the exact 93,000 ns boundary while
  ObsPy 1.5.0 coalesces both records beneath the first record's trace start.
  ADR-0048 therefore freezes exact interval/FDSN/raw-record-SHA/source-index
  ownership, independent per-record header verification, and continuous
  record-aware reference processing. The production chain, corpus, floors,
  edges, response convention, numerical limits, and physical-review classes
  remain unchanged. Registration SHA-256 is
  `696d15cdc04d4210573bfd783e6eff3d6c61153b2c77694b15de837ccef4b260`.
  ADR-0049 additively corrects only the registration's response-grid
  cardinalities before access. The actual Rust exporter and Python evaluator
  pass the registered two-station/multi-interval public cross-language fixture,
  and their exact binding merges before one fresh offline attempt. All 346,800
  targets map exactly once, topology agrees, transport boundaries cause zero
  signal resets, and all six response grids pass. Every natural channel,
  canonical axis, and station-vector slice nevertheless fails the frozen NRMSE
  and Pearson limits; PASC HHE/east also fails RMS ratio. EXP-0010 and C1 close
  at `fail_stage_two_numerical_threshold`. ADR-0050 prohibits same-lineage
  retry and requires a public-only stage-contract audit before any new private
  strategy. No detector selection, latency, warning, or operational claim is
  authorized.
- `EXP-0011` — registered bounded combined-target successor. Public PR #103
  completes ADR-0050's project-authored audit and isolates the existing
  reference's permanent 0.25/0.4/22/25 Hz spectral taper as a specific
  value-independent target mismatch: all low-transition registered cases fail,
  while every no-extra-prefilter control passes. ADR-0051 selects a new
  finalized reference that composes the ObsPy evalresp inverse atomically with
  the independently designed fourth-order 0.5–20 Hz target and fixed declared
  delay, without water level, prefilter, zero-mean, time taper, production
  coefficients, or production values. Registration SHA-256 is
  `08a086b47fd3700e5dfaf676796dc645a66349bde08b9b0413b412655e47f338`.
  Corpus, production DSP, record/sample identity, thresholds, edges, review
  classes, artifact cap, and claims are unchanged. Public PR #104 merges the
  exact evaluator and entry audit after 1,402 Rust and 226 locked Python tests.
  Its 18 family/signal comparisons pass, while every retained old-prefilter and
  response/target mutation control fails. The separate pre-access binding is
  SHA-256
  `3882d5e50f64969eb50ffb23f43801045dd00c14b5e53de6bd9a6cb1a0415ad5`;
  no private or prior sealed artifact was accessed while it was authored. After
  that binding merged, one fresh exporter completed, but the evaluator refused
  before aggregate or metrics because an odd default next-fast length makes
  ObsPy's inclusive-Nyquist grid disagree with NumPy's odd RFFT grid. ADR-0052
  and correction 1 (SHA-256
  `999154881a155fde430fa93be71df0952857c5c495c1acd66cd295e436306e17`)
  require the first even next-fast length. The first export is nonreusable; no
  corrected implementation or private reaccess has occurred.
- `EXP-0012` — registered native-rate sensitivity-passband successor. ADR-0075
  narrows the first detector's consumed representation to the exact GSC HNZ
  strong-motion and PASC HHZ broadband vertical streams at native 100 Hz. It
  retains exact StationXML scalar-sensitivity provenance and a causal
  second-order 0.5 Hz high-pass plus second-order 20 Hz low-pass, while
  explicitly removing full response inversion, resampling, and orientation
  from this Gate-A scope. Public PRs #147–#150 supply the independent
  NumPy/SciPy contract, compact production exporter, value-free planner,
  independent evaluator, fault tests, and bounded blinded review aids. The
  exact source tree and complete local gate pass. Registration SHA-256 is
  `1b9540bfeebc9e95e2ceae7e6fbd3a15dd6f901378a6579034884585df42caf5`;
  the separate exact pre-access binding SHA-256 is
  `4c933cd97b8e3e27c88456d4176ba8171cc64e294b5534ea69a6613c9c87e0c5`.
  Its value-free plan completed, but the sole exporter correctly refused the
  first GSC basis before serialization because the registration required
  velocity while GSC HNZ is canonically typed acceleration. The result parent
  remained empty and the evaluator did not run. EXP-0012 closes at terminal
  `insufficient_evidence`; no retry, correction, narrowing, detector selection,
  latency, warning, or operational claim is authorized.
- `EXP-0013` — registered typed native sensitivity-passband successor.
  ADR-0076 preserves exact GSC `M/S**2` acceleration and PASC `M/S` velocity
  independently, prohibits integration, differentiation, unit coercion,
  cross-unit amplitude pooling, and shared cross-unit state, and retains the
  same preselected streams, days, causal band, strict same-unit limits, review
  classes, and claim boundary. A distinct public dual-unit fixture and unit
  mutations must pass before new private access. Registration SHA-256 is
  `32af6644bf1484ffdd186118d63f03d3d80457bd67fbdf6225a0a800219e0d11`.
  Public PR #151 implements the typed successor and the first exact binding has
  SHA-256
  `a2932ece7710bbefc3014f44b6b58baae60b90b3fcacdc0b507ca26b1311253a`.
  Its first fresh value-free plan completed, but the exporter rejected a valid
  contiguous partial edge before atomic serialization. No production artifact,
  metric, diagnostic, plot, or evaluator output exists. Public PR #152 repairs
  occupied-owner cardinality and the already-frozen missing-edge reset behavior
  on tree `0c2ab3966f8f3aef252dda6b2601945d942fdf9f`. The exact corrected retry
  binding has SHA-256
  `a9b044409dbc0df38e9da655acae88dd7ea7ad5c058fec5c6689b4a22bbc0ca8`.
  Its fresh plan was retained across one separately recorded pre-exporter
  PowerShell stderr-wrapper miss, then the sole registered exporter lost valid
  samples where ordinary miniSEED records split one semantic window and stopped
  before serialization. No production artifact, metric, diagnostic, plot, or
  evaluator output exists. Public PR #153 changes only the bounded historical
  exporter to coverage-watermark release plus final flush and adds a
  multi-record window regression on tree
  `588c29b3f16145496a085557a8fdc8f4cb5c9225`. Additive binding 3 has SHA-256
  `e31121487ce6b505f1162f56dd82579e99a817eda86d71f602e786befa374d41`
  and required another entirely new plan and parent after its merge. That
  attempt stopped before serialization when coverage-watermark assembly
  combined both sides of true registered gaps inside one-second component
  windows. Public PR #154 resets assembly at the existing exact continuity and
  interval boundaries and adds a within-window gap regression on tree
  `f33710e2f1b8812eb5782d067aa9aff05642284c`. Additive binding 4 has SHA-256
  `491ea7957357fa746afb7abb3299961dbe7be3eb8eb6afc4070f37d2c7f024ef`
  and required another wholly new plan and parent after its merge. That planner
  and exporter each completed once, producing one sealed production artifact,
  but the sole evaluator stopped before aggregate metrics because its public
  reader expected a bare string where the frozen production schema emits a
  tagged quality-reason object. Public PR #155 repairs only that strict reader
  on tree `6732ca730c87c3d85f06de53c497f7bb8f900c18`. The sealed production and
  every fourth-attempt artifact and invocation are nonreusable. Additive binding
  5 has SHA-256
  `ef44d7267b712208a530edc7bf607cf4cc4be112b3075bf9c8ed40e575bf58bf`
  and authorized one wholly new plan and parent after its merge. That planner,
  exporter, and evaluator each completed exactly once with network disabled.
  Both typed streams cleared the sample floor, selected best lag zero, and
  passed coefficient tolerance, but both failed all six frozen numerical
  requirements. EXP-0013 is therefore terminal `complete_fail`; DSP Gate A and
  C1 fail, physical review remains insufficient, and a human review cannot
  reverse the sufficient numerical failure. Same-lineage retry, threshold
  revision, stream narrowing, detector tuning or selection, protected access,
  latency, warning, and operational claims are prohibited. The canonical
  outcome is recorded in
  `../reports/2026-08-31-exp0013-typed-native-passband-evaluation.{md,json}`.
- `EXP-0014` — registered qualified admitted-sample typed-reference successor.
  ADR-0077 separates exact-profile raw decoder conformance from the natural
  scientific comparison. Public PR #157 composes project-authored miniSEED and
  StationXML through the actual Rust artifact and independent Python metric;
  a preregistration audit found its INT16 framing did not match the cited
  official case, so public PR #158 corrected both to 512-byte records, exposed
  record length in the strict profile contract, added a fail-closed mutation,
  and passed the complete local gate on public main
  `98c3e2dfbc75485779182611e527796be187650d`, tree
  `ff5da1c0393bf584101c410014557d879c08920e`. The corrected fixture manifest
  SHA-256 is
  `5863a577bdccb7a3f2ea05fa37b702c254451333525bf616b26aa568d9e43aa8`.
  The successor freezes only exact 512-byte miniSEED 2 Steim-2-big and
  INT16-big profile predicates. An unknown or unqualified private profile must
  stop before full decode or amplitude access. Its natural reference begins at
  production-admitted integer samples/times and independently parses exact
  StationXML and recomputes scalar/SciPy causal-filter outputs. Registration
  SHA-256 is
  `13f240c8d8a6e5046a3e3699c76643962b3350351115b2aa802f0f90ca555734`.
  Public PRs #159–#161 implement and locally gate the header-only preflight,
  value-free planner, one-decode admitted-integer production directory,
  independent evaluator, diagnostic, and review identities on final main
  `97b09c30ebde972d751a861bbfdafd6f0d7f48f2`, tree
  `05182d8b14560d2e006f8b397512bf972b950727`. The separate execution-binding
  SHA-256 is
  `c7f37c08134f3897f914619c454894f9d7206fa36e01d2fa8984efd36ded399c`.
  After it merged, the single fresh offline header preflight inspected 197,683
  records and matched zero to either exact profile; every record reported
  `unqualified_profile_fields`. EXP-0014, DSP Gate A, and C1 therefore close at
  registered `insufficient_evidence` before planner, sample decode, StationXML,
  production, evaluator, metric, plot, or review. There is no same-lineage
  retry or profile relaxation. Canonical evidence is
  `../reports/2026-08-31-exp0014-qualified-admitted-sample-evaluation.{md,json}`.
- `EXP-0015` — registered observed miniSEED header-profile inventory.
  ADR-0078 preserves EXP-0014's terminal result and separates value-free
  profile discovery from scientific comparison. The unchanged ten waveform
  objects, two streams, five intervals, and exactly 197,683 records must be
  censused through the existing strict header inspector without sample decode,
  StationXML, catalogs, or predecessor private artifacts. Registration SHA-256
  is `252b9ac23859ca6694da774d8aea14b94502375ac66eb63f28617de928262bed`.
  Public PRs #162/#163 implement and harden the command; PRs #164/#165 restore
  exact-lineage Unix compilation. Final public main is
  `4123672f26d96595d101adfe49da4b9981ff3b3d`, tree
  `da46eda76dcd3efdfc4766ac2f594b454dc8faab`, with the complete local gate
  passing. Original binding SHA-256
  `281bd556a48745cd48490a7d60aacf812cb9f38d7379661a47de63deaf609625`
  was spent by a retained wrapper failure before any selected object opened.
  Replacement binding SHA-256
  `82318f524612ee32185de3e74c6109784980da6a7f4b352379235867de12e805`
  merged before one fresh invocation. That inventory assigned all 197,683
  records exactly once to six signatures with zero failures, omissions,
  sample decodes, StationXML reads, or catalog reads. EXP-0015 passes and is
  terminal for profile discovery only; it does not qualify any profile or
  evaluate Gate A/C1. Canonical evidence is
  `../reports/2026-09-01-exp0015-observed-miniseed-header-profile-inventory.{md,json}`;
  JSON SHA-256 is
  `911a5485e0f7d91fa4d9a71b30e9f64ee4283e448e0a463041b07cd09dca5d14`.
  All six signatures now require project-authored production/libmseed/locked-
  ObsPy qualification, without further private access, before a distinct C1
  registration.
- `EXP-0016` — registered public qualification of all six observed profiles.
  ADR-0079 classifies Blockette 1001 reserved value 70 as an exact opaque legacy-
  compatibility discriminator, not an FDSN-conformance or semantic field. The
  FDSN-permitted correction values remain exact pairs with reserved 70; the
  reserved-zero baseline remains distinct. Registration SHA-256 is
  `4df1a28be6ee29e978d214488bb2d06a961fb75dc552de5ce21343b48c8ab5e0`.
  Before implementation, it froze all six signatures, project/libmseed
  3.5.4/ObsPy 1.5.0 sample-time relations, sample-count/timing-quality/frame-
  count coverage, mutations, caps, deterministic artifacts, and the rule that
  no signature may be dropped. Public PR #166 then merged seven authored
  records covering all six signatures and every frozen secondary boundary.
  All project-inspector, project-decoder, libmseed, and ObsPy relations and all
  13 mutations pass; the exact public tree passes the complete local gate.
  EXP-0016 is terminal `pass_for_exact_public_raw_profile_qualification_only`.
  It remains public-only class-5 engineering evidence, used no private data,
  and does not evaluate DSP Gate A or C1. Canonical evidence is
  `../reports/2026-09-01-exp0016-observed-miniseed-profile-public-qualification.{md,json}`;
  JSON SHA-256 is
  `4c007eb03d3d90676f1ff802bcb7a1f65123be979363bba1ac629537ad8f4b53`.
  A distinct natural C1 successor must merge before any new private amplitude
  access.
- `EXP-0017` — registered observed-profile-qualified admitted-sample typed
  reference. ADR-0079 already authorizes this distinct natural successor after
  EXP-0016. Registration SHA-256 is
  `036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2`.
  It replaces EXP-0014's two inapplicable pre-inventory profiles with all six
  exact EXP-0015-observed and EXP-0016-publicly-qualified signatures while
  keeping the corpus, two typed streams, five days, scalar convention, causal
  passband, numerical limits, review criteria, resource caps, and claim limits
  unchanged. It uses fresh profile-preflight, plan, production, evaluation,
  diagnostic, and review identities and rejects predecessor private artifacts.
  Registration itself authorizes no private access. The public implementation,
  exact local gate, public merge, and a separate additive execution binding
  must complete before the sole bounded private attempt. Public PR #167 has
  merged the first source slice: fresh six-profile header preflight and compact
  value-free plan identities. Public PR #168 then merged the fresh split
  production, admitted-integer, candidate-value, independent evaluation,
  diagnostic, and review identities on main
  `909dce13093ef82366a4336e5036e8e8470d77f8`, tree
  `b136f5a29b53b1385a4cfd6213c851df1d4b7d9c`. Exact-tree local
  `cargo xtask ci` passes 1,763 Rust and 299 selected locked Python tests plus
  every configured repository gate. Hosted run 33475491871 executed zero
  steps and supplies no test evidence. The exact additive binding is
  `EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding.json`;
  SHA-256 is
  `fa666196183c0a4f4e58e3568aa94ccd14ce71147e723177ca125c88e3c68bf3`.
  It merged before attempt 1. That attempt passed receipt reverification,
  profile preflight, compact planning, and production, but its evaluator hit a
  cross-language JSON float-text summary invariant after reference freeze and
  candidate open but before metrics, diagnostics, result output, review, or a
  scientific verdict. It is invalid and spent, not a C1 result. Canonical
  machine evidence is
  `../reports/2026-09-01-exp0017-attempt-1-serialized-summary-contract-failure.json`,
  SHA-256
  `94bd15be90d2e2715a102cea22172afc7dbe8a30a4e40329405882d1bb742441`.
  Public PR #169 repairs only the exact-byte integrity check and passes the
  complete local gate with 300 selected locked Python tests. Additive binding 2
  is
  `EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-2.json`,
  SHA-256
  `953ed7c233771f89cd24ea967eedadebce5214ca7fbd059b78a7d675ebb5d026`.
  It merged through internal PR #166 before a wholly fresh attempt 2. That
  attempt again passed receipt verification, preflight, compact planning, and
  production. Its evaluator passed the repaired serialized-summary boundary
  but stopped at `production passband basis changed` after reference freeze and
  candidate open, before metrics, diagnostics, output, review, or a scientific
  verdict. Attempt 2 is invalid and spent. Canonical machine evidence is
  `../reports/2026-09-01-exp0017-attempt-2-epoch-response-selection-contract-failure.json`,
  SHA-256
  `2410bd8df02bdb6a20f015e45589162c51f0f4c2e73f0b770ff9bd94d2456cf8`.
  Public PR #170 removes the independent epoch builder's ambiguous global
  StationXML response lookup and validates the response attached to the exact
  enumerated channel epoch. A public adjacent-epoch regression forbids the old
  lookup; no scientific boundary changes. Exact-tree local `cargo xtask ci`
  passes 1,763 Rust and 301 selected locked Python tests on public main
  `f7b15913a674905d06f6706557ba930fc0d7672a`, tree
  `3fa3f1bb0cd048bc9478801c9ac4ad46cc7a3413`. Additive binding 3 is
  `EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-3.json`,
  SHA-256
  `0968e868be47a87e2724b68cabdcfcf05cac2a2b032feeaf5989ccd416c45ccc`.
  It merged through internal PR #167 before a wholly fresh attempt 3. Receipt,
  preflight, compact planning, and production all passed exactly; the
  independent evaluator validated both sidecars, froze its reference, passed
  the repaired epoch boundary, and reached metric computation. Required
  diagnostic generation then exceeded the immutable remaining artifact budget.
  Atomic cleanup left no diagnostic or result, so no metric, numerical verdict,
  or physical review is observable. The registered cap-violation rule kills the
  attempt. EXP-0017, DSP Gate A, and C1 are terminal
  `insufficient_evidence`; detector selection remains unauthorized. Canonical
  evidence is
  `../reports/2026-09-01-exp0017-observed-profile-qualified-admitted-sample-evaluation.{md,json}`;
  JSON SHA-256 is
  `cfc4435fda389a7814ab5d9fe53f6027e3de2f1936ac506abd5cf07b71d02b64`.
  There is no same-lineage retry, cap increase, review/encoding change, or
  reuse of any EXP-0017 private parent, artifact, metric, state, or outcome.
- `EXP-0018` — preregistered qualified count-domain native passband. ADR-0080
  supersedes ADR-0076 only for future first-detector development and selects a
  materially distinct representation: exact six-profile admitted integers are
  cast to `float64` counts and passed through the same causal native 0.5–20 Hz
  band without sensitivity division. Exact StationXML units, sensitivity,
  response, epoch, gain, raw ownership, and reset lineage remain mandatory and
  state-breaking; the output makes no physical-amplitude claim. Both GSC HNZ
  and PASC HHZ remain required. The registration freezes a product-reachable
  Rust frame and station-adapter seam, independent SciPy reference, strict
  per-stream metrics, all public/failure invariants, and a public worst-case
  bounded 32-artifact indexed-PNG review contract under the unchanged 128 MiB
  total cap. ADR SHA-256 is
  `b2b9c60d9b2b553369bc54ea38c7f6f9aea057727e4cffe42aeb2d5a8f91b754`;
  review-criteria SHA-256 is
  `4e19722cc35819528d8bbb3b75d6a1514eda0a7bf19ed261d79c4c42012258a9`;
  machine-registration SHA-256 is
  `ba15e7a1306cdc84acd135bdfa719c0b33eb527b2c0d1ad2086f75eb0f3df664`.
  Registration itself authorizes no private access. Public implementation,
  complete local gate, public merge, and a separate exact execution binding
  must all merge before one fresh private sequence. Detector thresholds remain
  unselected and detector/picker selection remains blocked.
