# Planning Map and Document Authority

_Last reviewed: 2026-08-18._

## 1. Purpose

This file is the entry point for project planning. It defines which document
owns each class of decision, what an implementation agent must read, and how to
prevent planning and evidence work from outgrowing the application.

The project does **not** require every contributor to read every planning
record, ADR, and report before routine work. Read the minimum authoritative set
needed for the current boundary.

## 2. Authority and conflict handling

When records conflict, use this order:

1. explicit current maintainer instruction;
2. accepted ADRs for the exact durable decision in question;
3. source code, tests, schemas, and observed commands for factual implemented
   behavior;
4. `internal/implementation/software-completion-matrix.md` for declared
   requirement state;
5. `internal/STATUS.md` for the current execution cursor, risks, and next work;
6. `AGENTS.md` and `internal/GOAL_PROMPT.md` for working method;
7. core and stage-specific planning documents;
8. technical references, optional ideas, and historical review notes.

Source behavior and the completion matrix must agree before a capability is
claimed. If code has advanced and the matrix is stale, update the matrix; do not
pretend the code is absent. If the matrix says implemented but no product binary
can reach the behavior, the row is stale and must be corrected.

An older planning statement cannot override a later accepted ADR. Historical
reports remain immutable evidence of what was known at the time, but they do not
remain current instructions when a later decision supersedes them.

## 3. Planning ownership

Each requirement should have one primary owner. Other documents should point to
that owner rather than restating detailed rules.

| Document | Owns |
|---|---|
| `01-direction-and-architecture.md` | durable architecture, product boundaries, and major dataflow separation |
| `02-evaluation-goals.md` | evidence classes, clocks, metric definitions, calibration, and claim semantics |
| `03-iterative-build-plan.md` | dependency order, parallel lanes, iteration outcomes, and exit gates |
| `05-licensing-and-governance.md` | licensing, data rights, release, security-governance, and public-use boundaries |
| `06-risks-and-open-questions.md` | unresolved material risks and retired assumptions |
| `08-detection-and-phase-picking-evidence-plan.md` | detector/picker outputs, baseline/challenger policy, evaluation, and promotion |
| `09-validation-datasets-and-corpus-plan.md` | data sources, corpus layers, splits, labels, rights, and reproducibility |
| `10-independent-streaming-dsp-review-plan.md` | independent assurance of the waveform-processing path consumed by science |
| `11-regional-statistical-power-and-latency-budget.md` | protected-comparison power, unmatched-exposure review, regional claim roles, and observation/latency budget |
| `12-live-wavefront-intensity-visualization-contract.md` | rupture, arrival-field, ground-motion, intensity-grid, uncertainty, revision, and live-map semantics |
| `13-reference-models-and-test-vectors.md` | offline reference implementations, fault injection, cross-language vectors, and synthetic visualization fixtures |
| `14-native-console-ui-design-specification.md` | native console layout, color tokens, wavefront/intensity rendering rules, interaction, accessibility, performance budgets, and reporting/export design (stack: ADR-0032) |

Do not redefine metric equations from document 02 in documents 08–13. Do not
put model-selection policy in the corpus document. Do not put dataset acquisition
requirements in the DSP document. Do not turn document 11 into a second corpus
plan. Document 12 defines product and display semantics; it does not select a
regional scientific model. Document 13 supplies reference tooling, not production
authority.

## 4. Document classes

### 4.1 Execution control — read at the start of an implementation session

- `README.md` — public capability and claim boundary.
- `AGENTS.md` — standing engineering and evidence rules.
- `internal/GOAL_PROMPT.md` — continuous execution contract.
- `internal/STATUS.md` — current state and next actions.
- `internal/implementation/software-completion-matrix.md` — requirement state.

### 4.2 Core normative planning

- documents 01, 02, 03, 05, and 06 as assigned above.

Read only the relevant sections unless the change alters a cross-cutting
boundary.

### 4.3 Stage-specific normative planning

- documents 08, 09, 10, 11, and 12 as assigned above.

These are mandatory only when work touches the stated stage. Document 11 is an
active protected-comparison contract, not historical background. Document 12 is
mandatory for source, wavefront, ground-motion, intensity, map, or replay-client
work.

### 4.4 Reference and optional material

- `04-technical-references.md` — curated implementation and research references.
- `07-experimental-ideas.md` — optional challengers and later research.
- `13-reference-models-and-test-vectors.md` — executable offline references and
  synthetic cross-language/UI fixtures.
