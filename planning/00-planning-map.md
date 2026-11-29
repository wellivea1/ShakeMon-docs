# Planning Map and Document Authority

The first user-facing milestone is robust Map + alert. Station processing for alerting and intensity estimation comes first. [Implementation order](03-iterative-build-plan.md#6-near-term-sequence) · [GlobalQuake comparison](../../guide/operator-parity.md)

## Authority and current process

1. Current explicit maintainer instructions.
2. Accepted decisions for the changed boundary. [ADR-0081](../decisions/0081-proportionate-development-and-bounded-task-completion.md)
   supersedes the older blanket workflow requirements described in its scope.
3. Source, schemas, tests, and observed commands for what actually exists.
4. [Completion matrix](../implementation/software-completion-matrix.md) for
   capability state; [STATUS](../STATUS.md) for the active task and blockers.
5. The normative owner below. Frozen registrations/reports govern their named
   evidence only; they are not defaults for future development.

Keep historic results intact. Correct stale current instructions. An accepted
documentation change does not prove that the runtime implements the new plan.

## Reading budget

Start with AGENTS and STATUS. README is first-time/application orientation.
Read GOAL_PROMPT only when resuming the backlog. Locate affected completion rows
and the relevant sections below; do not read entire libraries or report indices.

Default orientation should fit roughly 2,500 words. If more is needed, read the
specific dependency during the task instead of expanding the mandatory set.
This is a reading budget, not a reason to omit a consequential contract.

## Owners and task-specific reading

| Task/boundary | Read relevant sections of |
| --- | --- |
| Task scope, completion, evidence tier, development capture | 03 |
| Dataflow, queues, identity, process boundaries | 01 and the affected contract/ADR |
| Continuous regional runtime, multi-provider reconciliation and fault scope | [ADR-0105](../decisions/0105-continuous-regional-runtime-and-review213.md), 01/03/15 and the affected consumer contract |
| Clocks, latency, accuracy metrics, gate verdicts | 02 |
| Provider access, data use, dependency/license changes | 05 and the existing provider record; no research plan for routine retrieval |
| Decoder/DSP, component assembly, station health | 10 and the actual representation's ADR; 02 for affected timing/metrics |
| Detector/picker implementation | 08 and 10; 15 only when integrating products |
| Corpus acquisition, split role, labels | 09; 11 only for protected power or exposure |
| Protected comparison/calibration | 02, 08–11 and the exact registration |
| Association/location/magnitude | Stage in 03; affected metrics in 02 and products in 01/12/15 |
| Ground motion/site impact | 12/13 and affected delivery in 15/16 |
| Native UI or GIS | [Native presentation contract](14-native-console-ui-design-specification.md) and [desktop design](../../guide/design-language.md) for the three layouts, 16 for GIS, 12/15 for the carried product |
| IPC/reconnect/background service | Relevant architecture/protocol and 15; 02 for timing |
| Alert policy/distribution | Relevant stage in 03, lifecycle in 01/12/15, gates in 02 |
| Parser/security changes | SECURITY, affected threat/caller boundary, existing test scope |
| Release/publishing/privacy | 05 and the affected policy |
| Challenger experiment | Existing production contract and 07; registration for the comparison |

Full filenames remain in this directory. Document 12 owns scientific meaning;
16 owns geographic placement; 14 owns presentation. UI work cannot author
scientific values.

## Evidence and document ownership

- STATUS: current feature/milestone, last valid gate, blockers, standing lanes, and
  one next action; target at most 150 lines.
- GOAL_PROMPT: stable instructions for choosing and completing a backlog task;
  target at most 100 lines; no duplicate experiment chronology.
- Completion matrix: one concise row per requirement, state, remaining work,
  and a link to evidence. It is a release inventory, not a task gate.
- Planning/accepted ADRs: durable requirements and decisions.
- Canonical reports/registrations and Git history: detailed results, immutable
  criteria, exact hashes, failures, and chronology.

Routine work needs source/tests plus its commit or PR description. A numerical
boundary or scientific comparison may need one consolidated result/report.
Create an ADR only for a durable choice with material alternatives. Public-page
fetches, ordinary retries, plot encoding, and serialization fixes do not need one.

## Delivery cadence

~~~text
implement a coherent increment → focused checks → commit
integrated feature/milestone → applicable aggregate → deliver
milestone/blocker/evidence change → update STATUS and affected rows once
~~~

GOAL_PROMPT has no current cursor; routine increments need no report or ADR.
Completion rows change when state, evidence or remaining work changes materially.
Edit a durable plan only when requirements or execution strategy change. Do not
repeat evidence in README, STATUS, GOAL, the matrix, and multiple reports. Use existing history
instead of generating archive copies. Review preparation ends when the package
is ready; more work requires a concrete finding or missing implementation.
