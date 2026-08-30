# Planning Map and Document Authority

_Last reviewed: 2026-08-27._

## 1. Purpose

This is the planning entry point. It defines which document owns each class of
requirement, the smallest reading set for a task, and how to keep planning and
evidence proportional to implementation.

Do not read every ADR and report before routine work. Read the execution-control
set plus the smallest task-specific normative set below.

## 2. Authority and conflict handling

When records conflict, use this order:

1. explicit current maintainer instruction;
2. accepted ADRs for the durable decision in question;
3. current source, tests, schemas, and observed commands;
4. `implementation/software-completion-matrix.md` for declared requirement state;
5. `STATUS.md` for the current cursor and risks;
6. `AGENTS.md` and `GOAL_PROMPT.md` for working method;
7. the normative planning owner for the task;
8. references and historical review notes.

Source behavior, product reachability, current status, and completion rows must
agree before a capability is claimed. Update stale current records; do not edit
frozen historical reports to make old results look current.

## 3. Planning ownership

| Document | Owns |
| --- | --- |
| `01-direction-and-architecture.md` | Durable architecture, critical-path dataflow, trust boundaries, and product separation |
| `02-evaluation-goals.md` | Evidence classes, clocks, latency, metrics, calibration, gates, and claim semantics |
| `03-iterative-build-plan.md` | General scientific iteration map and stage exit gates |
| `05-licensing-and-governance.md` | Project/data licenses, provider terms, publishing, security governance, and public-use boundaries |
| `06-risks-and-open-questions.md` | Material open risks and retired assumptions |
| `08-detection-and-phase-picking-evidence-plan.md` | Detector/picker records, baseline/challenger policy, evaluation, and promotion |
| `09-validation-datasets-and-corpus-plan.md` | Datasets, labels, splits, rights, and reproducible corpus construction |
| `10-independent-streaming-dsp-review-plan.md` | Independent assurance of the waveform representation consumed by science |
| `11-regional-statistical-power-and-latency-budget.md` | Protected-comparison power, unmatched exposure, regional claims, and observation budgets |
| `12-live-wavefront-intensity-visualization-contract.md` | Scientific meaning of source, rupture, arrival, shaking, intensity, uncertainty, and revision products |
| `13-reference-models-and-test-vectors.md` | Offline scientific references, fault injection, cross-language vectors, and synthetic fixtures |
| `14-native-console-ui-design-specification.md` | Native-console layout, visual grammar, interaction, accessibility, performance, and exports |
| `15-live-scientific-backend-console-integration-plan.md` | Scientific/backend/console convergence, historical system detection, live shadow, and local alert sequence |
| `16-gis-mapping-location-awareness-integration-plan.md` | CRS/display transforms, GIS context, map camera, tile/package sources, spatial selection, monitored sites, location privacy, and site-impact integration |

Document 15 is the application-convergence owner. Document 16 owns the GIS and
location-awareness lane inside that convergence. Neither overrides scientific
evidence gates in documents 02, 08, 10, and 11.

Document 12 owns values; document 16 owns where and how accepted geometry is
placed in a geographic display; document 14 owns its pixel treatment. A basemap
or user location cannot become scientific evidence merely because all three are
visible together.

## 4. Document classes

### 4.1 Execution control

Read at the start of implementation work:

- public `README.md`;
- public `AGENTS.md`;
- `GOAL_PROMPT.md`;
- `STATUS.md`;
- `implementation/software-completion-matrix.md`.

### 4.2 Core normative planning

Documents 01, 02, 03, 05, and 06. Read only relevant sections unless the change
alters a cross-cutting boundary.

### 4.3 Stage-specific planning

Documents 08–12, 14–16. Read only the documents whose stage or product is being
changed.

### 4.4 Reference and optional material

- `04-technical-references.md` — curated sources;
- `07-experimental-ideas.md` — optional challengers;
- `13-reference-models-and-test-vectors.md` — executable references and fixtures;
- `REVIEW_NOTES.md` — historical rationale;
- `user sources/` — discovery material only.

A reference is not an adopted dependency, coefficient, dataset, license,
provider, or production decision.

## 5. Minimum reading by task

