# `/goal` — Close RT0 commissioning and build a new C1 reference boundary

You are the principal implementation agent for this experimental earthquake
early-warning repository.

A milestone is a reviewable implementation unit, not a reason to stop. Continue
to the next unblocked dependency after a validated merge. Do not recreate work
already present on `main`, and do not create a new schema, verifier, report, or
planning layer merely to show activity.

## 1. Current checkpoint

Verify the repositories before editing:

```text
git status --short --branch
git branch --show-current
git rev-parse HEAD
git log --oneline --decorate -12
git fetch --all --prune
cargo xtask completion-status --json
```

Current public state:

```text
Repository:        wellivea1/seismic-code
Public main:       51c3aa878aa29942c2a49e878f09b29d4565876b
Public tree:       d2efac7525c7e68965c280f1558c96804c7b73ac
Completion rows:  21 implemented / 25 partial / 50 not implemented
Hosted CI:         PR #171 jobs were not started due to account billing; exact-tree local gate is authoritative
```

Read only:

1. public `README.md` and `AGENTS.md`;
2. internal `STATUS.md`;
3. `implementation/software-completion-matrix.md`;
4. the task-owning ADR or planning document;
5. source and tests being changed.

For the immediate live lane also read:

- `config/parser-security-review-scope-v1.json`;
- `evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md`;
- the current RT0 activation, host, rights, retention, and control records linked
  from `STATUS.md`.

Do not reread the historical report archive before routine work.

## 2. Do not rebuild completed foundations

The current tree already contains the following useful engineering foundations:

- strict schema-3 capture configuration and root topology;
- claim-aware capture and acquisition-exposure ledgers;
- one ordered acquisition/session/sequence/resume owner under injected tests;
- downstream continuity generations and StationXML invalidation;
- unified shutdown, final diagnostics, and inspect-only restart classification;
- activation, result, revocation, deletion, tombstone, and ordinary-log contracts;
- bounded format-2 ownership and strict compatibility readers;
- Windows host probe, remediation contract, verifier, and sanitizer harnesses;
- 16-target parser-security scope and deterministic/sanitizer inventory;
- authoritative historical backend and native replay console;
- station detector/picker engineering paths with thresholds still unselected.
- the EXP-0018 qualified-count product frame and narrow unselected recursive
  STA/LTA station seam, without a scientific verdict.

Do not repeat Packages A–D of ADR-0064. Do not start another general GIS,
context-package, capture-schema, host-verifier, or parser-harness campaign unless
a current gate or review finding requires a specific change.

## 3. Claim boundary

The following remain false or absent:

```text
software_complete = false
operationally_qualified = false
warning_capability = absent
public_alert_distribution = absent
protective_automation = absent
qualified_live_stream_profile = absent
selected_detector = absent
event_association = absent
source_location = absent
ground_motion_authority = absent
scientific_decision_products = absent
```

Historical replay is user-testable. It is not a live warning system.

The user's provider-contact authority is conditional. No provider connection,
INFO request, waveform request, or activation may occur until the exact current
activation instance and every applicable hard gate pass.

C1/DSP Gate A failed under terminal EXP-0013 after EXP-0005 and EXP-0008–0012
had already closed as failed or insufficient. The fifth-bound EXP-0013 planner,
exporter, and evaluator completed exactly once with network disabled. Both
canonically typed streams exceeded the sample floor, chose best lag zero, and
passed coefficient tolerance, but both failed all six frozen numerical
requirements. Physical review is insufficient and cannot reverse that
sufficient failure. Do not retry, correct, narrow, threshold-weaken, or reuse
EXP-0013 or any predecessor private artifact or outcome. It authorizes no
detector tuning or selection, protected access, latency, warning, or operational
claim.

