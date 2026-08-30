# Planning Map and Document Authority

_Last reviewed: 2026-08-30._

## 1. Purpose

This is the planning entry point. It tells an implementation agent which current
documents to read and which document owns each durable requirement.

It does **not** record current commits, test counts, workflow runs, milestone
chronology, or per-PR evidence. Those belong in `STATUS.md`, the completion
matrix, canonical reports, and Git history.

Do not read every ADR and report before routine work.

## 2. Authority order

When current records conflict, use this order:

1. explicit current maintainer instruction;
2. accepted ADRs for the durable decision being changed;
3. current source, tests, schemas, and observed commands;
4. `implementation/software-completion-matrix.md` for requirement state;
5. `STATUS.md` for the active cursor and blockers;
6. `GOAL_PROMPT.md` for execution behavior;
7. the normative planning owner below;
8. references and historical review notes.

Update stale current records. Do not rewrite frozen historical evidence to make
an old result appear current.

## 3. Execution-control set

Read these at the start of implementation work:

```text
public README.md
public AGENTS.md
internal GOAL_PROMPT.md
internal STATUS.md
internal implementation/software-completion-matrix.md
```

Then read only the task-owning planning document and linked accepted ADRs.

## 4. Planning ownership

| Document | Owns |
| --- | --- |
| `01-direction-and-architecture.md` | Architecture, trust boundaries, critical-path dataflow, and product separation |
| `02-evaluation-goals.md` | Evidence classes, clocks, latency, metrics, calibration, gates, and claim semantics |
| `03-iterative-build-plan.md` | Stable dependency order, parallel lanes, and stage exit gates |
| `05-licensing-and-governance.md` | Project/data licenses, provider terms, publishing, security governance, and public-use boundaries |
| `06-risks-and-open-questions.md` | Material current risks and retired assumptions |
| `08-detection-and-phase-picking-evidence-plan.md` | Detector/picker records, evaluation, selection, and promotion |
| `09-validation-datasets-and-corpus-plan.md` | Datasets, labels, splits, rights, and corpus construction |
| `10-independent-streaming-dsp-review-plan.md` | Independent assurance of the waveform representation consumed by science |
| `11-regional-statistical-power-and-latency-budget.md` | Protected-comparison power, unmatched exposure, and latency budgets |
| `12-live-wavefront-intensity-visualization-contract.md` | Meaning of source, rupture, arrival, shaking, intensity, uncertainty, and revisions |
| `13-reference-models-and-test-vectors.md` | Offline references, fault injection, cross-language vectors, and synthetic fixtures |
| `14-native-console-ui-design-specification.md` | Native-console layout, visual grammar, accessibility, performance, and exports |
| `15-live-scientific-backend-console-integration-plan.md` | Backend/console convergence, historical detection, live shadow, and alert sequence |
| `16-gis-mapping-location-awareness-integration-plan.md` | CRS/display transforms, context, camera, spatial selection, monitored sites, and location privacy |

Document 15 owns application convergence. Document 16 owns GIS and location
awareness within that convergence. Neither overrides scientific evidence gates
in documents 02, 08, 10, and 11.

Document 12 owns scientific values. Document 16 owns geographic placement.
Document 14 owns pixel treatment and interaction. A basemap, user location, or
rendered color cannot become scientific evidence.

## 5. Minimum reading by task

| Task | Additional required planning |
| --- | --- |
| Routine refactor or focused regression | Relevant architecture section and accepted ADR only |
| Capture, live acquisition, replay, ingestion, metadata | 01; relevant clocks in 02; current stage in 03; provider/governance sections in 05; applicable ADRs |
| Parser security or fuzzing | SECURITY policy; threat model; exact review scope; current parser evidence report; relevant source callers |
| Component assembly, DSP, station health | 10; relevant metrics in 02; applicable DSP ADRs and experiment registrations |
| Corpus acquisition or labels | 09; rights in 05; 11 when sizing protected evidence |
| Detection or phase picking | 08, 10, relevant parts of 09 and 11; 15 when products enter backend/UI |
| Association, location, or magnitude | Corresponding stage in 03; metrics in 02; products in 01, 12, and 15 |
| Ground motion, intensity, or site impact | 12 and 13; corresponding stage in 03; 15 for delivery; 16 for geographic display |
| Native console rendering or interaction | 12 and 14; 15 for backend state; 16 for map/location work |
| Basemap, CRS, camera, tiles, spatial selection | 16; 14 for visual behavior; 05 for source licenses; 12 for scientific overlays |
| Background service, local IPC, reconnect | 01, 02, 12, 14, and 15; scientific owner for every carried product |
| Alert policy or external distribution | Corresponding stages in 03; lifecycle in 01/12/15; gates in 02 |
| New dependency, data source, license, or security boundary | 05 and 06; task owner; one ADR only for a material durable decision |
| Experimental challenger | Production contract plus 07; one experiment registration rather than a new planning hierarchy |

## 6. Document classes

### Current cursors

- `STATUS.md` — current repository state, latest valid gate, blockers, and next
  actions.
- `GOAL_PROMPT.md` — current execution instructions and stop rules.
- `implementation/software-completion-matrix.md` — row-level completion state.

### Durable normative records

Planning documents, accepted ADRs, security/privacy policies, schemas, and
implementation contracts.

### Historical evidence

Experiment records, evidence reports, audit reports, old status snapshots, PR
bodies, workflow observations, and Git history.

Historical evidence is cited from current documents; it is not copied into them.

## 7. Anti-churn document rules

1. `STATUS.md` must remain a cursor, not a changelog. Target roughly 200 lines or
   fewer; record only the latest valid state and active blockers.
2. `GOAL_PROMPT.md` must not describe already completed packages as future work.
3. Planning documents must not accumulate per-PR SHAs, test counts, workflow IDs,
   or experiment-attempt narratives.
4. One canonical report owns the detailed evidence for a material gate. Other
   documents link to it rather than restating it.
5. Routine code and test changes do not require an ADR or evidence report.
6. One consolidated internal evidence update is normally sufficient for one
   material public package or scientific gate.
7. Do not create a new planning document when an existing owner can be updated
   cleanly.
8. When a strategy is closed or an experiment is terminal, record the result in
   its canonical location and remove it from the active execution path.
9. Current documents may name the latest public head and aggregate, but not the
   full sequence that produced them.
10. Review preparation stops when the review can be commissioned. Further work
    must respond to an explicit gap or reviewer finding.

## 8. Change protocol

When implementation changes a durable boundary:

```text
identify the owning document and ADR
→ update source and tests
→ update the completion row if its state changed
→ create one consolidated evidence record when warranted
→ update STATUS and GOAL once to the new cursor
```

When only the current cursor changes, do not edit durable planning documents.

## 9. Current application of this map

The immediate execution sequence is owned by `GOAL_PROMPT.md` and summarized in
`STATUS.md`:

```text
caller-limit dispositions
→ independent parser-security review
→ reference-host re-verification
→ exact activation and minimal RT0
```

A genuinely new C1 strategy proceeds in parallel under documents 08–11. H1
historical user testing continues under documents 14–16 but does not justify
broad speculative UI or GIS work.