| Task | Required planning beyond execution control |
| --- | --- |
| Routine refactor or focused test | Relevant architecture section and accepted ADR only |
| Capture, replay, ingestion, metadata | 01; relevant clocks in 02; current stage in 03; applicable standards ADRs |
| Component assembly, waveform DSP, station health | 10; relevant metrics in 02; Iteration 3 in 03; applicable ADR-0034–0041 records |
| Coverage-watermark private execution | ADR-0041; frozen EXP-0005; 10; relevant corpus/rights sections |
| Corpus acquisition or labels | 09; rights in 05; 11 when sizing protected evidence |
| Detection or phase picking | 08 and 10; relevant corpus sections in 09; 11; metrics in 02; 15 when products enter backend/UI |
| Association, location, or magnitude | Corresponding stage in 03; metrics in 02; product boundaries in 01; 12 and 15 for products/delivery |
| Rupture, wavefront, ground motion, or intensity | 12 and 13; corresponding stage in 03; metrics in 02; 15 for delivery; 16 for geographic display |
| Native console rendering or interaction | 12 and 14; 15 for backend state; 16 for map camera, GIS context, or locations |
| Basemap, CRS, map camera, tiles, spatial selection | 16; 14 for visual behavior; 05 for source licenses; 12 for scientific overlays |
| User location, monitored site, or site impact | 16; 01 privacy/trust boundaries; 12 scientific products; 15 backend/protocol integration; 05 if external geocoding is added |
| Background service, local IPC, reconnect | 01, 02, 12, 14, and 15; relevant scientific plan for every carried product |
| Live provider integration | 01, 02, 03, 05, 10, 15; accepted provider/profile ADRs |
| Alert policy or external distribution | Corresponding stages in 03; lifecycle in 01/12/15; claim gates in 02; location effects in 16 |
| New dependency, data source, license, security boundary | 05 and 06; task owner; one ADR only when alternatives/consequences are material |
| Experimental challenger | Production contract plus 07; one experiment registration rather than a new planning hierarchy |

Do not read all historical ADRs. Read accepted ADRs linked from `STATUS.md`, the
active owner, and files being changed.

## 6. Current implemented boundary

At the last review, the public tree already contains:

- authoritative backend, protocol, product store, journal, IPC, and historical
  playback console;
- verified archive waveforms and metadata in the UI;
- coverage-window and coverage-watermark DSP infrastructure;
- shared record ownership and incomplete-window station barriers;
- bounded detection/pick records and station adapter;
- backend publication of detections and picks from verified sessions;
- strict local protocol-1/2 readers plus protocol-3 snapshot/delta writer-
  admission evidence with backend UTC explicitly host-unqualified and
  cross-process delivery unavailable;
- historical-session schema 2 with an explicit required/optional stream-role,
  exact metadata snapshot/epoch, sample-grid, phase, and timing-basis registry;
- verified schema-2 backend science through ADR-0041 coverage-watermark release,
  with legacy/invalid registries preserved as explicit raw-only playback;
- hash-pinned, caller-supplied offline StationXML 1.2 XSD evidence over bounded
  project-authored fixtures, with zero XSD-invalid semantic admissions and no
  redistributed schema or production XSD dependency;
- a pinned CPython/uv offline reference-quality gate in `cargo xtask ci` and a
  pinned Linux hosted job, with 251 self-contained zero-skip tests, a separate
  252-test caller-supplied-XSD boundary, and schema-2 inventory records for all
  35 locked PyPI packages;
- inert live-state and local-notification presentation seams.

Do not rebuild B0, U0, B1, H1, packages 0A/0B, or the detector adapter.

Current application gaps include:

