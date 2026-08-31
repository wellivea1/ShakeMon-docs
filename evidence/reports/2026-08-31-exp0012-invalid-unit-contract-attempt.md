# EXP-0012 invalid registered-unit attempt

- Date: 2026-08-31
- Evidence class: registered historical scientific-replay harness failure
  before a production artifact or natural metric, without a latency claim
- Machine report:
  `2026-08-31-exp0012-invalid-unit-contract-attempt.json`

## Outcome

The exact EXP-0012 binding merged before private reaccess. Preflight verified
public main `378cc1fd8618babf4eb9db01afde96188a397979`, tree
`15a4b3457069592a7dedb33c975683cb7f30399d`, all bound source and lock hashes,
the internal registration, ADR, configuration, criteria, receipt, and all 33
immutable objects totaling 325,935,849 bytes. Network access was disabled. No
provider listing, request, download, substitution, corpus expansion, protected
access, or predecessor-derived-artifact reuse occurred.

The value-free planner ran once and completed. Its 1,244,578-byte output has
SHA-256
`de3f20abcaee03a56a99a18deb1e7f00d54c2b1c5c93018749bc9be640236b2f`,
2,134 exact record rows, record-row SHA-256
`4b3144cce9cbc4f118191fe30b2027e434e57f6c043fbca647bf0cee66f7f0ae`,
and deterministic-summary SHA-256
`16643641c322c0afe577c4db6b9a5496c2fd3709a7062a120185b71b85e7b394`.
It retained both streams and all five configured intervals, used no waveform
amplitudes, coalesced-trace identity, interpolation, fitted shift, timestamp
relabeling, or outcome-selected exclusion, and counted 449,356 GSC and 449,309
PASC candidate-valid samples.

The production exporter then started once and exited 1 with:

```text
EXP-0012 passband basis changed from the registration
```

The failure occurred while validating the first registered GSC passband basis,
before serialization. The separately verified fresh result parent remained
empty. No production artifact, aggregate result, diagnostic directory, natural
metric, or human-review artifact exists. The evaluator was not invoked. The
operator inspected no private waveform value or partial output.

## Cause

EXP-0012 froze `M/S` as the required StationXML input unit for both streams and
required a metres-per-second passband output. Canonical evidence committed well
before registration already states that GSC HNZ is native acceleration
(`M/S**2`) while PASC HHZ is native velocity (`M/S`). ADR-0038 expressly
preserves those typed native quantities without differentiation, integration,
or implicit conversion.

The exporter processes the sorted GSC station first. In its composite guard,
`response_removed = false`, zero lookahead, and the 0.5/20 Hz cutoffs are fixed
by constructors or constants. The remaining incompatible term is therefore the
GSC acceleration unit. This localization uses public code and pre-existing
canonical evidence, not a private waveform outcome.

The public two-station fixture assigned `M/S` to both synthetic stations. It
therefore exercised two station identities but not the registered
acceleration-plus-velocity instrument classes or a per-stream unit mutation.
That test gap allowed the contradictory registration and natural exporter to
merge.

## Verdict and next boundary

- Attempt: invalid pre-metric registered-unit contract; no scientific metric.
- EXP-0012: terminal `insufficient_evidence` because the frozen representation
  cannot admit both required streams.
- DSP Gate A / C1: unchanged closed.
- Same-experiment retry, unit correction, single-stream narrowing, and plan or
  artifact reuse: not authorized.
- A successor must be a new preregistered experiment. It must explicitly type
  GSC acceleration and PASC velocity, prohibit cross-unit amplitude pooling or
  implicit conversion, add public dual-unit and unit-mutation coverage, pass
  the complete public gate, and merge a new exact binding before another fresh
  private attempt.

No detector/picker selection, protected comparison, latency, warning-time,
warning-capability, ground-motion, intensity, or operational claim follows.
