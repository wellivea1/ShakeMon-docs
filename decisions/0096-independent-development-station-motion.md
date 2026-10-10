# ADR-0096 — Independent development station PGA/PGV

Date: 2026-10-09. Accepted development implementation; delivery checks are recorded in STATUS.

## Decision and scope

M1/D2 consumes the same exact admitted compensated /5 physical frames as the
historical station path. Rust computes independent finite-window PGA and PGV;
no candidate, pick, association or source is required. Historical session /6
opts in with `station_motion_development`; released defaults and /1 observation
readers remain. This is development integration, with no stronger amplitude,
scientific, strong-motion, warning or operational qualification.

Report absolute Z/N/E peaks and peaks of simultaneous horizontal/three-component
norms over the valid suffix. Separate component maxima are not simultaneous
vectors. Preserve source/provider/group identity, actual units, all contributing
metadata/response/value identities, health/amplitude recommendation, validity,
UTC/monotonic provenance and original sample phase. Observed zero is distinct
from unavailable; unknown uncertainty is null, never fabricated sigma zero.
The actual /2 client consumer retains /1, rejects invalid /2 and shows limitations.
Station observations are points, not interpolated intensity or nowcast fields.

## Conversion and alternatives

Use fixed binary64 odd antisymmetric FIR kernels at 50 Hz, in declared 0.5–20 Hz
scope. Native acceleration supplies PGA; native velocity supplies PGV. The
33-tap differentiator supplies converted PGA with 16 samples/0.32 s signal delay;
the 513-tap zero-DC integrator supplies converted PGV with 256 samples/5.12 s
delay. Require all 33/513 valid samples before converted publication. Finite
history prevents an unknown integration constant or assumed zero prehistory from
being reported as observations. Actual coefficient bits and scope bind producer
configuration and measurement provenance.

Simple backward differences/trapezoidal conversion have material high-frequency
distortion in this band. Leaky accumulated integration would add initial-condition
and drift/decay semantics. Passband-only integration fits produced excessive
out-of-band gain; the selected full-spectrum smooth continuation is bounded.
The finite FIR has a substantial delay and warmup tradeoff; do not claim fast
warning behavior. Revisit the operator when a consuming latency/accuracy profile
and corresponding evidence justify it. No other response/rate/unit scope is admitted.

## State, clocks and publication

Bound per-group history and group/product counts. Retain declared processing
window order separately from source UTC. A later window may overlap by a source
timestamp phase/quantum change: preserve that UTC and reset conversion history.
Basis/phase changes, gaps, overlaps, invalid prefixes, unavailable input and
excluded amplitude clear only the affected group. Repeated/backward declared
windows fail without adopting state. Exhausted preparation refuses the whole
session before backend adoption.

Publish stable group identities with ordered revisions, renewable leases and
explicit expiry operations through the existing historical store/journal. A
timestamp alone does not expire an owned product. Expiry creates a new revision,
retaining the original measurement window and reason. Forward/repeated/backward
replay and the framed client must preserve the same scientific prefix.

Keep computation-grid window/age, core delay, conversion delay and instrument
residual separate. Source-clock accuracy and calibrated uncertainty are unknown.
Historical publication uses modeled complete-record/frame-ready availability,
with zero modeled motion handoff/compute; it measures no host or warning latency.

## Evidence and limits

[Kernel/convolution references](https://github.com/wellivea1/seismic-code/blob/bf7b7addb5129c4e9d536e169ef2e25c5deacf67/crates/eew-core/tests/fixtures/station-motion-conversion-reference.json),
[Rust observer](https://github.com/wellivea1/seismic-code/blob/bf7b7addb5129c4e9d536e169ef2e25c5deacf67/crates/eew-core/src/station_motion.rs),
[actual frame checks](https://github.com/wellivea1/seismic-code/blob/bf7b7addb5129c4e9d536e169ef2e25c5deacf67/crates/eew-core/src/detector_input_product_tests.rs),
[backend consumer](https://github.com/wellivea1/seismic-code/blob/bf7b7addb5129c4e9d536e169ef2e25c5deacf67/crates/eew-backend/src/station_motion.rs) and
[consumer/replay checks](https://github.com/wellivea1/seismic-code/blob/bf7b7addb5129c4e9d536e169ef2e25c5deacf67/crates/eew-backend/tests/detection_publication.rs)
own engineering evidence. The numerical criterion is less than 1% relative
amplitude error on the declared 4,097-point 0.5–20 Hz grid, bounded out-of-band
gain, correct delay/full history and independent convolution/window references.
This finite numerical check supplies no calibrated broadband or regional accuracy.
Reuse four pinned permitted natural contexts, masks and roles, with exact consumed
frames for offline SciPy comparison. Never retune picking or protected criteria.
[STATUS](../STATUS.md) owns delivery checks; frozen earlier gates remain unchanged.

Magnitude, spatial direct nowcast/fusion, intensity, live continuity/latency,
calibration and all applicable scientific/deployment criteria remain open. All
96 required completion criteria remain; warning/protective action stays disabled.
