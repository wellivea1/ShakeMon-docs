# Benchmark report - official libmseed 3.5.4 differential corpus v1

## Identity

- Date: 2026-08-14
- Gate IDs: ADR-0027 differential engineering gate; SC-AD-01; SEC-001
- Code commit/build provenance:
  `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe` on public-code `main`
- Candidate lineage: strict project miniSEED preflight plus `miniseed-rs`
  0.2.1 behind panic containment and semantic cross-checks
- Configuration/coefficient/schema hashes:
  - corpus manifest SHA-256
    `8f395a525bf7d0fe62110c23e271500c913faaf9e2820d4c2c9b155e53578b5c`;
  - official observation snapshot SHA-256
    `c1a155ba72b356695d9bcd254eceb62d9745f4253132d12b631d3e831bce25ee`;
  - tracked oracle source SHA-256
    `15241d40492d1475c89b2fe2c1c86056fa12596abf31b427bf0aa2bbdcc50263`.
- Corpus and split version: `project-synthetic-miniseed-v1`; 22 cases; no
  train/test split because this is an engineering conformance corpus
- Evidence class: class 5 registered synthetic/fault-injection cases, with
  class 6 component/build evidence
- Reference-data version: official EarthScope libmseed 3.5.4 tag `v3.5.4`,
  commit `d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8`

The case bytes and expected project admission/rejection dispositions were
fixed before the official run. The external disposition labels were finalized
from the observed pinned-reference behavior. This is not protected scientific
model selection. The pass rule did not change: every project-admitted record
must match on all compared semantics, every non-equivalent outcome must be
explicit, and unexplained outcomes must remain zero.

## Workload and hardware

- Region/provider/station inventory: none; all bytes are project-authored
  synthetic fixtures using `XF.DIF01.00.HHZ`
- Channel/sample-rate profile: 100 Hz except the equivalent miniSEED 3
  negative-period representation `-0.01` seconds/sample
- CPU/GPU/RAM/OS: x64 CPU path; no GPU; Microsoft Windows NT 10.0.26200.0
- Compilers: Rust 1.97.0 (`2d8144b78`, LLVM 22.1.6) and MSVC
  19.44.35228 x64
- Queue/batch/reorder settings: one isolated oracle process per fixture; no
  queue or batching
- Clock synchronization and uncertainty: not applicable to synthetic records

## Registered commands

```text
nmake /nologo /f Makefile.win
nmake /nologo /f Makefile.win test
cl /nologo /W4 /WX /std:c11 /I<libmseed-source> tools/libmseed-reference/oracle.c <libmseed-source>/libmseed.lib /Fe:<oracle>
cargo xtask miniseed-differential observe --oracle <oracle> --libmseed-source <libmseed-source> --output <temporary-snapshot>
cargo xtask miniseed-differential verify
cargo xtask miniseed-differential verify --oracle <oracle> --libmseed-source <libmseed-source>
cargo xtask ci
```

The exact libmseed checkout passed its 89/89 upstream tests. The project oracle
compiled with MSVC warnings treated as errors. It is an external development
executable and is not linked into any product component.

## Primary results

| Metric | Threshold | Estimate | Sample | Verdict |
|---|---:|---:|---:|---|
| Equivalent accepted cases with exact common semantics | 12/12 | 12/12 | 12 | pass |
| Unexplained official/project outcomes | 0 | 0 | 22 | pass |
| Mutual rejections | report | 3 | 22 | sentinel |
| Explicit project-stricter rejections | report | 6 | 22 | sentinel |
| Official-reference process crashes with safe project rejection | report | 1 | 22 | negative result retained |
| Full local repository gate | all | 324/324 tests, zero skipped | exact public tree | pass |

The 12 equivalent cases compare record length, FDSN source ID, format version,
UTC start, raw and effective sample-rate bits, encoding, sample count and type,
exact integer samples or IEEE float bits, v3 flags/publication/extra headers,
and next-sample timing. MiniSEED 2 cases additionally compare libmseed's mapped
record flags, publication quality, Blockette 1001 timing quality, fixed time
correction, and corrected UTC start.

## Registered slices

