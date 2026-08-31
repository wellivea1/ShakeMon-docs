# ADR-0075 — Use a native-rate sensitivity-scaled vertical representation for first detector development

- Status: accepted
- Date: 2026-08-31
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, Lane S1/S2, DSP Gate A, C1,
  ADR-0035–0053, EXP-0005, EXP-0008–0011, R3, R15, R19, SC-RA-07,
  SC-RA-08, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Supersedes: none; the terminal EXP-0005 and EXP-0008–0011 results remain
  immutable negative evidence

## Context

The first detector/picker cannot be tuned on natural data until every signal
representation it consumes passes DSP Gate A. Five completed lineages attempted
to qualify the existing three-component physical-processing path:

- EXP-0005 could not authorize its paired Stage 2 because PASC retained only
  14,300 candidate-valid samples against the frozen 30,000-sample floor;
- EXP-0008 passed its response grids but obtained no exact natural timestamp
  joins under its frozen coalesced-trace convention;
- EXP-0009 made timestamp precision explicit, but every one of 346,800 targets
  lay -93,000 ns outside the registered 2,001 ns allowance;
- EXP-0010 fixed raw-record/source-sample identity and mapped all 346,800
  targets, but every natural channel, canonical axis, and station-vector slice
  missed the frozen normalized-RMSE and Pearson limits; and
- EXP-0011 replaced the finalized full-response oracle with a bounded combined
  target, yet all fourteen natural slices failed by nearly the same margins.

The last result is a counterexample to the claim that the isolated finalized-
reference target mismatch explained the natural discrepancy. Another transfer,
timestamp, threshold, taper, or orientation interpretation of that lineage
would be post-outcome churn and is prohibited.

Document 10 does not require the first detector to consume the eventual
ground-motion-grade representation. Gate A covers the representation actually
consumed. A transparent, scale-invariant single-station onset detector can
begin with one vertical channel and does not require a full response inverse,
three-component orientation, or resampling. The production repository already
contains a bounded causal passband analyzer over scalar-sensitivity-normalized
samples, with explicit `response_removed = false` provenance.

Public PR #147 added an independently generated NumPy/SciPy end-to-end fixture
through the actual production seams. It covers integer miniSEED admission,
StationXML sensitivity normalization, component assembly, waveform health,
two contiguous native-rate windows, causal filter state, warmup validity, and
post-gap zero-state reset. That fixture deliberately makes no natural-signal,
detector, latency, warning, or physical-response claim.

## Decision drivers

- Scientific effect: qualify only the smallest honest representation needed by
  a transparent first detector while keeping full physical processing open for
  later ground-motion and multi-component work.
- Critical-path latency: retain native 100 Hz timing, zero lookahead, and a
  fixed 150-sample causal warmup; introduce no resampling or finalized oracle.
- Reliability/failure containment: use explicit gaps, resets, warmup,
  unsupported metadata states, finite checks, and bounded per-stream state.
- Determinism/replay: preserve exact raw record and source-sample identity and
  require packetization, station-order, prefix, reset, and replay invariance.
- Licensing/data/patent/FTO: reuse only the already authorized immutable SCEDC
  development objects; publish no provider payload or reconstructive derivative.
- Security/privacy: keep private inputs, paths, values, plots, and outputs
  outside Git under no-clobber and artifact-cap controls.
- Operational cost and staffing: avoid building a second broad DSP framework;
  extend the existing production path and locked Python reference narrowly.
- Migration/compatibility: do not alter or claim qualification for the existing
  response-removal, resampling, orientation, ground-motion, or released formats.

## Options considered

### Option A — Continue the full three-component physical lineage

Retain response removal, 100-to-50 Hz resampling, and metadata-derived
orientation and search for another reference interpretation. This preserves a
single representation for all future products, but EXP-0010 and EXP-0011
already falsified two registered natural-reference hypotheses after exact
mapping. No new value-independent defect currently justifies another attempt.

### Option B — Use native raw counts only

Filter one vertical count stream and let a scale-invariant detector normalize
internally. This is simple, but discards an available StationXML sensitivity
and unit lineage at the detector boundary. It also leaves metadata-epoch and
gain changes less explicit in the consumed representation.

### Option C — Use native-rate scalar-sensitivity vertical passband data

Divide exact integer counts by the StationXML instrument-sensitivity scalar,
retain that sensitivity and its anchor frequency in provenance, then apply the
existing causal 0.5–20 Hz passband at 100 Hz. Mark the result explicitly as
scalar-sensitivity normalized and not response removed. Consume only vertical
streams for the first transparent detector.

### Option D — Wait for ground-motion-grade processing

Defer all detector work until full response, component, and ground-motion
processing qualifies. This avoids two representations, but makes unrelated
future physical-amplitude requirements block a scale-invariant onset detector
that does not consume them.

## Decision

Select Option C and register it as EXP-0012.

The exact initial development population is limited to the existing immutable
EXP-0008/0011 development receipt and these two streams across the five already
registered days 2017-010, 2017-011, 2017-041, 2017-046, and 2017-073:

