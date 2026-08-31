# EXP-0013 public scientific-contract audit

Date: 2026-08-31

Related experiment: `EXP-0013`

Related gates: DSP Gate A; scientific Gate C1

Evidence class: pre-existing registered project-authored synthetic contract
fixture and newly authored component fixture (class 5), component tests and
code inspection (class 6). This is not natural-waveform, latency, protected, or
private evidence.

Machine-readable report:
[`2026-08-31-exp0013-public-contract-audit.json`](2026-08-31-exp0013-public-contract-audit.json)
(`12335` bytes; SHA-256
`f2a4d7edd19f05b51d802929dafb0b071c9635a2b94ae1e5b7e1cbdcd45c9712`).

## Verdict

```text
public contract audit:             complete
value-independent defect found:    no
registered-profile decode:         pass
typed scalar/filter contract:      pass
single-fixture full composition:   not implemented
EXP-0013 terminal verdict:         unchanged
DSP Gate A / C1:                   fail / fail
same-lineage retry:                prohibited
next action:                       ADR for a factorized independent reference
```

The audit reproduced no specific value-independent defect in the public raw
decoder, typed scalar normalization, causal passband, EXP-0013 production
exporter, or independent metric boundaries. This closes the second outcome
permitted by the goal: propose a scientifically justified independent-reference
strategy for review before any successor or private reaccess. It does not
explain, correct, or reopen the terminal private EXP-0013 result.

## Boundary

Only public source, committed project-authored fixtures, and independently
obtained observations of those fixtures were used. No provider endpoint was
contacted. No private EXP-0012 or EXP-0013 artifact, value, plot, or outcome was
opened or reused. No stream, day, unit, threshold, tolerance, exclusion, or
scientific result was selected from protected evidence.

Public PR #156 merged audit commit
`fff200d62ff61eaafacfdbed77165cddbcb85f6c` at main commit
`820c3b857db166ffb13a079bbcf041dc2272e061`, tree
`1b8defaf4c52ff2fa1ed9ddf3fff535fac72f51a`. It changes no production
behavior, schema, or scientific threshold.

## Raw decode contract

The public miniSEED differential corpus now contains 23 cases. The added
project-authored case is a 512-byte, big-endian miniSEED 2 Steim-2 record with
200 signed-difference samples spanning multiple Steim frames:

```text
tests/fixtures/miniseed-differential/v1/records/
  v2-steim2-big-multiframe.mseed
SHA-256: 0c76f2c02f6d4e14e80ad89545bbeb43df63199dc5dd9f6a65c8f2d180b9537a
```

The project decoder, locked ObsPy 1.5.0, and official EarthScope libmseed 3.5.4
at commit `d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8` all recovered the exact 200
authored integer samples. ObsPy identified `STEIM2` and byte order `>`. The
official source built with MSVC warnings treated as errors and passed its 89
upstream test suites. A fresh observation completed for all 23 cases.

The resulting registered relations are 13 equivalent accepts, three mutual
rejections, six project-stricter rejections, and one reference-crash/project-
reject case. A redundant live-oracle verification was excluded: the existing
intentionally malformed declared-length case crashed the reference child and
Windows process waiting did not return. Only the exact launched processes were
stopped. The fresh observation and the default committed-snapshot verification
both completed; the latter passes all 23 cases. This is profile-specific decode
evidence, not universal miniSEED equivalence.

## Typed scalar, filter, exporter, and evaluator contracts

The existing independently generated SciPy fixture covers both `M/S` and
`M/S**2` input units with `COUNTS` output sensitivity. Rust already consumes it
through the real typed normalization and causal filter path. The audit adds an
independent Python-side composition check that:

- regenerates the declared SOS coefficients within `5e-15`;
- reproduces scalar division exactly for both physical units;
- reproduces filtered output within `5e-13`;
- sends the fixture output through the evaluator's real metric boundary;
- obtains `pass` for identity and `fail` after a registered perturbation.

The fixture regeneration check, strict reader/mutation tests, and the existing
actual-miniSEED/StationXML exporter test all pass. The exporter test preserves
acceleration and velocity separately, retains warmup and contiguous-window
semantics, flushes partial edges, and resets at true gaps.

## Composition gap

The public tests prove adjacent contracts, but no single committed fixture
currently starts with authored miniSEED and StationXML, runs the real Rust
production exporter, commits or deterministically regenerates its exact
production JSON, and then requires the independent Python reader and metric to
consume that artifact. Existing evidence is factorized across:

1. raw miniSEED decode differential;
2. typed scalar/filter SciPy fixture;
3. actual miniSEED/StationXML Rust exporter topology/unit/reset test; and
4. independent Python evaluator metric and mutation tests.

That missing composition prevents a full public end-to-end equivalence claim.
It also means the audit cannot attribute the private EXP-0013 numerical failure
to a public implementation defect.

## Proposed independent-reference strategy

A durable ADR should decide whether to adopt a factorized reference boundary
while composing it in one public fixture bundle:

1. qualify each admitted miniSEED encoding profile against official libmseed
   and a locked secondary decoder using project-authored bytes and exact sample
   vectors;
2. freeze the exact admitted digital samples, timestamps, metadata epoch,
   physical unit, and sensitivity semantics at that boundary;
3. run the real Rust normalization, causal filter, and production exporter from
   authored miniSEED plus StationXML;
4. bind the deterministic production artifact and require the independent
   Python reader, SciPy reference, and metric to consume it; and
5. add mutations across bytes, metadata, units, state resets, artifact fields,
   and metric outcomes.

An unknown or unqualified private encoding profile must stop before values. An
accepted ADR, merged public fixture bundle, genuinely new preregistration, and
additive execution binding must all precede any new private access. No
EXP-0013 artifact, outcome, threshold, or outcome-selected exclusion may be
reused.

## Validation and claim limits

One uninterrupted exact-tree `cargo xtask ci` run passed:

```text
1,760 Rust tests
259 selected locked Python tests; 1 external-XSD test deselected
23 EarthScope libmseed differential cases
43,785 deterministic fuzz-smoke executions over 199 corpus files
format, Clippy, doctests, all-feature rustdoc, dependency policy,
Ruff, strict mypy over 35 source files, workflow, spelling, and repository gates
platform: x86_64-pc-windows-msvc, Rust 1.97.0
```

GitHub Actions run `33413176230` created 24 jobs, but account payment/spending-
limit enforcement refused every job before any step. It supplies no hosted,
sanitizer, coverage, cross-platform, or independent execution evidence and
does not contradict the local result.

The audit authorizes no natural-waveform suitability, response removal,
broadband physical accuracy, universal decoder equivalence, detector tuning or
selection, protected comparison, latency, warning-time, warning capability,
operational qualification, or official-system equivalence claim. DSP Gate A
and C1 remain failed exactly as recorded by terminal EXP-0013.
