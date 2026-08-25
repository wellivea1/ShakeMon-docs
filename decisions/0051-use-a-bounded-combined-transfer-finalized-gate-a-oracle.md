# ADR-0051 — Use a bounded combined-transfer finalized Gate-A oracle

- Status: accepted
- Date: 2026-08-25
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, DSP Gate A, C1, R3, R15, R19,
  ADR-0035–0041, ADR-0047–0050, EXP-0008, EXP-0009, EXP-0010,
  SC-RA-07, SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: no production decision and no completed experiment; selects a
  distinct successor reference after EXP-0010

## Context

EXP-0010 is a terminal registered numerical failure. It resolves sample
identity and state topology, maps all 346,800 targets, passes all six response
grids, retains best lag zero, and still fails the frozen natural waveform limits
on all fourteen channel/axis/station slices. ADR-0050 therefore prohibited
another same-lineage retry and required a public-only stage audit before any new
private strategy.

Public PR #103 completes that audit at merged commit
`9811db1add2b7fa120771a869b2308d7f7ec783b`, tree
`40ef352e7fa52e1d375aa45be08d137a91e095c9`. The project-authored fixture covers
every registered bounded-full root family and binds response correction,
causal state/reset, validity, resampling, and orientation to Rust. Passband
controls agree. A low-transition signal fails the frozen natural limits in all
three families only when the finalized reference applies its permanent
0.25/0.4/22/25 Hz spectral taper. Removing that extra taper makes every family
pass with normalized RMSE below `0.00035`. Isolating time-domain zero-mean and
tapering alone also passes.

This is a value-independent contract contradiction. Production's declared
target is a fourth-order 0.5–20 Hz Butterworth response plus fixed delay; it
attenuates but retains energy between 0.25 and 0.4 Hz. The completed reference
adds another frequency-domain target that removes that energy. The audit does
not prove production physically authoritative, does not prove the existing
reference physically authoritative, and does not causally explain any private
EXP-0010 value.

A decision is required because simply deleting the prefilter would still form
an unconstrained inverse instrument response before applying the bounded target.
That intermediate can strongly amplify out-of-band content and is unnecessary
for evaluating the declared detector-input representation.

## Decision drivers

- Scientific effect: compare production with the independently specified
  detector-input target, without adding a second target or declaring either
  implementation physical truth.
- Critical-path latency: production remains unchanged and zero-lookahead; the
  new oracle is finalized offline evidence only.
- Reliability/failure containment: avoid a separately materialized unbounded
  inverse, require finite exact transfer bins, and retain typed failure.
- Determinism/replay: freeze FFT size, evalresp version, target design, DC and
  Nyquist handling, delay, decimation, state, edges, and hashes before access.
- Licensing/data/patent/FTO: use the same locked ObsPy/SciPy/NumPy stack and
  existing provider objects; no model, coefficient source, or right changes.
- Security/privacy: implementation and public fixtures precede any private
  access; no prior sealed artifact or partial result is reusable.
- Operational cost and staffing: reuse the exact record/sample identity and
  unchanged production exporter while versioning only the offline reference.
- Migration/compatibility: preserve schema-7/8/9 and all completed experiment
  readers and artifacts; add a new evaluator identity and result schema.

## Options considered

### Option A — Retain C1 failed with no successor

This is scientifically honest and remains the rollback. It would leave the
known reference-contract contradiction unresolved and block all real-data
detector evaluation. Not selected while a bounded independent strategy exists.

### Option B — Retry or reinterpret EXP-0010 without its prefilter

Changing the completed lineage after seeing its outcome would violate its
registration. Rejected. EXP-0010 remains immutable and failed.

### Option C — New lineage using `Trace.remove_response(pre_filt=None)`

This removes the isolated extra target, but it still computes the full inverse
response before the high/low target and retains optional time preprocessing.
The resulting intermediate is poorly bounded outside the consumed band and is
not the smallest defensible contract. Rejected.

### Option D — New lineage using one independently composed bounded transfer

Evaluate the full ObsPy evalresp response on the exact FFT grid, independently
design the declared target with SciPy, and multiply raw spectra by target divided
by response in one operation. There is no water level, spectral taper,
zero-mean, or time taper. DC is explicitly zero. Nonzero response bins and the
combined transfer must be finite; Nyquist reality is checked and made exact.
After inverse FFT, apply the independently designed causal anti-alias FIR,
unchanged sample identity, and unchanged orientation. Selected.

## Decision

Register one new experiment using reference identity
`evalresp-composed-bounded-target/1`. It inherits the exact EXP-0010 corpus,
record/sample topology, production candidate, output units, natural limits,
edge rule, review classes, resource cap, and claim limits by their immutable
hashes. It changes only the independent finalized reference processing and the
new schema/command identities needed to represent that change.

For each uninterrupted exact record-aware 100 Hz segment of `n` samples:

1. choose `nfft = scipy.fft.next_fast_len(2*n)`;
2. obtain the complete ObsPy 1.5.0 evalresp response `R(f)` for the registered
   station output unit at every real-FFT frequency;
3. independently design fourth-order 0.5 Hz high-pass and fourth-order 20 Hz
   low-pass Butterworth SOS with SciPy 1.18.0 and evaluate their causal digital
   responses on the same grid;
4. form `T(f) = H_hp(f) H_lp(f) exp(-i 2 pi f d)`, where `d` is the exact
   production-declared residual delay and is never fitted;
5. set the combined correction `C(0) = 0`; for every other bin require a finite,
   nonzero `R(f)` and finite `C(f) = T(f) / R(f)` without clipping, flooring,
   water level, or taper;
6. multiply the zero-padded raw-count spectrum by `C(f)`, require the Nyquist
   imaginary residual to be within a frozen numerical tolerance, make that bin
   exactly real, inverse-transform, and retain the first `n` samples;
7. apply the independently generated causal 65-tap Hamming anti-alias FIR at
   20 Hz, select the unchanged 100-to-50 Hz semantic indices, and apply the
   unchanged StationXML orientation; and
8. compare only the unchanged candidate-valid, record/sample-mapped, guarded
   samples.

The public implementation gate must prove the combined transfer on impulse,
step, passband, transition, broadband, chunk/state, reset, validity, resampling,
and orientation fixtures for all three root families. It must preserve the old
prefilter counterexample as a negative control and demonstrate that no private
path or value is needed. The new evaluator must reject any inherited-contract,
source, lock, response, output-unit, delay, FFT, DC/Nyquist, finite-value,
topology, mapping, edge, threshold, or no-clobber mismatch.

No private access is authorized by this ADR. The experiment registration must
merge before implementation; the public implementation and complete local gate
must merge before a separate exact internal execution binding; only then may
one wholly fresh no-clobber offline attempt occur.

## Consequences

### Positive

- The oracle evaluates exactly the declared detector-input target rather than
  adding a permanent transition-band taper.
- The response inverse and target are composed before application, avoiding an
  unnecessary unbounded intermediate representation.
- Production coefficients and values are not used to build the reference;
  ObsPy evalresp and SciPy target design remain independently inspectable.
- All completed lineages, schemas, negative results, and production behavior
  remain immutable.

### Negative

- The finalized FFT oracle uses future segment context and is unsuitable for
  production; it is comparison evidence only.
- Exact FFT, DC, Nyquist, zero-padding, and edge conventions add implementation
  and review surface.
- A new fresh private artifact budget and physical review are still required.

### Unknown/residual risk

- The public prefilter counterexample may not explain the EXP-0010 natural
  failure; the successor can fail the same or different limits.
- A supported private response may expose a nonfinite or poorly conditioned
  combined transfer and close the attempt before a scientific result.
- Finalized-versus-causal boundary effects may remain outside the frozen guard.
- Required physical-review classes may remain unavailable even if numbers pass.
- Independent external review and additional-platform evidence remain absent.

## Validation and rollback

- Registered benchmark/gate: EXP-0011 public cross-language entry gate followed
  by one separately bound class-4 historical replay.
- Success criterion: public invariants pass; every private mapping and response
  grid passes; every unchanged natural limit and required review class passes.
- Failure/rollback trigger: any value-dependent design decision, nonfinite
  combined transfer, public invariant failure, private threshold miss,
  insufficient review, contract drift, or artifact-boundary violation closes
  EXP-0011 at its registered verdict and leaves C1 failed.
- Compatibility plan: preserve all prior registrations, schemas, commands,
  readers, artifacts, hashes, and the production exporter; the new evaluator
  and result schema are additive.

## Provenance

- ADR-0050 audit machine report SHA-256
  `55ef051494821d610507c30c8fd24d1a1bd947aa10bf94463f6168b29b6f637d`;
- ADR-0050 audit human report SHA-256
  `b78a53cba0e1d6578c7c811377fa49ce175f1598d8fcc82ea01a8b5f8c74d116`;
- public audit fixture SHA-256
  `4e6555f8d2b819baeffbe7db1cab1d425b6b3465d94ebb9575c5ebc18a830a7c`;
- public audit deterministic summary SHA-256
  `a8ae3bd3b6bd45189f29c4765bbc3ef981db34d506a2cd9f48edba45cebcf261`;
- ObsPy 1.5.0 `Trace.remove_response` and
  `Response.get_evalresp_response` source in the locked environment;
- SciPy 1.18.0 `butter`, `sosfreqz`, `firwin`, `lfilter`, and
  `fft.next_fast_len`;
- NumPy 2.5.2 real FFT transforms;
- ADR-0035–0041 and ADR-0047–0050; and
- unchanged EXP-0008 Stage-2 criteria SHA-256
  `3bf06360566b723ab6a5c6c57451b25338c02c68b4c7887cdac7ad7708908a59`.
