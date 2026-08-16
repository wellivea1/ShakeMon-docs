# Project Status

Last updated: 2026-08-16

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Observed public-code `main`: `59f1e05`
  (`Fix a clippy finding and a wrong assertion in the manifest tests`).
- Unmerged branch `availability-snapshot` at `5feb371`
  (`Add bounded metadata-only SCEDC availability snapshot`).
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Current governing corpus decision: ADR-0031.
- Current stage: **Iteration 3 — causal DSP and station health**, entering the
  representative-real-record portion of DSP Gate A.
- Release stage: **R0 experimental/offline research**.
- Project-authored code license: **GPL-3.0-only**.
- Software complete: **false**.
- Operationally qualified: **false**.
- Warning capability: **absent**.

The current branch head reports a passing local `cargo xtask ci` run with 471
nextest tests and warning-denied Clippy and formatting. Rust 1.97.0 became
available locally on 2026-08-16, so work from that point is compiler- and
Clippy-validated; the three merges immediately preceding it were not. Hosted
GitHub Actions still cannot start jobs because of the account billing or
spending-limit condition. That is an infrastructure blocker for hosted
cross-platform evidence, not a blocker to local scientific development.

## 2. Current capability boundary

Product-reachable implementation includes:

- bounded SeedLink 3/4 transport and exact immutable capture;
- miniSEED 2/3 bounded admission;
- exact StationXML epoch and response-stage retention;
- deterministic original-time, accelerated, and step replay;
- a canonical input ledger referencing immutable raw segments;
- typed digital and admitted physical waveform normalization;
- bounded component assembly and continuity state;
- causal waveform-health observations;
- causal passband and a narrow supported response-correction subset;
- exact-integer causal resampling with explicit grid and delay;
- metadata-derived canonical `Z(up), N, E` orientation;
- bounded component-coherence and station/provider health observations;
- one product-owned `DetectorInputPipeline` with typed timing and provenance.

Synthetic product-path evidence now covers packetization, station isolation,
prefix causality, gaps, overlaps, metadata epochs, transport-session changes,
soft-rejection atomicity, component loss and return, scale, polarity, cold
restart equivalence, and metadata-driven component permutation.

The system still has no station-level earthquake detector, P/S phase picker,
event associator, source or magnitude estimator, ground-motion/intensity model,
alert policy, external alert message, background alert service, or desktop UI.
No existing evidence supports an earthquake-warning claim.

## 3. DSP Gate A state

The controlled synthetic/software properties required for the current consumed
representation are substantially complete. The remaining Gate A requirement is
the representative real-record review and resolution of any defects it exposes.

That work is **no longer externally blocked**.

ADR-0031 resolves the two maintainer questions left by the prior terms review:

- the project does not claim that every `CI` data copy is CC BY 4.0;
- archived development uses the direct SCEDC AWS source terms and a conservative
  private/public artifact boundary;
- a smoke, pilot, and staged cumulative retrieval budget is accepted;
- SCEDC S3 is the preferred archive path, with tightly bounded FDSN fallback;
- no additional maintainer approval is required within the accepted caps;
- California and Japanese payloads and derived artifacts remain physically and
  legally separable.

Protected model selection remains gated by the corpus freeze, measured yield,
DSP Gate B, and the registered comparison plan. Those gates do not block the
Gate A development corpus.

## 4. Immediate milestone — minimum Southern California real-record corpus

Implement an availability-first SCEDC corpus path under ADR-0031.

### 4.1 Acquire-only manifest

The S3 route was verified on 2026-08-16 against the live bucket; see
`evidence/reports/2026-08-16-scedc-s3-route-verification.md`. It is reachable
anonymously, needs no AWS SDK, and the key layout is confirmed. Two constraints
that verification added:

- the bucket is **multi-network** — an unfiltered day-prefix listing returns `AZ`
  before `CI`. Filter by network at the S3 prefix and validate the network of
  every acquired object, or the manifest silently takes on another operator's
  attribution obligation;
- object counts bind before bytes. Three-component `HH?` over 240 station-days is
  roughly 8.3 GiB against a 40 GiB cap, so size against the 720-object limit.

All four remaining product key layouts were verified on 2026-08-16; see
`evidence/reports/2026-08-16-scedc-s3-product-key-layouts.md`. The continuous,
StationXML, and catalog builders already in the manifest are confirmed correct
against real objects. Two findings change the shape of the acquisition path:

- **event waveforms and phases are keyed by SCEDC event ID**, not by station, so
  their keys are not constructible offline. They need a catalog-first resolution
  stage, which means the transfer-ready manifest is two passes rather than one
  if it is to cover event products while keeping `network_access_performed`
  meaningful;
- **event objects cannot be network-filtered by key.** One object bundles every
  station that recorded the event, and the network appears nowhere in the name,
  so ADR-0031 §1 attribution for event products is determinable only from record
  headers after retrieval. The manifest schema needs somewhere to record that.

