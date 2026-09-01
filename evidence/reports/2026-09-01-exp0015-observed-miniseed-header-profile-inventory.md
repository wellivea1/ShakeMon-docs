# Benchmark report — EXP-0015 observed miniSEED header-profile inventory

## Identity

- Date: 2026-09-01
- Gate: EXP-0015 profile-discovery prerequisite (engineering invariant)
- Code provenance: public main
  `4123672f26d96595d101adfe49da4b9981ff3b3d`, tree
  `da46eda76dcd3efdfc4766ac2f594b454dc8faab`
- Registration SHA-256:
  `252b9ac23859ca6694da774d8aea14b94502375ac66eb63f28617de928262bed`
- Original execution-binding SHA-256:
  `281bd556a48745cd48490a7d60aacf812cb9f38d7379661a47de63deaf609625`
- Replacement execution-binding SHA-256:
  `82318f524612ee32185de3e74c6109784980da6a7f4b352379235867de12e805`
- Configuration SHA-256:
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`
- Corpus receipt SHA-256:
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`
- Evidence class: registered historical-corpus identity and header-profile
  inventory without sample decode or latency claim

## Attempt accounting

The original bound invocation was spent by an orchestration defect before the
inventory implementation opened any selected waveform object. Its PowerShell
wrapper used an unsupported `New-Item -LiteralPath` parameter, did not create
the intended parent, and continued after the nonterminating shell error. The
binary then failed its fresh-output-parent precondition before entering
`build_inventory`. No output, header inspection, sample decode, StationXML
read, catalog read, or scientific result exists for that attempt. The exact
invalid-attempt record is
`2026-09-01-exp0015-attempt-1-orchestration-failure.json`.

The replacement binding retained that failure, changed no registered scope or
result rule, and merged at internal commit
`2195603c32bde5dadf45e5741ba01811120deead` before replacement access. Its
wrapper used stop-on-error semantics and the .NET directory API, verified one
fresh empty parent outside Git, and invoked the unchanged inventory command
exactly once with network access disabled. The parent progressed from empty to
one complete atomic `inventory.json`.

## Registered command

```text
CARGO_NET_OFFLINE=true
EEW_GATE_A_EXP0015_PROFILE_INVENTORY_PATH=<new-private-parent>/inventory.json
cargo run --locked --offline --release -p eew-core --example gate_a_coverage -- event-rich-exp0015-observed-miniseed-header-profile-inventory <private-object-root> <private-acquisition-receipt> <run-configuration-json> 6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd 252b9ac23859ca6694da774d8aea14b94502375ac66eb63f28617de928262bed
```

The replacement command exited zero. Cumulative Cargo invocations are two:
one invalid pre-inventory attempt and one complete replacement inventory.

## Primary results

| Metric | Registered requirement | Observed | Verdict |
|---|---:|---:|---|
| Selected objects | exactly 10 | 10 | pass |
| Inspected records | exactly 197,683 | 197,683 | pass |
| Records assigned exactly once | exactly 197,683 | 197,683 | pass |
| GSC records | exactly 65,787 | 65,787 | pass |
| PASC records | exactly 131,896 | 131,896 | pass |
| Unassigned, duplicate, omitted, or failed records | zero | zero | pass |
| Distinct signatures | at most 4,096 | 6 | pass |
| Sample-decoder / StationXML / catalog accesses | 0 / 0 / 0 | 0 / 0 / 0 | pass |
| Atomic output size | at most 16,777,216 bytes | 57,134 bytes | pass |

This is a complete exact census, not a sampled estimate. Confidence intervals
do not apply.

The artifact SHA-256 is
`92fde1196be9aad27e7a13cd10a45c026b082647360a90a12df895ddb6354c52`.
Its object-summary, record-row, failure, and deterministic-summary hashes are,
respectively,
`69c10e6e59880b4452fb011e4fcea9878473a8525152586dfafb4b88ade6a7f1`,
`e7993958b05afeedcd7aaad67be31742a5b2391201309b3c3ad5bfed0218df3e`,
`83ad9cedf19a31feb4c43ec9d837cdfc67abd4127c9e29deaaca7d0f8765f310`,
and `09897674c0090a62d46b8d107d407547a78139429b9775e702a7448d7785e88c`.
No signature or record was omitted by a cap.

## Observed signatures

All six signatures share the following exact normalized fields:

