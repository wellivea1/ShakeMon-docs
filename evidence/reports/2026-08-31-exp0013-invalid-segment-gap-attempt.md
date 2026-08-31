# EXP-0013 invalid segment-gap assembly attempt

- Date: 2026-08-31
- Evidence class: registered historical scientific-replay harness failure
  before an atomic production artifact or natural metric, without a latency
  claim
- Machine report:
  `2026-08-31-exp0013-invalid-segment-gap-attempt.json`

## Outcome

The third additive EXP-0013 binding merged before this entirely fresh private
attempt. Preflight verified public main
`490ed213c364d4c7b9fcc6f0271474895182a062`, tree
`588c29b3f16145496a085557a8fdc8f4cb5c9225`, internal main
`2af52ce5dda13e2916b20df32334ce50947ea81d`, every bound document, source,
fixture, lock, and package identity, and all 33 receipt objects totaling
325,935,849 bytes. Cargo and uv were offline behind dead proxies. No provider
contact, predecessor plan/artifact reuse, protected access, or private-value
inspection occurred.

The value-free planner was invoked exactly once in a wholly new namespace. It
completed with a 1,244,685-byte plan, SHA-256
`2a18fc7e613374f060f057f4ba1e6a078eba0b1e9624e19abf7d13b15447c9cc`,
2,134 record rows, row SHA-256
`4f8c24c5b8299d61af44c3179a174455f83b8d325d20c33a2dbf5e0d83b10171`,
and deterministic-summary SHA-256
`b7ff376c9b398036ff46466bd5e1c02113db73b4b07af924e8b020b5182e3720`.
Those hashes equal the independently generated prior plans because the planner
is deterministic; no predecessor hash or file was used as an expected output.
The plan retained the frozen GSC `M/S**2` acceleration and PASC `M/S` velocity
units, all five intervals, the registered candidate counts, and no waveform
amplitude, interpolation, fitted shift, relabeling, or outcome-selected field.

A distinct result parent was created, verified empty, and kept outside every
Git worktree. The sole registered exporter binary started once and exited 1
before serialization:

```text
EXP-0012 vertical component has no continuous scalar values
```

The shared legacy-path prefix does not change the EXP-0013 command identity.
The result parent remained empty. No production or temporary file and no Cargo,
rustc, or exporter process remained. The evaluator was not invoked. No
production artifact, aggregate result, diagnostic, plot, natural metric, human
review, or scientific outcome exists. The plan, parent, and registered exporter
invocation are spent and nonreusable.

## Cause and correction

Coverage-watermark release correctly retained contributions from all packet
records. A separate boundary remained: each generic component frame assumes
one continuous scalar-processing span. Four registered record transitions are
true gaps, and all four fall inside a one-second component window. Combining
both sides therefore made those frames intentionally ineligible for continuous
scalar processing. The frozen value-free planner instead restarts warm-up and
source-sample ownership at every exact `records_are_continuous` boundary.

This topology audit used only the complete value-free plan's headers and frozen
timing precision after the typed exporter refusal. It opened no waveform
amplitude or derived value and selected no stream, day, unit, threshold,
exclusion, shift, or scientific limit from a private outcome.

Public PR #154 changes only the bounded historical exporter. Before consuming a
record that fails the existing exact continuity contract, it final-flushes the
current segment and resets component assembly. It also flushes and resets at
each configured object or interval end, mirroring the planner's segment-local
warm-up. Thus each partial side of a true gap is emitted and filtered
independently; no gap is silently bridged or discarded. Production passband
filtering remains causal and restarts from zero state at the already-registered
boundary. No latency claim is added.

The typed synthetic fixture now includes an ordinary continuous multi-record
window and a true 100 ms gap inside one component window. The regression
requires both gap sides under the same interval/window identity, proving that
neither side is silently lost or joined.

PR #154 merged at
`0b60a6663021b94506b82f8adcad56f34cce3fa9`, tree
`f33710e2f1b8812eb5782d067aa9aff05642284c`. Exact clean-tree local
`cargo xtask ci` passed 1,759 Rust tests with zero skips, 257 selected locked
Python tests with one external-XSD test deselected, 43,785 deterministic fuzz
cases over 199 corpus files, the 22-case libmseed differential, and all
documentation, dependency-policy, formatting, typing, workflow, and repository
checks. All 30 Gate-A example tests and both typed and legacy focused exporter
regressions pass. Hosted run `33391506700` executed zero steps in all 24 jobs
and supplies no code evidence.

## Kill-rule audit and verdict

No future sample, silent physical-gap bridge, cross-unit state sharing, partial
overwrite, or cap excess was emitted or used in a metric. The ineligible
combined gap frame was detected before atomic serialization. This is therefore
an invalid pre-metric implementation and atomicity attempt under the frozen
continue rule, not a scientific pass, fail, or insufficient-evidence result.

- DSP Gate A / C1: unchanged closed.
- Failed plan, result parent, and registered invocation counts: nonreusable.
- A fresh attempt is prohibited until a fourth additive execution binding
  merges to internal `main` and every bound identity is reverified.
- That attempt must use an entirely new planner invocation and verified-empty
  no-clobber parent, with network disabled.

No detector/picker selection, protected comparison, latency, warning-time,
warning-capability, ground-motion, intensity, or operational claim follows.