The availability-first path required by ADR-0031 §4 was implemented on
2026-08-16; see `evidence/reports/2026-08-16-scedc-availability-snapshot.md`.
`plan_listings`, `parse_listing_page`, and `reconcile` turn projected sizes into
measured ones, and `network_access_performed` is now derived rather than
hardcoded `false`. Three results carry forward:

- **the smoke station selection was wrong and the snapshot caught it.** `PASC`
  publishes locations `00` and `10`, not the `01` the plan requested, so 6 of 15
  planned objects did not exist. Correcting the location needed no re-listing,
  because the location code follows the channel in the object name and the
  station-day prefix is location-independent;
- the corrected smoke plan measures **138,178,793 bytes** against a 2 GiB cap,
  of which StationXML is 13.7%. `CI_GSC.xml` alone is 15.1 MB, larger than any
  waveform channel-day in the plan, so StationXML is not rounding error;
- at the full Gate A cap the plan needs **978 of 1,000** permitted remote
  operations once listings are counted alongside objects.

Still outstanding for §4.1: a bounded in-tree HTTPS client, so listings are
captured by the project rather than by an external tool.

Before waveform transfer, select 4–8 stable `CI` stations and record:

- exact station, location, and three-component family;
- exact UTC days;
- SCEDC S3 object keys and expected sizes where available;
- StationXML, event catalog, and phase references;
- source-terms identifier and required citations;
- split role and reason for inclusion;
- projected object, byte, and station-day totals.

The manifest must enforce the ADR-0031 budgets before any payload is requested.

### 4.2 Smoke retrieval

Retrieve at most 2 stations × 2 UTC days first. Verify:

- exact object identity and content hashes;
- miniSEED and StationXML admission;
- metadata-epoch and waveform joins;
- catalog/phase-reference joins where applicable;
- source terms and citation emission;
- end-to-end execution through `DetectorInputPipeline`;
- exact requested, received, excluded, and lost exposure.

### 4.3 Gate A pilot

Only after the smoke path succeeds, expand within the accepted cap of 8 stations,
30 days per station, 240 station-days, 720 waveform channel-day objects, 1,000
total remote objects/requests, and 40 GiB transferred.

Use SCEDC S3 by default. FDSN dataselect is a bounded fallback and must never be
polled for near-real-time continuity.

### 4.4 Independent DSP review

Run the original bytes through the product path and compare detector-ready
outputs against independent references for:

- decoded values and sample times;
- response and unit semantics;
- filter and resampler values, grid, validity, and delay;
- component assembly and orientation;
- continuity, reset, health, and unavailable states;
- first-observation, pre-processing-wait, compute, and output timing.

Freeze compact machine-readable comparisons and diagnostic plots. Report every
material deviation and its consequence; do not reduce the review to one blanket
pass/fail result.

## 5. After Gate A

When the representative real-record review passes or affected streams are
explicitly excluded:

1. define versioned `DetectionObservation` and `PhasePick` records;
2. implement one transparent classical causal detector/picker baseline;
3. evaluate it on continuous development exposure, including unmatched
   candidates and hard negatives;
4. close DSP Gate B and freeze the protected comparison;
5. evaluate one production-equivalent learned challenger;
6. continue into multi-hypothesis association.

No protected threshold or architecture tuning may use the protected outcomes.

## 6. Current risks and blocks

### Active scientific risks

- the DSP chain has not yet been independently reviewed on representative natural
  records;
- analyst picks and catalogs are uncertain and incomplete;
- catalog-unmatched exposure is not synonymous with noise;
- observation accumulation and processing delay may consume useful warning time;
- large-event and cross-region behavior remain transfer evidence.

### Engineering risks

- response correction admits only a narrow registered response family;
- metadata refresh and long-running epoch selection remain incomplete;
- transport reconnects currently force a detector-input warmup transient;
- test-support duplication remains high;
- provider/corpus tooling must enforce source-specific terms and aggregate caps,
  not rely on operator discipline.

### External infrastructure block

- hosted GitHub Actions cannot execute until the account billing or spending-limit
  issue is resolved.

This does not prevent local corpus construction, DSP review, or baseline
implementation.

## 7. Material references

Read the planning map first and then the task-specific set:

- `decisions/0030-scientific-corpus-regions.md`
- `decisions/0031-ci-corpus-source-and-retrieval-budget.md`
- `planning/08-detection-and-phase-picking-evidence-plan.md`
- `planning/09-validation-datasets-and-corpus-plan.md`
- `planning/10-independent-streaming-dsp-review-plan.md`
- `planning/11-regional-statistical-power-and-latency-budget.md`
- `evidence/reports/2026-08-16-earthscope-scedc-terms-review.md`

Git history and evidence reports preserve completed milestones; `STATUS.md` is a
current execution cursor, not a changelog.
