# Current initial-region and provider selection

- Local report date: 2026-08-13
- Observation date: 2026-08-14 UTC
- Source checkpoint: `1a0412ac9930370b5d812b1a86755f161435710b`
- Stage: R0 experimental development
- Evidence class: 6, bounded component-level live observation
- Verdict: `selected_with_limitations`
- Initial region: metropolitan France
- Primary development provider: EPOS-France direct SeedLink
- Machine record:
  [`2026-08-13-current-region-provider-selection.json`](2026-08-13-current-region-provider-selection.json)

## Claim boundary

This is a development choice, not provider qualification, a registered paired
latency benchmark, a continuity guarantee, or evidence that a warning system
works. Record-end age was calculated by the official client against the local
host clock for two short, non-simultaneous samples. It combines packetization,
provider, network, scheduling, and clock effects and must not be interpreted as
one-way packet latency. No raw provider waveform byte was retained.

The observations do not satisfy a research or public-candidate gate. They do
not establish general latency superiority, long-term availability, response
accuracy, catalog truth, offshore completeness, GNSS readiness, warning time,
or operational fitness. Software activation remains disabled until the
production adapter and its safety boundaries exist.

## Sources and access review

The following current official sources were reviewed before probing:

- EPOS-France documents direct SeedLink at `rtserve.resif.fr:18000`, the
  permanent networks it serves, finite buffer behavior, and the associated
  FDSN service at `https://seisdata.epos-france.fr/fdsnws/`:
  `https://seismology.epos-france.fr/real-time-seedlink/`.
- EPOS-France states that open seismological datasets are available through
  FDSN/EIDA/SeedLink and licensed CC BY 4.0 with attribution, while restricted
  campaigns remain separate:
  `https://seismology.epos-france.fr/data-policy/` and
  `https://seismology.epos-france.fr/restricted-data/`.
- EarthScope documents SeedLink 3/4 at `rtserve.earthscope.org`, plaintext port
  18000, TLS port 18500, WSS port 443, connection limits, heartbeat guidance,
  and the absence of completeness, continuity, or latency guarantees:
  `https://docs.earthscope.org/service/seedlink`.
- EarthScope's current station endpoint is
  `https://service.earthscope.org/fdsnws/station/1/`; its general use terms are
  `https://www.earthscope.org/terms-of-service/`.
- SCEDC documents the Southern California network, public cloud archive, and
  citation requirements at `https://scedc.caltech.edu/data/cloud.html` and
  `https://scedc.caltech.edu/about/citation.html`; its current station service
  is `https://service.scedc.caltech.edu/fdsnws/station/1/`.

Only public unauthenticated endpoints were used. Metadata requests were serial.
Waveform selections were at most nine simultaneous channels and ran for at
most 50 seconds. No credential, cookie, proxy, authentication bypass, or
redirect to an unrelated domain was used. Temporary metadata bodies and
waveform-client output were removed after bounded metrics and hashes were
derived. The machine record preserves the request/body/normalized hashes and
aggregate diagnostics but not the full provider response rows; future product
metadata capture must preserve permitted normalized epochs in its immutable
metadata store.

## Standards-client boundary

The waveform checks used EarthScope `slinktool` 5.0.0 at source commit
`46e9e2ab360ad4f0cd32c0a5b3470d7166bbe444`, linked with `libslink` 4.3.0
and `libmseed` 3.5.4. These exact sources were built locally under ignored
`target/` content. The client observed:

- EarthScope: `SeedLink v4.0 (RingServer/4.5.5)`, authenticated TLS, with
  advertised SeedLink 4.0 and 3.1 support; and
- EPOS-France: `SeedLink v3.1 (2020.075 RingServer)`, plaintext TCP, with
  advertised SeedLink 3.1 support.

EarthScope TLS required an explicit CA bundle for this local `libslink` build;
the first attempt did not silently fall back to plaintext. This is a client
integration observation, not evidence about the future Rust trust boundary.

## Metadata comparison

All queries covered metadata epochs intersecting
`2026-08-13T00:00:00Z` through `2026-08-14T00:00:00Z`, requested channel-level
text, and excluded restricted channels. HTTP elapsed time is diagnostic only.

| Candidate | Family | Rows | Stations | Complete / total 3-C groups | Sample rates (Hz) | Blank scale/unit | HTTP seconds |
|---|---|---:|---:|---:|---|---:|---:|
| EPOS-France `FR` | `BH?` | 99 | 26 | 33 / 33 | 20, 50 | 0 | 0.461 |
| EPOS-France `FR` | `HH?` | 573 | 183 | 191 / 191 | 100, 200 | 0 | 0.875 |
| EPOS-France `FR` | `HN?` | 177 | 58 | 59 / 59 | 100, 125, 200 | 0 | 0.614 |
| EPOS-France `RA` | `HN?` | 409 | 122 | 126 / 143 | 100, 120, 125, 200 | 0 | 0.771 |
| EarthScope `CI` | `BH?` | 990 | 329 | 330 / 330 | 40 | 0 | 0.586 |
| EarthScope `CI` | `HH?` | 990 | 329 | 330 / 330 | 100 | 0 | 0.198 |
| EarthScope `CI` | `HN?` | 1,773 | 439 | 589 / 591 | 100, 200 | 0 | 0.232 |
| EarthScope `CI` | `BN?` | 27 | 6 | 9 / 9 | 20, 40 | 0 | 0.154 |

