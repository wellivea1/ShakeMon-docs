# Live Wavefront, Rupture, Ground-Motion, and Intensity Product Contract

_Last reviewed: 2026-08-21._

## 1. Purpose and authority

This document owns the scientific-to-visual contract for live and replay maps. It
defines which products exist, how they revise, what uncertainty and data age must
travel with them, and what the UI may and may not imply.

It does not select a production GMPE, velocity model, site model, fusion model, or
map renderer. Those require regional calibration and benchmark evidence. It does
make the product boundaries non-optional so the UI is not built around a single
ambiguous "earthquake circle" or "intensity heatmap."

## 2. Products that must remain distinct

The system and UI must preserve separate identities for:

1. **Rupture progress** — where a finite fault is inferred to have ruptured and
   when each segment became active.
2. **P-arrival field** — estimated first P-wave arrival time at each location.
3. **S-arrival field** — estimated first S-wave arrival time at each location.
4. **Source-based ground-motion prediction** — PGA, PGV, SA, MMI, or other
   measures predicted from source, path, and site models.
5. **Direct observed-motion nowcast** — a field derived from shaking already
   observed, independent of a valid source estimate.
6. **Fused ground-motion product** — an explicit policy for combining compatible
   source-based and observed products.
7. **Finalized reference field** — a later post-event product used for review and
   evaluation, never substituted into the original alert record.

A rupture front is not a P or S wavefront. A wavefront is not an intensity
contour. An observed station value is not an interpolated map cell. A fused field
is not an observation.

## 3. Source representations

Every source revision declares one representation:

```text
unknown/tentative
point source
line source
rectangular finite fault
multi-segment finite fault
external reviewed source
```

The representation carries:

- stable source-product ID and revision;
- origin-time distribution;
- hypocenter or geometry;
- magnitude state and scale;
- uncertainty or ensemble;
- model and coefficient IDs;
- observations and ages;
- validity region;
- whether rupture is still growing;
- supersession/cancellation lineage.

The UI must not smoothly morph a point into a finite fault in a way that implies
scientific continuity. It may animate the display transition, but the old and new
revision IDs remain inspectable.

## 4. Arrival fields and wavefront display

### 4.1 Authoritative quantity

The authoritative product is an **arrival-time field**, not a drawn circle:

```text
T_phase(latitude, longitude, source_revision, velocity_model)
```

A point-source constant-velocity circle is an early display fallback only. For a
finite fault, the first arrival at site `x` is conceptually:

```text
min over fault patches p of:
    rupture_onset_time(p) + phase_travel_time(p, x)
```

This permits a wavefront to expand from a growing rupture rather than forever
remaining concentric around the hypocenter.

### 4.2 Required fields

A P- or S-arrival product includes:

- product and source revision IDs;
- phase;
- effective and generated times;
- model ID and regional package;
- grid/mesh identity;
- arrival-time values or contour geometry;
- early/nominal/late or quantile surfaces;
- data age and solution age;
- unsupported/extrapolated mask;
- source representation;
- calculation evidence class.

### 4.3 Display rules

- Render a band or multiple contours when uncertainty is material.
- Label a point-source surface intersection as provisional.
- Use visibly different symbology for P and S.
- Show "already arrived" as a state, not a negative countdown.
- Never display a countdown without an uncertainty interval and data-age state.
- Freeze or fade a stale wavefront rather than continuing to animate it from an
  obsolete source revision.
- Do not imply that the wavefront is a physical discontinuity of equal amplitude.

### 4.4 Experimental finite live source consumer

The explicit development source option reuses the historical fixed-depth,
constant-velocity fitter with original unselected system phase assessments and
admitted receiver metadata. Source revision /3 retains null calibrated origin and
location bounds, unavailable magnitude, original assigned picks and model hashes.
Actual fitting, publication and monotonic expiry clocks travel with the product;
source/host UTC accuracy and data age remain unqualified. Conditional P/S arrival
fields retain the existing /1 operator, original source revision and unknown
calibrated coverage. They authorize inspection only. The client withholds these
fields after a missing clock, disconnect or elapsed display lease, scheduling
idle repaint at the original monotonic boundary. Without an explicit replay
clock, arrival inspection is reference-only and time-dependent fronts, bands
and rupture animation are suppressed. A live single-number countdown is never shown. From 2026-12-01 the Watch card may show the saved site's strong-shaking window as a range from the fast and slow model values, only while the site reference and its source revision are current, with the words "not calibrated", the clock basis and the official-alert pointer on screen, and with arrived, passed and no-warning states instead of zero or negative numbers ([review](../design/2026-12-01-setup-and-alert-usability-review.md)). Saved-site
nominal P/S references retain original source/P/S hashes, actual point evaluation
and their minimum live lease; model sensitivity is not calibrated uncertainty.
Source, direct motion and alert action remain
separate owners. [Source /3](../../schemas/source-revision/v3/README.md) and
[health /4](../../schemas/development-station-health/v4/README.md) define this
bounded reader/clock extension; old readers remain supported.

## 5. Rupture geometry and progress

