# EXP-0013 invalid partial-window attempt

- Date: 2026-08-31
- Evidence class: registered historical scientific-replay harness failure
  before an atomic production artifact or natural metric, without a latency
  claim
- Machine report:
  `2026-08-31-exp0013-invalid-partial-window-attempt.json`

## Outcome

The first exact EXP-0013 binding merged before private reaccess. Preflight
verified public main `575a9d65164ac5a8b1dda2a26bd9648373d25ad5`, tree
`941c0251fe7ebc4842868725d088ae2c209b11e3`, the bound public source and lock
hashes, the immutable registration, ADR, predecessor report, configuration,
criteria, receipt, and all 33 immutable objects totaling 325,935,849 bytes.
Network access was disabled. No provider listing, request, download,
substitution, corpus expansion, protected access, or predecessor-plan/artifact
reuse occurred.

The fresh value-free planner ran exactly once and completed. Its 1,244,685-byte
output has SHA-256
`2a18fc7e613374f060f057f4ba1e6a078eba0b1e9624e19abf7d13b15447c9cc`,
2,134 exact record rows, record-row SHA-256
`4f8c24c5b8299d61af44c3179a174455f83b8d325d20c33a2dbf5e0d83b10171`,
and deterministic-summary SHA-256
`b7ff376c9b398036ff46466bd5e1c02113db73b4b07af924e8b020b5182e3720`.
It retained the frozen GSC `M/S**2` acceleration and PASC `M/S` velocity units,
counted 449,356 and 449,309 candidate-valid samples respectively, and contained
no waveform amplitudes, interpolation, fitted shift, timestamp relabeling,
outcome-selected exclusion, or reused predecessor plan.

The production exporter then started exactly once and exited 1 with the shared
legacy-path error:

```text
EXP-0012 component window has an unowned sample
```

The fresh result parent remained empty. No production artifact, aggregate
result, diagnostic directory, natural metric, plot, or human-review artifact
exists. The evaluator was not invoked. The operator inspected no private
waveform or filtered value and no partial output.

## Cause and correction

The value-free topology retained a valid contiguous partial edge window. The
component and scalar/filter contracts allow that window and compact only its
occupied samples. The exporter instead allocated the entire expected grid for
owners and rejected each unoccupied edge slot. This was a public implementation
and atomicity mismatch, not a scientific outcome.

The source-only audit also found that causal state could remain live after a
trailing partial edge and therefore be available to the next window. The
exporter loop returned at the ownership guard before processing any following
window, so no bridge was produced, serialized, inspected, or used in a metric.
Public PR #152 compacts occupied owners, rejects only a wholly ownerless window,
clears state after a trailing partial edge, and refuses inherited state across
a leading partial edge. Its new synthetic regression exercises a one-sample
trailing shortfall and proves owner, scalar, filter, and next-window reset
behavior.

This correction changes no frozen stream, day, unit, representation, causal
band, threshold, split, metric, tolerance, sample floor, review class, schema,
resource boundary, or claim. It restores the registered rule that every visible
continuity break resets state.

## Kill-rule audit and verdict

EXP-0013 kills any run in which production uses a future sample or silently
bridges a gap. This attempt emitted no artifact or metric containing such a
bridge; the risk was found by public source inspection after the pre-metric
guard failure. Cross-unit state sharing, partial overwrite, and cap excess were
also absent. The attempt therefore takes the registered invalid-engineering
path rather than a scientific or kill verdict. The distinction does not excuse
or hide the defect: the first plan, result parent, and invocation counts are
spent and cannot be reused.

Public PR #152 merged at
`728c8dbbe87bdf8dd37d171458837b2c8fa930fb`, tree
`0c2ab3966f8f3aef252dda6b2601945d942fdf9f`. Exact clean-tree local
`cargo xtask ci` passed 1,759 Rust tests with zero skips, 257 selected locked
Python tests with one external-XSD test deselected, 43,785 deterministic fuzz
cases over 199 corpus files, and all documentation, dependency-policy,
formatting, typing, workflow, and repository checks. Hosted run `33378003879`
executed zero steps in all 24 jobs and supplies no code evidence.

- Attempt: invalid pre-metric public implementation/atomicity defect.
- DSP Gate A / C1: unchanged closed.
- Failed plan, output parent, invocation counts, and any in-memory work:
  nonreusable.
- A corrected attempt is prohibited until the additive execution binding merges
  to internal `main` and every bound identity is reverified.
- The corrected attempt must use a new plan invocation and an entirely new
  verified-empty no-clobber parent, with network disabled.

No detector/picker selection, protected comparison, latency, warning-time,
warning-capability, ground-motion, intensity, or operational claim follows.