- two private Stage-1 ADR-0041 attempts are retained as invalid harness; the
  corrected version-2 summaries are valid, but PASC is below the frozen sample
  floor, so Stage 2 was prohibited and C1 is insufficient evidence. EXP-0007
  froze a separate event-rich development request and comparison criteria before
  new event-day waveform access, then stopped when six exact GSC event-day
  strong-motion objects were absent; no object acquisition occurred. EXP-0008
  separately froze an early-epoch replacement, then passed exact availability,
  acquisition, offline re-verification, and structural admission. Its additive
  receipt binding is frozen; its registered event-rich runner/evaluator is now
  merged publicly and its exact path-free configuration, public lineage,
  commands, and packages were frozen before execution. The first four-command
  batch failed closed with zero result files because the runner re-captured
  verified records into one scratch ledger across days. PR #90 corrects that
  harness boundary. The next fresh batch also failed closed with zero result
  files because interval-observed phase had been treated as static registration
  identity. PR #91 separates and equality-binds those observations; its
  additive exact rebind is frozen. A third batch invoked all four commands but
  emitted zero results because its PowerShell setup used unsupported
  `New-Item -LiteralPath`, leaving the atomic output parent absent. That
  orchestration failure is retained. The persistent-directory retry then passes
  all four runs and the frozen evaluator: GSC retains 75,950 candidate-valid
  samples, PASC 39,650, all registered equalities pass, and Stage 2 is
  authorized. Public PR #92 implements and synthetically validates the frozen
  exporter/reference evaluator, and its exact criteria and pre-execution
  binding are frozen before values. Its first exporter invocation failed closed
  with zero artifacts because interval-specific output phase was compared as
  stream-static. PR #93 moved the basis to each stream/interval, but the second
  bound attempt also failed closed with zero artifacts because the basis changes
  between frames inside one interval. PR #94 records timing on each channel
  frame and selects the causal reference only at exact production timestamps.
  Its replacement binding merged before the third exporter completed with one
  sealed private artifact, but the evaluator failed before an aggregate result
  because Rust emitted a tuple hash where Python required canonical hexadecimal.
  PR #95 corrects and recursively tests that boundary. Its replacement-bound
  exporter emitted another sealed artifact, but the evaluator failed before an
  aggregate because Rust integer `UtcTimestamp` serialization disagreed with
  hand-authored Python text fixtures. PR #96 binds production timestamps as
  exact Unix nanoseconds. Its replacement-bound exporter emitted a third sealed
  artifact, but the evaluator rejected one boundary-overlap frame outside the
  frozen Stage-1 denominator. PR #97 binds serialization and evaluation to
  complete detector windows inside each registered interval. Its replacement-
  bound exporter emitted a fourth sealed artifact, but the evaluator rejected
  a remaining text consumer of the integer interval observation time. PR #98
  constructs ObsPy time from exact Unix nanoseconds and is rebound before the
  seventh exporter/evaluator completes. All response grids pass, but both
  stations have zero exact natural-record joins and no required review artifact
  under the frozen convention. EXP-0008 and C1 close at
  `insufficient_evidence`. ADR-0047 and EXP-0009 freeze one new value-
  independent reference convention: exact stream/window/sample identity with
  both encoded timestamps and the ADR-0036 precision residual retained. Public
  PR #99 and its internal binding preceded one invalid attempt: the exporter
  emitted a sealed artifact, but stale cross-station candidate selection caused
  a pre-metric evaluator refusal. The bounded audit also found invalid warm-up
  targets. PR #100 corrects station isolation and valid-suffix selection and
  passes every local gate. Its replacement binding merges before corrected
  reaccess. The first post-binding Cargo capture wrapper stops on normal native
  stderr before an exporter-binary start is observed and leaves its parent
  empty. A different-parent exporter then completes, but the evaluator rejects
  disagreement between the header-only plan and value-dependent decoded overlap
  topology before metrics or output. PR #101 removes cleanup merging, preserves
  immutable trace segments, and makes overlaps explicitly ambiguous. Its exact
  additive binding merges before another fresh no-clobber attempt. That
  exporter/evaluator completes: all six response grids pass, but all 346,800
  targets have -93,000 ns residual against a 2,001 ns allowance. Natural
  comparison and every review class are unavailable, so EXP-0009 and C1 close
  at `insufficient_evidence`. A public two-record fixture then reproduces the
  exact 93,000 ns boundary while ObsPy coalesces both record headers under the
  first trace start. ADR-0048 and EXP-0010 freeze a new interval/FDSN/raw-record-
  SHA/source-index reference before implementation. Its actual Rust exporter
  and Python evaluator must pass the public cross-language entry fixture before
  any private access. Public PR #102 passes that fixture and the complete local
  gates. ADR-0049 additively corrects the registration's mistyped response-grid
  cardinalities before access, and the exact execution binding merges before
  one fresh no-clobber offline attempt. All 346,800 raw-record/sample targets
  map exactly once; header/full topology agrees; 6,449 transport boundaries
  cause zero resets; and all six response grids pass. Every natural channel,
  canonical axis, and station-vector slice nevertheless misses the frozen
  normalized-RMSE and zero-lag-Pearson limits; PASC HHE/east also misses the
  RMS-ratio band. EXP-0010 and C1 close at registered `fail`, with no same-
  lineage retry. No interpolation, fitted shift, timestamp relabeling, old-
  artifact reuse, new provider object, threshold revision, or protected access
  is authorized. Public PR #103 then completes ADR-0050's stage audit. Every
  passband control passes; a permanent 0.25/0.4/22/25 Hz reference taper makes
  every low-transition family fail, while all no-extra-prefilter controls pass.
  ADR-0051 and EXP-0011 pre-register an independent bounded combined-target
  successor before implementation. ADR-0052 and ADR-0053 correct two
  value-independent FFT/evalresp grid contradictions without changing the
  corpus, production DSP, thresholds, or private values. Public PRs #104–#106
  and three additive bindings merge in order before their respective attempts.
  The final fresh offline attempt maps all 346,800 targets, preserves topology,
  processes all 42 segments on the exact shared frequency grid, and passes all
  six response grids, but every natural channel/axis/station slice still fails
  frozen normalized RMSE and zero-lag Pearson. EXP-0011 and C1 therefore close
  at registered `fail_stage_two_numerical_threshold`; no same-lineage retry,
  target revision, threshold change, or old-artifact reuse is authorized;
