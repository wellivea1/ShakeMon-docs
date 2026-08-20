# ADR-0037: Digital-chain evidence is epoch-bound and numerically bounded

- Status: accepted
- Date: 2026-08-20
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C0, ADR-0035,
  SC-RA-08, SC-WN-01, SC-RS-01, SC-RS-09
- Supersedes: the unversioned target-selection and 257-point evaluation method
  used by the 2026-08-19 report; it extends rather than weakens ADR-0035

## Context

ADR-0035 froze passband-equivalence limits before the exact C0 waveform epochs
were evaluated. The first reporting example then selected the first historical
response sharing a source/rate label. That was not an admissible join for the
2017 GSC HN and PASC HH records: channel responses are epoch-valued metadata,
and a source/rate match does not identify the response that covered a waveform.

The first evaluator also used 257 uniformly spaced frequencies while describing
the largest sampled value as a maximum, interpreted every coefficient stage as
a digital z-transform without checking its declared family, compared only
summed delay declarations, and converted nanosecond tolerances through a
2.147-second saturation. Those properties could select the wrong evidence,
apply the wrong mathematics, hide opposite stage-delay errors by cancellation,
or admit a looser limit than the registered value.

The exact target FIR is nonminimum phase. This decision does not choose an
inverse or phase-equalization design; that requires a separate ADR.

## Decision drivers

- Scientific effect: the profile must describe the response that covered the
  exact waveform and must not overstate discretely sampled extrema.
- Critical-path latency: work derived from untrusted metadata must be bounded;
  the evaluator is not yet a per-sample operation.
- Reliability/failure containment: missing, ambiguous, mismatched, unsupported,
  or numerically unresolved evidence must remain unavailable.
- Determinism/replay: the same target and admitted snapshot set must serialize
  identically and retain enough lineage to reproduce selection and evaluation.
- Licensing/data/patent/FTO: no provider, redistribution, algorithm patent, or
  public-data boundary changes.
- Security/privacy: response-derived stage and coefficient counts are bounded;
  no provider payload is copied into the public repository.
- Operational cost and staffing: one Rust implementation and one strict report
  interface avoid a second scientific path.
- Migration/compatibility: every summary that nests the changed response-
  correction profile receives a new schema version; old reports remain history.

## Options considered

### Option A: retain source/rate selection and the 257-point evaluator

This is inexpensive but cannot prove which metadata epoch was measured, can
apply digital mathematics to analog coefficients, permits cancellation between
stage declaration errors, and gives no numerical-resolution bound. Rejected.

### Option B: exact epoch join plus a bounded, nested-grid family dispatcher

The caller names the canonical source, waveform observation time, sample rate,
and detector band. The evaluator selects exactly one half-open covering epoch,
retains acquisition and response lineage, dispatches only supported declared
families, reconstructs stage rates, and measures on a fine grid checked against
a nested coarser grid. Selected.

### Option C: implement full digital-chain inversion in the same milestone

This would conflate evidence repair with a new correction algorithm. The exact
FIR has zeros outside the unit circle, so a naive exact causal stable inverse is
not available. Rejected pending a separately registered design and benchmark.

## Decision

1. A digital-chain assessment requires the exact canonical waveform source,
   observation UTC instant, waveform sample rate, and passband. Across every
   supplied admitted StationXML snapshot, exactly one channel epoch must cover
   the instant using `[start, end)` semantics. Zero or multiple matches, source
   absence, and waveform/metadata rate mismatch are typed refusals.
2. A successful join retains provider, endpoint, transport session, retrieval
   UTC, source URL, epoch bounds, parser/schema identity, shaped-stage number,
   and the StationXML snapshot, metadata epoch, decoded response, and retained
   response-model hashes.
3. Nonempty coefficient stages are evaluated only when their declared transfer
   function is `DIGITAL`. Analog coefficient conventions and digital pole-zero
   stages are structured refusals. StationXML FIR `ODD` and `EVEN` compressed
   coefficient sequences are expanded according to the FDSN StationXML rule
   before evaluation.
4. Each digital stage is evaluated at its own input rate. Rates are reconstructed
   backwards from the actual waveform output rate, and every declared
   decimation output must compose with the downstream rate.