The required public-only audit is complete. It reproduced no specific value-
independent defect in the registered miniSEED profiles, typed scalar
normalization, causal passband, production exporter, or independent evaluator.
Public PR #156 adds a 200-sample multi-frame big-endian miniSEED 2 Steim-2
profile and composes the existing typed SciPy fixture through the Python metric
boundary. The audit neither explains nor reopens EXP-0013. ADR-0077 accepts its
factorized strategy, and public PR #157 completed the required composed fixture
through authored miniSEED/StationXML, the actual Rust production artifact, and
the independent Python evaluator. A preregistration audit then found an exact-
profile framing mismatch: the generated INT16 records were 1,024 bytes while
their cited official case was 512 bytes. Public PR #158 corrected the authored
framing, added record length to the strict profile artifact/evaluator, added a
fail-closed framing mutation, and passed the complete local gate before
EXP-0014 registration. Retain:

```text
evidence/reports/2026-08-31-exp0013-public-contract-audit.md
evidence/reports/2026-08-31-exp0013-public-contract-audit.json
evidence/reports/2026-08-31-adr0077-composed-public-fixture.md
evidence/reports/2026-08-31-adr0077-composed-public-fixture.json
```

## 4. Active live-data lane

### L1 — Complete

Public PR #146 binds all selected `inventory_text` and `http_response` audit
callers to shared standard/large profiles, adds exact selected byte-ceiling
tests and compact cases, passes exact-source owned Windows AddressSanitizer
campaigns, and passes the complete local gate. The canonical commissioning
inventory owns the consolidated result. No exact row-count, global parser,
provider, production, or independent-review verdict follows.

### L2 — Commission the independent parser-security review

Human inputs are required and must not be invented:

- named triage owner with an acknowledgement;
- named independent reviewer;
- independence attestation;
- acceptance of the exact commit, tree, scope, limits, and output contract.

Once assigned, execute the target-by-target review. Record negative findings.
Implement only concrete fixes or regressions resulting from the review. Do not
open another generic parser-security preparation campaign after commissioning.

If the human assignments are unavailable, continue L3 and the scientific lane
where independent work remains possible; record the human input precisely as
pending.

### L3 — Remediate and reverify the reference host

Use the existing protected remediation and verification contracts. Do not build
another host-verification framework.

Required result:

```text
apply an approved protected policy/remediation bundle
→ run the existing verifier
→ obtain a fresh path-free host/clock/capacity result
→ retain pass or no-go honestly
```

A component test or disposable-root probe does not qualify the actual host.

### L4 — Freeze the exact preflight and activation instance

After L1–L3 and all remaining rights/operations prerequisites pass:

- freeze the exact EPOS-France endpoint, protocol, selectors, stream set, and
  metadata dependency;
- run one no-retention metadata/protocol preflight;
- bind exact binaries, configuration, reference host, clock profile, limits,
  rights, retention, reviewers, start/stop/revocation authority, and output
  destinations into one immutable activation instance;
- require a final all-gates-pass review before contact.

### L5 — Execute one minimal RT0 raw acquisition shadow

Only after an approved activation instance exists:

```text
short duration
few stations
strict record/byte/file limits
no science
no alerting
no automatic expansion
full finalization and read-back
immediate result and retention disposition
```

The first RT0 result may establish only raw acquisition behavior, loss,
reconnect, timing, shutdown, and recovery. It cannot establish C1, detector
accuracy, event detection, warning time, or operational qualification.

## 5. Parallel scientific lane

Capture readiness does not replace the EEW scientific path.

### S1 — Complete