A finite-fault frame includes:

- fault-plane geometry and coordinate convention;
- patch or segment identity;
- rupture-onset time or probability per patch;
- current ruptured/unruptured/uncertain state;
- strike, dip, length, width, depth bounds;
- hypocenter location on the plane;
- rupture velocity or model family;
- geometry and timing uncertainty;
- whether the model is inferred, external, synthetic, or reviewed.

Display rupture progress separately from wave propagation. A line-source model
may be shown before a full fault plane exists, but its uncertainty must remain
visible.

## 6. Ground-motion and intensity measures

### 6.1 Physical measures

Initial products should support at least:

```text
PGA
PGV
selected 5%-damped spectral acceleration periods
MMI
```

Long-period ground motion and JMA instrumental intensity are separate products,
not aliases for MMI.

Each field states:

- physical measure and units;
- component definition;
- processing window;
- causal or finalized status;
- mean/median or quantile meaning;
- logarithmic or linear representation;
- uncertainty;
- site/reference-rock basis;
- clipping and quality state.

### 6.2 California MMI reference

The offline California reference may use the Worden et al. (2012) PGA/PGV-to-MMI
relations, including their stated conversion uncertainty. PGA and PGV estimates
remain separately inspectable. A combined intensity requires an explicit
correlation/fusion policy; it must not average them as independent evidence by
default.

### 6.3 JMA intensity

The finalized JMA instrumental-intensity reference is distinct from a causal
real-time approximation. It uses the official frequency-domain filtering,
three-component vector composition, the acceleration exceeded for a cumulative
0.3 seconds, and:

```text
I = 2 log10(a0) + 0.94
```

The UI must label whether a JMA value is:

```text
causal approximation
finalized reference
agency-provided observation
```

## 7. Intensity-field layers

### 7.1 Source prediction

A source-based prior uses a versioned regional GMPE/GMICE, source geometry,
path/distance metric, and site model. Point-source and finite-fault distance
metrics must be explicit.

