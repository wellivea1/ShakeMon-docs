# ADR-0030 — Southern California is the primary scientific corpus region; Japan supplies large-event and operational-EEW comparison

- Status: accepted
- Date: 2026-08-14
- Decision owners: maintainer (`wellivea1`)
- Related iteration/gates/risks: detection and picking selection gate;
  `SC-AD-01` through `SC-AD-04`; `SC-SP-01` through `SC-SP-03`; corpus
  acceptance conditions in `planning/09`; statistical power in `planning/11`
- Supersedes: nothing. ADR-0026 decided a transport and acquisition path and
  remains in force.

## Context

ADR-0026 selected metropolitan France and direct EPOS-France as the initial
transport and acquisition development path. Its decision drivers were stream
availability, record-end age, licensing, and transport security. It explicitly
required "one provider-generic adapter... rather than a region-specific
scientific fork," and it retained Southern California `CI` through EarthScope
SeedLink 4 as a supported cross-provider conformance path. ADR-0026 described
that path as "authenticated"; in the underlying Phase B record that word refers
to TLS server-certificate verification, not to user authentication.

ADR-0026 did not decide which region supplies the **scientific validation
corpus**. Planning documents 08 and 09 subsequently assumed France in that role
by proximity rather than by decision.

Document 11 established why that assumption fails. Metropolitan France produces
roughly 2,500 detected events per year at completeness near Mw 2.5, about 10–15
events of Mw ≥ 3.0 per year, and fewer than one event of Mw ≥ 4.0 per year. A
protected chronological holdout of any size the project can realistically build
will contain zero or one Mw ≥ 4.0 event and essentially nothing in the magnitude
band where an early-warning system would alert. This is not correctable by
collecting more France exposure; a decade of protected data would still yield
under ten Mw ≥ 4.0 events nationally.

The maintainer has additionally confirmed that the product goal is alerting
anywhere, subject to sensor density, latency, and distance, and that there is no
geographic attachment to France. The region was chosen by an earlier agent.

A decision is required now because document 09 §10 forbids protected tuning
before the corpus is frozen, and freezing the wrong corpus wastes the
acquisition, labeling, and review effort that follows.

## Decision drivers

- **Scientific effect:** the corpus must populate the mandatory magnitude and
  distance strata in document 08 §9 with enough events to support a confidence
  interval. France cannot.
- **Critical-path latency:** an operational EEW system in the same region
  provides an independent latency and lead-time reference that no synthetic
  measurement can supply.
- **Reliability/failure containment:** the transport path chosen must already be
  proven, or the corpus decision imports an unvalidated acquisition risk.
- **Determinism/replay:** archived waveforms with analyst labels must be
  joinable to exact StationXML epochs and replayable through the production
  chain.
- **Licensing/data/patent/FTO:** redistribution terms differ sharply between
  candidates and propagate into derived corpora and trained model weights.
- **Security/privacy:** TLS server verification is preferable to the plaintext
  primary. No credential handling is introduced, because no credentialed access
  is used or implemented.
- **Operational cost and staffing:** a corpus already packaged in SeisBench
  costs materially less to build than one assembled from a catalog and an
  archive.
- **Migration/compatibility:** the adapter is provider-generic; adding or
  changing a corpus region must not require a scientific fork.

## Options considered

### Option A — Keep metropolitan France as the scientific corpus

Continue as documents 08 and 09 were drafted.

Advantages: no change; EPOS-France CC BY 4.0 terms are the most permissive of
the candidates; live transport already implemented and exercised.

Disadvantages: fewer than one Mw ≥ 4.0 event per year makes the alert-relevant
magnitude band unobtainable; the mandatory magnitude strata are empty or
single-sample; no operational EEW exists in France to compare against; the
labeled corpus must be built from BCSF-RéNaSS rather than adopted.

Failure mode: the project completes a technically correct evaluation that
characterizes performance only on Mw < 3 arrivals at short distance, and has no
evidence at all for the magnitudes an alert would concern. Rejected.

### Option B — Southern California primary, Japan for large events and EEW comparison

Selected. Detailed under Decision.

### Option C — Italy primary

INGV/ORFEUS real-time access, CC BY terms, INSTANCE already in SeisBench at
approximately 1.2 million traces, and substantially higher seismicity than
France.

Advantages: best open-terms option; European source, path, and site conditions
closer to a plausible French deployment; permissive redistribution.

Disadvantages: lower large-event rate than Southern California; no fully
operational national EEW system to compare against; transport not yet proven by
this project.