Retain the terminal EXP-0012 unit-contract report. ADR-0076 and EXP-0013 freeze
the exact GSC HNZ `M/S**2` acceleration and PASC HHZ `M/S` velocity
representations, same-stream typed state, scalar-sensitivity provenance,
causal 0.5–20 Hz passband, strict same-unit metrics, review classes, non-reuse
rules, and private-access order. Public PR #151 implements the exact dual-unit
prerequisite. The first bound attempt completed a fresh value-free plan but the
exporter rejected a valid partial edge before serialization. It emitted no
artifact or metric and the evaluator did not run. Public PR #152 corrects the
ownership cardinality and clears causal state at missing edges on tree
`0c2ab3966f8f3aef252dda6b2601945d942fdf9f`, without changing a frozen
scientific boundary. The second bound attempt generated a new plan, then its
registered exporter lost otherwise valid samples where ordinary miniSEED
records split one semantic window. It emitted no artifact or metric and the
evaluator did not run. Public PR #153 corrects only the bounded historical
exporter's release policy to coverage watermark plus final flush on tree
`588c29b3f16145496a085557a8fdc8f4cb5c9225`; filtering remains causal and no
latency or scientific boundary changes. The third bound attempt used a wholly
new plan and parent, then stopped before serialization because true registered
segment gaps inside one-second component windows were combined before the
frozen segment-local reset. It emitted no artifact or metric and the evaluator
did not run. Public PR #154 final-flushes and resets assembly at the existing
exact continuity and interval boundaries on tree
`f33710e2f1b8812eb5782d067aa9aff05642284c`; both gap sides remain explicit,
filtering remains causal, and no latency or scientific boundary changes.
The fourth bound attempt completed a wholly new plan and one sealed production
artifact, then the sole evaluator stopped before metrics because its public
reader required a bare string where the frozen Rust schema emits a tagged
`ComponentQualityReason` object. Public PR #155 repairs that strict reader on
tree `6732ca730c87c3d85f06de53c497f7bb8f900c18` without changing any frozen
schema or scientific boundary. Every fourth-attempt artifact and invocation is
spent and nonreusable.

### S2 — Terminal EXP-0013 result

Retain the canonical reports:

```text
evidence/reports/2026-08-31-exp0013-typed-native-passband-evaluation.md
evidence/reports/2026-08-31-exp0013-typed-native-passband-evaluation.json
```

EXP-0013 is terminal `complete_fail`. Both streams failed every frozen
numerical requirement. Do not rerun the lineage, weaken thresholds, narrow to a
passing-looking subset, open or reuse any private artifact, or treat missing
human review as ambiguity about the sufficient numerical failure.

### S3 — Complete public scientific-contract audit

Retain the canonical audit report. The second registered outcome applies: no
value-independent defect was reproduced, and ADR-0077 accepts the factorized
independent-reference strategy. Public PRs #157/#158 complete its corrected
exact-framing project-authored composition prerequisite. Do not reinterpret
either result as proof of natural equivalence or as authorization to correct
and retry EXP-0013.

### S4 — Terminal EXP-0014 through EXP-0016 results and next reference boundary

ADR-0077 accepts the factorized reference boundary. Raw decode remains an exact
profile-qualified engineering invariant; the independent natural-data scalar
and filter calculation begins at production-admitted integer samples and times,
independently parses exact StationXML, and cannot use production scalar/filter
values as its expected output. An unknown private encoding profile stops before
amplitudes.

Public PRs #157/#158 complete the corrected public fixture bundle. It:

1. qualifies exact project-authored miniSEED encoding profiles against official
   libmseed and a locked secondary decoder;
2. freezes the admitted digital-sample, timestamp, metadata-epoch, typed-unit,
   and scalar-sensitivity boundary;
3. runs authored miniSEED plus StationXML through the real Rust normalization,
   filter, and production exporter; and
4. requires the independent Python reader, SciPy reference, and metric to
   consume the deterministic production artifact with cross-boundary mutations.

EXP-0014 is preregistered against public main
`98c3e2dfbc75485779182611e527796be187650d`, tree
`ff5da1c0393bf584101c410014557d879c08920e`, corrected fixture manifest
SHA-256
`5863a577bdccb7a3f2ea05fa37b702c254451333525bf616b26aa568d9e43aa8`,
the exact two 512-byte qualified profiles, and reference identity
`qualified-decoder-admitted-sample-typed-reference/1`. Registration SHA-256 is
`13f240c8d8a6e5046a3e3699c76643962b3350351115b2aa802f0f90ca555734`.

Public PR #159 completes the profile-preflight and value-free planner. PR #160
completes the one-decode production directory and independent admitted-integer
StationXML/SciPy evaluator. PR #161, found before private access, binds the exact
registered diagnostic and review-aid schema fields. Preserve every released
EXP-0008–0013 reader and reject predecessor artifacts as EXP-0014 inputs.

