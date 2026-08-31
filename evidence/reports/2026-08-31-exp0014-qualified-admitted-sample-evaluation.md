# Benchmark report — EXP-0014 qualified admitted-sample reference

## Identity

- Date: 2026-08-31
- Gate IDs: DSP Gate A and C1 (research target)
- Code provenance: public main
  `97b09c30ebde972d751a861bbfdafd6f0d7f48f2`, tree
  `05182d8b14560d2e006f8b397512bf972b950727`
- Candidate lineage: EXP-0014, qualified decoder plus admitted-integer typed
  reference
- Registration SHA-256:
  `13f240c8d8a6e5046a3e3699c76643962b3350351115b2aa802f0f90ca555734`
- Execution-binding SHA-256:
  `c7f37c08134f3897f914619c454894f9d7206fa36e01d2fa8984efd36ded399c`
- Configuration SHA-256:
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`
- Corpus: unchanged 33-object development receipt, SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`
- Evidence class: registered historical-corpus identity and header-profile
  preflight without amplitude decode or latency claim

## Workload and hardware

The frozen development slice contains five intervals each for GSC HNZ
(`M/S**2`) and PASC HHZ (`M/S`) on the local Windows CPU profile. The preflight
reverified the exact receipt and the ten selected waveform objects, then
inspected bounded miniSEED headers only. It did not parse StationXML, decode
samples, or evaluate waveform values. This was not a latency run.

## Registered command

```text
EEW_GATE_A_EXP0014_PROFILE_PREFLIGHT_PATH=<new-private-parent>/profile-preflight.json
cargo run --locked --offline --release -p eew-core --example gate_a_coverage -- event-rich-exp0014-profile-preflight <private-object-root> <private-acquisition-receipt> <run-configuration-json> 6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd 13f240c8d8a6e5046a3e3699c76643962b3350351115b2aa802f0f90ca555734
```

The command ran once with network access disabled and exited successfully. The
fresh outside-Git parent progressed from empty to one complete atomic
`profile-preflight.json`; no other registered command ran.

## Primary results

| Metric | Registered threshold | Estimate | Sample/exposure | Verdict |
|---|---:|---:|---:|---|
| Exact-profile qualification | Every record matches one frozen profile | 0 / 197,683 records | 10 waveform objects | insufficient evidence |
| GSC profile qualification | Every record matches | 0 / 65,787 | five intervals | insufficient evidence |
| PASC profile qualification | Every record matches | 0 / 131,896 | five intervals | insufficient evidence |
| Header-preflight artifact cap | preflight + plan <= 16,777,216 bytes | 15,727 bytes | one artifact | pass |
| Full private sample decodes | zero before profile pass | 0 | entire attempt | pass |

Confidence intervals are not applicable to the exact identity predicate. This
is a complete census of the registered records, not a sampled estimate.

## Registered slices

Both exact streams and all five registered intervals were inspected. Every
record was classified `unqualified_profile_fields`; there were no observed
counts for either frozen profile. The preflight retained 16 bounded examples
and counted the remaining 197,667 failures without retaining them. No stream,
day, or instrument was narrowed after the result.

## Latency decomposition

No captured or modeled latency evidence was collected. Build or command wall
time is not an EEW latency boundary and is not reported as one.

## Calibration and sharpness

Not reached. The value-free planner, production exporter, independent
evaluator, numerical metrics, and physical review did not run.

## Failures and counterexamples

The preregistered profiles were 512-byte miniSEED 2 big-endian Steim-2 or INT16
records with the exact frozen blockette, timing, flag, rate, and count
predicates. All 197,683 private headers failed that exact predicate. The
preflight intentionally records the bounded reason `unqualified_profile_fields`
rather than decoding amplitudes or treating a near match as acceptance.

The result does not establish which alternate profile should be accepted. It
forbids adding, substituting, or relaxing a profile inside EXP-0014 after this
access.

## Comparison with baselines and prior candidate

No natural numerical comparison was reached, so no paired effect or accuracy
comparison exists. EXP-0014 does not reinterpret any predecessor result and
did not open or reuse a predecessor plan, production artifact, result,
diagnostic, plot, review aid, or outcome.

## Reference limitations

This result establishes only that the exact preregistered profile predicates
do not admit the registered private records. It does not show that the records
are malformed, physically incorrect, unsupported by the production decoder,
or unsuitable for a separately registered profile. It is not natural-waveform
equivalence evidence.

## Resource regressions

The sole private artifact is 15,727 bytes, below both the 16 MiB value-free cap
and 128 MiB total cap. The parent contains exactly that complete artifact. No
partial output was inspected or overwritten.

## License, provenance, and security changes

There was no provider contact, listing, download, substitution, corpus
expansion, protected-holdout access, or redistribution change. No private
payload, path, record hash, plot, or reconstructive derivative enters Git.

## Verdict and next bounded action

EXP-0014, DSP Gate A, and C1 are terminal `insufficient_evidence` under the
registered unknown/unqualified-profile rule. Planner, exporter, evaluator,
sample decode, StationXML parsing, metrics, and human review remain at zero.
There is no same-lineage retry and no profile relaxation.

The next bounded action is an ADR for a distinct preregistered, header-only
observed-profile inventory. Only after that value-free inventory may an exact
observed profile be qualified with project-authored bytes, official libmseed,
and locked ObsPy and then enter a genuinely new C1 registration.
