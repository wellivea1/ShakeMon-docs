# ADR-0098 — Causal development waveform local magnitude

Date: 2026-10-10. Accepted development implementation; delivery checks belong to STATUS.

## Decision and scope

Schema-6 sessions may select `station_motion_development.local_magnitude_development: true`.
Omission preserves released configuration bytes, hashes and behavior. Rust observes the
actual admitted /5 canonical 50 Hz physical vectors continuously, independently of
picks. Retain bounded per-instrument state, 201 samples of valid history and explicit
resets for gaps, basis changes, exclusions and unavailable inputs. Preparation fails
without adopting a prefix on window, sample, source-product or numerical work overflow.

Simulate Wood–Anderson trace displacement with gain 2080, period 0.8 s and damping
0.7. The velocity transfer is `G*s/(s²+2*h*w0*s+w0²)`; acceleration is
`G/(s²+2*h*w0*s+w0²)`. Freeze the first 201 samples of each 50 Hz bilinear impulse
response as exact binary64 coefficients. No hidden DC adjustment is applied. This is
an explicitly finite approximation on the already admitted 0.5–20 Hz band. Its
frequency-dependent phase is not replaced by a constant delay. The shared existing
physical admission boundary also continues to serve independent PGA/PGV.

Use the [Hutton and Boore (1987) relation](https://authors.library.caltech.edu/records/hx6kc-r2n98):
`ML = log10(A_mm) + 1.110*log10(r_km/100) + 0.00189*(r_km-100) + 3`.
Amplitude is each horizontal component's absolute simulated trace peak in millimetres;
distance is hypocentral kilometres, 10–700 km. The request box is 32–36.5 N,
121–114 W and 0–20 km depth, an engineering scope restriction rather than calibrated
coverage. There are no station corrections. Preserve the scale
`ML_hutton_boore1987_development`. This is not the final CISN relation, Mw or official
local magnitude. [Uhrhammer et al. (2011)](https://authors.library.caltech.edu/records/wxwrd-s4h21)
provides the adopted instrument constants; its final relation includes additional
terms absent here. No published residual sigma is borrowed as total uncertainty.

At an actual supported source revision, condition output samples on its predicted
P arrival through P+60 s. Remove only the known upstream constant group delay and
instrument residual delay from the output grid; retain the WA response's declared
phase limitation. Continuously observed filter history may precede P. Use only
already available matching waveform groups and the current uninterrupted history.
Known clipping, stale input, unknown timing alignment, missing/zero amplitudes,
unsupported source geometry, out-of-scope distances and ambiguous instrument groups
remain explicitly unavailable. Zero amplitude is not magnitude zero; positive
amplitude can legitimately produce zero or negative ML.

Take the mean of available north/east component ML values at each site, then the
median across at least two distinct sites. Overlapping windows are correlated
evidence. Neither repeated windows nor multiple instruments count as independent
stations. Source uncertainty, distribution, saturation behavior, credible lower
bounds and calibrated total uncertainty remain unknown.

## Consumers, revision and alternatives

The existing source owner consumes actual DetectionRun waveform inputs. Its /2
source revision carries `ProvisionalUncalibrated` or `Unavailable`. A separate
`eew.product.source-magnitude/1` product under the existing SourceRevision envelope
kind exposes the method, scope, per-site/component peaks, original typed motion
revisions, actual publisher payload and waveform-vector hashes, coefficient bits,
source revision and availability. Its lineage pins the actual source payload.
Released source/product readers remain available. The console validates and inspects
this product, preserving method, lifecycle, times, quality and unknown uncertainty.

Waveform-only revisions preserve the source lease and original phase evidence.
They reuse conditional arrival identities when source geometry/origin are unchanged;
new geometry retains the existing cancellation/replacement behavior. Cancellation
and expiry follow the source owner. Terminal children carry the required withdrawal
reason; envelope validation occurs before preparation adoption. No UI calculation, live warning delivery,
protective action, measured-latency or H2 claim is introduced.

A UI-only estimate would put scientific authorship in the client. A fit from external
magnitude labels would bypass waveform evidence. An IIR response could reduce kernel
work but would require separate state/warmup/recovery qualification; the frozen
finite response gives a bounded reference at this development boundary. Combining
raw amplitudes before the component relation would define a different statistic.
None of these alternatives is silently substituted.

Independent numerical references and natural-record consumed-vector checks establish
this declared finite computation, not natural-event magnitude accuracy. Authored
source replay and negative-input tests establish development revision/refusal behavior.
The full M2 distribution, calibration, saturation/sentinels, ground-motion prediction,
fusion and monitored-site impact requirements remain open.
