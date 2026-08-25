# EXP-0009 Stage-2 evaluation

## Identity

- Date: 2026-08-25
- Gate IDs: DSP Gate A / scientific Gate C1
- Public code: implementation `fa9ee892bfa63bdc61375126a85bb5d53f08955c`,
  merged main `cf37a1df5f55a22473aa1a5d52aec181ed0141c0`, tree
  `65dbe28d650d688647d6a69a2c720951fab55ea4`
- Internal binding merge: `7ea3fab8a8318893157dda54790721a87e03dbc0`
- Candidate lineage: EXP-0009,
  `metadata-derived-semantic-sample-projection/1`
- Evidence class: historical scientific replay without a latency claim
- Machine report: `2026-08-25-exp0009-stage-2-evaluation.json`
- Scientific Gate C1: **insufficient evidence**

## Bound execution

The topology-correction binding, SHA-256
`98a9826d2ebb965913537d12aadab80c3aca14cb3583c8f688b3c8031c75f302`,
merged before fresh private reaccess. Preflight verified the exact public and
internal commits and trees, 12 sources, five lock/manifests, eight internal
records, seven package versions, and all 33 receipt objects comprising
325,935,849 bytes. Both earlier sealed parents still contain only their
nonreusable exports; the retired wrapper parent remains empty.

A wholly new private parent was created and independently verified empty. The
bound exporter completed once with exit 0 and atomically emitted one
201,462,788-byte production artifact, SHA-256
`901f7da4228f95041dba854a8840c965a3bf875839c3cac2f1e6b5bd1755ff11`.
Only containment, size, and hash were inspected before evaluation.

One orchestration string was rejected by the JavaScript parser before a tool or
evaluator process started; a separate probe confirmed the parent still held
only the sealed export. The corrected wrapper then invoked the exact offline
evaluator once. It exited 0 and atomically emitted a 28,738,391-byte aggregate,
SHA-256 `867c633da6e6283da801e84167b194f77bfbf4762487fb7419a852dd795db9cf`,
with deterministic summary SHA-256
`4af07a2883189a01d04843fce6f8ad77f6af34d39d798a281cfc6e705bc07880`.
The diagnostic directory is complete but empty because no review selection had
matched samples. Combined private artifacts total 230,201,179 bytes under the
268,435,456-byte cap. Network access was disabled, and no partial output,
waveform amplitude, or plot was inspected. Aggregate timing and metric summaries
were opened only after both targets completed.

## Primary results

| Metric | Frozen threshold | Estimate | 95% interval | Exposure | Verdict |
|---|---:|---:|---:|---:|---|
| Semantic targets mapped exactly once | every target | 0 / 346,800 | N/A, deterministic | six streams | insufficient evidence |
| Signed timing residual | absolute value <= 2,001 ns and < 5,000,000 ns | -93,000 ns for every target | N/A, deterministic | 346,800 targets | insufficient evidence |
| Response grids | all six pass | 6 / 6 pass | N/A, deterministic | six streams × fine/coarse | pass |
| GSC natural comparison | >= 30,000 mapped samples | 0 mapped; 75,950 unavailable per channel/axis | unavailable | 3 channels + 3 axes | insufficient evidence |
| PASC natural comparison | >= 30,000 mapped samples | 0 mapped; 39,650 unavailable per channel/axis | unavailable | 3 channels + 3 axes | insufficient evidence |
| Required physical-review classes | all available and reviewed | none performable | unavailable | both station classes | insufficient evidence |

All 346,800 mapping rows have the sole status
`outside_representational_precision`. The residual is constant at -93,000 ns;
the per-observation allowance is constant at 2,001 ns. No target is missing,
ambiguous, wrong-rate, half-period, or discontinuous, but none is admissible
under the frozen precision rule. Native index step remains two. No fitted or
fractional shift, interpolation, timestamp relabeling, amplitude-dependent plan,
or outcome-selected exclusion was used.

Per stream, all GSC components carry 75,950 rejected targets and all PASC
components carry 39,650. Every registered interval is retained in the machine
report; no interval or channel was removed after observing the result.