| Format | Encoding | Wire order | Result |
|---|---|---|---|
| miniSEED 2 | INT16 | big | exact equivalent acceptance |
| miniSEED 2 | INT32 plus fixed/microsecond correction | little | exact equivalent acceptance |
| miniSEED 2 | FLOAT32 | big | exact equivalent acceptance |
| miniSEED 2 | FLOAT64 | little | exact equivalent acceptance |
| miniSEED 2 | Steim-1 | big | exact equivalent acceptance |
| miniSEED 2 | Steim-2 | little | exact equivalent acceptance |
| miniSEED 3 | INT16 | specified v3 order | exact equivalent acceptance |
| miniSEED 3 | INT32 negative period | specified v3 order | exact equivalent acceptance |
| miniSEED 3 | FLOAT32 | specified v3 order | exact equivalent acceptance |
| miniSEED 3 | FLOAT64 | specified v3 order | exact equivalent acceptance |
| miniSEED 3 | Steim-1 | specified v3 order | exact equivalent acceptance |
| miniSEED 3 | Steim-2 | specified v3 order | exact equivalent acceptance |

## Latency decomposition

Not applicable. This gate makes no latency, throughput, or operational
resource claim.

## Calibration and sharpness

Not applicable. No probabilistic scientific output exists.

## Failures and counterexamples

- Both implementations rejected unknown v2 encoding 99, impossible v2 INT32
  sample capacity, and invalid v3 CRC.
- Official libmseed accepted six records that the project rejects by policy:
  a backward/cyclic v2 blockette link, a v2 leap-second timestamp outside the
  current semantic time type, a trailing v3 byte, non-object v3 JSON extra
  headers, a lowercase-network waveform SID outside the selected profile, and
  a v3 NaN sample.
- For a 512-byte v2 input whose Blockette 1000 declared 1024 bytes, the exact
  Windows x64/MSVC libmseed reference process terminated with access violation
  `0xc0000005`. The project rejected it as truncated before dependency entry.
  The oracle remained isolated in a child process, so the runner continued and
  retained the outcome. This is a finding for this exact build, not a claim
  that every libmseed platform/build behaves identically.

The canonical reproduction bytes and complete official observations are in
`tests/fixtures/miniseed-differential/v1` in the public-code repository.

## Comparison with baselines and prior candidate

Official libmseed 3.5.4 is the sole independent standards implementation in
this bounded corpus. There is no prior differential candidate and no accuracy
or performance comparison.

## Reference limitations

- The corpus is small and project-generated; it is not comprehensive miniSEED
  conformance or representative provider traffic.
- Only one official version/compiler/OS build was executed live. The default
  CI gate verifies committed observations without executing C.
- Sparse or unknown encodings are not admitted and remain insufficient rather
  than inferred compatible.
- Blockette variants outside the registered cases, multi-record buffers, and
  provider-specific legacy behavior require future corpus expansion.
- The result does not validate StationXML joins, response correction, physical
  units, three-component processing, detection, or any scientific product.

## Resource regressions

Not measured and no resource-improvement claim is made. The stable CI gate adds
a bounded 22-case network-free verifier; the external C run is opt-in.

## License/provenance/security changes

- EarthScope libmseed remains external and Apache-2.0. Its source and binary
  are neither committed nor linked into the Rust product.
- The corpus and oracle source are project-authored under GPL-3.0-only. No
  provider-derived byte, model, dataset, coefficient, credential, or personal
  data is present.
- `README.md` and `NOTICE` state the external-reference boundary.
- The reference crash strengthens, rather than weakens, the accepted decision
  to preflight malformed input and keep official tools outside the critical
  path unless a future reviewed FFI migration is justified.

## Verdict and next bounded action

**E pass for the registered differential boundary, with a retained negative
reference result.** All project-admitted format/encoding cases matched the
official reference on the compared semantics and no outcome remains
unexplained. This is class 5/6 evidence only; it is not scientific or
operational qualification.

Next, implement the first typed normalization seam: join an admitted waveform
to exactly one StationXML metadata epoch, preserve counts and provenance, and
make unknown or unsupported units/calibration an explicit non-physical state
before any sensitivity conversion or component grouping.
