# Planning Map and Document Authority

_Last reviewed: 2026-08-20._

## 1. Purpose

This file is the entry point for project planning. It defines which document
owns each decision class, which minimum set an implementation agent must read,
and how to prevent planning and evidence work from outgrowing the application.

Do not read every planning record, ADR, and report before routine work. Read the
execution-control set and the smallest task-specific normative set below.

## 2. Authority and conflict handling

When records conflict, use this order:

1. explicit current maintainer instruction;
2. accepted ADRs for the durable decision in question;
3. source, tests, schemas, and observed commands for implemented behavior;
4. `implementation/software-completion-matrix.md` for declared requirement state;
5. `STATUS.md` for the current execution cursor and risks;
6. `AGENTS.md` and `GOAL_PROMPT.md` for working method;
7. the normative planning owner for the task;
8. reference material and historical review notes.

Source behavior, product reachability, current status, and completion rows must
agree before a capability is claimed. When code advances, update stale current
records; do not edit frozen historical reports to make them look current.

A later accepted ADR or maintainer instruction may supersede an older planning
statement. Preserve the old record as history, but do not follow two competing
instructions.

## 3. Planning ownership

Each requirement has one primary owner. Other documents should point to that
owner instead of restating the full contract.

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
| `15-live-scientific-backend-console-integration-plan.md` | current scientific-core readiness, authoritative backend, local protocol, console cutover, and live-shadow integration order |

Document 15 is the current convergence owner. It supersedes older late-only
client sequencing where necessary, but not scientific evidence gates or the
durable process boundaries in document 01.

Do not redefine metric equations from document 02 in stage documents. Do not put
model selection in the corpus plan, acquisition requirements in the DSP plan, or
regional coefficients in the visualization contract. Document 13 supplies
references and fixtures, not production authority. Document 14 owns presentation,
not scientific values. Document 15 owns how those systems are connected.

## 4. Document classes

### 4.1 Execution control

Read at the start of implementation work:

- public `README.md`;
- public `AGENTS.md`;
- `GOAL_PROMPT.md`;
- `STATUS.md`;
- `implementation/software-completion-matrix.md`.

### 4.2 Core normative planning

- documents 01, 02, 03, 05, and 06.

Read only relevant sections unless the change alters a cross-cutting boundary.

### 4.3 Stage-specific normative planning

- documents 08–12 and 15.

These are mandatory only when work touches their stage. Document 11 is an active
protected-comparison contract. Document 12 is mandatory for source, wavefront,
ground-motion, intensity, map, or client-product work. Document 15 is mandatory
for backend service, local protocol, UI cutover, archive/live product delivery,
or client recovery work.

### 4.4 Reference and optional material

- `04-technical-references.md` — curated references;
- `07-experimental-ideas.md` — optional challengers;
- `13-reference-models-and-test-vectors.md` — executable offline references;
- `REVIEW_NOTES.md` — historical rationale;
- `user sources/` — discovery material only.

A reference link or implementation is not an adopted dependency, model,
coefficient, dataset, license, or production decision.

## 5. Minimum reading by task

| Task | Required planning beyond execution control |
|---|---|
| Routine refactor or focused test | relevant architecture section and accepted ADR only |
| Capture, replay, ingestion, metadata | 01; relevant clocks in 02; current stage in 03; relevant standards ADRs |
| Component assembly, waveform DSP, or station health | 10; relevant metrics in 02; Iteration 3 in 03; ADR-0034 and ADR-0036 when assembly or continuous processing basis is touched; ADR-0035 and ADR-0037 when digital response chains are measured or admitted; ADR-0038 when full response correction, its delay, or its transient validity is touched |
| Corpus acquisition or labels | 09; rights in 05; 11 only when sizing protected evidence |
| Detection or phase picking | 08 and 10; relevant corpus sections in 09; protected contract in 11; metrics in 02 |
| Association, location, or magnitude | corresponding stage in 03; metrics in 02; product boundaries in 01; 15 when products enter the backend |
| Fault, wavefront, ground motion, or intensity | 12 and 13; corresponding stage in 03; metrics in 02; product boundaries in 01; 15 for delivery |
| Native console rendering or interaction | 12 and 14; 15 when state comes from the backend |
| Background service, local IPC, reconnect, or UI cutover | 01, 02, 12, 14, and 15; relevant scientific plan for each carried product |
| Alert policy or external distribution | corresponding stages in 03; lifecycle contracts in 01; claim gates in 02 |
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
for one parser, request, fixture, or refactor.

A report is warranted when at least one changes:

- gate verdict;
- scientific selection;
- released schema or compatibility boundary;
- provider/data-rights position;
- public claim or safety boundary;
- material incident or operational state.

Otherwise, keep evidence in tests and commit history.

## 7. Gate semantics and parallel work

A gate controls when evidence may be used or a candidate promoted. It should not
block unrelated implementation.

Current rules:

- DSP Gate A blocks real-data tuning and scientific benchmarking, not bounded
  detector code or synthetic state tests;
- DSP Gate B blocks protected comparison and model selection;
- corpus, DSP assurance, detector engineering, backend contract work, reference
  vectors, and UI adapter work may proceed in parallel when evidence cannot be
  contaminated;
- the native console may consume frozen synthetic products before natural-event
  models exist, but it must not own a separate scientific state model;
- the backend may be built against the bundled scenario before real detector
  products exist;
- console cutover waits for the coherent backend contract in document 15;
- real products enter the console only after their scientific and backend gates;
- transfer datasets may remain `insufficient evidence` without blocking the
  primary-region path; they block only the claims they support.

## 8. Current integration principle

The project should not choose between “finish all science before any client
work” and “keep polishing a fixture UI while science is absent.” The correct
sequence is:

```text
fix the real detector-input path
+ build the authoritative backend contract against the fixture
→ validate real scientific products
→ cut the console over to backend snapshots and deltas
→ add real product groups progressively
→ run live shadow through the same path
```

Document 15 owns the detailed readiness and cutover gates.

## 9. Status and history hygiene

`STATUS.md` is a current-state cursor, not a changelog. Keep:

- current stage and active work;
- latest product-reachable capability;
- current completion summary;
- open risks and external blockers;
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