- association, location, arrival-field production, shaking/intensity production,
  and scientific decision production remain absent;
- the map has bounded low-detail GIS context and a value-free monitored-site
  privacy/product path, but no detailed local context or available site-impact
  science.

## 7. Current parallel execution lanes

### Scientific lane

```text
valid version-2 Stage-1 summaries; C1 insufficient evidence
→ EXP-0007 broader event-rich development corpus registered before inspection
→ exact availability failed/stopped at 21/27 objects; no acquisition or Stage 1
→ EXP-0008 early-epoch replacement registered before any new listing
→ exact 13-request availability and 33-object acquisition pass
→ offline re-verification and receipt-bound registration complete before science
→ exact registered event-rich runner synthetically/full-local gated and merged
→ additive public-commit/command/package binding frozen before execution
→ first value-free four-command batch invalid; zero result files; no science opened
→ verified-archive multi-interval correction gated/merged and additively rebound
→ second value-free four-command batch invalid; zero result files; no science opened
→ observed-phase/static-registration correction gated/merged and additively rebound
→ third value-free four-command batch invalid; output parent absent; zero results
→ output-parent orchestration failure retained; persistent directory required
→ fresh value-free Stage 1 passes; both floors and all registered invariants pass
→ frozen evaluator authorizes Stage 2; implementation merged and binding frozen
→ first Stage-2 exporter attempt fails closed; zero artifacts; no values opened
→ interval-specific timing basis correction gated and merged through PR #93
→ second Stage-2 exporter attempt fails closed; zero artifacts; no values opened
→ frame-scoped timing basis correction gated and merged through PR #94
→ third exporter succeeds; evaluator fails closed; sealed export, no values opened
→ hexadecimal hash contract correction gated and merged through PR #95
→ fourth exporter succeeds; evaluator fails closed; sealed export, no values opened
→ Unix-nanosecond timestamp contract gated and merged through PR #96
→ fifth exporter succeeds; evaluator rejects boundary-overlap frame; sealed export
→ registered-interval frame scope correction gated and merged through PR #97
→ sixth exporter succeeds; evaluator rejects observation-time text consumer
→ exact ObsPy nanosecond observation-time correction gated and merged through PR #98
→ seventh exporter/evaluator complete; all response grids pass; zero exact joins
→ required physical review unavailable; C1 insufficient evidence; EXP-0008 closed
→ ADR-0047 accepted and EXP-0009 registered before implementation/private reaccess
→ value-independent semantic exporter/evaluator passes every registered local gate
→ public PR #99 and initial source/lock/package/command binding merged
→ first exporter succeeds; evaluator rejects stale cross-station target set; sealed export
→ station-isolation and valid-suffix correction gated and merged through PR #100
→ exact replacement binding merged before corrected private reaccess
→ native-stderr capture wrapper fails before exporter start; distinct parent remains empty
→ different-parent exporter succeeds; evaluator rejects value-dependent overlap topology
→ immutable reference-topology correction gated and merged through PR #101
→ additive topology binding merged before another verified-empty parent
→ exporter/evaluator complete; all 346,800 targets outside frozen precision
→ natural comparison/review unavailable; C1 insufficient evidence; EXP-0009 closed
→ public record-coalescing counterexample reproduced without private access
→ ADR-0048 accepted and EXP-0010 raw-record/sample identity registered
→ ADR-0049 correction 1 restores unchanged response grids before access
→ public two-station/multi-interval Rust/Python fixture passes and PR #102 merges
→ additive exact execution binding merges before private access
→ one fresh offline exporter/evaluator completes without partial inspection
→ all 346,800 targets map; topology and all six response grids pass
→ every natural channel/axis/station slice misses frozen NRMSE/Pearson limits
→ EXP-0010 and C1 close at fail; same-lineage retry prohibited
→ ADR-0050 public-code/project-fixture contract audit passes through PR #103
→ permanent finalized-reference spectral taper isolated as contract divergence
→ ADR-0051 accepted and EXP-0011 bounded combined-target oracle registered
→ public combined-target implementation and fixture merged through PR #104
→ separate exact execution binding merged before one fresh attempt
→ exporter succeeds; evaluator refuses pre-metric odd FFT/evalresp grid mismatch
→ ADR-0052 and additive correction 1 require an even next-fast grid
→ public correction merges through PR #105; additive binding 2 merges
→ entirely fresh exporter succeeds; evaluator again refuses before metrics
→ public scan isolates ObsPy linspace versus NumPy rfftfreq rounding mismatch
→ ADR-0053 and additive correction 2 require one exact shared frequency array
→ public exact-frequency correction merges through PR #106
→ additive binding 3 merges before one entirely fresh offline attempt
→ all targets map; topology, processor-call invariant, and six response grids pass
→ every natural channel/axis/station slice still fails frozen NRMSE/Pearson
→ EXP-0011 and C1 close at fail; no same-lineage retry or artifact reuse
→ ADR-0054 versions disjoint station-product timing without inventing delivery
→ public schema-3 timing and explicit local transit unavailability merge through PR #107
→ SC-RA-07 engineering invariant passes locally; row remains partial for live boundaries
→ ADR-0055 registers one atomically active StationXML snapshot, record pinning,
  confirmation, staleness, and explicit forward-only rollback
→ deterministic SC-RA-08 registry/pin/single-snapshot normalization slice merges through PR #108
→ exact snapshot/manifest and hash-chained transition persistence merges through PR #109
→ bounded StationXML response/admission/storage/transition composition with local
  transport fixtures merges through PR #110
→ disabled-by-default metadata ownership and pin-before-normalization merge into
  `eewd` through PR #111 with local fixtures, capture continuity, rollback,
  restart-unavailable state, and refusal before network-labelled execution
→ ADR-0056 pins the exact StationXML 1.2 XSD identity but withholds its bytes
  because the official release contains no redistribution license
→ network-free caller-supplied XSD oracle and project-authored cross-language
  fixtures merge through PR #112 with zero XSD-invalid semantic admissions
→ ADR-0057 registers protocol-3 state-message writer admission with coherent
  host UTC/process-monotonic evidence and no cross-process delivery claim
→ authoritative boundary, strict prior readers, fault recovery, and client
  clock separation merge through PR #113; SC-RA-07 remains partial
→ ADR-0058 registers pinned CPython/uv/actions, a zero-skip self-contained
  Python gate, separate caller-supplied-XSD execution, and uv-lock provenance
→ locked local/hosted quality integration and provenance schema 2 merge through
  PR #114; SC-QG-03 is implemented, while hosted execution remains unobserved
→ independent external review of protocol-3 clock/writer and locked Python
  quality evidence
→ ADR-0059 finite capacity-guarded capture-run implementation merges through
  PR #115 with explicit excluded exposure and scheduled stop; SC-CR-09 remains
  partial
→ ADR-0060 component-first shared-record tee and separate run-ledger decision
→ strict capture-run-ledger v1 merges through PR #116 and the bounded
  non-scientific priority-verifier/off-path-persistence tee plus object fuzzing
  merge through PR #117; SC-CR-09 remains partial and G08-G10 remain no-go
→ register the successor live-integration contract for in-flight capacity,
  temporary objects, reconnect/resume dispositions, metadata ownership, and
  downstream invalidation before changing the provider path
→ ADR-0061 selects a one-unresolved local-mock acquisition/tee composition so
  resume, sequence, `Captured`, and metadata stay behind durable branch success
→ the typed composition, branch-loss/cancellation/recovery evidence, exact
  final/capture cross-check, and unchanged serial production adapter merge
  through PR #118; SC-CR-09 remains partial and G08-G10 remain no-go
→ ADR-0062 requires shared exact format-1 object plans, target-bound temporary
  identity, bounded exact inventory, a blocking-worker-owned activity lease,
  conservative multi-inflight reservations, and an ordered loss barrier
→ ADR-0063 corrects the unreleased authorization contract so caller cancellation
  and pre-return storage-integrity withholding cannot be mislabeled as branch
  loss, prior loss, or acquisition commitment
→ the local-fixture component and exact class-5/6 evidence merge through public
  PR #119; production wiring remains serial, SC-CR-09 remains partial, and
  G08-G10 remain no-go
→ ADR-0064 requires claim-aware capture-tee/run-ledger successor schemas before
  provider use, a separate bounded acquisition-exposure ledger, strict raw and
  ledger roots, ordered durable resume, continuity-generation invalidation,
  retention registration, and one application shutdown owner
→ the claim-aware capture-run-ledger v2 successor, strict version-1-preserving
  dispatch, deterministic recovery/cross-check, and reviewed object seeds merge
  through public PR #120 at exact tree
  `767d7532e5e35099884fe00d465743346c8a6ad2`; no provider was contacted and no
  exposure, science, warning, or operational claim changed
→ the bounded acquisition-exposure ledger and local claim-aware capture-tee
  composition are complete and locally verified as candidate
  `f2753aa64cd3d0f745fc630b2dbd38905a927505`, exact tree
  `efec2d1cbb658d664167d13e42da9810130b7e09`, merged without tree change through
  public PR #121 at `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`; hosted run
  `33144376094` executed zero steps and the external review supplies source/
  contract but not independent execution evidence
→ the original execution evidence and ADR-0064 Package A schema/topology are
  merged through internal PR #110 and public PR #122 respectively; exact public
  Package-A tree `d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4` passes the full local
  class-5/6 gate while hosted run `33153583336` executes zero steps
→ Package B's one injected acquisition/session/sequence/resume owner is merged
  through public PR #123 at `800c44d02216abcc298e98f107f501fc45ceeaf3`, exact
  tree `aba7a60fe12f3e280fef83a3b495d8797e0d7789`; only the ordered durable
  commit prefix advances resume/downstream state, the full local class-5/6 gate
  passes, and hosted run `33161576552` executes zero steps
→ Package C's bounded downstream continuity hub and `eewd` StationXML consumer
  are merged through public PR #124 at
  `fbe699e60cbd7b72f3c5af8721cf1b5036e595d4`, exact tree
  `732026e1ef357c3ec232cbf59b467695581fe92f`; exact acknowledgements precede
  later-generation visibility, stale StationXML work becomes explicitly
  unavailable, the full local class-5/6 gate passes, and hosted run
  `33165826659` executes zero steps
→ Package D's fixed application shutdown/finalization owner and inspect-only
  recovery classification merge through public PR #125; Package E's exact
  prerequisite audit merges through PR #126 with every G01-G11 gate `no_go`
→ explicit 2026-08-28 authority permits EPOS-France contact and a conditional
  RT0 start, but does not pass a gate or authorize waveform payload before one
  immutable all-pass activation
→ the strict activation reader, ADR-0065 local policy, ADR-0066 closed format 2,
  ADR-0067 control artifacts, and ADR-0068 deletion executor merge through
  public PRs #127-#130 without provider contact or hard-gate pass
→ ADR-0069's durable incremental format-2 owner merges through public PR #131
  at exact tree `fe43ba43528cea5971da80be6a9b7c684f682986`; the full local
  class-5/6 gate passes, hosted run `33219029894` executes zero steps, and no
  application/provider composition or live evidence exists
→ ADR-0070's path-free host/clock profile and observation readers,
  deterministic no-go assessment, ready-only token, and mandatory pre-contact
  binding merge through public PR #132 at exact tree
  `b5ad6b0402849c2df79741ba7055c6d294c41b59`; the full local class-5/6 gate
  passes, hosted run `33281373395` executes zero steps, and no actual host is
  qualified
→ ADR-0071's bounded Windows probe merges through public PR #133 at exact tree
  `ecfc044f7b21f867ff622a8a60b99b287b10ef6b` and retains one protected
  negative-first result: `complete_no_go` for typed probe/filesystem/ACL/clock-
  monitor reasons, with no provider contact or host qualification
→ ADR-0072's verify-only remediation contract and corrected directory-flush
  point check merge through public PR #134 at exact tree
  `ae0ca6bb37461e76e06cfb1c9bf4e6c2f1fb25fd`; no real policy, remediation,
  verification sequence, re-probe, contact, or qualification follows
→ ADR-0073's narrow read-only Windows policy/platform verifier and protected
  input formats merge through public PR #135 at exact tree
  `a4ad2a2dfd64cd9e098582773eedb2c5d3819023`; exact-source/executable/script,
  Cloud Files, indexing, ACL, directory-point, and pre-existing-clock facts are
  bounded without mutation/contact, while no real policy, remediation,
  verification sequence, re-probe, or qualification follows
→ the owned Windows sanitizer unit merges through public PR #136 at exact tree
  `7c4967969d919bb3788df2440e335681c3638e7d`; the exact current raw-
  activation, format-2, and RT0-control targets each complete 100,000 bounded
  AddressSanitizer units with no crash, timeout, or finding, while the separate
  Windows-verifier and other registered targets still lack sanitizer campaigns
→ ADR-0074's typed activation-bound ordinary-log emitter and preopened-file
  adapter merge through public PR #137 at exact tree
  `38345e07eef98b5238c2ae0a25577252cf4fe14b`; the exact nine-field allowlist,
  activation/event/byte limits, terminal reserve, canonical reader, and no-retry
  sink pass component gates without creating a log file, provider path, host-
  retention proof, or activation authority
→ the exact merged `rt0_control` target, including ADR-0074's new production
  reader and all 17 reviewed seeds, completes 100,000 owned Windows
  AddressSanitizer units with no crash, timeout, finding, or artifact; the
  bounded local result does not close G04 or SEC-001
→ public PR #138 merges at exact tree
  `b1eb3244405fe785e2c3e09e1acd02a3cf0c67ed`; the CLI, deterministic smoke,
  and cargo-fuzz targets now share the production Windows-verifier and RT0-
  control library boundaries, the verifier binds its strict 1-MiB maximum plus
  one refusal byte, and exact-current verifier plus RT0 regression campaigns
  each complete 100,000 owned Windows AddressSanitizer units with no crash,
  timeout, finding, or artifact
→ obtain accountable protected policy choices and separate authorization for a
  rollback-bound external host change; only its exact change record may precede
  verifier execution and a fresh exact-source re-probe, then abrupt-exit/
  recovery and long-duration qualification drills
→ public PR #139 merges at exact tree
  `17995376cff77d16da5e584762793246f6b9ea44`; the existing strict 64-KiB
  configuration target is registered in hosted and clean-tree Windows runners,
  and its unchanged seven-seed corpus completes 100,000 AddressSanitizer units
  at the maximum-plus-one bound with no crash, timeout, finding, or artifact
  file
→ public PR #140 merges at exact tree
  `d31671d177721790448e05e83cda213a777e0a93`; acquisition-exposure and
  versioned capture-run-ledger targets are registered at their exact 66,048-
  byte harness bound, compact directives reach the 64-KiB production object
  maximum plus one refusal byte, and both unchanged corpora complete 100,000
  owned Windows AddressSanitizer units with no crash, timeout, finding, or
  artifact file
→ public PR #141 merges at exact tree
  `c685e86ca979f21329074a011464105c62f4a037`; the StationXML target is
  registered at the active 16-MiB production-default document maximum plus one
  refusal byte, one 30-byte exact-only compact seed reaches that bound, and the
  seven-file corpus completes 100,000 owned Windows AddressSanitizer units with
  no crash, timeout, finding, or artifact file; the configurable 64-MiB hard
  maximum is explicitly outside that verdict
→ public PR #142 merges at exact tree
  `2d0007ff9c9ad1970a5ccbb3cc05da428243f34f`; `context_manifest`, pinned
  `context_source_inventory`, and bundled-policy `context_package` targets each
  complete 100,000 owned Windows AddressSanitizer units at their exact current
  policy maximum plus one with no crash, timeout, finding, or artifact; the
  source 128-KiB and quantized-package 16-MiB maxima remain outside the verdict
→ public PR #143 merges at exact tree
  `10b0b2852bfd9576cf21eca3df8a2890920dea9f`; both source-changed format-1
  capture readers complete 100,000 exact-current owned Windows AddressSanitizer
  units with no crash, timeout, finding, or artifact, while exact artifact
  identity preserves the three frozen provider-side campaign lineages
→ record the StationXML/source/package larger-limit dispositions, prepare the
  exact 16-target inventory and named independent review, and run one
  separately registered no-retention preflight before any all-pass activation
  can authorize exactly one RT0 waveform acquisition
→ continuous detector/picker evaluation only after a C1-passing stream class
→ association and point-source location
→ arrival/shaking/intensity/decision products
→ measured live profile and live shadow
```

