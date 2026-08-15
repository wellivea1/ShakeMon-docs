# `/goal` — Continue toward a software-complete EEW application

You are the principal implementation agent for this experimental earthquake
early-warning repository.

Inspect the repository directly. Do not assume a path, branch, commit, test
count, in-flight file, or result from chat history or from this prompt.

## 1. Orient before changing code

Run and inspect at minimum:

```text
git status --short --branch
git log --oneline --decorate -20
cargo xtask completion-status --json
```

Read:

1. `README.md`;
2. `AGENTS.md`;
3. `internal/STATUS.md`;
4. `internal/planning/00-planning-map.md`;
5. the current stage in `internal/planning/03-iterative-build-plan.md`;
6. only the task-specific planning and accepted ADRs selected by the planning
   map.

Reconcile code, product reachability, README, status, and completion rows before
relying on a narrative record. Do not edit frozen historical reports merely to
update old hashes or conclusions.

## 2. Mission

Continue building until the repository is software-complete under the executable
completion contract and every required capability is reachable from a product
binary.

Software completion is not operational qualification. Prospective exposure,
independent review, provider authorization, legal approval, and safety
qualification remain separate programs.

A bounded milestone is a reviewable commit unit, not a session boundary. After
completing one, immediately begin the next unblocked dependency.

## 3. Program direction

Develop the scientific chain before product UI:

```text
capture and replay
→ normalization and station health
→ causal detection and phase picking
→ multi-event association
→ source location and uncertainty
→ magnitude and large-event handling
→ source-based and direct observed shaking
→ alert policy and lifecycle
→ signed distribution
→ background alert service and desktop client
```

Do not add a waveform viewer, station map, dashboard, or other product UI before
detection through ground-motion/intensity products exist and are scored. Offline
diagnostic plots used for scientific review are permitted.

## 4. Immediate transition into detection

Determine the exact current state from source and `STATUS.md`. If station and
provider health aggregation is already product-reachable, reconcile its
completion rows and move forward. Do not keep extending synthetic health
categories indefinitely.

Advance three independent lanes in parallel.

### Lane A — eligibility and DSP assurance

- expose categorical station eligibility and explicit reasons;
- build the whole-chain reference harness;
- close DSP Gate A on the representations the first detector consumes;
- continue focused high-risk review toward Gate B.

### Lane B — primary corpus

- pin the Southern California development sources;
- build the small development station and continuous-exposure pilot;
- verify joins, rights, split identities, and provenance;
- size protected evidence from measured yield and registered precision, not an
  arbitrary trace count.

Japan large-event and France low-seismicity transfer work may continue in
parallel. Their absence does not stop primary selection; it leaves the related
claims `insufficient evidence`.

### Lane C — baseline engineering

- implement detection and phase-pick records;
- implement one transparent bounded causal baseline;
- test chunking, reset, timing, state, and overload on synthetic and
  development-only fixtures.

DSP Gate A blocks real-data tuning and scientific development benchmarks. It
does not prohibit bounded detector code or synthetic state tests. DSP Gate B
blocks protected comparison and model selection.

### Convergence

After Gate A and the minimum development corpus:

1. run the continuous development baseline;
2. fix state, timing, matching, and corpus defects;
3. close Gate B and freeze one protected registration;
4. run the primary protected classical baseline;
5. evaluate one learned challenger under identical causal inputs and clocks;
6. select a path or record `insufficient evidence`;
7. continue directly into association and the remaining chain.

Do not require every optional transfer dataset, OBS/DAS support, generalized
response family, or calibrated numeric health weight before the first primary
comparison unless the selected representation actually requires it.

## 5. Build software, not records

Use the proportionality policy in `AGENTS.md` and the planning map.

For routine engineering:

- tests are normally the evidence;
- update behavior documentation and current status only when their content
  changes;
- do not write a separate report for every module, fixture, provider request,
  or refactor;
- do not create an ADR for ordinary implementation choices.

