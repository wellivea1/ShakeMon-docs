# ADR-0044 — Implementing one detector is not selecting the baseline

- Status: accepted
- Date: 2026-08-20
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 4, DSP Gate A, DSP Gate B, SC-SP-01,
  planning 03 section 5 lane C, planning 08 sections 3.1, 3.2, 5.1
- Supersedes: none

## Context

The completion matrix's SC-SP-01 is "Transparent classical causal detector",
and its destination note permits part of it now:

> Iteration 4. Record contracts, bounded state, and synthetic invariants may be
> implemented in parallel; real-data tuning requires DSP Gate A and the primary
> development corpus.

Build-plan lane C item 1 says the same thing from the other side: implement the
record contracts and a transparent causal baseline against synthetic and
development-only fixtures, and item 3 forbids tuning on real development data
until Gate A passes.

But planning document 08 section 5.1 does not say "implement a detector". It
says:

> Choose one causal candidate detector through a narrow development-only
> comparison among interpretable methods such as recursive STA/LTA, a
> FilterPicker-style multi-band change detector, or Baer-Kradolfer.

That is a selection, and a selection needs the comparison, and the comparison
needs the primary development corpus and Gate A. Neither exists.

So there is a gap between what may be built now and what may be concluded now,
and it is exactly the kind of gap that closes itself quietly: code that exists
becomes code that is used, and a method that was implemented first becomes the
method, without anyone deciding it.

## Decision — the implementation is a candidate, and says so on every record

`eew-detect` implements recursive STA/LTA with bounded state and the six
properties section 5.1 requires. It is **not** the selected baseline, and three
things enforce that rather than a comment asking the reader to remember.

**The thresholds carry their own basis.** `ThresholdBasis` has four values —
`Unselected`, `Synthetic`, `Development`, `ProtectedFrozen` — and the shipped
configuration is `Unselected`. The values in it are conventional numbers from
the literature, not values this project measured. The basis travels onto every
candidate through the threshold version, so no result computed with them can be
reported as tuned even by accident.

**No test measures detection performance.** The synthetic invariants establish
that the state machine behaves as specified. They establish nothing about
sensitivity or false-alarm rate, and cannot: those are properties of real noise.
A test that measured this detector against recorded ground motion would be
tuning whether or not anything was adjusted afterwards, which lane C item 3
forbids.

**Selecting a baseline requires a second implementation.** A comparison among
interpretable methods needs at least two of them. One implementation cannot be
the outcome of a comparison that has not been run, and this ADR is the record
that it was not.

### What may happen next without another decision

- A second and third interpretable method, implemented the same way.
- Onset refinement, and the S-picking path section 5.1 describes.
- Wiring the detector to the existing detector-input frame.

### What may not

- Changing any threshold on the basis of real data, before Gate A.
- Reporting a detection count, a pick, or a rate from this detector as a result.
- Recording `ThresholdBasis::Development` or `ProtectedFrozen` before the gate
  and the registration that each of those words refers to.

## Consequences

- `crates/eew-detect` exists, depending only on `eew-domain`. It does not depend
  on `eew-core`: the detector consumes a representation, and coupling it to the
  pipeline that produces one would make the detector harder to test against
  synthetic signals than against real ones, which is the wrong way round.
- `DetectionCandidate` carries every field document 08 section 3.1 lists, and
  refuses to validate if it claims an event or a warning capability.
- `PhasePick` carries an `Indeterminate` phase family that is a complete answer
  rather than a failure, because document 08 section 3.2 requires the contract
  to allow one: "Forced P/S labels turn uncertainty into false certainty."
- An S pick asserting only a horizontal peak is refused by the record itself,
  because section 5.1 says a horizontal-energy peak alone is insufficient and a
  rule enforced only in the producer is a rule that survives until someone
  writes a second producer.
- The detector produces candidates and nothing else. Association, location,
  magnitude, and any decision to tell a person anything remain later iterations
  behind their own gates.