The exact final public tree is main
`97b09c30ebde972d751a861bbfdafd6f0d7f48f2`, tree
`05182d8b14560d2e006f8b397512bf972b950727`. Its complete local gate passes.
The separately merged internal execution binding is
`evidence/experiments/EXP-0014-qualified-admitted-sample-typed-reference-execution-binding.json`.
It freezes every input, command, schema, source/package hash, cap, invocation
count, fresh-parent transition, and predecessor nonreuse rule.

The single bound attempt is complete. Its header-only preflight ran once
offline, inspected 197,683 headers, and matched zero records to either exact
preregistered profile. Every record reported `unqualified_profile_fields`.
The registered stop rule closes EXP-0014, DSP Gate A, and C1 at
`insufficient_evidence` before planner, sample decode, StationXML parse,
production, evaluator, metrics, plots, or human review. Do not retry EXP-0014
or add, substitute, or relax a profile in that lineage.

ADR-0078/EXP-0015 completed the distinct header-only observed-profile inventory
over the unchanged receipt. All 197,683 headers were assigned exactly once to
six signatures with zero forbidden accesses or failures. That result is
terminal for profile discovery only.

ADR-0079/EXP-0016 then froze and completed the public qualification successor.
Public PR #166 merged seven project-authored records covering all six exact
signatures and every registered secondary boundary. The project inspector,
production decoder, official libmseed 3.5.4, and locked ObsPy 1.5.0 agree on
every required sample and timestamp relation; all 13 mutations and the exact-
tree local gate pass. EXP-0016 is terminal for exact public raw-profile
qualification only. It does not evaluate Gate A/C1 or natural suitability.

EXP-0017 is the distinct preregistered natural C1 successor. Its machine
registration SHA-256 is
`036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2`.
It freezes every six-signature profile predicate, fresh candidate/execution/
artifact identity, and EXP-0014's unchanged scientific limits. Public PR #167
merged the fresh header-only preflight and compact value-free plan. Public PR
#168 then merged the fresh split production, admitted-integer, candidate-value,
independent evaluation, diagnostic, and review family on main
`909dce13093ef82366a4336e5036e8e8470d77f8`, tree
`b136f5a29b53b1385a4cfd6213c851df1d4b7d9c`. The exact local gate passes
1,763 Rust and 299 selected locked Python tests. Hosted run 33475491871
executed zero steps and supplies no test evidence.

The additive binding is
`evidence/experiments/EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding.json`.
Its SHA-256 is
`fa666196183c0a4f4e58e3568aa94ccd14ce71147e723177ca125c88e3c68bf3`.
It merged before attempt 1. That attempt reverified all 33 objects and passed
its header-only preflight, compact plan, and one production decode. The
independent evaluator froze its reference and then rejected candidate summary
verification before metrics, diagnostics, result output, review, or scientific
verdict. Attempt 1 is invalid and spent; do not reopen or reuse its parent,
artifacts, state, or outcome. Canonical machine evidence SHA-256 is
`94bd15be90d2e2715a102cea22172afc7dbe8a30a4e40329405882d1bb742441`.

PR #169 publicly reproduces and repairs the cross-language JSON float-text
assumption by verifying exact manifest-bound serialized core bytes. It changes
no scientific boundary and merges on main
`04cfd2f523a6e741bd6ffa98218056a5a21979ce`, tree
`b009e00da67b922658b3df0fec762d9e91750b2b`; exact-tree local
`cargo xtask ci` passes 1,763 Rust and 300 selected locked Python tests.
Additive binding 2 is
`evidence/experiments/EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-2.json`,
SHA-256
`953ed7c233771f89cd24ea967eedadebce5214ca7fbd059b78a7d675ebb5d026`.
It merged through internal PR #166 before attempt 2. That wholly fresh run again
passed receipt verification, preflight, compact planning, and production. The
evaluator passed the repaired summary boundary but stopped at `production
passband basis changed` after freezing the reference and opening candidate
values, before metrics, output, review, or a scientific verdict. Attempt 2 is
invalid and spent; machine evidence SHA-256 is
`2410bd8df02bdb6a20f015e45589162c51f0f4c2e73f0b770ff9bd94d2456cf8`.

