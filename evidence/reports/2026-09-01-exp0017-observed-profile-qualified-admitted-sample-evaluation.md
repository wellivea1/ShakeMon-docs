# Benchmark report — EXP-0017 observed-profile qualified admitted-sample reference

## Identity

- Date: 2026-09-01
- Gate IDs: DSP Gate A and C1 (research target)
- Code provenance: public main
  `f7b15913a674905d06f6706557ba930fc0d7672a`, tree
  `3fa3f1bb0cd048bc9478801c9ac4ad46cc7a3413`
- Candidate lineage: EXP-0017, six-profile qualified decoder plus admitted-
  integer typed reference
- Registration SHA-256:
  `036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2`
- Execution-binding-3 SHA-256:
  `0968e868be47a87e2724b68cabdcfcf05cac2a2b032feeaf5989ccd416c45ccc`
- Configuration SHA-256:
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`
- Corpus: unchanged 33-object development receipt, SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`
- Machine-readable report:
  `2026-09-01-exp0017-observed-profile-qualified-admitted-sample-evaluation.json`,
  12,629 bytes, SHA-256
  `cfc4435fda389a7814ab5d9fe53f6027e3de2f1936ac506abd5cf07b71d02b64`
- Evidence class: registered historical scientific replay stopped at the
  required diagnostic-artifact cap, without emitted metrics or a latency claim

## Workload and hardware

The frozen development slice contains five intervals each for GSC HNZ
(`M/S**2`) and PASC HHZ (`M/S`) on the local Windows x86-64 CPU profile. The
runtime was Rust 1.97.0, Python 3.14.7, NumPy 2.5.2, SciPy 1.18.0, ObsPy 1.5.0,
and EarthScope libmseed 3.5.4. Network access remained disabled.

The receipt and all 33 declared objects reverified exactly at 325,935,849
bytes. There was no provider request, listing, download, substitution, corpus
expansion, or protected access. Neither invalid prior attempt was opened or
reused.

## Registered commands

```text
EEW_GATE_A_EXP0017_PROFILE_PREFLIGHT_PATH=<new-private-parent>/profile-preflight.json
cargo run --locked --offline --release -p eew-core --example gate_a_coverage -- event-rich-exp0017-observed-profile-preflight <private-object-root> <private-acquisition-receipt> <run-configuration-json> 6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd 036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2

EEW_GATE_A_EXP0017_PLAN_PATH=<new-private-parent>/plan.json
cargo run --locked --offline --release -p eew-core --example gate_a_coverage -- event-rich-exp0017-observed-profile-qualified-admitted-sample-plan <private-object-root> <private-acquisition-receipt> <run-configuration-json> 6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd <preflight-json> d0e1546b7e19ba3ad26b6b4a44593cab58bf69623433427b0637688cdfce25c6 036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2

EEW_GATE_A_EXP0017_PRODUCTION_DIRECTORY=<new-private-parent>/production
cargo run --locked --offline --release -p eew-core --example gate_a_coverage -- event-rich-exp0017-observed-profile-qualified-admitted-sample-export <private-object-root> <private-acquisition-receipt> <run-configuration-json> 6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd <preflight-json> d0e1546b7e19ba3ad26b6b4a44593cab58bf69623433427b0637688cdfce25c6 <plan-json> 5b0629c640a63ee16375cf79b83fe8513440b85e032262a2a70fe9ad6b685119 036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2

uv run --offline --locked --extra gate-a-stage-two eew-exp0017-observed-profile-qualified-admitted-sample-evaluate --object-root <private-object-root> --receipt <private-acquisition-receipt> --receipt-sha256 8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185 --configuration <run-configuration-json> --configuration-sha256 6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd --registration <registration-json> --registration-sha256 036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2 --review-criteria <review-criteria-json> --review-criteria-sha256 3bf06360566b723ab6a5c6c57451b25338c02c68b4c7887cdac7ad7708908a59 --profile-preflight <preflight-json> --profile-preflight-sha256 d0e1546b7e19ba3ad26b6b4a44593cab58bf69623433427b0637688cdfce25c6 --plan <plan-json> --plan-sha256 5b0629c640a63ee16375cf79b83fe8513440b85e032262a2a70fe9ad6b685119 --production-export <production-manifest-json> --production-export-sha256 475a21dd07a2a925db671f18d6be7d4fdc0383cb295d6f0364c4e4ce047c8725 --diagnostic-directory <new-private-parent>/diagnostic --output <new-private-parent>/result.json
```

Each registered command started exactly once. Preflight, planner, and exporter
exited zero. The evaluator exited one at the registered artifact boundary. One
initial directory-creation wrapper and one subsequent shell wrapper failed
before a parent or registered executable existed; they created no artifact and
spent no registered invocation.

## Primary results