## Response-grid result

All six instrument-response comparisons pass their engine and corrected-
transfer limits on fine and coarse grids with zero reference warnings. Across
the six streams, the worst fine-grid engine errors are:

- maximum magnitude: `2.6645352591003757e-15`;
- RMS magnitude: `5.166702858723123e-16`;
- absolute mean delay: `8.008325939374986e-18 s`; and
- delay spread: `3.410605131648481e-13 s`.

The worst fine-grid corrected-transfer errors are:

- maximum magnitude: `0.0004890380641913161`;
- RMS magnitude: `0.00006397127179075403`;
- absolute mean delay: `8.65409908253384e-7 s`; and
- delay spread: `0.00010242592321370263 s`.

These component passes cannot substitute for the failed mapping prerequisite.
No natural amplitude statistic is defined because no reference sample is
admissibly paired.

## Registered slices and physical review

- GSC strong motion: 75,950 candidate samples meet the Stage-1 floor, but every
  channel, canonical axis, and station aggregate has zero comparisons and
  `semantic_sample_mapping_unavailable`.
- PASC broadband: 39,650 candidate samples meet the Stage-1 floor, with the same
  zero-comparison disposition across every channel, axis, and station aggregate.
- Quiet/noisy: zero eligible matched 60-second windows at both stations.
- Catalog context: all three registered event intervals at both stations are
  `unavailable_no_matched_production_reference_samples`.
- Continuity: all 12 GSC and 8 PASC reset/recovery selections remain present,
  but zero has a review artifact.
- Instrument: neither the strong-motion nor broadband class can be physically
  compared.
- Morphology: neither an impulsive nor emergent example can be established.
- Protected slices: none were authorized or accessed.

The evaluator's automated physical-review field remains `pending`; the human
disposition is `not_performable_absent_matched_production_reference_samples`.
An absent required review class is preregistered `insufficient_evidence`.

## Latency, calibration, and uncertainty

This is class-4 historical replay. No captured or modeled latency boundary is
reported, and offline wall time is not warning-time evidence. No detector
threshold, picker uncertainty, health weight, model, or operating point was
calibrated. The 2,001 ns allowance is frozen representation precision, not a
confidence interval for physical clock truth.

## Comparison with the predecessor

EXP-0008 found zero exact timestamp joins under
`exact-no-shift-no-interpolation/1`. EXP-0009 identifies semantic candidates,
but every candidate's -93,000 ns residual exceeds the frozen 2,001 ns allowance.
Both lineages therefore close at `insufficient_evidence` for distinct registered
reasons. No accuracy, warning-time, or operational improvement is claimed.

## Reference limitations and counterexample

The constant residual is a concrete counterexample to the hypothesis that the
same semantic samples would fall within the registered combined timing quanta on
this corpus. This result does not establish which representation is closer to
physical clock truth and does not authorize relabeling either timestamp. A
different allowance, decoder convention, interpolation, fitted shift, corpus,
or provider would be a new scientific strategy, not a correction to EXP-0009.

## License, provenance, and security

The exact EXP-0008 development receipt was reused under the existing SCEDC/CI
terms. No provider request, object substitution, protected access, runtime
dependency, model, coefficient, redistribution permission, or production code
path changed. Provider payloads, StationXML/catalog bodies, private paths,
per-sample values, raw Stage-2 output, and plots remain outside Git.

## Verdict and next bounded action

Stage 1 remains `pass`; every response grid passes. Semantic alignment, natural-
record comparison, physical review, DSP Gate A, and scientific Gate C1 are
`insufficient_evidence`. EXP-0009 is complete under its frozen criteria, and
another same-lineage retry is prohibited.

No detector/picker tuning or selection, protected comparison, latency,
warning-time, warning-capability, or operational claim follows. The next
scientific action is to register a genuinely new corpus or independent-reference
strategy. Before any future private Rust-exporter/Python-evaluator access, its
public synthetic end-to-end gate must exercise the actual producer and complete
aggregate across multiple stations, intervals, phases, warm-up, and overlap
cases.
