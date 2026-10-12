# Offline Reference Models, Fault Injection, and Visualization Test Vectors

_Last reviewed: 2026-10-10._

## 1. Purpose

This document defines the preparation work that can proceed independently of the
private SCEDC corpus, the StationXML dependency repair, and the production Rust
scientific path.

The accompanying `research/eew-reference` package is an offline comparison and
contract tool. It is not authoritative production code.

## 2. Implemented preparation package

The reference package includes:

- spherical regional geometry helpers;
- rectangular finite-fault discretization and rupture-onset timing;
- point-source and finite-fault earliest P/S arrival fields;
- point-wavefront GeoJSON fallback geometry;
- Worden et al. (2012) California PGA/PGV-to-MMI conversion;
- finalized frequency-domain JMA instrumental intensity;
- transparent Gaussian residual updating of a log-ground-motion prior;
- a local observed-motion nowcast explicitly labeled PLUM-inspired, not JMA
  PLUM;
- deterministic packet/sensor fault injection;
- versioned rupture, wavefront, and intensity-grid reference contracts;
- a deterministic finite-fault visualization scenario and canonical hash;
- a self-contained dependency-free browser viewer for the scenario.

## 3. What these models are for

Use them to:

- generate redistributable UI fixtures;
- compare independent Rust implementations;
- pin units, coordinate conventions, row order, timing, and revision semantics;
- test point-source versus finite-fault arrival behavior;
- test uncertainty and stale/extrapolated display states;
- validate MMI/JMA conversion plumbing;
- exercise map and service behavior before natural-event products exist;
- produce deterministic failure scenarios.

Do not use them to claim:

- a calibrated Southern California GMPE;
- a reproduction of USGS ShakeMap;
- an implementation of JMA PLUM;
- natural-event detector or location accuracy;
- public-warning suitability.

## 4. Fault geometry reference

The rectangular-fault model uses a plane centered at a declared latitude,
longitude, and depth with strike, dip, length, width, hypocenter fractions, and
rupture velocity.

Patch rupture time is:

```text
fault-plane distance from hypocenter / rupture velocity
```

Earliest phase arrival at a site is:

```text
min over patches:
    patch rupture time + 3-D patch-to-site distance / phase velocity
```

This gives the UI and later Rust code a deterministic reference for a growing
rupture and avoids equating the hypocentral point with the nearest ruptured fault
segment.

The current geometry uses a spherical Earth and local plane offsets. A production
regional model may use more exact geodesy and 1-D/3-D travel times while retaining
the same contract.

## 5. Intensity reference

### 5.1 MMI

The scalar Rust/Python reference implements the Worden et al. (2012) bilinear
PGA and PGV conversion with published conversion sigma. The existing functions
do not apply the optional magnitude/distance residual terms.

The scalar APIs take PGA in `cm/s^2` and PGV in `cm/s`; callers with SI or `g`
must convert explicitly. The output is clipped to MMI 1–10,
matching the reference implementation.

The opt-in backend/client finite-window MMI consumer is owned by
[ADR-0097](../decisions/0097-finite-window-development-station-mmi.md). It keeps
the PGA and PGV bases separate, declares its horizontal component measure,
binds the original motion revision and actual coefficient bits, and exposes
relation scatter separately from unknown total uncertainty. This development
application does not establish regional, band, window or instrument calibration.

### Development local magnitude

[ADR-0098](../decisions/0098-causal-development-local-magnitude.md) owns the Rust
waveform consumer. Its gain-2080, period-0.8 s, damping-0.7 Wood–Anderson response
uses 201 taps from a 50 Hz bilinear impulse response; actual ordered coefficient
bits and output-vector hashes are retained. Independent SciPy vectors and
natural-record consumed-input comparisons test this finite computation.
The Hutton/Boore relation consumes trace millimetres and hypocentral kilometres,
not scalar PGA/PGV, epicentral distance or vertical amplitude. Its site/component
aggregation is explicit; published study residuals do not supply total uncertainty
for this causal band/window/instrument application. The final CISN model has
additional terms absent from this development relation. Numerical conformance
and authored source replay do not establish natural-event magnitude accuracy.

### 5.2 JMA

The package implements the finalized three-component frequency-domain reference:

