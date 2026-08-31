# EXP-0013 invalid packet-boundary assembly attempt

- Date: 2026-08-31
- Evidence class: registered historical scientific-replay harness failure
  before an atomic production artifact or natural metric, without a latency
  claim
- Machine report:
  `2026-08-31-exp0013-invalid-packet-boundary-attempt.json`

## Outcome

The second additive EXP-0013 binding and the retained stderr-wrapper report
merged before the registered exporter was invoked. Preflight verified public
main `728c8dbbe87bdf8dd37d171458837b2c8fa930fb`, tree
`0c2ab3966f8f3aef252dda6b2601945d942fdf9f`, internal merge
`fff17369707765a4544fe88ce6358cc99d21eb04`, every bound document, source,
fixture, lock, and package identity, and all 33 receipt objects totaling
325,935,849 bytes. Cargo and uv were offline behind dead proxies. No provider
contact, predecessor plan/artifact reuse, protected access, or private-value
inspection occurred.

The wrapper report retained the corrected attempt's one freshly generated and
validated value-free plan because no exporter binary had started. No second
planner invocation occurred. The plan was 1,244,685 bytes with SHA-256
`2a18fc7e613374f060f057f4ba1e6a078eba0b1e9624e19abf7d13b15447c9cc`,
2,134 record rows, row SHA-256
`4f8c24c5b8299d61af44c3179a174455f83b8d325d20c33a2dbf5e0d83b10171`,
and deterministic-summary SHA-256
`b7ff376c9b398036ff46466bd5e1c02113db73b4b07af924e8b020b5182e3720`.
It retained the frozen GSC `M/S**2` acceleration and PASC `M/S` velocity units,
all five intervals, the registered candidate counts, and no waveform amplitude,
interpolation, fitted shift, relabeling, or outcome-selected field.

A different result parent was created, verified empty, and kept outside every
Git worktree. With only native Cargo stderr handling made nonterminating, the
same exact bound exporter binary started once and exited 1 before serialization:

```text
EXP-0012 valid sample count for CI.GSC.--.HNZ is 315942, expected 449356
```

The shared legacy-path prefix does not change the EXP-0013 command identity.
The result parent remained empty. A separate probe found no production or
temporary file and no Cargo, rustc, or exporter process. The evaluator was not
invoked. No production artifact, aggregate result, diagnostic, plot, natural
metric, human review, or scientific outcome exists. The plan, parent, and
registered exporter invocation are now spent and nonreusable.

## Cause and correction

The public offline exporter configured component assembly for deadline release
with zero reorder allowance. Each packetized miniSEED record therefore released
its trailing one-second semantic window before a later record could contribute
to that same window. The later contribution was classified late, making the
bounded historical export depend on transport packet boundaries and reducing
the post-assembly valid-sample count.

The value-free planner instead counts the raw records and their continuous
segments at the registered timing precision. The count disagreement exposed a
public assembly defect before any atomic artifact or natural metric. It did not
select a detector threshold, stream, day, unit, exclusion, shift, or scientific
limit from a private waveform outcome.

Public PR #153 changes only this bounded historical exporter to coverage-
watermark release. It retains pending windows until every selected record has
arrived, then final-flushes them in event-time order. The passband filter remains
streaming and causal, and the historical evidence still makes no latency claim.
The typed synthetic fixture now contains both a genuine partial physical edge
and an otherwise continuous one-second window split across two records; the
whole-export regression requires both a partial frame and a multi-owner-run
frame.

PR #153 merged at
`490ed213c364d4c7b9fcc6f0271474895182a062`, tree
`588c29b3f16145496a085557a8fdc8f4cb5c9225`. Exact clean-tree local
`cargo xtask ci` passed 1,759 Rust tests with zero skips, 257 selected locked
Python tests with one external-XSD test deselected, 43,785 deterministic fuzz
cases over 199 corpus files, the 22-case libmseed differential, and all
documentation, dependency-policy, formatting, typing, workflow, and repository
checks. All 30 Gate-A example tests and the focused causal reset regression also
pass. Hosted run `33385685798` executed zero steps in all 24 jobs and supplies
no code evidence.

## Kill-rule audit and verdict

No future sample, silent physical-gap bridge, cross-unit state sharing, partial
overwrite, or cap excess was emitted or used in a metric. The packetization-
dependent loss was detected by the registered sample-cardinality guard before
serialization. This is therefore an invalid pre-metric implementation and
atomicity attempt under the frozen continue rule, not a scientific pass, fail,
or insufficient-evidence result.

- DSP Gate A / C1: unchanged closed.
- Failed plan, result parent, and registered invocation counts: nonreusable.
- A fresh attempt is prohibited until a third additive execution binding merges
  to internal `main` and every bound identity is reverified.
- That attempt must use an entirely new planner invocation and verified-empty
  no-clobber parent, with network disabled.

No detector/picker selection, protected comparison, latency, warning-time,
warning-capability, ground-motion, intensity, or operational claim follows.