- `REVIEW_NOTES.md` — historical review rationale, not a current contract.
- `internal/user sources/` — discovery material only.

A reference link or reference implementation is not an adopted dependency,
model, coefficient, dataset, license, or production decision.

## 5. Minimum reading by task

| Task | Required planning beyond execution control |
|---|---|
| Routine refactor or test improvement | Relevant architecture section and accepted ADR only |
| Capture, replay, ingestion, metadata | document 01; relevant clocks from 02; current stage in 03; relevant standards ADRs |
| Waveform DSP or station health | document 10; relevant parts of 02; Iteration 3 in 03 |
| Corpus acquisition or labels | document 09; rights sections of 05; document 11 only when sizing protected evidence |
| Detection or phase picking | documents 08 and 10; relevant corpus sections in 09; protected registration in 11; metric definitions in 02 |
| Association, location, or magnitude | corresponding stage in 03; relevant metrics in 02; product contracts in 01; document 13 only for synthetic reference vectors |
| Fault, wavefront, ground-motion, or intensity product | documents 12 and 13; corresponding stage in 03; metrics in 02; product boundaries in 01 |
| Replay map, visualization, or desktop client | document 12; corresponding client stage in 03; lifecycle contracts in 01; claim gates in 02 |
| Alert policy or external distribution | corresponding stages in 03; lifecycle contracts in 01; claim gates in 02 |
| New dependency, license, provider, or public behavior | documents 05 and 06; relevant ADRs and provenance records |
| Experimental challenger | relevant production contract plus 07; one experiment registration, not a new planning hierarchy |

Do not read all historical ADRs. Read the accepted ADRs linked from `STATUS.md`,
the active planning section, and the files being changed.

## 6. Evidence and record proportionality

Use the lightest durable record that supports the claim:

- **Routine engineering:** code, tests, and the commit are normally sufficient.
- **Behavioral or format contract change:** tests plus an ADR only when the
  decision is durable and alternatives matter.
- **Scientific comparison:** one frozen experiment registration and one
  consolidated report for the material comparison.
- **External live observation:** one machine-readable result and concise human
  interpretation when it changes provider, rights, latency, or risk state.
- **Incident or qualification event:** dedicated incident or scorecard record.

Do not create an ADR, registration, source review, result report, and status-only
commit for a routine parser, fixture, request, or refactor.

A report is warranted when at least one of these changes:

- a gate verdict;
- a scientific model-selection decision;
- a released schema or compatibility boundary;
- a provider or data-rights position;
- a risk or claim boundary;
- an incident or operational state.

Otherwise, keep evidence in tests and commit history.

## 7. Gate semantics and parallel work

A gate controls when evidence may be used or a candidate may be promoted. It
should not unnecessarily prohibit implementation that cannot contaminate the
protected result.

For the transition into detection and user-visible products:

- DSP Gate A blocks real-data tuning and scientific benchmarking, not creation
  of a bounded detector skeleton or synthetic state tests.
- DSP Gate B blocks protected model selection.
- Corpus development, DSP assurance, baseline engineering, reference-vector
  generation, and UI contract work may proceed in parallel when protected
  evidence cannot be contaminated.
- The UI may consume frozen synthetic products before natural-event source and
  ground-motion models exist, but it must not invent a separate scientific state
  model or imply natural-event accuracy.
- Transfer datasets may remain `insufficient evidence` without blocking a
  primary-region selection; they block only the claims they were intended to
  support.

## 8. Status and history hygiene

`STATUS.md` is a current-state cursor, not a changelog. Keep:

- current stage and active work;
- latest capability boundary;
- current completion summary;
- open risks and external blockers;
- the next few dependency-ordered or parallel actions;
- links to the latest material evidence.

Do not repeat every completed milestone. Git history, ADRs, and evidence reports
already preserve that history.

The software-completion matrix is a requirement map, not a narrative history.
Keep row evidence concise and point to the latest decisive evidence rather than
listing every intermediate commit.

## 9. Retirement rule

When a planning document is substantially superseded:

1. move the live requirement into the current normative owner;
2. add a short supersession notice to the old path when existing ADRs link to it;
3. remove it from the default reading list;
4. do not keep two competing versions of the same instruction.

Planning is successful when it reduces ambiguity and enables implementation. It
is not successful merely because it records more detail.