5. The version-2 profile uses 16,385 endpoint-inclusive uniformly spaced
   frequencies and trapezoidal RMS/mean integration over the exact passband. A
   nested 4,097-point sweep must agree within `1e-6` amplitude fraction and
   `1e-6` seconds for delay quantities. The observed coarse/fine difference is
   added conservatively when applying the frozen ADR-0035 limits.
6. Reported high/low-derived quantities are named sampled estimates. Neither
   the profile nor its reports claim an exact continuous-domain extremum.
7. Coefficient-derived delay is checked separately against every nontrivial
   stage's declared `Delay`; missing declarations and disagreement are typed.
   Cumulative residual and variation checks remain, so stage errors cannot pass
   merely because opposite signs cancel.
8. Sample rate, passband, anchor, stage gain, coefficients, every evaluated
   value, and floating tolerances must be finite and in their declared range.
   The band and anchor must be below Nyquist. Negative nanosecond tolerances are
   refused, while nonnegative `i64` values convert without the former
   2.147-second saturation.
9. A response is limited to 64 stages, 4,096 expanded coefficients per stage,
   and 16,384 coefficients across the evaluated chain.
10. The profile retains separate hashes for each decoded stage, each evaluated
    coefficient sequence, the complete post-sensor stage lineage, and the
    cumulative evaluated coefficient lineage.
11. `assess_digital_chain` retains all successfully measured threshold
    failures for evidence. The production `measure_digital_chain` API remains
    fail closed and returns the first deterministic refusal.
12. The report envelope, epoch-bound assessment, profile, response-correction
    summaries, and all downstream summaries that embed them are versioned.
    Released readers for prior schemas remain required; the 2026-08-19 report
    is retained and marked superseded for exact-target use.

ADR-0035's 2.0% maximum magnitude, 1.0% RMS magnitude, 1.0 ms residual-delay,
and 0.5 ms group-delay-variation limits are unchanged.

## Consequences

### Positive

- Evidence cannot silently drift to a different historical channel epoch.
- Analog coefficient conventions cannot be evaluated as a z-transform.
- Resolution sensitivity, exact input lineage, and individual delay
  declarations are visible and machine-readable.
- Resource and numeric failures are bounded, typed, and deterministic.

### Negative

- An overlapping metadata refresh is refused even when two supplied snapshots
  decode to identical epoch content; callers must provide an unambiguous
  snapshot set.
- A dense nested grid costs more than the old diagnostic sweep.
- More summary schemas advance because they embed changed correction lineage.

### Unknown/residual risk

- Nested uniform grids bound observed resolution sensitivity but do not prove a
  continuous-domain extremum between samples. Higher-order or adversarial
  chains may require interval, root-based, or adaptive certification.
- Full correction of the exact analog response families and the nonminimum-
  phase FIR remains unresolved.
- No natural-event accuracy, warning latency, or operational reliability follows
  from this evidence repair.

## Validation and rollback

- Registered benchmark/gate: exact six-channel 2017 GSC HN/PASC HH comparison,
  deterministic target-join/family/rate/numeric/fault tests, and `cargo xtask ci`.
- Success criterion: every exact target binds to one expected epoch and four
  response-lineage hashes; every registered invalid join/family/rate/numeric
  case refuses; nested sweeps converge; the complete local gate passes.
- Failure/rollback trigger: nondeterministic report bytes, an untyped invalid
  input, a lineage mismatch, a supported-family mathematical disagreement, or
  a full-gate regression. Roll back the candidate and keep channels unavailable;
  never reinstate source/rate first-match selection.
- Compatibility plan: retain prior schema readers and the historical report;
  downstream schema versions distinguish the new embedded contract.

## Provenance

- Public implementation commit:
  `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8`.
- FDSN StationXML response schema documentation, including FIR symmetry
  expansion: <https://docs.fdsn.org/projects/stationxml/en/latest/response.html>
  (consulted 2026-08-20).
- Private SCEDC acquisition receipt and StationXML snapshots remain outside the
  public repository under their recorded provider and redistribution limits.
- Machine and human evidence:
  `evidence/reports/2026-08-20-epoch-bound-digital-chain-measurement.json` and
  `.md`.