Every response was HTTP 200. The machine record preserves exact canonical
request, response-body, and normalized-result SHA-256 values. Nonblank scale
and unit fields establish only that the text fields were populated; they do
not validate StationXML response stages, epoch joins, calibration accuracy, or
physical-unit admission.

Two additional `FR/BH?` requests occurred while correcting local PowerShell
compatibility errors in SHA-256 calculation. Their temporary output was
deleted, they are not counted as independent evidence, and the successful
third result is the only retained aggregate. There were no EarthScope retries.

## Bounded waveform observations

| Candidate | Selection | Protocol / security | Records / sources | Bytes | Record-end age seconds |
|---|---|---|---:|---:|---|
| EarthScope CI | `CI_PASC:00HN?.D` | SeedLink 4 / authenticated TLS | 19 / 3 | 9,728 | min 3.3, median 4.4, mean 4.537, max 8.2 |
| EPOS-France | three `FR` stations, nine `HH` sources | SeedLink 3.1 / plaintext TCP | 43 / 9 | 22,016 | min 2.1, median 2.7, mean 2.777, max 3.5 |

The EarthScope live observation ran from `02:31:18.993Z` to `02:32:06.129Z`.
The EPOS-France observation ran from `02:38:33.640Z` to `02:39:03.903Z` and
was terminated at its explicit 30-second process deadline. Both observed all
three components at 100 Hz. The provider record summaries were parsed for
metrics and then removed; exact packet bytes were not captured.

An earlier EarthScope query intentionally requested a two-minute-old window.
Its 116--148 second record ages measure buffered backlog and are excluded from
the live comparison. EPOS-France finite-window tests for `RA.UBNA` and the
three selected `FR` stations yielded no records before their network/process
deadlines; continuous selection then succeeded for the three `FR` stations.
EarthScope did not relay `FR.ABJF` during a bounded TLS v4 test, so no same-
region secondary provider was confirmed. All timed-out child processes were
path-checked and terminated; a final check found zero `slinktool` processes.

## Decision

Select metropolitan France and direct EPOS-France SeedLink for the first
production-development slice. This is the smallest defensible choice because:

- current public metadata shows complete high-rate terrestrial three-component
  `FR` coverage and both `FR` and `RA` strong-motion channel families;
- the bounded direct stream produced all nine requested 100 Hz sources with
  low single-digit record-end age;
- official policy clearly permits access to open data and supplies an explicit
  CC BY 4.0 attribution/redistribution basis while keeping restricted campaigns
  identifiable and excludable; and
- the region has official metadata, catalog, and accelerometric institutions
  suitable for subsequent truth-product and response validation.

Southern California `CI` through EarthScope TLS, with SCEDC metadata and
archive products, remains the serious alternative and cross-provider
conformance target. It has a substantially larger observed channel inventory
and authenticated SeedLink 4 transport. The single non-simultaneous packet
sample is too small to compare general latency, and EarthScope explicitly does
not guarantee continuity or completeness. Network-level capture/redistribution
conditions also require a scoped review before retaining a reusable corpus.

No France failover source is selected. The production adapter must remain
provider-generic and support authenticated SeedLink 4 so EarthScope CI can act
as a development/conformance provider, but it must report France secondary
coverage as absent rather than silently switching regions.

## Scientific support profile and limitations

- Fast point-source baseline: regionally supportable after waveform,
  travel-time, catalog, and evaluation implementation.
- Direct observed ground motion: supportable from `HN`/`BN`-class observations
  after response, timing, health, and causal-product validation.
- Finite-source/large-event track: required architecturally but initially
  degraded; the bounded review did not establish enough large-event exposure.
- Real-time GNSS: unconfirmed and therefore unsupported initially.
- Offshore/ocean-bottom coverage: unconfirmed and therefore degraded.
- Learned challengers: deferred and must remain independently scoreable.

The selected primary uses plaintext TCP. Production configuration must expose
that security state, send no credentials, bind exact provider identity and
source selections into capture provenance, and never suggest transport
authentication. A TLS-capable provider cannot silently substitute for France
coverage or erase an outage.

## Gate verdicts and next action

- Phase B defensible-development-selection gate (E): **pass**, class-6
  component evidence with the limitations above.
- Provider operational qualification (C): **not run**.
- Latency/continuity research target (R): **insufficient evidence**.
- Raw exact-capture invariant (E): **insufficient evidence** because the probe
  retained summaries rather than exact received frames.

Next, implement the production SeedLink acquisition and exact-capture vertical
slice: a reviewed standards boundary, SeedLink 3 and authenticated SeedLink 4
transport, miniSEED 2/3 record admission, full source/session/sequence identity,
bounded queueing and reordering, explicit gaps/overlaps/data age/reconnect,
StationXML epochs, and CLI/daemon experimental paths. No live raw byte may be
retained until the selected policy and local capture configuration permit it.