### UI/product lane

```text
Products/Stations rendering and exact waveform-marker alignment complete
→ add hypothesis/source/arrival views as products exist
→ preserve external-reference versus system-product distinction
→ run H1 physical user testing continuously
```

### GIS/location lane

```text
camera/display-transform contract complete
→ scalar-field and arrival-contour modules complete without visual change
→ mark, label, and map-chrome ownership complete without visual change
→ GIS-1 source/style manifests and bounded admission complete
→ Natural Earth source/rights/build lineage pinned at exact bytes
→ generate and admit deterministic offline context complete
→ render context below science with attribution and exact fallback complete
→ wire bounded camera interaction and finish physical/accessibility acceptance
→ monitored-site/privacy path
→ site-impact products
→ optional detailed local map package
→ live site/alert integration
```

GIS context does not block C1. Scientific products do not wait for a basemap.

## 8. Gate semantics and parallel work

A gate controls evidence use or promotion, not unrelated engineering.

- C1/DSP Gate A blocks real-data detector tuning and scientific performance
  claims, not bounded adapter code or UI rendering of explicitly unselected
  experimental products.
- DSP Gate B blocks protected comparison and model selection.
- H1 user testing evaluates software/UX, not detector accuracy.
- GIS-0/GIS-1 may proceed with deterministic products without a C1 pass.
- Site-impact contracts may be implemented before a source/shaking producer, but
  unavailable state must remain explicit.