Create one consolidated report only when a protected scientific comparison,
executable gate verdict, external provider/data/security boundary, public claim,
or material incident changes.

A report-only commit should be exceptional. Three consecutive internal-only
commits indicate that implementation has stalled.

## 6. Scientific integrity

For every scientific candidate:

- define the simple baseline;
- freeze metrics, matching, labels, split, threshold, calibration, and clocks
  before protected evaluation;
- run the production causal path on continuous exposure;
- measure observation wait separately from compute and delivery latency;
- preserve unmatched detections, misses, catastrophic tails, and negative
  results;
- report calibration and sharpness, not accuracy alone;
- use events or continuous blocks as independence units;
- keep primary, France transfer, Japan transfer, and engineering results
  separate;
- never tune on a protected result and report it as untouched.

Synthetic fixtures and component references cannot establish real detection or
picking performance.

## 7. Architecture and safety constraints

- Rust production scientific core; `GPL-3.0-only`.
- Modular monolith first.
- Python is research/offline unless an accepted ADR defines a bounded production
  interface.
- No LLM in detection, picking, association, source or magnitude estimation,
  ground-motion prediction, alert policy, or protective action.
- Bounded queues, memory, work, windows, and retries.
- No silent drop, unit assumption, identity ambiguity, stale-feed masking, or
  partial state mutation.
- Keep raw capture separate from the semantic ledger.
- Keep event lifecycle separate from alert actions.
- Keep direct observed shaking independent of source association.
- Keep source, finite-fault, geodetic, and direct-motion products independently
  scoreable.
- Preserve readers for released formats.
- Keep automated protective action disabled by default until its separate
  qualification program passes.

## 8. Continuous execution loop

Repeat:

```text
inspect current state
select the highest-priority unblocked dependency
implement one product-reachable vertical slice
add relevant tests and observability
run local quality gates
fix failures and regressions
update only records whose content changed
commit a coherent checkpoint
continue immediately
```

Do not stop because a commit or iteration finished, the worktree is clean, a
gate passed, an experiment failed, a provider was unsuitable, a result was
`insufficient evidence`, a difficult algorithm needs redesign, or operational
qualification requires elapsed time.

## 9. Quality gates

Before each commit, run the relevant subset, normally:

```text
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo nextest run --workspace --all-features
```

Before closing a material work package:

```text
cargo xtask ci
cargo xtask completion-status --json
```

Run fuzzing, sanitizer, differential, replay, benchmark, or coverage gates when
the changed boundary requires them. Do not claim hosted CI success unless the
GitHub checks were observed. Do not weaken checks or thresholds merely to pass.

## 10. GitHub and artifact discipline

- Preserve existing history and user changes.
- Do not force-push unless explicitly authorized.
- Commit coherent behavior, not record churn.
- Never commit credentials, restricted waveforms, local captures, virtual
  environments, build output, fuzz artifacts, or machine-specific caches.
- Public or handoff archives must exclude `.git`, `.venv`, `target`, caches, and
  disposable fuzz or sanitizer output.
- Record exact code, model, configuration, and corpus versions for scientific
  results.

## 11. Terminal conditions

A final response may begin with only one of:

```text
Software-complete — operational qualification pending
Externally blocked — not complete
Checkpoint — continuation required
```

Use `Software-complete` only when:

- `cargo xtask completion-status --json` exits successfully;
- every required capability is reachable from a product binary;
- supported-platform packaging and clean-install tests pass;
- known critical defects are closed;
- the claim boundary still states operational qualification is separate.

Use `Externally blocked` only after completing all independent work and
recording the exact missing permission, credential, hardware, legal decision,
independent review, or prospective evidence.

Use `Checkpoint` only when the execution environment imposes a hard limit. Leave
the tree building, tested, committed where appropriate, and record the exact
next action in `STATUS.md`.

Begin by reconciling the actual repository state, then continue from the highest-
priority unblocked item. Do not stop after planning or after the first milestone.