Opt-in historical source configurations now expose the named original BA08
reference through actual source-child products and client native-grid maps /
inspection. [Planning/13](13-reference-models-and-test-vectors.md#development-source-prediction-reference)
owns its pinned numerical basis. It uses explicit zero-area point-rupture
surface-projection distance and a labelled uniform Vs30 reference scenario,
retaining the original source magnitude and payload identity. Native ML,
lower-bound Mw, unsupported geometry and out-of-scope parameters are unavailable.
Whole-event GMRotI50 PGA/PGV/selected 5%-damped PSA medians are not finite-window
observations. Published conditional aleatory components remain separate from
unknown total source/site/applicability uncertainty. Children follow the parent
revision, cancellation and lease without renewal. Compatible natural Mw,
regional selection, measured site response, finite-fault distances, live
continuity and calibrated uncertainty remain open.

An independently enabled conditional source-intensity child preserves each
original PGA/PGV prediction and its payload identity. The named Boore-Kishida
component conversion precedes California Worden bilinear/no-residuals GMICE;
point-hypocentral Rrup and its explicit reference floor remain distinct from
BA08 surface-projection Rjb. Separate bases, scatter units, clipping, expiry and
unavailable outcomes are inspectable on the original native grid. Total MMI
uncertainty and regional applicability remain unqualified; no fusion or
observed-intensity claim follows. [Numerical basis](13-reference-models-and-test-vectors.md#development-conditional-source-intensity).

### 7.2 Observation update

A transparent baseline may update log ground-motion residuals spatially using
uncertainty-weighted observations and a versioned covariance model. Every cell
must retain:

- posterior value;
- posterior uncertainty;
- nearest observation distance;
- support count;
- data age;
- extrapolation flag;
- contributing observation IDs or a bounded summary.

### 7.3 Direct observed-motion nowcast

A PLUM-inspired development layer may propagate nearby observed shaking without
requiring source association, but it must not be called JMA PLUM unless it is an
independently validated implementation of that method. Its radius, attenuation,
latency, and uncertainty are versioned and scored separately.

The opt-in backend/client development implementation reuses planning/13's authored
local horizontal power-distance envelope. It emits separate PGA/PGV under
`eew.product.direct-motion-nowcast/1`, because the released grid requires known
sigma and cannot encode this path's unknown uncertainty. Original motion inputs,
revisions/hashes, availability, oldest contributor age, clipping, winning/support
indices, hard radius, extrapolation radius and explicit expiry remain inspectable.
Optional MMI is a relation-only conversion of the envelope; total uncertainty
stays unknown. Eligible duplicate instrument groups at one site are withheld.
Age deadlines and input changes revise the field; correlated windows are not
weighted as independent samples. The client preserves missing versus zero and
labels the field observation-derived. Source prediction/fusion and calibrated
spatial/site applicability remain separate qualification work.

The default-off finite live-shadow consumer carries the same authored operator
under [direct /2](../../schemas/direct-motion-nowcast/v2/README.md). Original
station inputs and literal configuration bytes remain bound. Sample-age evaluation
is separate from actual computation completion; the earliest input's monotonic
lease bounds expiry. Loss, failure and finite completion withdraw original bodies.
The console withholds disconnected or display-expired fields without altering
their scientific revisions. Host/source UTC and cross-process delivery accuracy
remain unqualified. Saved-site/policy consumers retain their historical /1
contracts; wider live continuity and spatial qualification remain open.


### 7.4 Fusion

Source prediction, direct observed motion, and finalized observations are first
scored independently. Fusion requires an explicit accepted policy. Taking the
maximum may be retained as a named conservative envelope, but not silently
presented as a calibrated posterior.

The opt-in historical saved-site baseline is
[ADR-0099](../decisions/0099-development-submitted-motion-maximum.md): a named
maximum of submitted larger-horizontal PGA or PGV amplitudes, with all original
source/direct pairs, conversion refusal and structured band/window/site/uncertainty
conflicts. Separate original bases remain inspectable. Descriptive log amplitude
separation is not a residual or statistical disagreement. This heterogeneous
maximum does not bound actual shaking, supply a calibrated posterior or feed
qualified impact/policy. Independent scoring, calibrated covariance and total
uncertainty remain required for a qualified fusion model.


## 8. Grid contract for live rendering

A grid frame includes:

```text
schema version
product ID and revision
source revision ID
product kind
measure and units
CRS
bounding box
rows and columns
row/column order
mean/median values
uncertainty values
data-age values
support count
extrapolation mask
quality mask
model/configuration/input hashes
effective/generated/expiry times
```

Missing, rejected, unsupported, and not-yet-observed cells must be distinguishable
from low intensity.

For the first alpha, a bounded regular EPSG:4326 grid is sufficient. A renderer
may upload scalar arrays to a GPU texture or rasterize them in software and may
derive display contours from the accepted grid. The scientific values, geometry,
and revision remain the authoritative grid product; render buffers, contours,
tiles, and other display artifacts do not become scientific products. Later tile
or mesh formats must preserve the same semantics. `planning/16` owns the display
camera and cartographic-context integration and may not rewrite this grid merely
to match a basemap.

## 9. Visual grammar

### 9.1 Observed versus modeled

Recommended persistent distinctions:

- observed station values: discrete symbols with measurement age;
- source prediction: smooth field with model label;
- direct observed nowcast: separate edge/pattern or toggle;
- fused field: separate named layer;
- finalized reference: post-event/review-only layer.

### 9.2 Uncertainty and support

- Use opacity, hatching, or contour bands for uncertainty/extrapolation.
- Provide an uncertainty layer rather than hiding uncertainty in a tooltip.
- Fade stale measurements by age, not by amplitude.
- Show network gaps and unsupported zones.
- Avoid overly precise labels; use intervals or ranges where warranted.

### 9.3 Revisions

- Apply scientific revisions discretely and idempotently.
- Display interpolation between revisions is cosmetic and never enters the
  decision ledger.
- The event panel must expose revision history, cancellations, source-model
  changes, and field disagreements.

## 10. Update cadence and performance

Cadence is a measured engineering choice, not a scientific constant. The alpha
should support independently throttled channels, for example:

```text
station markers / data age: 2–5 Hz
waveform viewport: display-rate bounded, decimated for pixels
wavefront display: 2–5 Hz local animation from a versioned field
scientific source revisions: event driven
intensity grids: event driven with a practical 1–2 Hz display cap
health summaries: 1 Hz or on state change
```

The UI must not generate new scientific revisions by extrapolating animation.
Computation and rendering should remain separable so map load cannot delay the
scientific core.

## 11. Fault-injection and visual-state tests

The bundled demo and UI tests must exercise:

- delayed and reordered packets;
- gap and reconnect;
- duplicate packet;
- station dropout and recovery;
- clock shift;
- clipping or saturation;
- stale source revision;
- source change from point to finite fault;
- intensity-field disagreement;
- unavailable cells;
- event split/merge/cancel;
- UI disconnect and catch-up.

The expected decision ledger and visual product revisions are deterministic.
Synthetic scenarios establish engineering behavior only.

## 12. Alpha acceptance implications

Before the map is called user-testable, a user must be able to distinguish:

- rupture from wave arrival;
- P from S;
- observed from predicted;
- prediction from fused display;
- current from stale;
- supported from extrapolated;
- provisional from finalized;
- scientific state from cosmetic animation.

The persistent alpha banner remains:

```text
EXPERIMENTAL REPLAY / RESEARCH SOFTWARE
NOT AN OFFICIAL EARTHQUAKE WARNING SOURCE
DO NOT USE FOR PROTECTIVE ACTION
```

## 13. Primary references

- USGS ShakeMap manual and current software documentation.
- Worden et al. (2010), uncertainty-weighted ShakeMap interpolation.
- Worden, Wald, and Rhoades (2012), probabilistic PGA/PGV/SA-to-MMI relations.
- JMA official EEW mechanism and PLUM explanation.
- JMA Notification No. 4 (1996), instrumental-intensity definition.
- Böse et al. FinDer papers and SED FinDer documentation.
- SED `sceewenv` envelope-processing documentation.
