# ADR-0049 — EXP-0010 inherits the frozen Gate-A response-grid cardinalities

- Status: accepted
- Date: 2026-08-25
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, ADR-0038,
  ADR-0048, EXP-0008, EXP-0009, EXP-0010, SC-RS-01, SC-RS-09
- Supersedes: only the two response-grid cardinality values in the original
  EXP-0010 registration; no experiment identity, threshold, result, or other
  registered field is superseded.

## Context

The original EXP-0010 machine registration says the response-grid limits are
unchanged, but its `fine_points` and `coarse_points` values are `20001` and
`5001`. Before implementation completed or any private EXP-0010 access
occurred, a fail-closed public evaluator check found that those values disagree
with every controlling predecessor:

- the frozen EXP-0008 Stage-2 criteria use `16385` and `4097`;
- the EXP-0009 registration uses `16385` and `4097`;
- the accepted public Rust digital-chain and response-correction constants use
  `16385` and `4097`; and
- the frozen Python Stage-2 evaluator validates and computes `16385` and `4097`.

The EXP-0010 prose registers unchanged response grids and unchanged production
science. No evidence or code supports the larger cardinalities. They are a
clerical contradiction in the machine registration, not a new scientific
choice.

No private waveform, prior sealed export, reference value, plot, partial
output, detector output, or protected outcome was opened to discover or resolve
this defect. The contradiction is visible entirely in committed pre-access
records and public source.

## Decision drivers

- Scientific effect: preserve the exact previously frozen frequency grid and
  thresholds rather than silently introduce a new evaluation grid.
- Critical-path latency: offline evaluation only; no production-path effect.
- Reliability/failure containment: keep the original registration immutable
  and require an additive correction as a second hash-bound evaluator input.
- Determinism/replay: bind both the original registration and this correction.
- Licensing/data/patent/FTO: no data, dependency, model, coefficient, provider,
  license, or patent boundary changes.
- Security/privacy: resolution uses public source and non-reconstructive
  internal records only; private access remains prohibited until the public
  gate and later execution binding merge.
- Operational cost and staffing: two corrected literals avoid an unsupported
  scientific fork and reuse the existing exact evaluators.
- Migration/compatibility: preserve the original registration bytes and add a
  versioned correction reader.

## Options considered

### Option A — Implement 20,001 / 5,001 as written

This would contradict the claim that the grids are unchanged, alter both Rust
and Python response evaluation after registration, and lack a registered reason
or prior baseline. Rejected.

### Option B — Rewrite the original registration in place

This would erase the pre-access defect and change the hash already cited by
ADR-0048, EXP-0010, and project status. Rejected because registrations are
immutable evidence.

### Option C — Add a narrow immutable correction

Retain the original registration and its SHA-256, add a second exact correction
whose only effective changes are `fine_points: 16385` and
`coarse_points: 4097`, and require both inputs. Selected.

### Option D — Stop at EXP-0009

This remains the rollback if the corrected public implementation cannot pass.
It is not required while a bounded pre-access clerical correction is available.

## Decision

EXP-0010 inherits `fine_points = 16385` and `coarse_points = 4097` from the
frozen EXP-0008/0009 Gate-A contract. Every other original EXP-0010 field
remains unchanged.

The original
`EXP-0010-raw-record-sample-reference-registration.json` remains immutable.
`EXP-0010-raw-record-sample-reference-registration-correction-1.json` is a
required second input to the public validator, exact execution binding, and
private evaluator. The evaluator must reject either input alone, the wrong
original hash, the wrong correction hash, or any correction with broader scope.

This correction is not threshold weakening: all numeric pass/fail thresholds
remain byte-for-byte equal to EXP-0008/0009, and the grid cardinalities are
restored to their already frozen values before private access.

## Consequences

### Positive

- The registered claim of unchanged response grids becomes executable.
- Original registration evidence remains auditable and immutable.
- A future run cannot silently choose between competing cardinalities.

### Negative

- EXP-0010 now has two mandatory registration inputs and hashes.
- The evaluator and execution binding require an additive correction reader.

### Unknown/residual risk

- The record-aware mapping and scientific values remain unobserved.
- The public fixture and full repository gates may expose other implementation
  defects before any private access.

## Validation and rollback

- Registered benchmark/gate: EXP-0010 with its original registration plus
  correction 1.
- Success criterion: strict validators accept the exact pair and reject every
  mutation or omitted correction; public gates pass before binding.
- Failure/rollback trigger: any broader field change, private access before the
  public merge/binding, or an attempt to reinterpret earlier results.
- Compatibility plan: retain both registration files and all EXP-0008/0009
  readers and evidence; rollback is the completed EXP-0009
  `insufficient_evidence` disposition.

## Provenance

- EXP-0008 Stage-2 criteria SHA-256
  `3bf06360566b723ab6a5c6c57451b25338c02c68b4c7887cdac7ad7708908a59`;
- EXP-0009 registration SHA-256
  `34bea8e8bb074b8976b7a5fab36095ed7dd2f489c108db1b77ea29cb12670f2b`;
- original EXP-0010 registration SHA-256
  `696d15cdc04d4210573bfd783e6eff3d6c61153b2c77694b15de837ccef4b260`;
- public Rust `digital_chain_profile.rs` and
  `bounded_response_equalizer.rs` at
  `cf37a1df5f55a22473aa1a5d52aec181ed0141c0`;
- public Python `gate_a_stage_two.py` at the same commit; and
- ADR-0038, ADR-0048, EXP-0008, EXP-0009, and EXP-0010.
