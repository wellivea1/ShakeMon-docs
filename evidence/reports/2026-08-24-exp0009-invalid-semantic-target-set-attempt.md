# EXP-0009 invalid semantic-target-set attempt

- Date: 2026-08-24
- Evidence class: registered historical scientific-replay harness failure with
  one uninspected private production artifact, no aggregate result, and no
  latency claim
- Machine report:
  `2026-08-24-exp0009-invalid-semantic-target-set-attempt.json`

## Outcome

The initial EXP-0009 execution binding was merged before private reaccess. Its
preflight verified the exact public commit, tree, 12 source files, five lock or
manifest files, package versions, five bound internal document hashes, and all
33 receipt objects comprising 325,935,849 bytes. One new no-clobber parent was
separately verified empty and outside every Git worktree. No network request or
EXP-0008 private Stage-2 artifact access occurred.

The exact semantic exporter completed once with exit 0 and atomically wrote one
201,462,788-byte private production artifact, SHA-256
`901f7da4228f95041dba854a8840c965a3bf875839c3cac2f1e6b5bd1755ff11`.
Only its existence, size, and hash were inspected by the operator.

The first evaluator wrapper command did not start the evaluator. Its output-
existence precheck placed `-or` between two ungrouped `Test-Path` expressions,
so PowerShell treated the second `-LiteralPath` as a duplicate parameter. It
created no result or diagnostic directory and did not change the sealed export.
This is retained as an orchestration miss, not counted as an evaluator-process
invocation.

The corrected wrapper then started the exact bound evaluator once. It exited 1
with `semantic target set disagrees with candidate timestamps for
CI.GSC.--.HNZ` before any metric, result, diagnostic, or reference-amplitude
decode. The parent still contains only the sealed production export. No partial
output, private value, or plot was inspected, so no scientific outcome exists.

## Cause and correction

Public-source inspection was sufficient to localize the primary defect.
Semantic target extraction correctly found the station that owned each stream,
but candidate timestamps were read through the stale outer-loop `station_id`.
After configuration traversal that variable named the final station, so a GSC
stream was filtered against PASC candidate timestamps. Synthetic tests had not
exercised two stations with disjoint candidate grids.

The same bounded audit found a second target-set defect before any retry:
semantic extraction iterated every serialized channel value instead of the
same `valid_from_output_sample_index` suffix used by the frozen production
denominator. That could admit invalid warm-up samples even after station
isolation was corrected.

Public PR #100 selects candidate timestamps from the stream's resolved station
and restricts targets to the exact frozen valid suffix. Direct regressions use
disjoint station timestamp sets and a nonzero invalid warm-up prefix. No corpus,
alignment identity, native-index rule, timing evidence, production science,
package, sample floor, edge, response convention, numerical threshold, review
class, exclusion, or claim boundary changes.

Implementation commit `fdb547b0084495989f8332b2cc5f5223c7bef864`, merged
public main `6c5d663d939edc496e641828f83bf1c276d218be`, and exact tree
`673f220f9fee791c284cdaa5e8c2feab63511cf9` pass the complete local
1,400-test gate, 28,107 deterministic fuzz-smoke cases, all 193 Python tests,
24/24 focused EXP-0009 tests, Ruff, and strict mypy. GitHub PR/main runs
`32794667051` and `32794731213` started zero steps in all 12 jobs because
billing refused the runners; no hosted code result exists.

## Verdict

- First EXP-0009 attempt: invalid semantic-target-set harness execution; no
  aggregate result.
- Stage 1: unchanged `pass`; Stage 2 remains authorized only after correction
  rebinding.
- Stage 2: not run to evaluable completion.
- Scientific Gate C1: unchanged `insufficient evidence`.
- The sealed first production artifact is not reusable or interpretable as a
  corrected result.
- A corrected execution requires a new additive internal binding merged before
  an entirely new private no-clobber output parent is created.

No detector/picker selection, protected comparison, latency, warning-time,
warning-capability, or operational claim follows from this harness failure.
