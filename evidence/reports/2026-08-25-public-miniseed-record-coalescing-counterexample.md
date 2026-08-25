# Benchmark report — public miniSEED record-coalescing counterexample

## Identity

- Date: 2026-08-25
- Gate IDs: DSP Gate-A pre-access; EXP-0010 public counterexample
- Code commit/build provenance: public
  `cf37a1df5f55a22473aa1a5d52aec181ed0141c0`, tree
  `65dbe28d650d688647d6a69a2c720951fab55ea4`
- Candidate lineage: investigation after completed EXP-0009; no EXP-0009
  reinterpretation or retry
- Model/preprocessing/calibration versions: none
- Configuration/coefficient/schema hashes: base public fixture SHA-256
  `79a1d6f7d6ce26e682f135009f6a48663923c0c232bd35f65057cf188a1621b9`
- Corpus and split version: project-authored two-record in-memory mutation of the
  committed miniSEED differential fixture; public synthetic only
- Evidence class: registered synthetic/fault injection (class 5)
- Reference-data version: ObsPy 1.5.0; the base record is already in the
  committed EarthScope libmseed 3.5.4 differential corpus

## Workload and hardware

- Region/provider/station inventory: synthetic `XF.DIF01.00.HHZ`; no provider
  access
- Channel/sample-rate profile: two six-sample miniSEED 2 records at 100 Hz
- CPU/GPU/RAM/OS: local Windows CPU; no GPU; quantities not measured
- Inference provider and precision: none
- Queue/batch/reorder settings: record A followed by record B in one in-memory
  byte stream
- Clock synchronization and uncertainty: encoded timestamp precision only;
  fixed-header 100,000 ns plus Blockette-1001 1,000 ns, not physical-clock
  accuracy

## Registered command

```text
uv run --offline --locked python -c <in-memory mutation and ObsPy read recorded in the JSON companion>
```

The command reads the public base fixture, changes only miniSEED header fields,
decodes each exact record separately, then reads their concatenation with
`headonly=True`, `headonly=False`, and the diagnostic `details=True`. It writes
no file and has no network or private-data access.

## Primary results

| Metric | Threshold | Estimate | 95% interval | Sample/exposure | Verdict |
| --- | ---: | ---: | ---: | ---: | --- |
| record-B boundary residual | ≤101,001 ns | 93,000 ns | not applicable | one boundary | pass |
| half-period ambiguity | <5,000,000 ns | 93,000 ns | not applicable | one boundary | pass |
| default header-only trace count | exact observation | 1 | not applicable | 12 samples | observed |
| default full-decode trace count | equal header-only | 1 | not applicable | 12 samples | pass |
| record-B start retained by default whole-object trace header | required for EXP-0009 residual origin | no | not applicable | one boundary | fail |
| raw-record hash/source-index strategy justified for registration | deterministic value-free counterexample | yes | not applicable | two records | pass |

Record A is made fixed-header precision by declaring only Blockette 1000 and
ending its blockette chain. Record B retains Blockette 1001 with a +93
microsecond offset. Their exact raw-record SHA-256 values are:

```text
record A  446dccf6d4808e9459b863971508a511313d28c047d50c8c78c0cba5871d7c8f
record B  79b07ea78e6c48f290b15053e552c878b500cb0c71a342ee56318f8563a3cb15
```

Individually decoded starts are 1786669323400000000 and
1786669323460093000 Unix nanoseconds. Record A's six samples imply an expected
next time of 1786669323460000000, so the signed boundary residual is +93,000 ns.
The unchanged ADR-0036 allowance is 100,000 + 1,000 + 1 = 101,001 ns.

With default `details=False`, both header-only and full ObsPy reads return one
12-sample trace beginning at record A. A timestamp extrapolated from that trace
cannot reproduce record B's independently decoded boundary. `details=True`
happens to split this fixed-header/Blockette-1001 quality transition, but that
option is not a durable raw-record/sample identity and does not cover all
equal-quality coalescing cases.

## Registered slices

| Slice | Expected | Observed | Verdict |
| --- | --- | --- | --- |
| fixed-header record A | 100,000 ns timing quantum | exact | pass |
| Blockette-1001 record B | 1,000 ns timing quantum and +93 µs correction | exact | pass |
| precision-bounded boundary | residual retained, no timestamp rewrite | +93,000 ns | pass |
| default header-only concatenation | value-free topology | one 12-sample trace | observed |
| default full concatenation | same topology as header-only | one 12-sample trace | pass |
| diagnostic details mode | quality transition may split | two six-sample traces | observed |

There are no protected slices.

## Latency decomposition

Not applicable. This is an offline two-record topology diagnostic. It supplies
no receipt, recordization, processing, warning, or prospective latency evidence.

## Calibration and sharpness

Not applicable. No probability, threshold, uncertainty model, detector, or
picker is evaluated.

## Failures and counterexamples

The counterexample is exact: a whole-object default ObsPy trace has only record
A's start even though the independently decoded record B starts 93,000 ns after
record A's ideal continuation. EXP-0009 used the coalesced trace origin for the
later sample grid, so it could not retain the raw record that owned a target.

This does not invalidate or reinterpret EXP-0009. It supports preregistration
of a different reference identity before any new private access.

## Comparison with baselines and prior candidate

EXP-0009 paired window/native semantic identity against a whole-object reference
trace grid and validly found all 346,800 targets outside its frozen allowance.
The public counterexample changes no threshold and applies no correction. It
shows why a successor must independently hash and header-decode each raw record,
then pair the exact source sample while processing continuous segments without
packet-boundary resets.

## Reference limitations

- This is a project-authored synthetic case, not natural-record validation.
- It observes the pinned ObsPy 1.5.0 behavior used by the reference environment.
- It does not establish that private EXP-0010 mappings exist or values agree.
- It does not validate miniSEED 3, other rates, other provider recordization,
  detector/picker performance, latency, warning, or operations.

## Resource regressions

Not measured and no production resource path changes. The diagnostic used two
512-byte records in memory.

## License/provenance/security changes

No new dependency, provider access, redistribution right, model, coefficient,
or production boundary. The base fixture is project-authored and already public.
No private path, payload, value, plot, or reconstructive derivative was opened
or committed.

Primary sources:

- FDSN Blockette 1001 definition:
  <https://docs.fdsn.org/projects/miniseed3/en/latest/appendix.html#blockette-1001-data-extension>
- ObsPy 1.5.0 miniSEED source:
  <https://github.com/obspy/obspy/blob/1.5.0/obspy/io/mseed/core.py>
- EarthScope libmseed: <https://github.com/EarthScope/libmseed>

## Verdict and next bounded action

The public counterexample passes as class-5 justification for a new reference
registration. It is not a C1 pass. Freeze ADR-0048 and EXP-0010, then implement
the actual two-station/multi-interval Rust-exporter/Python-evaluator fixture
before any private access.
