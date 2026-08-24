# EXP-0008 invalid Stage-2 observation-time attempt

- Date: 2026-08-24
- Evidence class: registered historical scientific-replay harness failure with
  one unopened private production artifact, no aggregate result, and no latency
  claim
- Machine report:
  `2026-08-24-exp0008-stage-2-invalid-observation-time-attempt.json`

## Outcome

The merged version-6 registered-interval-scope binding was satisfied before the
sixth private Stage-2 exporter invocation. The first two failed parents
remained empty, the third through fifth retained only their respective bound
unopened exports, and a distinct sixth no-clobber parent was separately
verified empty and outside every Git worktree. The public commit/tree/source/
package lineage, five bound input hashes, and all 33 receipt placements passed
preflight.

The exact exporter completed once with exit 0 and atomically wrote one
149,096,305-byte private production artifact, SHA-256
`fb121696537ee62ebd37c16e922828cc0ac0b21d6befd1e3c428cb5c4a001f56`.
Only its existence, size, and hash were inspected; no production value was
opened.

The exact offline evaluator then exited 1 with `interval observation time must
be a nonempty string`. It emitted no aggregate result and no diagnostic
directory. The sixth parent still contains only the sealed production
artifact. No partial output, Stage-2 value, or plot was opened, so no scientific
outcome exists.

## Cause and correction

Code inspection localized the refusal without opening any production artifact.
The serialized contract correctly carries every production `*_utc` field as
integer Unix nanoseconds, but the Python StationXML direction lookup still
called the text validator on the embedded interval `start_utc`. Its response-
grid tests used a separately valid UTC-text value derived from the registered
configuration, so they did not cover this production-field consumer.

Public PR #98 validates the production value as bounded Unix nanoseconds and
constructs ObsPy `UTCDateTime` through its explicit `ns` parameter before the
StationXML direction lookup. A regression captures the time passed to the
inventory and proves it retains the exact integer epoch. Unreleased production/
evaluation schemas and identities advance to version 7. The timestamp value,
scientific processing, packages, corpus, criteria, thresholds, review slices,
and claim limits do not change.

Implementation commit `b11a944c20ea1c03f13675fa0efb1567b508fb77`, merged
public main `eb39574eeda75d347456482cf38a6c14d3d9bff1`, and exact tree
`b488fc74c644b1164aa8a71fcac305b4e7033000` pass the complete local
1,400-test gate, 22/22 debug and release Gate-A example tests, 28,107
deterministic fuzz-smoke cases, all 169 Python tests, Ruff, and strict mypy.
GitHub PR/main runs `32783299506` and `32783330561` started zero steps in all
12 jobs because billing refused the runners; no hosted code result exists.

## Verdict

- Version-6 attempt: invalid observation-time harness execution; no aggregate
  result.
- Stage 1: unchanged `pass`; Stage 2 remains authorized for the frozen binding.
- Stage 2: not run to evaluable completion.
- Scientific Gate C1: unchanged `insufficient evidence`.
- The sealed version-6 production artifact is not reusable or interpretable as
  a version-7 result.
- A seventh execution requires the corrected public lineage and a new internal
  binding merged before an entirely new private no-clobber output parent is
  created.

No detector/picker selection, protected comparison, latency, warning-time,
warning-capability, or operational claim follows from this harness failure.
