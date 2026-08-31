# EXP-0013 typed native passband evaluation — terminal fail

Date: 2026-08-31

Experiment: `EXP-0013`

Gates: DSP Gate A; scientific Gate C1

Evidence class: registered historical scientific replay without a latency claim

Machine-readable report:
[`2026-08-31-exp0013-typed-native-passband-evaluation.json`](2026-08-31-exp0013-typed-native-passband-evaluation.json)
(`21118` bytes; SHA-256
`f7b3e8f8e4343cb9b6810273ac1c5cdcd6976f43154d26b5e763fd2b484a069b`).

## Verdict

```text
experiment:                       complete_fail
stage-two numerical verdict:      fail
DSP Gate A:                       fail
scientific Gate C1:               fail_stage_two_numerical_threshold
physical review:                  insufficient evidence
detector or picker selection:     not authorized
same-lineage retry:               prohibited
```

Both registered streams exceeded the sample floor, retained their canonical
physical units, selected best lag zero, and passed the frozen coefficient
tolerance. Both nevertheless failed all six required numerical conditions:
normalized RMSE, RMS ratio, absolute-peak ratio, zero-lag Pearson correlation,
scalar samplewise tolerance, and filtered samplewise tolerance. The sufficient
numerical failure is terminal under the immutable registration. Missing human
physical review cannot reverse it.

## Bound execution

The attempt was bound by
[`EXP-0013-typed-native-passband-execution-binding-5.json`](../experiments/EXP-0013-typed-native-passband-execution-binding-5.json)
at internal merge commit
`a50e31f70cd64f8aa1edcb41fe29335ab77ed8da` and public source tree
`6732ca730c87c3d85f06de53c497f7bb8f900c18`.

Preflight reverified the exact public and internal identities, eight active
public source files, thirteen internal bound files, five lock files, thirty-
three immutable receipt objects totaling `325935849` bytes, and the frozen
runtime/package set. Network access was disabled. No predecessor EXP-0012 or
EXP-0013 plan, production, result, diagnostic, or plot was opened or reused.

The registered process counts were spent exactly once:

| Process | Invocations | Exit | Elapsed seconds |
| --- | ---: | ---: | ---: |
| value-free planner | 1 | 0 | 113.5873668 |
| production exporter | 1 | 0 | 4.7687054 |
| independent offline evaluator | 1 | 0 | 148.53555 |

One first read-only plan-validator command had a native argument-quoting syntax
error. It started no planner, exporter, or evaluator and changed no scientific
artifact. The independently wrapped read-only validation then passed. The
production and aggregate-result validators passed.

## Artifact integrity

The value-free plan contained `2134` rows and used header topology only; no
waveform amplitude built the plan. The plan, production, result, and private
review aids remained outside every Git worktree and were not committed.

| Artifact | Bytes | SHA-256 |
| --- | ---: | --- |
| value-free plan | 1,244,685 | `2a18fc7e613374f060f057f4ba1e6a078eba0b1e9624e19abf7d13b15447c9cc` |
| production export | 63,793,743 | `07ceff35250145a556fd7cf1beef0f2324682b6bf027c5ed20f7020a3e659bdf` |
| aggregate evaluation | 64,941 | `2f0c84576c42abdaa4357a8e661a1f89b588a5def353ced1d23a3c4672f89537` |
| 20 private review aids | 3,478,644 | manifest `4adab9cc0e7c472b9a9a684e3f40435b9a604efd76a65b4a1499c258c2529629` |

All `68,582,013` private artifact bytes stayed below the registered
`134,217,728`-byte cap. Every review aid was rehashed against the aggregate
manifest. Only aggregate metrics and non-reconstructive hashes appear here.

## Natural-record comparison

| Stream | Unit | Samples | Normalized RMSE | RMS ratio | Peak ratio | Pearson | Best lag | Scalar failures | Filtered failures |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| `CI.GSC.--.HNZ` | `M/S**2` | 449,356 | 0.2219802707791725 | 1.0473930835035647 | 0.9945168056015897 | 0.9775493049109326 | 0 | 384,953 | 406,401 |
| `CI.PASC.00.HHZ` | `M/S` | 449,309 | 0.08455971496730133 | 1.0077008543904717 | 1.0006421091827675 | 0.9964815737650554 | 0 | 450,430 | 446,992 |

The frozen normalized-RMSE maximum was `1e-9`; RMS and absolute-peak ratios
had to lie in `[0.999999999, 1.000000001]`; zero-lag Pearson had to be at least
`0.999999999999`; and all scalar and filtered samples had to satisfy their
registered combined tolerances. No cross-unit numerical comparison occurred.

## Physical review and claim boundary

The evaluator found no eligible quiet/noisy window for either stream. Catalog
context and continuity aids were available, while the required impulsive and
emergent morphology review remained human-only and was not performed after the
terminal numerical failure. This is `insufficient_evidence` for physical
review, not a pass and not a reason to reinterpret the numerical outcome.

The result authorizes none of the following: natural-waveform suitability,
response-removal or broadband physical-accuracy claims, acceleration/velocity
equivalence, detector threshold tuning, detector or picker selection, protected
comparison, latency or warning-time claims, warning capability, operational
qualification, or equivalence to an official alert system.

## Next scientific boundary

Do not retry EXP-0013, weaken its thresholds, narrow it to one stream, or reuse
any of its private artifacts or outcomes. The next bounded action is a
public-code and project-authored-fixture audit of the typed scalar and causal
state contract. A successor may be preregistered only if that value-independent
audit identifies a specific contract defect, or if a scientifically justified
independent-reference strategy is accepted before any new private access.
