# Engineering report — EXP-0018 qualified-count product reachability

## Identity

- Date: 2026-09-01
- Plan item: S4i1, first public implementation slice
- Gate class: E — engineering invariants
- Verdict: pass for the bounded product-reachability slice; S4i1 remains
  partial
- Evidence class: registered project-authored synthetic/fault-injection tests
  for the exact product path, plus component tests and code inspection
- EXP-0018 registration SHA-256:
  `ba15e7a1306cdc84acd135bdfa719c0b33eb527b2c0d1ad2086f75eb0f3df664`
- ADR-0080 SHA-256:
  `b2b9c60d9b2b553369bc54ea38c7f6f9aea057727e4cffe42aeb2d5a8f91b754`
- Public candidate commit:
  `3d95b909688fcf815b2b81e990640796e6f0837a`, tree
  `d2efac7525c7e68965c280f1558c96804c7b73ac`
- Public merge: PR #171, commit
  `51c3aa878aa29942c2a49e878f09b29d4565876b`, the same tree
  `d2efac7525c7e68965c280f1558c96804c7b73ac`

## Implemented boundary

The public merge supplies the first product-reachable half of EXP-0018:

1. strict miniSEED admission now retains the exact EXP-0015 normalized-header
   profile identity through a typed accessor while preserving the released
   serialized admitted-record shape;
2. a distinct `eew-core/exp0018-qualified-count-detector-input/1` frame consumes
   exact retained integer source slices for one vertical native-100 Hz stream;
3. the frame applies only the frozen causal 0.5 Hz high-pass then 20 Hz low-pass
   recurrence, with zero lookahead and 150 same-lineage warmup samples;
4. all six EXP-0016 profile identities and their exact observed secondary
   domain are enforced before output becomes available;
5. every available and unavailable frame retains exact raw-record/source-slice
   ownership and observed profile identity, while available frames also retain
   metadata, unit, sensitivity, response, session, filter, reset, validity,
   health, and timing lineage; and
6. a narrow `eew-station/exp0018-qualified-count-frame-to-candidate/1` adapter
   drives only the existing recursive STA/LTA implementation with
   `ThresholdBasis::Unselected` and emits experimental threshold-crossing
   candidates without phase-pick, event, physical-amplitude, ground-motion, or
   warning claims.

The implementation factors the existing exact causal recurrence and timing
arithmetic for reuse. It does not add a decoder, capture path, generic DSP
framework, broker, sidecar, or Python runtime dependency.

## Safety and failure invariants

- The numerical input is the exact admitted integer cast to `float64` digital
  counts. Sensitivity division, response inversion, unit conversion,
  resampling, interpolation, orientation, mean removal, tapering, timestamp
  relabeling, fitted shift, and future-sample access are absent.
- Profile, epoch, snapshot, response, rate, transport session, encoding, unit,
  sensitivity, gap, overlap, duplicate, unavailable-input, and explicit-reset
  boundaries are visible and restart zero filter/detector state.
- A raw slice gets its own frame, preventing a metadata or gain transition from
  being hidden inside a wider component window.
- Unsupported or ambiguous inputs fail closed while retaining exact ownership
  and profile provenance.
- Per-frame and per-window operations roll back state and counters on error;
  stream and sample capacities are caller-bounded.
- Health exclusion clears station detector state. The adapter rejects every
  detector identity except the existing recursive STA/LTA version and rejects
  every threshold basis except `Unselected`.

## Evidence

Focused tests use the public EXP-0016-qualified miniSEED records and registered
fault injection. They pass the following exact relationships:

- seven public records reproduce all six frozen normalized profile identities
  through both header-only inspection and full admission;
- count values ignore sensitivity numerically while gain/unit changes remain
  explicit state-breaking provenance;
- the shared causal recurrence, 150-sample warmup, zero lookahead, gap/profile/
  explicit reset behavior, fail-closed unqualified profile handling, capacity
  rejection, and whole-window rollback pass;
- public qualified bytes travel through capture-backed normalization,
  component assembly, health, count filtering, and the actual recursive
  STA/LTA adapter to valid candidates; and
- actual onset indices are identical under nonzero scale and sign changes,
  while a synthetic threshold basis and a post-consumption clock failure both
  fail without retained state or counters.

The exact merge tree passed `cargo xtask ci` locally on Windows x86-64 with
Rust 1.97.0:

```text
1,772 Rust tests passed
301 selected locked Python tests passed; 1 registered test deselected
23 immutable-v1 and 30 current-v2 libmseed differential cases passed
format, strict Clippy, docs, dependency policy, typing, workflow, and repository gates passed
```

`cargo xtask completion-status` then returned the expected continuation
checkpoint: 21 implemented, 25 partial, 50 not implemented, zero externally
blocked, one superseded, and operational qualification false.

GitHub Actions run `33493085641` did not execute usable repository evidence.
Its check annotation states that jobs were not started because recent account
payments failed or the spending limit must be increased. PR #171 was therefore
merged on the complete local gate, not on the hosted failure state.

## Limits and remaining work

This result does not evaluate the independent SciPy comparison, natural private
waveforms, either required stream, registered numerical metrics, reset/recovery
slices, artifact caps, diagnostic selection, or blinded human review. DSP Gate
A and C1 remain unevaluated. Detector selection, protected access, latency,
event/source, ground-motion, impact, decision, warning, and operational claims
remain unauthorized.

No provider endpoint, private path, private payload, protected holdout, or
predecessor amplitude artifact was opened. No execution binding exists and
private access remains prohibited.

## Next bounded action

Implement and merge the remaining public EXP-0018 cross-language fixture,
value-free plan, production exporter, independent evaluator, deterministic
diagnostic/review path, and worst-case artifact-cap tests. Run the complete
local gate on the final public tree. Only then create and merge one separate
exact internal execution binding before any fresh private sequence.
