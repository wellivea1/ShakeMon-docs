# Benchmark report — EXP-0016 observed miniSEED profile public qualification

## Identity

- Date: 2026-09-01
- Gate: observed miniSEED profile public qualification, engineering invariant E
- Verdict: pass for the exact public raw profiles only
- Registration SHA-256:
  `4df1a28be6ee29e978d214488bb2d06a961fb75dc552de5ce21343b48c8ab5e0`
- Decision SHA-256:
  `7bab7102ff8021f745e48c607562fa2fadf6b063c838d69484279244be82b0d9`
- Public candidate commit:
  `005cedcc43d5d623b986aaba586849fdaf73dd07`, tree
  `d0df4b775de148658107ea0e1f688b3e71cd0fdb`
- Public merge: PR #166, commit
  `5fa67baa50722556def8cb7d8d2dda2d04eb9119`, the same tree
  `d0df4b775de148658107ea0e1f688b3e71cd0fdb`
- Evidence class: registered project-authored synthetic and fault-injection
  evidence
- References: project production decoder and header inspector; EarthScope
  libmseed 3.5.4 at
  `d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8`; locked ObsPy 1.5.0

## Workload and hardware

- Region/provider/station inventory: none; all bytes are project-authored and
  use synthetic source `FDSN:XF_DIF16_00_H_H_Z`.
- Channel/sample-rate profile: miniSEED 2, 512-byte, big-endian Steim-2 at
  exactly 100 Hz.
- Host: x86_64 Windows/MSVC, Rust 1.97.0; locked Python environment with ObsPy
  1.5.0.
- Network, provider, private, predecessor-amplitude, and protected-holdout
  access: none.
- Queue, inference, clock-synchronization, and latency workload: not applicable.

## Registered commands

The committed gate recomputes the two immutable corpus revisions, both
reference snapshots, and the terminal artifact:

```text
cargo xtask miniseed-differential verify
cargo xtask miniseed-differential verify-v2
cargo xtask miniseed-differential verify-qualification
cargo xtask ci
```

The fresh external reference check used the exact libmseed tag and commit:

```text
cargo xtask miniseed-differential observe-v2 --oracle <fresh-libmseed-3.5.4-oracle> --libmseed-source <exact-v3.5.4-checkout> --output <fresh-absolute-json>
cargo xtask miniseed-differential verify-v2 --oracle <fresh-libmseed-3.5.4-oracle> --libmseed-source <exact-v3.5.4-checkout>
```

The fresh observation snapshot was byte-identical to the committed snapshot.
The locked ObsPy snapshot also recomputed byte-identically.

## Primary results

| Metric | Registered threshold | Observed | Exposure | Verdict |
|---|---:|---:|---:|---|
| Required signatures qualified | 6 of 6 | 6 of 6 | 197,683 represented observed headers | pass |
| Public positive records | 1+ per signature, at most 64 | 7 | 7 authored records | pass |
| Project inspector exact signature | every positive | 7 of 7 | 7 records | pass |
| Project decoder exact samples/source/rate/time | every positive | 7 of 7 | 7 records | pass |
| libmseed 3.5.4 exact samples/rate/time | every positive | 7 of 7 | 7 records | pass |
| ObsPy 1.5.0 exact samples/rate/time | every positive | 7 of 7 | 7 records | pass |
| Required mutation classes | 13 of 13 | 13 of 13 | registered fault injection | pass |
| Positive reference warnings/diagnostics | none that invalidate reliability | 0 / 0 | libmseed / ObsPy | pass |
| Qualification artifact size | at most 16,777,216 bytes | 12,463 bytes | one complete artifact | pass |
| Exact-tree repository gate | complete pass | 1,763 Rust; 293 Python; 1 declared deselection | public merge tree | pass |

These are exact deterministic counts; confidence intervals do not apply.

The qualification artifact is
`tests/fixtures/miniseed-differential/v2/exp0016-qualification.json`, SHA-256
`09c566191a9a4ba1c43f86031c217f5214b6112d4de14691ca2d3acb14a29609`.
Its deterministic summary SHA-256 is
`03ec6d8daa0c2fca7c6ed39592d969ca01667c7713b0a1a1c73da8ae84cab572`.

## Registered slices

