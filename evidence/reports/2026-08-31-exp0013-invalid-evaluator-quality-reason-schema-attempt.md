# EXP-0013 invalid evaluator quality-reason schema attempt

- Date: 2026-08-31
- Evidence class: registered historical scientific-replay harness failure after
  an atomic production export but before an aggregate metric or human review,
  without a latency claim
- Machine report:
  `2026-08-31-exp0013-invalid-evaluator-quality-reason-schema-attempt.json`

## Outcome

The fourth additive EXP-0013 binding merged before this wholly fresh private
attempt. Preflight verified public main
`0b60a6663021b94506b82f8adcad56f34cce3fa9`, tree
`f33710e2f1b8812eb5782d067aa9aff05642284c`, internal main
`5cdacb65f08f65cd8f980916456e8a391887865a`, every bound document, source,
fixture, lock, package, and runtime identity, and all 33 receipt objects totaling
325,935,849 bytes. Cargo and uv were offline behind dead proxies. No provider
contact, predecessor plan/artifact reuse, protected access, or operator
inspection of private waveform or filtered values occurred.

Two read-only pre-scientific wrapper/validator mistakes were corrected before
the fresh namespace was created. Later read-only hash-validator quoting and
serialization mistakes did not mutate an artifact or start another registered
process. The planner, exporter, and evaluator process counts were observed
separately and remain exactly one each.

The value-free planner was invoked exactly once in a wholly new namespace. It
completed with a 1,244,685-byte plan, SHA-256
`2a18fc7e613374f060f057f4ba1e6a078eba0b1e9624e19abf7d13b15447c9cc`,
2,134 record rows, row SHA-256
`4f8c24c5b8299d61af44c3179a174455f83b8d325d20c33a2dbf5e0d83b10171`,
and deterministic-summary SHA-256
`b7ff376c9b398036ff46466bd5e1c02113db73b4b07af924e8b020b5182e3720`.
The equal hash of independently generated predecessor plans is deterministic
output, not reuse or an expected-output comparison. The plan retains the frozen
GSC `M/S**2` acceleration and PASC `M/S` velocity units, all five intervals,
the registered candidate counts, and no waveform-amplitude, interpolation,
fitted-shift, relabeling, or outcome-selected field.

A distinct result parent was created and separately verified empty outside every
Git worktree. The registered exporter was invoked exactly once. It exited 0 and
atomically produced the parent's sole entry: a 63,793,743-byte regular file with
SHA-256
`07ceff35250145a556fd7cf1beef0f2324682b6bf027c5ed20f7020a3e659bbdf`
and deterministic-summary SHA-256
`1912aee2a590c6ab0834d8f1143c1c67621038b8ce63e8faccb07440b44e75e22`.
Schema, identities, two-stream topology, plan sample counts, zero-lookahead
contract, corpus bindings, and the 128 MiB combined cap all passed without
operator inspection of production values.

Only after that complete atomic validation was the independent evaluator
invoked exactly once. It exited 1 with the sanitized typed error:

```text
EXP-0013 comparison failed: component quality reason must be a nonempty string
```

No aggregate result or diagnostic directory was created. The result parent
still contains exactly the one sealed production artifact. No registered
metric, plot, human physical review, or scientific outcome exists. The plan,
production artifact, parent, and all three invocation counts are spent and
nonreusable.

## Cause and correction

The Rust production schema serializes each `ComponentQualityReason` as an
internally tagged object. The Python evaluator instead passed each nonempty
reason to a helper requiring a bare string. Existing tests covered empty reason
arrays and therefore did not exercise the cross-language nonempty shape. This
is a public evaluator reader defect against the already-frozen production
schema, not a private scientific result or a reason to alter a threshold,
stream, unit, day, metric, tolerance, sample floor, or review class.

Public PR #155 validates every current reason variant as a strict tagged object,
including exact fields, nested reasons, finite numbers, nonnegative counts, and
physical units. It derives only the stable public variant tag used by
`review_context` counts. Unknown variants, unexpected fields, invalid values,
and malformed objects fail closed. The production schema and scientific
boundary are unchanged.

PR #155 merged at
`f94e8f57bf1ec076f1b3e7d20057986d6b095da0`, tree
`6732ca730c87c3d85f06de53c497f7bb8f900c18`. Exact committed-tree local
`cargo xtask ci` passed 1,759 Rust tests with zero skips, 258 selected locked
Python tests with one external-XSD test deselected, 43,785 deterministic fuzz
cases over 199 corpus files, the 22-case libmseed differential, and all
documentation, dependency-policy, formatting, typing, workflow, and repository
checks. All seven focused native-passband evaluator tests plus focused Ruff and
strict mypy pass. Hosted run `33399252389` created 24 failed jobs but executed
zero workflow steps and produced no code-failure log.

## Kill-rule audit and verdict

No future sample, silent physical-gap bridge, cross-unit state sharing, partial
overwrite, or cap excess was emitted, inspected, or used in a metric. The
sealed production existed, but the evaluator stopped on its own schema reader
before an aggregate metric, diagnostic, or human-review artifact. This is an
invalid pre-metric evaluator implementation attempt under the frozen continue
rule, not a scientific pass, fail, or insufficient-evidence result.

- DSP Gate A / C1: unchanged closed.
- Plan, production, result parent, and registered invocation counts:
  nonreusable.
- A fresh attempt is prohibited until a fifth additive execution binding merges
  to internal `main` and every bound identity is reverified.
- That attempt must use a wholly new planner invocation and verified-empty
  no-clobber parent, with network disabled.

No detector/picker selection, protected comparison, latency, warning-time,
warning-capability, ground-motion, intensity, or operational claim follows.