Not selected, but it is the strongest fallback and the natural choice if
EarthScope terms prove unacceptable. Retained as such.

### Option D — Japan primary

Advantages: the largest supply of large events available anywhere; the most
mature operational EEW system, running since 2007; dense strong-motion and
paired surface/borehole coverage.

Disadvantages: NIED K-NET/KiK-net publishes archived downloads only, with no
public real-time or near-real-time streaming path identified, so Japan cannot
serve as a live transport target. NIED states that re-distribution, selling, and
alteration are strictly prohibited, which is materially more restrictive than
CC BY 4.0 and propagates into any derived corpus and any model trained on it.
No standard Japanese dataset is currently packaged as a SeisBench benchmark.

Rejected as primary for the transport and redistribution constraints; adopted
for the role it genuinely fills.

## Decision

Adopt a four-role structure. The live transport region and the scientific corpus
region are explicitly decoupled.

### 1. Primary scientific corpus region — Southern California

Southern California `CI` through EarthScope SeedLink 4 over TLS becomes the
primary region for detection and phase-picking development, evaluation, and the
protected selection gate.

Basis:

- approximately 123 events of Mw ≥ 3.0 per year and 5–12 of Mw ≥ 4.0 per year,
  roughly ten times the France Mw ≥ 3 rate, with about 0.7 events of Mw ≥ 5.0
  per year;
- millions of manually picked traces already packaged in SeisBench as SCEDC,
  removing most corpus-construction cost;
- ShakeAlert operating in the same region, with event summaries and parameters
  published through USGS/NEIC and waveforms archived at SCEDC, supplying an
  operational latency and lead-time reference;
- **transport already proven by this project.** The Phase B observations
  recorded EarthScope `SeedLink v4.0 (RingServer/4.5.5)` over TLS and
  successfully sampled `CI` `BH?`, `HH?`, and `HN?` selections. This decision
  imports no unvalidated acquisition risk.

  **"Authenticated TLS" in that record means server-certificate verification,
  not user authentication.** The same record states that only public
  unauthenticated endpoints were used and that no credential was used. The `CI`
  observations were public. This project's SeedLink transport has no `AUTH`
  command, token field, or any other credential mechanism: `TransportSecurityState`
  distinguishes only TLS server verification from explicit plaintext. Nothing in
  this decision depends on credentialed access, and none exists.

### 2. Large-event and operational-EEW comparison corpus — Japan

NIED K-NET, KiK-net, and Hi-net data with JMA unified-catalog phases, used
offline only, under registration and the terms in §Provenance.

Scope of use:

- statistically meaningful sampling of Mw ≥ 4.5 arrivals, which neither
  California nor Europe supplies at comparable rate;
- clipping, saturation, and strong-motion behavior at large amplitude;
- paired surface/borehole KiK-net site-response cases;
- retrospective comparison against a long record of real issued JMA warnings.

Japan is **not** a live transport target and no Japanese data may enter the
public export.

### 3. Live transport targets — France and others

Metropolitan France under ADR-0026 remains a live transport target and is
retained deliberately as a **low-seismicity stress case**, which directly
exercises the "alerting anywhere" claim at the difficult end of the range.
Additional providers may be added through the existing provider-generic adapter
without a new ADR.

### 4. Cross-region transfer is a first-class result

Because the product goal is alerting anywhere, transfer performance is a
reported result rather than a footnote. The Münchmeyer benchmark reports that
models transfer between regions with only mild degradation when distance ranges
stay similar, and that regional-to-teleseismic transfer fails. Every protected
comparison must therefore report at least one cross-region transfer slice, and
France is the natural first transfer target given existing transport.

### Constraints binding on this decision

- **Comparison against ShakeAlert or JMA is comparison against another system's
  output, not physical truth.** Both carry their own latency and error
  characteristics. They may be used as operational sanity and latency
  references. They must not become the scoring target, and a match with them is
  not evidence of correctness. Analyst phase labels remain the timing reference.
- **Evidence classes do not merge.** Southern California protected results are
  primary evidence. Japanese results are large-event transfer evidence. France
  results are low-seismicity transfer evidence. No aggregate may present them as
  one population.
- **Redistribution is per source.** Japanese data may not be redistributed in
  any form. Any model fine-tuned on it carries encumbered training-data
  provenance recorded under document 09 §8.2, and its own redistributability
  must be assessed rather than assumed.

## Consequences

### Positive

- The mandatory magnitude and distance strata become populatable, and the
  detection/picking gate becomes a meaningful test rather than a formality.
