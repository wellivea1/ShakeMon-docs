# Project Status

Last updated: 2026-08-17

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Observed public-code `main`: `f7cb5ad`
  (`Add bounded SCEDC catalog parsing and station-window screening`).
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Observed internal-record `main` before this update: `a43f6180aebd247e480d4d032e72fdfa5f9c10e5`
  (`Record merged HTTPS phase and next acquisition slice`).
- Governing corpus and retrieval decision: ADR-0031.
- Current stage: **Iteration 3 — representative-real-record portion of DSP Gate A**,
  with a private smoke corpus acquired and record admission complete.
- Release stage: **R0 experimental/offline research**.
- Project-authored code license: **GPL-3.0-only**.
- Software complete: **false**.
- Operationally qualified: **false**.
- Warning capability: **absent**.

The current head was locally validated on Rust 1.97.0 with `cargo xtask ci`;
507 tests passed with warning-denied Clippy and formatting.
Hosted GitHub Actions remains unable to start jobs because of the account billing
or spending-limit condition. The current evidence is therefore local and
Windows-only, not hosted cross-platform evidence.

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
- one product-owned `DetectorInputPipeline` with typed timing and provenance;
- deterministic SCEDC corpus manifests under source-specific terms and ADR-0031
  caps;
- bounded `ListObjectsV2` planning, parsing, reconciliation, and measured transfer
  budgeting;
- a reusable product-owned one-shot HTTPS client with platform-trust TLS 1.2/1.3,
  strict HTTP/1.1 framing, monotonic deadlines, byte and header limits, exact
  URL/host/target binding, phase evidence, and no retry, redirect, proxy,
  authentication, compression, connection reuse, early data, or plaintext
  fallback;
- `eew-scedc-manifest fetch-listings`, which obtains only listing XML metadata,
  binds every response to an exact planned prefix, and promotes a complete output
  directory through a sibling staging-directory rename.

Synthetic product-path evidence covers packetization, station isolation, prefix
causality, gaps, overlaps, metadata epochs, transport-session changes,
soft-rejection atomicity, component loss and return, scale, polarity, cold
restart equivalence, and metadata-driven component permutation.

The system still has no station-level earthquake detector, P/S phase picker,
event associator, source or magnitude estimator, ground-motion/intensity model,
alert policy, external alert message, background alert service, or desktop UI.
No existing evidence supports an earthquake-warning claim.

## 3. HTTPS listing phase — completed

The merged phase closes the external-listing-client gap in the acquire-only
manifest path.

A local metadata-only smoke execution against `scedc-pds` reported:

- 7 planned and 7 actual HTTPS requests;
- 22 of 25 smoke-stage remote operations after counting future object GETs;
- zero SCEDC object payload requests;
- zero redirects and retries;
- no proxy or plaintext fallback;
- TLS 1.3 with per-request leaf-certificate SHA-256 evidence;
- exact response-prefix binding;
- 138,178,793 measured bytes;
- `transfer_ready: true`;
- deterministic manifest verification with `status: ok`;
- no retained listing response bodies in the default run;
- no staging directory left after promotion.

The in-tree observation matched the earlier external-client listing results for
prefixes, object counts, response sizes, and the resolved transfer total.

This evidence establishes the bounded metadata path only. It does not establish
SCEDC object-body integrity, miniSEED or StationXML admission, DSP correctness,
detector accuracy, provider qualification, or warning capability.

## 4. DSP Gate A state

The controlled synthetic/software properties required for the current consumed
representation are substantially complete. The remaining Gate A requirement is
the representative real-record review and resolution of any defects it exposes.

That work is not externally blocked by licensing, retrieval volume, credentials,
or listing transport:

- SCEDC AWS is the preferred archive route;
- no credentials are required for the accepted public path;
- source-specific terms and a conservative private/public artifact boundary are
  recorded in ADR-0031;
- the corrected smoke plan selects `CI.GSC` and `CI.PASC.00` for two UTC days;
- object existence and sizes are measured;
- the smoke-stage byte and operation budgets pass.

Protected detector or picker selection remains gated by the corpus freeze,
measured yield, DSP Gate B, and a registered comparison. Those later gates do
not block the Gate A development smoke.

