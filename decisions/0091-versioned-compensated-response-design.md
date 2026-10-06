# ADR-0091: Versioned compensated response-design accumulation

- Status: accepted for explicit experimental development use
- Date: 2026-10-06
- Owners: Rust waveform/response boundary; planning/10, SC-WN-01
- Extends: ADR-0038 and ADR-0090; prior arithmetic remains supported
- Evidence: [arithmetic and natural reference result](../evidence/reports/2026-10-06-compensated-response-design-and-natural-reference.md)

## Context and alternatives

The retained GSC development response selected 33 taps and ridge 2^-24. Its
regularized normal system has condition number about 4.67e7. The released
sequential accumulation produced coefficients differing from an independent
normal-system reference by 2.23e-8, above the already declared 1e-8 criterion.
Augmented QR and SVD agree closely and differ from the released result by about
2.88e-8. Independently rebuilt roots and the declared SOS inputs produce the
same diagnosis; the rational-response difference is below 3.7e-13.

Keep old arithmetic selectable for compatibility. Matching the reference to
sequential rounding or widening the frozen criterion would conceal this
numerical boundary. Replacing the production solver with QR is a larger change
than necessary: compensated accumulation with the existing Cholesky solver
passes the unchanged criterion on the retained six metadata designs.

## Decision

Add explicit CompensatedAnchorV5, correction identity /5 and bounded equalizer
/3. Physical development configuration/runner/result /5 selects it and retains
the compact layout and admitted-continuity readiness profile from /4. Existing
constructors and generations /1–/4 preserve their earlier numerical paths.

For each entry of the 65-by-65 Gram matrix and 65-entry right-hand side, retain
a separate f64 rounding residual using Neumaier accumulation. Add the residual
to the sum before division by twice the 4,097 design-grid size. Keep the same
per-frequency expressions, full matrix, candidate order, ridge scaling,
Cholesky factorization/substitution and relative-pivot refusal. The extra state
is bounded to 4,290 f64 residuals during metadata-only design. No waveform,
network or runtime clock enters design.

Retain complete-anchor admission and the supported 0/4, 2/4, 4/6 and 2/5 root
families, rational initializer, target, seven-sample delay, grids, tap/ridge
registry, transfer/transient/pivot limits, warmup and capacity bounds. The narrow
2/2 branch keeps its previous target and arithmetic. A failed candidate remains
typed unavailable. No default activation or scientific promotion follows.

## Evidence and limits

Require independent augmented QR/SVD coefficients, streaming/reset checks,
natural corrected/resampled/oriented arrays, and old-generation compatibility.
The retained GSC/PASC check passes the existing coefficient and array criteria;
the old /4 artifact is byte-identical. The retained odd-root DJJ arrays also pass
with independently recomputed original guards/floor and unchanged masks.
This supports this numerical boundary,
not universal solver accuracy or full physical/vector Gate A. Required broader
natural slices, independent review, qualified live clocks, detector/picker
evaluation and operational gates remain open. Preserve all previous failures.
