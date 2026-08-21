# Planning Map and Document Authority

_Last reviewed: 2026-08-21._

## 1. Purpose

This file is the entry point for project planning. It defines which document
owns each decision class, the minimum reading set for each task, and how to keep
planning and evidence work proportional to implementation.

Do not read every planning record, ADR, and report before routine work. Read the
execution-control set and the smallest task-specific normative set below.

## 2. Authority and conflict handling

When records conflict, use this order:

1. explicit current maintainer instruction;
2. accepted ADRs for the durable decision in question;
3. source, tests, schemas, and observed commands for implemented behavior;
4. `implementation/software-completion-matrix.md` for declared requirement state;
5. `STATUS.md` for the current execution cursor and risks;
6. public `AGENTS.md` and internal `GOAL_PROMPT.md` for working method;
7. the normative planning owner for the task;
8. reference material and historical review notes.

Source behavior, product reachability, current status, and completion rows must
agree before a capability is claimed. Update stale current records when code
advances; do not edit frozen historical reports to make them look current.

A later accepted ADR or maintainer instruction may supersede older planning.
Preserve superseded records as history, but do not follow competing instructions.

## 3. Planning ownership

Each requirement has one primary owner. Other documents point to that owner
instead of restating the complete contract.

| Document | Owns |
|---|---|
| `01-direction-and-architecture.md` | durable architecture, process boundaries, critical-path dataflow, and product separation |
| `02-evaluation-goals.md` | evidence classes, clocks, latency, metrics, calibration, and claim semantics |
| `03-iterative-build-plan.md` | general iteration map, dependency order, and stage exit gates |
| `05-licensing-and-governance.md` | licensing, data rights, release, security governance, and public-use boundaries |
| `06-risks-and-open-questions.md` | unresolved material risks and retired assumptions |
| `08-detection-and-phase-picking-evidence-plan.md` | detector/picker outputs, baseline/challenger policy, evaluation, and promotion |
| `09-validation-datasets-and-corpus-plan.md` | datasets, labels, splits, rights, and corpus reproducibility |
| `10-independent-streaming-dsp-review-plan.md` | independent assurance of the waveform-processing path consumed by science |
| `11-regional-statistical-power-and-latency-budget.md` | protected-comparison power, unmatched-exposure review, regional claims, and observation budgets |
| `12-live-wavefront-intensity-visualization-contract.md` | rupture, arrival, ground-motion, intensity, uncertainty, revision, and map semantics |
| `13-reference-models-and-test-vectors.md` | offline scientific references, fault injection, cross-language vectors, and synthetic fixtures |
| `14-native-console-ui-design-specification.md` | native console layout, rendering, interaction, accessibility, performance, and report/export UX |
| `15-live-scientific-backend-console-integration-plan.md` | post-H1 scientific readiness, backend delivery, historical system detection, live shadow, and local alerting integration order |

Document 15 is the current convergence owner. It supersedes older late-only
client sequencing, but not scientific evidence gates or durable architecture in
document 01.

Do not redefine metric equations from document 02 in stage documents. Do not put
model selection in the corpus plan, acquisition requirements in the DSP plan, or
regional coefficients in the visualization contract. Document 13 supplies
references and fixtures, not production authority. Document 14 owns presentation,
not scientific values. Document 15 owns how systems become one application.

## 4. Document classes

### 4.1 Execution control

Read at the start of implementation work:

- public `README.md`;
- public `AGENTS.md`;
- internal `GOAL_PROMPT.md`;
- internal `STATUS.md`;
- `implementation/software-completion-matrix.md`.

### 4.2 Core normative planning

- documents 01, 02, 03, 05, and 06.

Read only relevant sections unless a change alters a cross-cutting boundary.

### 4.3 Stage-specific normative planning

- documents 08–12 and 15.

These are mandatory only when work touches their stage. Document 11 is an active
protected-comparison contract. Document 12 is mandatory for source, wavefront,
ground-motion, intensity, map, or client-product work. Document 15 is mandatory
for backend delivery, historical system products, live shadow, alerting, local
protocol, or client recovery.

### 4.4 Reference and optional material

- `04-technical-references.md` — curated references;
- `07-experimental-ideas.md` — optional challengers;
- `13-reference-models-and-test-vectors.md` — executable offline references;
- `REVIEW_NOTES.md` — historical rationale;
- `user sources/` — discovery material only.

A reference is not an adopted dependency, model, coefficient, dataset, license,
or production decision.

## 5. Minimum reading by task

