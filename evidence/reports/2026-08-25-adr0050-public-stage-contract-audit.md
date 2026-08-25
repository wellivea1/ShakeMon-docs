# ADR-0050 public natural-signal contract audit

## Identity

- Date: 2026-08-25
- Related gate: DSP Gate A / C1 prerequisite only
- Evidence class: registered project-authored synthetic/fault-injection
- Public implementation: commit
  `8f0194e429e55ed39082d885724664c378e8513c`, merged by PR #103 at
  `9811db1add2b7fa120771a869b2308d7f7ec783b`, tree
  `40ef352e7fa52e1d375aa45be08d137a91e095c9`
- Machine fixture:
  `tests/fixtures/gate-a-contract-audit/v1/reference.json`, 178,659 bytes,
  SHA-256
  `4e6555f8d2b819baeffbe7db1cab1d425b6b3465d94ebb9575c5ebc18a830a7c`
- Deterministic summary SHA-256:
  `a8ae3bd3b6bd45189f29c4765bbc3ef981db34d506a2cd9f48edba45cebcf261`

## Boundary

The audit used public source and project-authored fixtures only. It did not
open a provider payload, private EXP-0010 value, sealed Stage-2 artifact,
private plot, path, protected slice, detector output, or network connection.
The completed EXP-0010 failure and every frozen threshold remain unchanged.

The fixture covers all registered bounded-full `0/4`, `2/4`, and `4/6` root
families; impulse/step/multitone, passband, low/high transition, and
deterministic broadband signals; the response initializer and residual FIR;
causal resampling; transport-boundary state preservation; gap/overlap reset;
warm-up and resampling validity edges; and oblique StationXML orientation.
The actual Rust path consumes the independently generated fixture.

## Result

Every passband control passes with normalized RMSE below `0.00038`. For a
project-authored 0.3 Hz plus 4 Hz signal, the registered finalized reference
fails in every family:

| Family | Registered NRMSE | Pearson | Peak ratio | No-extra-prefilter NRMSE |
|---|---:|---:|---:|---:|
| 0/4 | 0.134925 | 0.991146 | 1.129514 | 0.000298 |
| 2/4 | 0.134913 | 0.991148 | 1.129534 | 0.000342 |
| 4/6 | 0.134913 | 0.991148 | 1.129534 | 0.000342 |

The no-extra-prefilter controls pass every frozen waveform limit. Isolating
time-domain zero-mean/tapering without the spectral taper also passes. The
specific value-independent divergence is therefore the permanent
0.25/0.4/22/25 Hz cosine taper applied by the finalized reference during
response removal: it removes transition-band energy that the declared causal
0.5–20 Hz Butterworth target attenuates but retains.

Chunked and one-shot SciPy state agree within `3.56e-14` before resampling and
`2.36e-14` after resampling. Oblique-orientation reconstruction agrees within
`7.11e-15`. Rust binds the independent cascade, FIR, correction/resampling
vectors, preserved and reset state, validity edges, and orientation within the
frozen cross-runtime tolerances.

## Interpretation

This is a contract contradiction, not proof that production is physically
authoritative and not proof that the public signal explains any private
EXP-0010 value. The registered reference intentionally contains an extra
frequency-domain preprocessing stage that is absent from the production target.
It is therefore not a clean independent oracle for the declared detector-input
representation.

Simply deleting `pre_filt` from `Trace.remove_response` is not selected. That
would expose an unconstrained intermediate inverse response outside the target
band and would retain additional time preprocessing. A defensible successor is
an independently evaluated, finalized combined transfer: compose the ObsPy
evalresp inverse atomically with the separately specified fourth-order
0.5–20 Hz target and production-declared, never-fitted residual delay. Set DC
to zero, use no water level, spectral taper, zero-mean, or time taper, require a
finite combined transfer, then apply the independently designed causal
anti-alias FIR and unchanged orientation. This avoids both the extra target and
an unbounded intermediate inverse while remaining algorithmically independent
of production coefficients.

## Gates

The complete local gate passes: 1,401 Rust tests, 210 locked Python tests,
28,107 deterministic fuzz-smoke cases, strict Rust/Python lint and typing,
doctests, all-feature rustdoc, dependency policy, EarthScope libmseed
differential verification, bundled-context verification, spelling, workflow,
and TOML checks. GitHub run `32901249328` created 12 failed jobs with zero
executed steps and supplies no hosted evidence.

The ADR-0050 public-audit prerequisite passes. EXP-0010, DSP Gate A, and C1
remain failed. No detector selection, tuning, protected comparison, latency,
warning, or operational claim follows. A successor requires an accepted ADR,
pre-implementation experiment registration, public implementation and fixture
merge, and a separately merged exact execution binding before any private
access.
