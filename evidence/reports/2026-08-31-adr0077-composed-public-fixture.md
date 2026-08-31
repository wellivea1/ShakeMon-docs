# ADR-0077 composed public fixture evidence

Date: 2026-08-31

Related decision: ADR-0077

Related gates: DSP Gate A; scientific Gate C1

Evidence class: registered project-authored synthetic/fault-injection fixture
(class 5) plus deterministic component, mutation, and repository-gate tests
(class 6). This is not natural-waveform, protected, latency, or independent-
review evidence.

Machine-readable report:
[`2026-08-31-adr0077-composed-public-fixture.json`](2026-08-31-adr0077-composed-public-fixture.json)
(`10624` bytes; SHA-256
`4875c0e3c0ff9e8629468685e8e9e19004ed3d4cfd65db746515b6e13664bf31`).

## Verdict

```text
ADR-0077 composed public prerequisite:  pass / complete
exact public decoder profiles:           pass for the two bound profiles
Rust artifact to Python composition:     pass
cross-boundary mutations:                pass / fail closed
EXP-0013 terminal verdict:               unchanged
DSP Gate A / C1:                         fail / fail
new successor registration:             not yet created
private successor access:                not authorized
```

Public PR #157 closes ADR-0077's previously missing composition boundary. One
deterministic project-authored bundle starts with actual miniSEED and
StationXML, invokes the existing typed Rust value-free planner and production
exporter, freezes production-admitted integer samples and times, and requires
the locked Python evaluator to consume the exact Rust production artifact.
The independent evaluator obtains the frozen identity pass and perturbation
fail controls for both typed streams.

This result does not explain, correct, or reopen terminal EXP-0013. It is the
pre-registration public contract required for a genuinely new successor.

## Public implementation and boundary

Public source commit
`34a8b25fa593253c00c25a80ea130d726608c183` merged through PR #157 at
`6a22d7553cb0f7c69b0fe1055986f0d39a723ea9`, exact tree
`a3a8d8237c0ab76dfdaf335dbe219b5a9cf58110`. The tree adds only an offline
test-fixture generator/evaluator contract and narrow wrappers around the
existing EXP-0013 public test planner/exporter. It changes no production
runtime behavior, registered scientific threshold, or released schema.

The generator and evaluator ran without network access. Their disposable
bundle and result stayed outside Git. No provider endpoint, provider payload,
private value, prior private artifact, plot, outcome, or local private path
entered either repository.

## Bundle and exact profile qualification

The generated manifest is 4,944 bytes with SHA-256
`c87d6c54ac24f4e6775005917eafcf7d6f6f65e98022902cfcb56c6257c965c1`.
It binds 19 files and 244,700 bytes; including the manifest, the bundle has 20
files and 249,644 bytes. Repeated generators produce byte-identical bundles,
and an existing destination is refused without clobber.

The exact raw profiles are:

- miniSEED 2 Steim-2 big-endian: eight records, maximum 200 samples, with a
  multi-frame record and official differential case
  `v2-steim2-big-multiframe`; and
- miniSEED 2 INT16 big-endian: eight records, maximum 200 samples, with
  official differential case `v2-int16-big`.

Production admission and locked ObsPy 1.5.0 recover identical integer samples,
identities, start times, rates, and next-sample times without a decoder warning.
The separate 23-case official EarthScope libmseed 3.5.4 gate passes its frozen
relations. This is exact profile qualification, not universal miniSEED
equivalence.

The admitted artifact binds all four vertical waveform objects and 16 records.
Every raw-record slice is ordered, contiguous, complete, hash-bound, and tied
to its station, interval, FDSN identity, encoding profile, timing basis, and
production owner. The bundle also exercises more than one record per stream,
nonzero warmup, continuous packet boundaries, true reset/gap behavior, and
partial edges.

## Independent typed reference

The result file is 2,911 bytes with SHA-256
`4249f7b5cc70657cc12e79bc65cba4fd8e99ba3f3dacce155f619bed0d8dca8f`.
Its deterministic summary is
`f1b6f201179b7020f5e0fae46645beb01a1185d5d9484715de574e967db6c216`,
and `all_registered_public_invariants_pass` is true.

The Python side independently parses the exact StationXML epoch, input/output
units, sensitivity value, and sensitivity frequency. It then divides the
admitted integer samples by sensitivity, designs the frozen SciPy SOS, applies
zero-state causal streaming along the production reset lineage, and compares
against the Rust artifact only after its own reference values are complete.

```text
CI.AAA.--.HNZ  M/S**2  14 frames  138 comparison samples  6 initial/reset
CI.BBB.00.HHZ M/S     14 frames  138 comparison samples  6 initial/reset

maximum scalar absolute error:       0
maximum filtered absolute error:     3.552713678800501e-15
maximum coefficient absolute error:  2.220446049250313e-16
identity metric:                     pass
registered perturbation metric:      fail
```

Production coefficients, scalar values, filtered values, residuals, plots, and
prior private outcomes do not seed the independent calculation.

## Failure and mutation coverage

Thirty focused native-passband tests pass. The evaluator fails closed for
changes to the manifest hash, extra unbound or bound-but-unsupported files, raw
miniSEED bytes, admitted samples, record ownership, timestamps, profile and
secondary-decoder identities, owner sample indices, production representation,
filter coefficients, scalar or filtered values, reset lineage, StationXML
epoch/unit/sensitivity, decoder warnings, and metric perturbation behavior.
The CLI writes atomically to a new result and refuses replacement.

Existing production invariance tests continue to cover canonical station/input
ordering and equivalent packetization without using the public fixture as a
new DSP framework.

## Validation

One uninterrupted exact-tree `cargo xtask ci` run passed:

```text
1,760 Rust tests; 0 skipped
281 selected locked Python tests; 1 external-XSD test deselected
23 EarthScope libmseed differential cases
43,785 deterministic fuzz-smoke executions over 199 corpus files
format, Clippy, doctests, all-feature rustdoc, dependency policy,
Ruff, strict mypy over 35 source files, workflow, spelling, and repository gates
platform: x86_64-pc-windows-msvc, Rust 1.97.0
```

GitHub Actions run `33426226401` created 24 jobs. Account payment/spending-limit
enforcement refused all 24 before any workflow step; every job has an empty
step list. The run supplies no hosted, sanitizer, coverage, cross-platform, or
independent execution evidence and does not contradict the exact local result.

## Gate and next action

ADR-0077's public composed-fixture prerequisite is complete. DSP Gate A and C1
remain failed exactly as recorded by terminal EXP-0013; no detector or picker
may be tuned or selected from this synthetic result.

The next bounded action is to preregister one materially distinct C1 successor
against the exact merged public commit/tree, manifest hash, two decoder
profiles, and reference identity. That registration must freeze natural
corpus/stream roles, units, state and band rules, topology/sample floor,
metrics/tolerances, physical-review classes, process counts, evidence caps, and
nonreuse rules before any private access. An additive execution binding must
then merge before execution. Unknown or unqualified private profiles must stop
before amplitudes.

No natural-waveform suitability, response removal, broadband physical
accuracy, universal decoder equivalence, detector selection, protected
comparison, latency, warning-time, warning capability, operational
qualification, or official-system equivalence claim follows.
