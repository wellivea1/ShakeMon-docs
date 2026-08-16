# Project Status

Last updated: 2026-08-16

Terminal status: **Checkpoint — continuation required**

## 1. Repository state

- Public code repository: private `wellivea1/seismic-code`.
- Observed public-code `main`: `eddba61c699726d0b6be8a225adca51ae5cefd96`
  (`Add bounded in-tree HTTPS client for SCEDC listings`).
- Internal record repository: private `wellivea1/seismic-code-internal`.
- Observed internal-record `main` before this update: `328f9e0bbd240eb3521aa00b53580dad726f5207`
  (`Record the bounded SCEDC availability snapshot`).
- Governing corpus and retrieval decision: ADR-0031.
- Current stage: **Iteration 3 — representative-real-record portion of DSP Gate A**.
- Release stage: **R0 experimental/offline research**.
- Project-authored code license: **GPL-3.0-only**.
- Software complete: **false**.
- Operationally qualified: **false**.
- Warning capability: **absent**.

The merged HTTPS phase was locally validated on Rust 1.97.0 with
`cargo xtask ci`; 487 tests passed with warning-denied Clippy and formatting.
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

## 5. Immediate next slice — streaming exact-object acquisition primitive

Do **not** implement the smoke downloader by increasing the current in-memory
HTTPS body limit. The next bounded code slice is a reusable streaming response
sink, followed by one exact-object acquisition primitive.

### 5.1 Required transport behavior

Extend the product-owned HTTPS boundary so a successful response body can be
streamed incrementally to a caller-owned sink while preserving the existing
one-shot security and evidence contract.

Required properties:

- the buffered metadata API remains available and behaviorally unchanged;
- content-length, chunked, and connection-close framing remain strictly bounded;
- the sink receives only decoded HTTP body bytes, never response-header or chunk
  framing bytes;
- the caller supplies an exact maximum and, when known, an expected body size;
- bytes written, SHA-256, declared content length, HTTP phase timing, and final
  status are returned without retaining the whole payload in memory;
- a sink error, timeout, truncation, size mismatch, framing error, TLS failure, or
  evidence failure leaves no promoted object;
- no retry, redirect, proxy, credential, decompression, connection reuse, or
  plaintext fallback is introduced;
- no blocking transport work runs directly on a Tokio executor thread.

### 5.2 Local storage behavior

The first filesystem sink must:

1. create a same-directory temporary file with create-new semantics;
2. stream and hash bytes once;
3. verify exact received size against the resolved manifest;
4. record the provider ETag as an identifier but not assume it is an MD5 digest;
5. flush and `sync_all` the temporary file;
6. promote without replacing an existing object;
7. sync the containing directory where the platform permits it;
8. remove or clearly quarantine an incomplete temporary file after ordinary
   failures;
9. preserve an explicit Windows directory-durability limitation rather than
   claiming identical power-loss semantics on all filesystems.

### 5.3 First execution scope

After local gates pass, execute **one object only** before building the complete
15-object smoke downloader:

- consume the resolved smoke manifest, not a hand-written URL;
- select one exact continuous-waveform object;
- issue one anonymous direct HTTPS GET;
- require HTTP 200 and no forbidden response properties;
- require received size to equal the manifest's measured size;
- persist exact source key, size, ETag, SHA-256, TLS evidence, timing, terms ID,
  evidence population, and private storage namespace;
- run bounded miniSEED admission on the completed file;
- do not yet run the full `DetectorInputPipeline` or claim representative-record
  review completion.

A separate local TLS test must cover a multi-read body, sink failure after partial
write, truncation, overrun, exact-size success, and no-clobber promotion. The
existing live listing observation is not a substitute for this test.

### 5.4 Exit condition

This slice is complete only when:

- `cargo fmt --all` and `cargo xtask ci` pass;
- the streaming path and failure cases pass on a Rust-capable machine;
- one bounded live continuous-waveform object is retrieved under the smoke
  manifest and admitted as miniSEED;
- the downloaded payload remains private and outside Git;
- the report says exactly what was and was not established;
- no full-corpus, DSP, detector, or warning claim is made.

Then proceed to the complete 2-station × 2-day smoke acquisition, StationXML
admission and epoch joins, catalog parsing, and product-pipeline review.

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
