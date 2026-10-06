# ADR-0090: Versioned complete-response sensitivity anchors and odd roots

- Status: accepted for explicit experimental development use
- Date: 2026-10-06
- Owners: Rust waveform/response boundary; planning/10, SC-WN-01
- Extends: ADR-0038; its released v3 admission and equalizer /1 remain supported
- Evidence: [versioned anchor result](../evidence/reports/2026-10-06-versioned-complete-response-anchor.md)

## Context and alternatives

The exact retained DJJ development epoch has a 0.03 Hz sensitivity anchor and
two origin zeros / five stable poles. The existing corrector first refuses the
anchor outside its 0.5–20 Hz target, then independently lacks this odd-root
family. The source model and raw samples remain available. The diagnostic is
recorded in the [physical export report](../evidence/reports/2026-10-06-physical-detector-input-development-export.md).

Changing the target band to include the anchor would change the detector input
objective. Dropping a real sensor pole, adding a physical dummy root, reflecting
roots or weakening residual limits would change the declared response. Those
alternatives are rejected. Keeping a typed refusal remains valid for released
v3, but does not implement the required broader physical boundary.

## Decision

Explicit CompleteAnchorV4 uses correction identity /4 and bounded full-response
equalizer /2. Existing constructors/defaults select LegacyV3 and preserve the
old admission, target, coefficients, summaries, unavailable states and formats.
Physical development configuration/runner/result /2 selects v4; /1 keeps v3.
There is no production/default activation or scientific promotion through this
decision. Source, epoch, unit, metadata, response and coefficient lineage stay exact.

The sensitivity anchor is a calibration point for the complete declared response,
distinct from the target processing band. It must remain finite, positive and
strictly below native Nyquist. Evaluate the complete analog-plus-digital response
at that exact anchor and normalize by its finite nonzero magnitude. Match the
rational initializer to the target's actual magnitude there, including its
attenuation outside the band; do not force unit target gain. Every in-band fit
and validation still uses the direct declared response and the same target.
Degenerate or ill-conditioned normalization remains a typed refusal.

Add only the 2/5 family to the prior bounded 0/4, 2/4 and 4/6 families. Validate
the original root plane, finiteness and conjugacy before mapping. For odd roots,
complete the proper target/inverse root sets before pairing: cancel canonical
origin zeros only against target +1 zeros and degree-fill poles only against
target -1 zeros. Pair the single real sensor root with a remaining real target
root. No dummy root, approximate cancellation or new response is introduced.
Retain deterministic real SOS pairing and the existing five-section cap.

The narrow 2/2 branch retains its existing second-order target and digital-chain
checks. The bounded families retain the fourth-order high-pass/low-pass target,
seven-sample residual delay,
4,097/16,385-point grids, tap/ridge registry, gain/L1, amplitude, phase, resolution,
30-second startup, transient, state, capacity and zero-lookahead limits remain.
Any failing candidate remains unavailable with no sensitivity-only fallback.
No waveform samples enter coefficient design. This is metadata-based exposed
development implementation, not protected selection or a relaxed gate.

## Required evidence and limits

Require legacy compatibility, authored odd-root/reference cases, malformed/unstable
root and invalid-anchor refusal, streaming/reset/rollback checks and independent
natural-record amplitude/phase and numerical comparisons on the exact consumed
path. Retain old negative attempts. This decision grants no physical/vector
Gate A, detector/picker accuracy, warning, public-use or operational qualification.
Promotion remains governed by planning/08 and /10. A consolidated result owns
observed checks and any remaining refusals; the decision is not itself a pass.