- period-effect filter;
- official high-cut filter;
- official low-cut filter;
- inverse transform;
- three-component vector magnitude;
- acceleration exceeded for a cumulative 0.3 seconds;
- `I = 2 log10(a0) + 0.94`;
- ten-degree class mapping.

It is not a causal live approximation. The production UI and schema must preserve
that distinction.

### Development source prediction reference

Rust `eew-source::ground_motion` and an independent locked Python implementation
now reproduce the original Boore–Atkinson (2008) conditional reference, using
USGS nshmp-haz commit `35e140b8eb665e35d373dbd4a96d2204ce7f2592`.
The public-domain coefficient and oracle provenance is in source and NOTICE;
[primary publication](https://pubs.usgs.gov/publication/70000554).
This is the original 2008 version, without the 2011 adjustment. It is a named
conformance target, not the selected operational model. The
[2011 revision](https://pubs.usgs.gov/publication/70033849) and other appropriate
regional relations remain comparisons for a later selection exercise.

The published component is whole-event GMRotI50 average horizontal PGA/PGV or
5%-damped pseudo-spectral acceleration. Native g and cm/s medians are converted
to SI explicitly. Scope is full Mw 5–8, Rjb <200 km and Vs30 180–<1300 m/s;
ML/Mlr/lower bounds are not converted. Backend development uses an explicitly
assumed zero-area point rupture and uniform labelled Vs30 reference scenario,
not inferred finite geometry or measured site data. Original source revisions
and native magnitudes remain in the actual child payloads. Model within-event,
between-event and published aleatory scatter are retained; total uncertainty
stays unknown. No observation update, fusion or warning follows.

All 440 in-scope pinned USGS regression cases and 161 independent Python vectors
cover the supported PGA/PGV/21 SA rows and nonlinear branches. Authored backend /
client checks and one retained natural negative source diagnostic accompany the
[compact engineering receipt](../../target/validation/source-prediction-validation-20261010.json).
The natural diagnostic has incomplete station support and produces no source /
prediction values; it establishes no natural prediction accuracy or Mw coverage.

### Development conditional source intensity

The opt-in source-intensity child consumes each original PGA/PGV prediction
separately. Boore-Kishida (2017) converts GMRotI50 to the larger horizontal
component before the existing California Worden (2012) bilinear/no-residuals
relation. USGS-authored ShakeMap commit
`24eb3ff3274a475f4189160a3eb37b90114770ed` pins the public-domain/CC0 LargerGM50
rows and twelve primary expected log amplitudes; 180 independent Python vectors
exercise both bases, magnitude/distance terms, the explicit 0.01 km floor and
MMI clipping. [Primary component publication](https://pubs.usgs.gov/publication/70191692);
[Worden publication](https://pubs.usgs.gov/publication/70044008).

The component relation uses an explicitly assumed point-hypocentral rupture
distance, distinct from the BA08 point surface-projection Rjb scenario. It refuses
Mw outside 2-9 and Rrup outside 0-400 km; the narrower original prediction scope
still applies. Its floor is recorded, with no silent upper/magnitude clamp.
The original complete prediction, source identity and native grid remain in the
child. Input-model ln scatter, component-conversion ln scatter and GMICE MMI
scatter stay separate; correlation and total MMI uncertainty remain unknown.
Conversion at a conditional median is not a calibrated intensity distribution.
No SA-to-MMI relation, PGA/PGV fusion, observed intensity, JMA, damage or warning
claim follows. The released source-prediction-field/1 reader is unchanged.
Backend publication/replay and client native-cell inspection consume the new
child; native ML and unavailable/withdrawn inputs produce explicit unavailable
outcomes. The retained natural negative has no compatible source and establishes
no natural intensity accuracy. [Compact receipt](../../target/validation/source-intensity-validation-20261010.json).

### 5.3 Spatial fields

The Gaussian updater is a transparent baseline:

- source prior in log ground motion;
- station residuals;
- exponential spatial covariance;
- observation uncertainty;
- posterior mean and variance;
- support and nearest-observation distance.

It is intended for cross-checks and UI development, not as the adopted regional
mapping model.

### Development direct observed-motion reference

`local-observed-horizontal-envelope-power-distance/1` is the existing authored
development operator in [Rust](../../crates/eew-products/src/direct_motion.rs).
For separate PGA or PGV, each eligible original station contributes its larger
horizontal component peak multiplied by `max(surface_distance_km, 1)^(-exponent)`;
the cell takes the maximum within the hard radius. The distance uses the declared
spherical great-circle reference. This is a local envelope, with unknown spatial
applicability and total uncertainty. It is not calibrated JMA PLUM, a posterior,
an independence-weighted estimator or a physical upper bound on shaking.

Original native motion bodies, revisions, full payload hashes, units, measurement
support and source identities remain inspectable. Missing, clipped, excluded,
expired and age-stale inputs are withheld; eligible duplicate instruments at one
site are withheld. Zero remains zero. Latest overlapping windows are correlated;
the operator does not take a temporal maximum. Extrapolation is explicit.
Configuration bounds are 128 inputs, 1,024 cells, radius 1–200 km, exponent 0–4,
extrapolation radius no larger than the hard radius and sample-age limit 1–600 s.

Historical /1 retains its optional relation-only MMI conversion. Finite live
[/2](../../schemas/direct-motion-nowcast/v2/README.md) disables MMI, separates
sample-age evaluation from actual computation completion and bounds fields by
original monotonic input leases. Host/source UTC age and delivery accuracy remain
unqualified. Independent authored CPython vectors and retained-native component
checks verify the declared operator; they do not establish spatial accuracy,
regional selection, live coverage or warning latency. Planning/12 owns its product
semantics, and S6 in planning/15 owns development live integration.

## 6. Fault-injection model

The deterministic packet model supports:

```text
drop
duplicate
delay
clock shift
clip
zero
```

A later extension should add bounded reorder windows, component-level dropout,
provider-wide outage, metadata epoch error, wrong orientation, and response
mismatch. The production Rust fault planner remains authoritative once those
operations exist there.

## 7. Visualization vector

The generated scenario contains:

- a finite rectangular rupture;
- ruptured patch state at a frozen elapsed time;
- P and S arrival grids;
- wavefront fallback geometry and uncertainty envelope;
- six station observations;
- synthetic source-based PGA prior;
- uncertainty-weighted updated MMI field;
- direct observed-motion layer;
- per-cell uncertainty, support, data age, and extrapolation;
- stable provenance and canonical SHA-256;
- point, line, and finite-fault source-revision transitions for display testing.

The source attenuation relation is deliberately synthetic. The vector is a UI
and contract fixture, not a scientific benchmark.

## 8. Required integration path

### 8.1 Rust

Implement equivalent production types only after reviewing the reference
contracts. Compare Rust output with frozen vectors for:

- geometry and row order;
- arrival fields;
- rupture times;
- MMI conversion;
- JMA finalized reference;
- posterior update on the small deterministic case;
- JSON/schema semantics.

Do not call Python from the real-time path.

### 8.2 UI

The client (Rust-native per ADR-0032, superseding the earlier Tauri/Svelte
provisional choice) should first consume the frozen vector, then the same
versioned contract over local IPC. UI fixture mode must not create a second
scientific state model.

### 8.3 Natural data

After issue #20 and DSP Gate A work, replace synthetic input with real product
frames while retaining the same visual distinctions. The frozen vector remains a
regression and demo fixture.

## 9. Quality state

In the preparation environment:

- Python source compilation passed;
- eight deterministic tests passed;
- Node parsed the embedded viewer JavaScript successfully;
- the scenario was regenerated twice identically;
- canonical scenario SHA-256:

```text
629a50e8a0dd2bdb28eb787c3c3e5b3572e8adeda3fd6c5a4d569027968224de
```

The environment could not reach PyPI to create the project `uv.lock` or install
Ruff/mypy. Therefore the public-code change must remain draft until a connected
reviewer runs the repository-required locked Python gates and the complete Rust
repository gate.

## 10. Next implementation sequence

1. Validate and merge PR #17.
2. Repair StationXML cardinality/optionality under issue #20.
3. Land the reference package after `uv lock`, Ruff, mypy, pytest, and
   `cargo xtask ci` pass.
4. Add Rust contract types and cross-language vector tests.
5. Build the deterministic map/replay UI against the frozen vector.
6. Complete precision-aware miniSEED continuity and acquisition integrity.
7. Run real eligible frames through `DetectorInputPipeline`.
8. Add real source, wavefront, and intensity products only after their scientific
   gates.
