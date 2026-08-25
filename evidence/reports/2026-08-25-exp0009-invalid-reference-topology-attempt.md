# EXP-0009 invalid reference-topology attempt

- Date: 2026-08-25
- Evidence class: registered historical scientific-replay harness failure with
  one uninspected private production artifact, no aggregate result, and no
  latency claim
- Machine report:
  `2026-08-25-exp0009-invalid-reference-topology-attempt.json`

## Outcome

The target-set correction binding and wrapper-failure report were merged before
another private attempt. A complete value-free preflight verified the exact
public and internal commits and trees, five bound documents, 12 source files,
five lock or manifest files, package versions, all 33 receipt objects comprising
325,935,849 bytes, the first invalid attempt's sealed export, and the retired
wrapper parent's emptiness. A different private parent was created and
separately verified empty outside every Git worktree. No network request or
private value inspection occurred.

The exact bound exporter was invoked once with Cargo networking disabled and
nonterminating native stderr capture. It exited 0 and atomically created a new
201,462,788-byte production artifact, SHA-256
`901f7da4228f95041dba854a8840c965a3bf875839c3cac2f1e6b5bd1755ff11`.
Only containment, existence, size, and hash were inspected. The identical hash
does not make this artifact reusable after the evaluator failure.

The bound offline evaluator was then invoked exactly once. After approximately
136 seconds it exited 1 with `EXP-0009 comparison failed: reference amplitude
decode disagrees with header-only plan`. It created no aggregate result or
diagnostic directory; the parent still contains only the new production export.
The program decoded reference amplitudes far enough to check their segment
metadata against the frozen header-only alignment plan, but no response or
natural metric began. The operator opened no private value, plot, partial
output, or hidden diagnostic. No scientific outcome exists.

## Cause and correction

Public-source inspection localized the defect without opening private values.
The reference selector called ObsPy's cleanup merge before returning selected
traces. Cleanup decides whether overlapping traces can merge by comparing their
decoded overlap arrays. Header-only traces do not carry those arrays, so the
header-only plan and full-decode work list were not guaranteed to have the same
topology. The prior synthetic matrix did not exercise overlapping traces whose
headers matched but whose amplitudes differed.

Public PR #101 removes cleanup merging from the selection boundary. It retains
and deterministically orders every immutable trace-header segment. Overlaps
remain separate, so a target owned by more than one segment receives the
registered `ambiguous_reference_candidates` verdict rather than a merge chosen
through waveform equality. A direct regression proves that equal and unequal
overlap amplitudes produce identical header/full-decode topology and the same
alignment-plan hash.

No corpus, target identity, native-index rule, timing evidence, production
science, package, sample floor, edge, response convention, numerical threshold,
review class, exclusion, or claim boundary changes. This is an implementation
contract correction permitted by EXP-0009's continue criteria, not another
interpretation after a valid scientific result.

Implementation commit `fa9ee892bfa63bdc61375126a85bb5d53f08955c`, merged
public main `cf37a1df5f55a22473aa1a5d52aec181ed0141c0`, and exact tree
`65dbe28d650d688647d6a69a2c720951fab55ea4` pass the complete local
1,400-test gate, 28,107 deterministic fuzz-smoke cases, all 194 Python tests,
25/25 focused EXP-0009 tests, Ruff, and strict mypy. GitHub PR/main runs
`32879202504` and `32879279973` executed zero steps in all 12 jobs because
billing refused the runners; no hosted code result exists and independent
review remains unobserved.

## Verdict

- This attempt is invalid reference-topology harness evidence; it is not a
  scientific `pass`, `fail`, or new `insufficient_evidence` result.
- Stage 1 remains `pass`; Stage 2 did not reach evaluable completion.
- Gate C1 remains at the predecessor `insufficient_evidence` disposition.
- The new sealed production artifact is not reusable or interpretable as a
  corrected result.
- A fresh execution requires a new additive internal binding merged before an
  entirely new private no-clobber parent is created.

No detector/picker selection, protected comparison, latency, warning-time,
warning-capability, or operational claim follows from this harness failure.
