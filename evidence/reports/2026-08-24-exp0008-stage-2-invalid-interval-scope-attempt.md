# EXP-0008 invalid Stage-2 interval-scope attempt

- Date: 2026-08-24
- Evidence class: registered historical scientific-replay harness failure with
  one unopened private production artifact, no aggregate result, and no latency
  claim
- Machine report:
  `2026-08-24-exp0008-stage-2-invalid-interval-scope-attempt.json`

## Outcome

The merged version-5 Unix-nanosecond binding was satisfied before the fifth
private Stage-2 exporter invocation. The first two failed parents remained
empty, the third and fourth retained only their respective bound unopened
exports, and a distinct fifth no-clobber parent was separately verified empty
and outside every Git worktree. The public commit/tree/source/package lineage,
five bound input hashes, and all 33 receipt placements passed preflight.

The exact exporter completed once with exit 0 and atomically wrote one
149,621,325-byte private production artifact, SHA-256
`aaf1b92994d01fb0de156f805eb0cbcd45eda57b5c30f4ee728ffde411b6f43e`.
Only its existence, size, and hash were inspected; no production value was
opened.

The exact offline evaluator then exited 1 with `reproduced candidate count for
GSC/2017_041_1005_1020 is 19900, expected 19850`. It emitted no aggregate
result and no diagnostic directory. The fifth parent still contains only the
sealed production artifact. No partial output, Stage-2 value, or plot was
opened, so no scientific outcome exists.

## Cause and correction

Code inspection localized the one-second, 50-sample discrepancy without
opening any production artifact. Stage 1 deliberately counts only detector
windows whose complete half-open window lies inside the registered interval.
The Stage-2 exporter instead serialized every frame produced from miniSEED
records that intersected the interval, including a boundary-overlap frame. The
Python evaluator faithfully reconstructed candidates from that broader frame
set and therefore refused the embedded Stage-1 denominator.

Public PR #97 filters exported frames to the already frozen registered-window
scope, requires every per-group serialized frame count to equal the embedded
Stage-1 frame count, and makes Python independently reject any out-of-interval
frame or count mismatch before candidate comparison. Its synthetic fixture now
places registered interval boundaries inside boundary-overlapping records, so
the former error is covered. Unreleased production/evaluation schemas and
identities advance to version 6. The frozen Stage-1 denominator, edge rule,
sample values, packages, corpus, criteria, thresholds, review slices, and claim
limits do not change.

Implementation commit `180ebb7e8068441adfc3e90013d75418b4670ea6`, merged
public main `1de4cb9796bb2dff32593bcaad892130ac9f3a14`, and exact tree
`4e77112ae169143a762ae2e8deb64818a05f38cc` pass the complete local
1,400-test gate, 22/22 debug and release Gate-A example tests, 28,107
deterministic fuzz-smoke cases, all 168 Python tests, Ruff, and strict mypy.
GitHub PR/main runs `32780779817` and `32780815718` started zero steps in all
12 jobs because billing refused the runners; no hosted code result exists.

## Verdict

- Version-5 attempt: invalid registered-interval-scope harness execution; no
  aggregate result.
- Stage 1: unchanged `pass`; Stage 2 remains authorized for the frozen binding.
- Stage 2: not run to evaluable completion.
- Scientific Gate C1: unchanged `insufficient evidence`.
- The sealed version-5 production artifact is not reusable or interpretable as
  a version-6 result.
- A sixth execution requires the corrected public lineage and a new internal
  binding merged before an entirely new private no-clobber output parent is
  created.

No detector/picker selection, protected comparison, latency, warning-time,
warning-capability, or operational claim follows from this harness failure.