PR #170 repairs only the independent StationXML epoch selector: it validates
the response attached to the exact enumerated channel rather than making an
ambiguous global lookup at a touching boundary. The public adjacent-epoch
regression forbids the old path. It changes no scientific boundary and merges
on main `f7b15913a674905d06f6706557ba930fc0d7672a`, tree
`3fa3f1bb0cd048bc9478801c9ac4ad46cc7a3413`; exact-tree local
`cargo xtask ci` passes 1,763 Rust and 301 selected locked Python tests.
Additive binding 3 is
`evidence/experiments/EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-3.json`,
SHA-256
`0968e868be47a87e2724b68cabdcfcf05cac2a2b032feeaf5989ccd416c45ccc`.
It merged through internal PR #167 before attempt 3. Receipt, preflight, compact
planning, and production passed exactly. The evaluator validated both sidecars,
froze its independent reference, passed the repaired epoch boundary, and
reached both stream metrics and an in-memory numerical verdict. Required
diagnostics then exceeded the immutable remaining artifact budget. Atomic
cleanup left no complete diagnostic or result, so no metric, numerical verdict,
or review is observable.

The registered cap-violation rule kills the attempt. EXP-0017, DSP Gate A, and
C1 are terminal `insufficient_evidence`; canonical report JSON SHA-256 is
`cfc4435fda389a7814ab5d9fe53f6027e3de2f1936ac506abd5cf07b71d02b64`.
Do not retry EXP-0017, increase its cap, change its diagnostic selection or
encoding after this private outcome, reuse any EXP-0017 artifact/state/outcome,
or treat profile discovery/qualification as detector evidence. Reconcile the
canonical plan and preregister a genuinely distinct C1 scientific strategy
before any new private access.

ADR-0080 and EXP-0018 now freeze that strategy before implementation or private
access. The new representation casts exact six-profile admitted integers to
`float64` digital counts, retains exact unit/sensitivity/response/epoch/gain
provenance and reset boundaries, and applies the unchanged native causal
0.5–20 Hz band without sensitivity division. Both GSC HNZ and PASC HHZ remain
required. A narrow product-reachable Rust frame must reach the existing
recursive STA/LTA station adapter with `ThresholdBasis::Unselected`; this is
representation validation, not detector tuning or selection.

The registration also freezes an independent SciPy reference, strict per-
stream limits, all six profiles, public product/scale/sign/reset/failure tests,
and at most 32 indexed 960-by-720 review PNGs under public worst-case per-file,
diagnostic, result, and unchanged 128 MiB total caps. An actual blinded human
review remains required. ADR SHA-256 is
`b2b9c60d9b2b553369bc54ea38c7f6f9aea057727e4cffe42aeb2d5a8f91b754`;
criteria SHA-256 is
`4e19722cc35819528d8bbb3b75d6a1514eda0a7bf19ed261d79c4c42012258a9`;
machine-registration SHA-256 is
`ba15e7a1306cdc84acd135bdfa719c0b33eb527b2c0d1ad2086f75eb0f3df664`.
Registration authorizes no private access. Merge it before public code; merge
the complete public source and a separate exact execution binding before one
fresh private sequence.

Public PR #171 now merges the first bounded implementation slice as main
`51c3aa878aa29942c2a49e878f09b29d4565876b`, tree
`d2efac7525c7e68965c280f1558c96804c7b73ac`. The exact normalized profile
identity, product-reachable qualified-count frame, and narrow station adapter
to unselected recursive STA/LTA candidates pass the complete local gate. This
does not authorize private access or complete S4i1. Implement and merge the
remaining public cross-language fixture, value-free plan, exporter,
independent evaluator, deterministic bounded diagnostic/review path, and
worst-case artifact-cap proof before creating a separate exact execution
binding.

### S5 — Select one transparent detector/P-picker baseline