| Metric | Registered threshold | Estimate | Sample/exposure | Verdict |
| --- | ---: | ---: | ---: | --- |
| Receipt integrity | 33 objects and 325,935,849 bytes exact | 33 / 33; zero failures | complete receipt | pass |
| Exact-profile qualification | Every record matches one of six frozen profiles | 197,683 / 197,683 | ten waveform objects | pass |
| Preflight plus plan cap | At most 16,777,216 bytes | 24,064 bytes | two artifacts | pass |
| Production artifact | Complete, atomic, at most one raw decode | 76,618,941 bytes; one decode | both streams and five days | pass |
| Natural numerical metrics | Complete emitted result required | computed in memory but not emitted or observed | both streams | insufficient evidence |
| Required diagnostics | Fit within the 57,574,723-byte remaining budget | exceeded budget; no complete diagnostic retained | frozen review selection | insufficient evidence |
| Complete result within total cap | At most 134,217,728 bytes | no complete result could be created | whole attempt | insufficient evidence |
| Evaluator private miniSEED decode | Exactly zero | 0 | whole evaluator | pass |

Confidence intervals are not applicable to the exact identity and resource
invariants. No numerical estimate or population-performance claim is available.

## Registered slices

| Stream | Unit | Qualified headers | Planned valid samples | Emitted natural metrics | Verdict |
| --- | --- | ---: | ---: | --- | --- |
| `CI.GSC.--.HNZ` | `M/S**2` | 65,787 | 424,006 | none | insufficient evidence |
| `CI.PASC.00.HHZ` | `M/S` | 131,896 | 391,709 | none | insufficient evidence |

No stream, day, profile, unit, threshold, review class, or exclusion was changed
after access. In-memory metric values and the in-memory numerical verdict were
not emitted and are not inferred here.

## Latency decomposition

No captured or modeled latency evidence was collected. Command wall time is not
an EEW latency boundary and is not reported as one.

## Calibration and sharpness

Not available. The complete result and required physical-review aids do not
exist, so no calibration, sharpness, accuracy, or warning-performance inference
is permitted.

## Failures and counterexamples

The evaluator validated admitted lineage, reconstructed and froze the exact
StationXML/scalar/causal-filter reference before opening candidate values,
validated the candidate serialized summary, and passed the repaired exact-epoch
response-selection boundary. Public source order proves that both stream metrics
and a numerical verdict were computed in memory before diagnostic generation.

Diagnostic generation then exceeded the remaining immutable artifact budget and
raised `EXP-0017 diagnostics exceed their artifact budget`. The writer removed
its temporary directory; the evaluator produced neither a final diagnostic
directory nor `result.json`. Only top-level metadata was inspected after the
failure. No temporary plot, diagnostic value, metric, or partial result was
opened.

This is not an implementation-invariant defect: the no-clobber, atomic cleanup,
and registered cap enforcement all worked. Enlarging the cap, changing the
review selection, or changing plot encoding after observing this private
resource outcome would alter the frozen execution boundary.

## Comparison with baselines and prior candidate

No complete numerical result exists, so no paired accuracy or effect comparison
is available. Attempts 1 and 2 remain invalid engineering attempts, not natural
results. Attempt 3 reused none of their parents, artifacts, in-memory states,
invocations, or outcomes.

## Reference limitations

The result establishes that all six raw profiles qualify and that the complete
production and independent-reference chain reached metric computation. It does
not establish any numerical pass or fail, physical review, natural-waveform
suitability, detector performance, protected performance, or regional transfer.
A computed but unobserved in-memory verdict is not evidence.

## Resource regressions

The complete retained artifacts total 76,643,005 bytes. The immutable total cap
is 134,217,728 bytes, leaving 57,574,723 bytes for diagnostics and the aggregate
result. Required diagnostics crossed that remainder. No exact diagnostic byte
count is available because the atomic writer cleaned its temporary directory at
the first over-budget artifact.

## License, provenance, and security changes

There was no provider contact, listing, download, substitution, corpus
expansion, protected access, or redistribution change. No private payload,
StationXML/catalog body, path, sample, metric, plot, or reconstructive derivative
enters Git. Only non-reconstructive counts, identities, and hashes are retained.

## Verdict and next bounded action

EXP-0017, DSP Gate A, and C1 are terminal `insufficient_evidence` under the
registered rules that a missing required review artifact cannot pass and a cap
violation kills the attempt. A sufficient numerical fail would require a
complete emitted registered result; none exists. There is no same-lineage retry,
cap increase, diagnostic-selection change, detector tuning, or detector/picker
selection.

The next bounded action is to reconcile the canonical plan and register a
genuinely distinct scientific C1 strategy before any new private access. That
successor may not reuse an EXP-0017 private parent, artifact, metric, state, or
outcome, and it may not disguise an after-the-fact EXP-0017 resource relaxation
as a new scientific result.