- Live shadow requires a registered live stream profile and measured receipt
  timing; archive recordization cannot establish it.
- Alert presentation may remain fixture-tested and inert until scientific
  decision gates pass.

## 9. Evidence and record proportionality

Use the lightest durable record that supports the claim:

- routine engineering: code, tests, and commit/PR;
- durable architecture or format choice: one ADR when alternatives and
  consequences are material;
- scientific comparison: one frozen registration and one consolidated report;
- map/context source adoption: one source manifest plus license/provenance review;
- incident or qualification: dedicated record;
- current state: one concise `STATUS.md` update per material package.

Do not create an ADR, registration, report, and status-only commit for one parser,
widget, tile, or refactor.

## 10. Status and history hygiene

`STATUS.md` is a current cursor, not a changelog. Keep only:

- current heads and observed gates;
- product-reachable capability;
- active gaps and risks;
- the next dependency-ordered and parallel work packages;
- links to decisive current evidence;
- claim boundary.

Git history, ADRs, experiment records, and reports preserve milestones.

## 11. Retirement rule

When a planning document is superseded:

1. move the live requirement into the current owner;
2. leave a short supersession note where existing records link to the old path;
3. remove the old document from default reading;
4. do not maintain two active versions.

Planning succeeds when it reduces ambiguity and enables implementation. More
prose is not progress by itself.