- The corpus-construction cost falls substantially by adopting SCEDC rather than
  assembling a corpus from BCSF-RéNaSS and an archive.
- An operational EEW system in the same region supplies an independent latency
  reference for the budget required by document 11 §4.
- The large-event evidence gap moves from "permanently insufficient" to
  "available as transfer evidence."
- Retaining France as a live target converts a weakness into a genuine
  low-seismicity stress case and exercises the provider-generic adapter.
- No transport rework: the EarthScope path is already proven.

### Negative

- Southern California source, path, and site conditions differ from Europe, so a
  future European deployment requires measured transfer rather than assumption.
- EarthScope requires TLS where the France primary is plaintext, and the earlier
  observation already required an explicit CA bundle for the local `libslink`
  build. No credential handling is introduced; if bulk archive retrieval later
  requires it, the transport has no credential mechanism today and would need
  one built.
- Japanese data cannot be redistributed, constraining any future public corpus
  and complicating model-weight provenance.
- Three corpus regions is more provenance, terms, and storage management than
  one.
- Work already invested in BCSF-RéNaSS corpus planning is demoted to the
  transfer role rather than discarded.

### Unknown/residual risk

- Whether EarthScope terms of use permit the intended volume of archived
  retrieval and derived-result publication has not yet been reviewed.
- Whether NIED registration will be granted and on what conditions is unknown
  until requested.
- Whether ShakeAlert published event summaries carry sufficient timing detail
  for a latency comparison at the resolution document 11 §4 requires is
  unverified.
- Whether a model fine-tuned across three regions outperforms one fitted to a
  single region is an open empirical question, not an assumption of this ADR.

## Validation and rollback

- **Registered benchmark/gate:** none. This is a scoping decision, not a
  measured claim.
- **Preconditions before corpus freeze:**
  1. EarthScope terms-of-use review covering archived retrieval volume,
     credential handling, and publication of derived results — **reviewed
     2026-08-16**, see
     `evidence/reports/2026-08-16-earthscope-scedc-terms-review.md`.
     Satisfied for the live `CI` SeedLink path: CC BY 4.0 by facility default,
     no credentials required, and the streaming architecture already matches the
     sanctioned mechanism. Two items remain the maintainer's: confirm the `CI`
     licence in the FDSN network registry, since CC BY 4.0 is the default only
     where the network owner has not declared otherwise, and decide the bulk
     archive retrieval volume;
  2. NIED registration obtained and its exact terms recorded;
  3. SCEDC dataset version and SeisBench release pinned with checksums;
  4. expected event and arrival yield per stratum registered per document 11 §2,
     computed from the SCEDC catalog rather than assumed;
  5. ShakeAlert reference-data availability and timing resolution confirmed.
- **Success criterion:** the protected Southern California holdout populates
  every mandatory slice in document 08 §9 at or above its registered expected
  count, or names the shortfall explicitly.
- **Failure/rollback trigger:** if EarthScope terms prove unacceptable, or if
  bulk archive retrieval turns out to require credentialed access the project
  cannot obtain or does not yet implement, fall back to Option C (Italy, INGV/ORFEUS, INSTANCE) rather than
  reverting to France. If NIED registration is refused, large-event evidence
  falls back to ESM/ESM25 and INSTANCE with the reduced magnitude range recorded
  as a limitation.
- **Compatibility plan:** no code change is required. The adapter is
  provider-generic and both providers are already supported transports. Corpus
  region is configuration and provenance, not architecture.

## Provenance

Event-rate figures, access terms, and dataset descriptions are drawn from the
sources recorded in `planning/09` §1.1, §3.6a, and §3.6b and `planning/11` §2 and
§8. The EarthScope transport observation is the Phase B record in
`evidence/reports/2026-08-13-current-region-provider-selection.md`, which
documented `SeedLink v4.0 (RingServer/4.5.5)` over TLS with successful `CI`
`BH?`, `HH?`, and `HN?` selections, against public unauthenticated endpoints and
with no credential used.

NIED K-NET/KiK-net data require user registration, mandate citation of DOI
10.17598/NIED.0004, request copies of resulting publications, and state that
re-distribution, selling, and alteration are strictly prohibited, with ownership
retained by NIED.

GPL-3.0-only governs project-authored code only. It does not relicense SCEDC,
EarthScope, NIED, JMA, EPOS-France, BCSF-RéNaSS, or any benchmark dataset,
analyst labels, metadata, or trained weights.

No provider was contacted in the preparation of this ADR and no qualification of
any provider, region, dataset, or algorithm follows from it.