```text
CI.GSC.--.HNZ  strong-motion vertical, native 100 Hz
CI.PASC.00.HHZ broadband vertical, native 100 Hz
```

For each exact metadata epoch and uninterrupted segment, the consumed
representation is:

```text
exact admitted integer source sample
→ divide by exact StationXML instrument-sensitivity value
→ second-order 0.5 Hz causal Butterworth high-pass
→ second-order 20 Hz causal Butterworth low-pass
→ native 100 Hz vertical detector input
```

The high-pass and low-pass sections use direct-form-II-transposed zero state at
first observation and after every visible continuity reset. A sample becomes
valid only after 150 samples in the same uninterrupted state lineage. There is
zero lookahead. No mean removal, time/frequency taper, instrument-response
inverse, water level, resampling, interpolation, orientation, fitted shift,
timestamp relabeling, component fallback, or hidden delay is permitted.

The scalar output carries the StationXML nominal `M/S` unit and sensitivity
anchor, but `response_removed` remains false. It is not broadband physical
velocity, calibrated ground motion, or a substitute for full response
processing. A scale-invariant detector may consume it only after EXP-0012
passes. Any detector requiring absolute amplitude, multiple components,
another sample rate, another response state, or another stream class requires
its own Gate-A coverage.

Both registered streams must pass EXP-0012. A result from only one station,
instrument family, or vertical stream is insufficient for this registration
and cannot be generalized to other HNZ/HHZ streams.

## Consequences

### Positive

- The new strategy removes the three transforms implicated but not localized
  by the terminal natural comparisons instead of reinterpreting them.
- Every output sample retains an exact native source-sample identity and time;
  no resampling or orientation join is required.
- The representation is causal, bounded, product-reachable, and already has a
  public independently generated contract fixture.
- Full physical and three-component processing remains separately testable and
  cannot silently inherit a detector-only Gate-A verdict.

### Negative

- Instrument sensitivity alone does not correct broadband amplitude or phase.
- A vertical-only first detector does not qualify S picking, polarization,
  horizontal energy, magnitude, ground motion, or intensity.
- Later products may require a stronger representation and a separate Gate-A
  review, so the system must preserve explicit representation provenance.
- The existing development corpus contains only one station in each registered
  instrument family; EXP-0012 is a narrow development gate, not a regional
  performance or transfer claim.

### Unknown/residual risk

- Natural records may expose metadata, continuity, numeric, or review classes
  absent from the public fixture.
- Scalar-sensitivity changes may be immaterial to a ratio detector but still
  reveal epoch or unit defects at the product boundary.
- A later detector may need additional bands, component evidence, or longer
  observation context and would require a newly frozen consumed representation.
- Passing cross-language equivalence does not establish arrival detectability,
  false-pick behavior, latency utility, or calibration.

## Validation and rollback

- Registered benchmark/gate: EXP-0012 native sensitivity-passband Gate-A
  reference, evidence class 4 for the natural comparison and class 5/6 for
  public synthetic/component evidence.
- Success criterion: the exact public contract remains passing; all exact raw
  samples and metadata epochs map once; independent SciPy coefficients,
  scalar-normalized values, causal outputs, state/reset topology, time grid,
  warmup, and both natural streams meet the frozen EXP-0012 tolerances; every
  required real-record review class is available and acceptable; no known
  development-pick-invalidating defect remains unbounded.
- Failure/rollback trigger: any sufficient numerical miss is `fail`; missing
  identity, energy, exposure, or review evidence is `insufficient_evidence`;
  use of a forbidden transform, changed threshold, selected exclusion, old
  derived artifact, or unregistered private access kills the attempt. Retain
  the production component as engineering-only and keep detector tuning closed.
- Compatibility plan: no released format or current full-response reader is
  changed. Future detector products must serialize the exact representation,
  metadata epoch, sensitivity, filter, reset, validity, and source lineage.

## Provenance

- Public implementation: source commit
  `c5e8e12d471db11502c5e8c480abab2d3c63a1be`, PR #147, merged main
  `dbfba1c0b32ec2ba2e6a8161f5aae5378b2a0ec6`, tree
  `d64ab9ef48fc16d9f77065313fd3c6406a1f29ff`.
- Public fixture:
  `tests/fixtures/scipy-causal-passband/v1/end_to_end_reference.json`,
  SHA-256 `81fa86db65c7681192ccd8b1ea5e06a322e46ed58e43bb0e6f2af940cadd2927`.
- Generator SHA-256:
  `7e0dd8e4933e48586f2cac06eb47cd1a83d1c619bc65e9a05e0705ff2139444b`.
- Locked public reference runtime: Python 3.14.7, NumPy 2.5.2, SciPy 1.18.0.
- Natural-data provenance: unchanged EXP-0008 receipt SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`,
  SCEDC DOI `10.7909/C3WD3xH1`, CI network DOI `10.7914/SN/CI`, and
  `scedc-aws-direct-grant/2026-08-16`.
- License expression: public project code remains `GPL-3.0-only`; provider data
  and external packages retain their own terms.
- Patent/FTO: scalar normalization and causal Butterworth filtering are
  standard research methods; no professional FTO conclusion is claimed.
