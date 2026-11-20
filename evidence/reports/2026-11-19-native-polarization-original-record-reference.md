# Original-record check of native P polarization — 2026-11-19

The native feature at event 37829088 agrees with an independent reconstruction
from the original DJJ, GR2 and SPF records and exact StationXML epochs. WSS,
which classified P, also agrees. DJJ and GR2 exceed the configured
horizontality limit and SPF falls below the rectilinearity floor after
the recorded sensor orientation and causal cutoff are applied.
[Original comparison](2026-11-19-native-source-aperture-and-background-replay.md#limits-in-the-existing-event-intervals) ·
[Independent reference](../../../target/validation/native-polarization-reference-20261119/reference-result-verified.json)

## Sensor axes and sample calculation

The sealed original 17:08–17:23 UTC replay retains the four P assessments,
all 4,805 deliveries and the canonical sample hashes. The audit verifies those
journal seals and uses the same primary scoring body on the current science
tree. The current refiner also refuses impossible configured window sizes.
The actual configuration scored 76 samples against a 41-sample minimum.
[Native journal receipt](../../../target/validation/retained-aic-probe-replay-20261119.json) ·
[Source comparison](../../../target/validation/native-polarization-reference-20261119/science-code-binding.json)

ObsPy decoded 2,041 original miniSEED records containing 635,619 integer
samples. The audit verifies canonical identity, record start and end,
sample count and original sample digest. It joins each consumed slice to
its original index and fixed station metadata epoch. The exact StationXML
triplets are cardinal across all four stations. Their azimuth and dip
pairs are (90°, 0°), (0°, 0°) and (0°, −90°) in the actual E, N, Z
input order. An independent direction-cosine solve produces Z-up, N, E.
The axis solve uses original metadata values.

The reference applies SciPy causal correction and decimation to the
independently decoded samples with the pinned development response
coefficients and declared native boundaries. DJJ, SPF and WSS use the
compensated /5 correction and GR2 uses the Nyquist-regularized /6 correction.
Across the consumed valid portions of 1,986 frames the maximum reconstructed ZNE
difference is 8.46 × 10⁻¹⁹ m/s. The check exercises sample arithmetic and
the selected epochs. Coefficient design and broad reset conformance retain
their earlier scoped evidence.
[Reference plan and tolerances](../../../target/validation/native-polarization-reference-20261119/plan.json) ·
[Prior numerical response checks](2026-11-13-six-station-development-inputs-and-reference.md#native-admission-and-independent-references)

## Feature cutoff and authored availability

The native polarization gives each 50 Hz observation weight 0.02 and
decays previous weight by 0.98 per sample. The one-second setting defines the
decay rate. About 36.4% of total asymptotic weight survives from
samples older than one second. An independent weighted matrix product
and symmetric eigensolver consume the valid sample suffixes from the station
reset through the last sample scored by AIC. The maximum dimensionless
difference from the native feature is 3.34 × 10⁻¹⁶ from sealed canonical
samples and 1.08 × 10⁻¹⁴ from independent original-record reconstruction.

| Station | Cutoff rectilinearity | Cutoff horizontality | Frame-end horizontality | Native P-path disposition |
| --- | ---: | ---: | ---: | --- |
| DJJ | 0.7700 | 0.6571 | 0.9833 | Indeterminate |
| GR2 | 0.7040 | 0.5155 | 0.4388 | Indeterminate |
| SPF | 0.3535 | 0.9974 | 0.9210 | Declined on rectilinearity |
| WSS | 0.8287 | 0.0681 | 0.1306 | P |

AIC used 50 samples before the crossing, the crossing, and 25 samples
after it. The covariance cutoff was exactly 500 ms after the crossing on
the canonical sample grid. The cutoff preceded the nominal S marks by
0.098 s at DJJ, 1.269 s at GR2 and 1.646 s at SPF. The station adapter reached a terminal
assessment on the first full frame carrying the cutoff sample. In every case its assessment clock equals the latest delivery
of the original slices required for that full frame.

| Station | Frame samples after cutoff (s) | Last original delivery needed through cutoff (s after cutoff) | Complete frame and assessment (s after cutoff) |
| --- | ---: | ---: | ---: |
| DJJ | 0.600 | 1.860 | 2.580 |
| GR2 | 0.640 | 1.950 | 2.490 |
| SPF | 0.980 | 1.960 | 2.920 |
| WSS | 0.420 | 1.600 | 2.220 |

The difference between sample-level and full-frame availability follows
the existing complete-triplet processing boundary. Sample times and packet
availability are the preserved grid and authored corrected-record-end clocks.
Source-clock accuracy, operational latency and analyst mark uncertainty
remain open. The existing orientation, covariance, refiner and adapter
controls pass 38 focused tests, including oblique and signed axes,
warmup/reset and cutoff invariance to frame overhang. Strict Clippy for
the three affected packages passed.
[Orientation tests](../../../target/validation/native-polarization-reference-20261119/orientation-tests.log) ·
[Covariance tests](../../../target/validation/native-polarization-reference-20261119/detect-tests.log) ·
[Refinement tests](../../../target/validation/native-polarization-reference-20261119/refinement-tests.log) ·
[Adapter test](../../../target/validation/native-polarization-reference-20261119/station-cutoff-test.log) ·
[Strict Clippy](../../../target/validation/native-polarization-reference-20261119/clippy.log)

## Development label dependency

The retained six-triplet day supplies 12 nominal aperture-capable earthquake
origins and one origin with four exact-channel P/S reference stations.
The checked calculation gives a reliable feature value for an exposed event.
Testing whether other causal phase evidence should improve support requires
independent P/S identification and onset intervals from several arrivals
with different station geometry and signal conditions.

A bounded pilot can use the original six-triplet data and their existing
development access terms. The case manifest selects 01:36–01:51 UTC around
the smallest-gap unused catalog earthquake, 37828288. It also identifies the
04:58–05:13 sequence containing 37828544 and 37828552 where GSC is needed for
geometry, the 16:32–16:47 earthquake and quarry-blast block, and the
16:15–16:30 catalog-unmatched control. Two reviewers should record P/S onset
intervals or an explicit absent, unreadable or ambiguous disposition for
each station, without seeing the native products or each other's marks before
adjudication. They should review the complete control before joining its
219 native crossings. These annotations would measure usable phase-label
yield and uncertainty while retaining unresolved or unmatched exposure.
Further event families and continuous reviewed negatives are needed before
selection, with sample size set from measured yield and the chosen power
objective. The additional labels remain pending.
[Pinned development annotation scope](../../../target/validation/native-polarization-reference-20261119/development-annotation-scope.json) ·
[Reference implementation](../../../target/validation/native-polarization-reference-20261119/reference.py)