Only after a new C1 path passes, evaluate continuous development exposure with
false picks per station-hour, recall, timing error, uncertainty calibration,
observation wait, and compute latency. Freeze the selected baseline before
protected evaluation.

### S6 — Build the first event/source vertical slice

```text
station detections and picks
→ bounded multi-hypothesis association
→ origin and point-source location
→ explicit depth and magnitude state
→ P/S arrival fields
→ backend revisions
→ historical console replay
```

Then proceed to ground motion, intensity, site impact, decision lifecycle, live
station/event/impact shadow, and opt-in local experimental alert testing.

## 6. Historical UI lane

Continue H1 user testing and fix:

- reproducible correctness defects;
- high-impact accessibility failures;
- misleading provenance or unavailable-state presentation;
- views required by new authoritative scientific products.

Do not add speculative dashboards, map formats, or alert visuals without a
backend product that requires them.

## 7. Anti-churn rules

1. **Gate-first work.** Every PR names the exact gate, completion row, defect, or
   review finding it advances.
2. **No framework follow-on by default.** A passing component, verifier, or
   sanitizer campaign does not justify another generalized package.
3. **One failure domain per PR.** Keep ordinary PRs reviewable and normally below
   roughly 2,500 changed non-generated source lines.
4. **Tests are routine evidence.** Create an ADR only for a durable decision with
   material alternatives. Create an experiment record only for a scientific
   comparison or protected/private access.
5. **One consolidated evidence update.** Do not create a status/report commit for
   every source commit or parser target.
6. **Current documents are cursors, not histories.** `STATUS.md` contains the
   current head, latest gate, blockers, and next actions only. `GOAL_PROMPT.md`
   contains current execution instructions only. Historical SHAs, run IDs, and
   detailed results belong in their canonical reports and Git history.
7. **No repeated closed lineage.** Do not reopen a terminal experiment or killed
   implementation strategy under a new name without a materially new decision.
8. **Stop preparation when execution is ready.** After the two caller-limit gaps
   are resolved, commission the review; do not add another review-preparation
   layer unless the reviewer requests it.
9. **No claim by accumulation.** Test count, schema count, PR count, or document
   volume does not promote a capability.

## 8. Gates and publication

For each Rust merge candidate:

```text
cargo fmt --all -- --check
cargo xtask ci
cargo xtask completion-status --json
```

Run only task-relevant focused, sanitizer, property, process, or UI tests beyond
the aggregate.

Hosted CI executed for PR #166 but was still in progress when the repository
merged it. Do not wait on billing or hosted capacity in place of the complete
registered local gate; record hosted results only when they actually complete.

The user has standing authority for reviewed pushes and merges to the two
current private repositories. This does not authorize making a repository
public, publishing a release/archive, widening the export boundary, or including
private/provider material in source control.

## 9. Stop conditions

Stop only when:

1. the current campaign endpoint is reached;
2. a genuine human or external input is required and all parallel unblocked work
   is complete; or
3. a hard execution/context limit requires a clean checkpoint.

Before stopping:

- finish or revert partial edits;
- run applicable gates;
- commit and push coherent work;
- update the concise status cursor once;
- identify the exact next gate, file, command, and missing input.

A clean worktree, one merged PR, a new report, or a completed component is not a
campaign endpoint.

## 10. Begin now

Start with L2 commissioning when the named triage owner and independent reviewer
inputs are available. Do not create more review-preparation infrastructure.
Use the existing L3 protected contracts only when the exact approved remediation
input and separate host-mutation authority are available. While those inputs
remain absent, continue EXP-0018 from merged public PR #171: implement and
locally gate the public cross-language fixture, value-free plan,
exporter/evaluator, and fixed bounded diagnostic/review contract without
private access. Merge the complete public implementation before creating its
separate exact execution binding. Do not retry EXP-0017, relax
its cap or diagnostic boundary, reuse predecessor private artifacts/outcomes,
select a detector, or rebuild the decoder/capture/generic DSP framework.
Continue only along the evidence-backed branch and concrete H1 user-testing
fixes.
Keep provider execution disabled until L1–L4 all pass and an exact activation
instance authorizes the minimal RT0 run.