## 5. Immediate next slice — StationXML join and product-path execution

The streaming acquisition primitive, the 15-object smoke corpus, and
record-level miniSEED admission are complete; see
`evidence/reports/2026-08-17-real-record-acquisition-and-first-gate-a-defect.md`.

Established so far:

- 138,178,793 bytes acquired, exactly matching the measured manifest total,
  every identity taken from the manifest;
- 230,417 records admitted through the production path with **zero rejections**;
- one Gate A defect found and fixed: exact-equality continuity classified
  sub-sample timing quantization as 50,629 discontinuities, 24,182 of them on
  channel-days with exactly complete coverage.

The corpus lives outside the repository at a private path and is not
redistributable.

**Blocked:** real StationXML cannot be admitted. The pinned `stationxml-rs`
0.2.4 rejects SCEDC documents with `duplicate field Type`; FDSN allows
`Channel/Type` unbounded and SCEDC uses it (1,743 elements across 580 channels
in `CI_GSC.xml`). 0.2.4 is the latest published version.

This is a difficult bug, not an external blocker, and needs no maintainer
input. The next action is to replace the `stationxml-rs` decode with a bounded
in-tree reader over `quick-xml`, which is already pinned and already used for
the document preflight. The retained field set is narrow — channel epochs,
response stages, units, sensitivity, orientation, sample rate, epoch bounds — so
this does not mean reimplementing StationXML.

Until that lands there is no metadata epoch join, no real
`DetectorInputPipeline` execution, and no Gate A verdict.

Remaining before a Gate A verdict:

1. resolve the StationXML decoder blocker, then verify that every selected
   waveform record has exactly one applicable metadata epoch;
2. *(done)* the 2017 catalog is parsed and screened. It shows the smoke corpus
   has **no usable detection target**: largest M1.92, nearest 68 km. Phase F
   must select pilot station-days against the catalog for event content, not
   only for coverage;
3. execute at least one complete real three-component station-day through
   `DetectorInputPipeline`, retaining input and output hashes, grid, delay,
   units, validity, component basis, lineage, health, and timing;
4. run the independent Python comparison from `planning/10` and issue an honest
   per-stream verdict.

`CI.GSC` 2017-011 is the better first candidate for step 3: all three components
report exactly complete coverage on that day, so a first product-path execution
is not simultaneously exercising the 400–500 s `PASC` outages.

## 6. Current risks and blocks

### Active scientific risks

- the DSP chain has not been independently reviewed on representative natural
  records;
- analyst picks and catalogs are uncertain and incomplete;
- catalog-unmatched exposure is not synonymous with noise;
- observation accumulation and processing delay may consume useful warning time;
- large-event and cross-region behavior remain transfer evidence.

### Engineering risks

- the new HTTPS body-buffering API is appropriate for listing metadata, not large
  archive objects;
- response correction admits only a narrow registered response family;
- metadata refresh and long-running epoch selection remain incomplete;
- transport reconnects currently force a detector-input warmup transient;
- provider/corpus tooling must keep source-specific terms and aggregate caps
  mechanically enforced;
- output staging uses process-ID-derived names and fails closed on a stale-name
  collision; it does not silently delete an unexplained pre-existing staging
  directory.

### External infrastructure block

- hosted GitHub Actions cannot execute until the account billing or spending-limit
  issue is resolved.

This does not prevent local object acquisition, miniSEED admission, DSP review,
or baseline development on the Rust-capable machine.

## 7. Material references

Read the planning map first and then the task-specific set:

- `decisions/0030-scientific-corpus-regions.md`
- `decisions/0031-ci-corpus-source-and-retrieval-budget.md`
- `planning/09-validation-datasets-and-corpus-plan.md`
- `planning/10-independent-streaming-dsp-review-plan.md`
- `planning/11-regional-statistical-power-and-latency-budget.md`
- `evidence/reports/2026-08-16-scedc-availability-snapshot.md`
- `evidence/reports/2026-08-16-earthscope-scedc-terms-review.md`

Git history and evidence reports preserve completed milestones; `STATUS.md` is a
current execution cursor, not a changelog.