| Task | Required planning beyond execution control |
|---|---|
| Routine refactor or focused test | relevant architecture section and accepted ADR only |
| Capture, replay, ingestion, metadata | 01; relevant clocks in 02; current stage in 03; relevant standards ADRs |
| Shared component-record ownership or slice API | ADR-0034 and ADR-0036; relevant resource/failure sections of 10; current cursor in 15 |
| Component assembly, waveform DSP, or station health | 10; relevant metrics in 02; Iteration 3 in 03; ADR-0034/0036; ADR-0035/0037 for digital-chain admission; ADR-0038 for equalization; ADR-0041 and EXP-0005 for coverage-watermark replay |
| Corpus acquisition or labels | 09; rights in 05; 11 only when sizing protected evidence |
| Detection or phase picking | 08 and 10; relevant corpus sections in 09; protected contract in 11; metrics in 02; ADR-0044 |
| Association, location, or magnitude | corresponding stage in 03; metrics in 02; product boundaries in 01; 15 for backend delivery |
| Fault, wavefront, ground motion, or intensity | 12 and 13; corresponding stage in 03; metrics in 02; product boundaries in 01; 15 for delivery |
| Native console rendering or interaction | 12 and 14; 15 for backend and live-product semantics |
| Background service, local IPC, reconnect, or UI recovery | 01, 02, 12, 14, and 15; relevant scientific plan for each carried product |
| Alert policy or external distribution | corresponding stages in 03; lifecycle contracts in 01; claim gates in 02; 15 for local delivery sequence |
| New dependency, provider, license, public behavior, or security boundary | 05 and 06; relevant ADRs and provenance |
| Experimental challenger | production contract plus 07; one experiment registration, not a new planning hierarchy |

Do not read all historical ADRs. Read accepted ADRs linked from `STATUS.md`, the
active planning owner, and the files being changed.

## 6. Evidence and record proportionality

Use the lightest durable record that supports the claim:

- routine engineering: code, tests, and commit;
- released behavior or format change: tests, and an ADR only when alternatives
  and consequences are material;
- scientific comparison: one frozen registration and one consolidated report;
- external live observation: one machine result and concise interpretation when
  provider, rights, latency, or risk changes;
- incident or qualification: dedicated incident or scorecard.

Do not create an ADR, registration, source review, report, and status-only commit
for one parser, refactor, test, or storage repair.

A report is warranted when at least one changes:

- gate verdict;
- scientific selection;
- released schema or compatibility boundary;
- provider/data-rights position;
- public claim or safety boundary;
- material incident or operational state.

Otherwise, keep evidence in tests and commit history.

## 7. Gate semantics and parallel work

A gate controls when evidence may be used or a candidate promoted. It does not
block unrelated implementation.

Current rules:

- B0, U0, B1, and H1 are delivered; historical user testing proceeds now;
- DSP Gate A/C1 blocks real-data tuning and scientific benchmarking, not bounded
  detector adapters or synthetic state tests;
- DSP Gate B blocks protected comparison and model selection;
- shared-record ownership and incomplete-window barrier correctness are
  prerequisites to ADR-0041, not new scientific experiments;
- ADR-0041 supports class-4 historical DSP suitability and cannot establish live
  C0, provider packetization, or warning latency;
- corpus work, DSP assurance, detector engineering, H1 user testing, and live-
  state UI fault testing may proceed in parallel when evidence cannot be
  contaminated;
- real scientific products enter the existing backend and console only after
  their scientific gates;
- transfer datasets may remain `insufficient evidence` without blocking the
  primary-region path; they block only the claims they support.

## 8. Current integration principle

The backend and historical UI boundary no longer needs to be built; it is the
platform on which science now lands.

The current sequence is:

```text
H1 physical user testing continues
+
shared immutable record ownership
→ station-local incomplete-window barrier
→ ADR-0041 / EXP-0005 historical scientific replay
→ per-stream C1 DSP verdicts
→ DetectorInputFrame-to-detector adapter and P picks
→ historical system detection and source products through the existing backend
→ measured live stream profile
→ live shadow
→ qualified opt-in local experimental alerting
```

Historical replay is not live evidence. Live alerting is not replaced by replay.
Document 15 owns the detailed readiness and integration gates.

## 9. Status and history hygiene

`STATUS.md` is a current-state cursor, not a changelog. Keep only:

- current heads and evidence limitations;
- latest product-reachable capability;
- current completion summary;
- active correctness debt and risks;
- the next dependency-ordered and parallel actions;
- links to decisive current evidence.

Do not repeat every milestone. Git history, ADRs, and reports preserve it.

The software-completion matrix is a requirement map, not narrative history. Keep
row evidence concise and point to the latest decisive implementation.

## 10. Retirement rule

When a planning document is superseded:

1. move the live requirement into the current normative owner;
2. leave a short supersession note where existing ADRs link to the old path;
3. remove the old document from default reading;
4. do not maintain two active versions.

Planning succeeds when it reduces ambiguity and enables implementation. More
prose is not progress by itself.