- miniSEED 2 data records, Steim-2 encoding code 11, big endian;
- 512-byte records at 100 Hz, factor 100 and multiplier 1;
- 48-byte fixed header, data offset 64, first blockette offset 48;
- Blockettes 1000 and 1001 in that order;
- Blockette 1000 word order 1, record-length exponent 9, reserved byte 0;
- fixed-header time-correction field 0;
- activity/data-quality/v3 flags 0 and I/O clock flag `0x20`;
- no publication version or extra headers.

The distinguishing exact fields and aggregate counts are:

| Signature ID prefix | Records | GSC | PASC | B1001 correction | B1001 reserved | Applied correction | Samples/record | Timing quality | Frames |
|---|---:|---:|---:|---:|---:|---:|---|---|---|
| `21da2bd1c5f0` | 3 | 1 | 2 | 96 | 70 | 96,000 ns | 374–681, 3 bins | 100: 3 | 7: 3 |
| `6b9114cf486c` | 166,834 | 53,266 | 113,568 | 93 | 70 | 93,000 ns | 126–692, 393 bins | 80: 124; 90: 1,272; 100: 165,438 | 7: 166,834 |
| `85bb6162de57` | 20 | 10 | 10 | 0 | 0 | 0 ns | 4–631, 20 bins | 100: 20 | 1: 4; 2: 1; 3: 4; 5: 5; 6: 3; 7: 3 |
| `8e934d763f98` | 10,898 | 4,171 | 6,727 | 91 | 70 | 91,000 ns | 206–691, 332 bins | 80: 8; 90: 82; 100: 10,808 | 7: 10,898 |
| `96224b7d74bf` | 6 | 1 | 5 | 89 | 70 | 89,000 ns | 258–643, 6 bins | 100: 6 | 7: 6 |
| `ebb13074bd98` | 19,922 | 8,338 | 11,584 | 94 | 70 | 94,000 ns | 179–692, 342 bins | 80: 21; 90: 198; 100: 19,703 | 7: 19,922 |

The machine-readable companion retains each complete 64-character signature
ID and every nonzero stream/interval count. All raw flag frequency totals are
exactly 197,683 for activity `0x00`, I/O clock `0x20`, data quality `0x00`, and
v3 `0x00`.

Of the 197,683 records, 197,663 have a nonzero Blockette 1001 microsecond
correction and observed reserved byte 70. Twenty records have both fields zero.
This establishes that the dominant observed signatures lie outside EXP-0014's
frozen exact predicates; it does not prove the reason each individual record
failed, relax those predicates, or reopen that terminal experiment.

## Failures and resource behavior

There were no malformed, truncated, ambiguous, uninspectable, unassigned,
duplicate, reordered, cap-exceeding, or retained failure records. The artifact
contains zero raw record bytes, sample values, or private paths. Its 57,134
bytes are below the 16 MiB cap, six signatures are below the 4,096 cap, and the
single output was complete and atomic. No partial output was inspected.

## Latency, science, and comparison limits

No captured or modeled latency evidence was collected. The inventory did not
decode sample values, parse StationXML, apply a response or filter, compute a
natural metric, inspect a physical plot, compare a detector, or select a
threshold. It therefore does not pass DSP Gate A or C1 and supplies no detector,
picker, warning-time, warning-capability, or operational evidence.

EXP-0014 remains terminal `insufficient_evidence`. This inventory neither
qualifies a profile nor establishes that any private record is standards-
conformant, physically correct, naturally suitable, or universally decodable.

## License, provenance, and security

There was no provider contact, new listing, download, substitution, expansion,
narrowing, protected-holdout access, redistribution change, or predecessor
private-artifact access. No private payload, path, object or record hash, or
reconstructive derivative enters Git. Public source remained GPL-3.0-only; no
dependency, production algorithm, patent/FTO, privacy, or provider-terms
boundary changed.

## Verdict and next bounded action

EXP-0015 passes and is terminal for the profile-discovery prerequisite only.
DSP Gate A and C1 remain unevaluated and unsatisfied. There is no further
same-lineage private invocation.

Without reopening the private corpus, the next bounded action is to freeze and
build project-authored bytes for all six exact signatures. Each must reproduce
its normalized header identity and obtain exact admitted-sample/time agreement
from the project decoder, official libmseed, and locked ObsPy before any
distinct C1 registration or private amplitude access.