| Signature prefix | Compatibility class | Authored cases | Corrections | Reserved | Samples | Timing quality | Frames |
|---|---|---:|---:|---:|---|---:|---:|
| `21da2bd1c5f0` | opaque legacy compatibility | 1 | 96 | 70 | 80 | 100 | 6 |
| `6b9114cf486c` | opaque legacy compatibility | 1 | 93 | 70 | 692 | 80 | 7 |
| `85bb6162de57` | reserved-zero baseline | 2 | 0 | 0 | 4, 200 | 100 | 1, 6 |
| `8e934d763f98` | opaque legacy compatibility | 1 | 91 | 70 | 35 | 90 | 3 |
| `96224b7d74bf` | opaque legacy compatibility | 1 | 89 | 70 | 20 | 100 | 2 |
| `ebb13074bd98` | opaque legacy compatibility | 1 | 94 | 70 | 65 | 100 | 5 |

Collectively these cases cover the registered 4/692 sample-count endpoints,
the 200-sample multi-frame case, timing qualities 80/90/100, actual populated
frame counts 1/2/3/5/6/7, all six correction values, and reserved octets 0/70.
No signature was dropped, rewritten, merged, or selected after results.

## Latency decomposition

No transport, capture, telemetry, processing-to-decision, delivery, or warning
latency boundary was measured. This class-5 public fixture result cannot satisfy
a captured- or modeled-latency gate.

## Calibration and sharpness

Not applicable. The campaign does not parse StationXML, apply physical response
or calibration, calculate a natural metric, fit a model, select a threshold, or
evaluate probability calibration.

## Failures and counterexamples

All 13 preregistered mutation classes pass. They cover correction/reserved
identity, unregistered pairs, fixture reassignment, timing quality, declared
and populated frame counts, flags, encoding/order/length/offset/topology,
truncation/trailing/impossible counts/resource excess, payload identity,
equivalent packetization, artifact/hash mutation, and atomic no-clobber output.

The final source audit found that an early draft writer used direct
`create_new` plus sync: no-clobber, but not atomic publication. No terminal
artifact or verdict was retained from that draft. Before commit, both Rust and
Python writers were changed to write and sync a same-directory temporary file
and atomically publish without replacement. Successful libmseed stderr was
also made a retained diagnostic channel. Fresh observation and qualification
runs then remained exact, and the final committed-tree gate passed.

There was no invalid or spent scientific attempt, private access, omitted
profile, positive decoder rejection, crash, timeout, warning, or diagnostic.

## Comparison with baselines and prior candidate

The immutable v1 differential corpus remains 23 cases with 13 equivalent
accepts, three mutual rejections, six project-stricter rejections, and one
isolated reference-crash/project-reject case. V2 retains every v1 byte and
result and adds seven exact three-decoder accepts, yielding 20 equivalent
accepts across 30 cases. This is a compatibility extension, not an accuracy,
latency, resource, or detector improvement claim.

EXP-0015 observed six signatures across 197,683 private record headers without
decoding samples. EXP-0016 reproduces those exact normalized signatures using
only public project-authored records; it does not reopen or validate the
private amplitudes.

## Reference limitations

libmseed and ObsPy independently support the authored sample/time relation, but
neither agreement assigns meaning to Blockette 1001's reserved octet. Value 70
remains an exact opaque legacy-compatibility discriminator and is not called
FDSN-conformant. Seven authored records do not establish universal miniSEED
equivalence, natural waveform suitability, private-record physical truth,
response accuracy, or regional generalization.

## Resource regressions

The 30-case v2 corpus totals 116,821 bytes including manifests, observations,
the qualification, and records. The qualification uses seven of 64 allowed
positive records, 13 of 256 allowed mutation classes, 512 of 512 allowed bytes
per positive record, and 12,463 of 16,777,216 allowed artifact bytes. Every
writer is bounded, synced, atomic, and no-clobber. The final repository gate
also passed 43,785 deterministic fuzz-smoke cases over 199 corpus files.

## License, provenance, and security changes

Public fixture bytes and implementation remain GPL-3.0-only. libmseed remains
an Apache-2.0 external, nonproduction differential reference; ObsPy remains a
locked nonproduction secondary decoder under its own terms. No runtime
dependency, fallback, sidecar, provider contact, redistribution right, private
data flow, patent/FTO conclusion, or release boundary changed. All public
artifacts are path-free and contain no provider payload.

## Verdict and next bounded action

EXP-0016 passes and is terminal for the exact public raw-profile qualification
only. DSP Gate A and scientific gate C1 remain unevaluated and unsatisfied.
There is no same-lineage private retry and no detector, picker, latency,
warning, public-candidate, operational, or official-alert-equivalence claim.

Before any new private amplitude access, accept an ADR if evidence requires one
and merge a distinct preregistered natural C1 successor with fresh candidate,
execution, and artifact identities over the qualified profiles and unchanged
scientific limits.
