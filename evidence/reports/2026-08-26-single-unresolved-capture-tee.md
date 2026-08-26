# Single-unresolved acquisition/capture-tee composition

## Identity

- Date: 2026-08-26
- Gate IDs: SC-RA-05, SC-RA-06, SC-CR-09, SC-RS-03, SC-RS-09, and
  software-only G08/G09/G10 evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/code review
- Public implementation: commit
  `30af8710fa08e7cb523d0846705308548f3dd1f0`, PR #118, merged at
  `6636fc57b390b4f8f3901cc0b42e7d770c322299`, exact tree
  `aa2c01b58928ab541275a972af6e1def7dae8522`
- Governing decision: ADR-0061, retaining ADR-0060, ADR-0059, ADR-0028,
  ADR-0026, ADR-0002, and ADR-0045
- Machine report SHA-256:
  `146a979984d47d89135924d6ee164bfd0816a51da8ae90ef6df8b7659f70db91`
- Provenance inventory SHA-256:
  `fef9ea7dfe0d5792372ecb6b1d77460ac9b7e41578104d83bac388dca759f0d6`

The source and merge commits have the same tree. That exact tree completed the
local aggregate before publication. The package is a local-mock composition,
not production provider wiring and not a live campaign.

## Implemented boundary

`capture_session` now submits through a private generic sink. Its released
adapter remains a cloned `PipelineClient`, so the public `run_seedlink_capture`
signature, `eewd`, `eewctl`, configuration, SeedLink summary schema 2, and
existing events retain the serial format-1 path.

The separately constructible `SingleUnresolvedCaptureTeeIngress` owns an
ADR-0060 tee over empty, identity-distinct raw and ledger roots. It refuses any
registration whose maximum in-flight count or either branch queue capacity is
not exactly one. Capacity projection therefore still occurs with zero
unresolved writes, and the next record is not read while persistence is active.
This preserves ADR-0059's current file/temporary-object arithmetic and makes no
throughput or latency improvement claim.

One stamped record is durably admitted and offered priority-first. The wrapper
waits for the same ordinal's durable ordered resolution. Acquisition succeeds
only when the priority fingerprint is `verified` and raw persistence is
`persisted`. The persisted reference is strictly reconstructed as the released
capture receipt only after schema, evidence class, hashes, names, payload
identity, and admission fingerprint checks.

Only that success returns to `capture_session`. Sequence counters, the
process-local resume cursor, captured record/byte counters, waveform
observation, the metadata-facing `Captured` event, and post-capture storage
checks therefore remain after durable two-branch success.

Any other terminal pair is `CaptureTeeBranchLoss`. The acquisition sequence
tracker is restored, resume and captured counters do not advance, no `Captured`
event is emitted, and intake remains stopped. If persistence succeeded while
priority failed, the exact raw receipt is retained as raw-only evidence and
never reaches metadata or science. If persistence failed, no raw capture is
present.

An overlap skipped before submission and a pre-write capacity refusal create
no tee admission. The version-1 ledger still does not claim to represent those
exposures, gaps, reconnects, or resume resets.

## Shutdown, cancellation, and result shape

The integration result is
`eew.capture-tee.single-unresolved-shutdown/1`. Its fixed counters cover
admission, resolution, acquisition commit, branch loss, raw-only retention,
caller cancellation after admission, priority verification, and persistence.
It retains the last resolution object identity but no payload. Provider contact,
scientific processing, warning capability, and complete exposure are fixed
false.

Explicit shutdown drains the tee, requires a normally finalized ledger, and
cross-checks every persisted reference against exact raw capture. A successful
summary requires no unreferenced raw object and exact agreement among wrapper,
ledger, and capture counts.

If a caller cancels after admission while waiting for completion, the wrapper
keeps the pending admission. Shutdown drains and reports that resolution, but
does not release it to acquisition. If cancellation occurs during the durable
admission write, the underlying tee cannot safely forward unknown work or write
a normal final. Shutdown returns typed recovery-required state; the released
recovery API writes shutdown-incomplete outcomes without guessing branch
success. Already-started blocking filesystem work remains non-cancellable.

## Deterministic tests and failure modes

Twelve new test functions exercise thirteen registered cases:

- strict released-receipt round trip and rejection of an unknown evidence
  class;
- constructor refusal above one unresolved record or one slot per branch;
- verified-plus-persisted success, exact raw read-back, normal final, and exact
  cross-check;
- priority failure with raw-only retention and permanent intake stop;
- persistence failure with no raw object and permanent intake stop;
- caller cancellation after admission, with durable resolution consumed only
  during shutdown and never released to acquisition;
- caller cancellation during admission, an open ledger, typed recovery-required
  shutdown, and non-guessing recovered final;
- local SeedLink acquisition success with exactly one `Captured` event and
  resume advancement;
- priority and persistence losses with sequence rollback, no resume advancement,
  no captured byte/record count, and no `Captured` event;
- duplicate/overlap skip before a second admission; and
- pre-write capacity stop with zero admissions and zero raw captures.

The existing serial acquisition suite passes unchanged except for borrowing its
private sink mutably. Existing ADR-0060 queue, failure, timeout, and recovery
tests also remain green. All frames are project-authored fixtures; no network or
provider data is involved.

## Exact local aggregate

Exact tree `aa2c01b58928ab541275a972af6e1def7dae8522` completed one uninterrupted
`cargo xtask ci` on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,518/1,518 registered Rust nextest cases passed, zero failed or skipped;
- 394 affected `eew-capture`/`eew-core` unit and integration cases passed in a
  separate focused run;
- the one receipt-conversion, six ingress, and five acquisition-composition
  tests passed;
- 251/251 selected locked offline Python tests passed with zero failures or
  skips; the one caller-supplied-StationXML-XSD boundary test was explicitly
  deselected;
- Ruff format/lint over 35 files and strict mypy over 33 source/test files
  passed;
- 22 EarthScope libmseed differential cases passed;
- 29,955 deterministic offline fuzz-smoke executions over 133 corpus files and
  51,039 bytes passed, with corpus-set SHA-256
  `7e2f94395068a9d71a818b163038191ac2a6f4b8ca50b323be62dbeac7df83ce`;
  and
- root/fuzz formatting, checks, strict Clippy, doctests, rustdoc, dependency
  policy, bundled-context verification, spelling, workflow, and TOML gates
  passed.

The aggregate used no network, provider endpoint, provider raw data, or private
capture data.

## Dependency, licensing, and provenance

The package adds no third-party dependency, broker, database, service, or
sidecar. It changes no provider-terms, redistribution, patent/FTO, privacy,
credential, or public-source boundary. It does not authorize a provider
request, retention policy, or live campaign.

The fresh immutable provenance inventory at
`evidence/reports/2026-08-26-single-unresolved-capture-tee-provenance.json` is
schema 2, 1,211,169 bytes, and contains 568 records: 15 workspace components,
505 locked Cargo packages, 35 locked Python packages, 22 curated records, and
six internal references. It is not a release SBOM, legal opinion, notice
bundle, or reproducible-build attestation.

## Hosted observation

GitHub Actions run `32980937732` for PR #118 created all 13 expected jobs. Every
job had runner ID 0, executed zero steps, and carried the account
payment/spending-limit annotation. The run supplies no Linux, macOS,
additional-Windows, sanitizer, or coverage evidence and is neither a code pass
nor a code failure.

## Verdict, limits, and next action

The ADR-0061 local composition engineering slice passes at evidence classes 5
and 6. It re-proves SC-RA-05, SC-RA-06, and SC-RS-09 for the new boundary but
changes no matrix state. SC-CR-09 and SC-RS-03 remain `partial`; completion
counts remain 21 implemented, 25 partial, and 50 not implemented.

G08 remains no-go because the composed path is local-mock only and the durable
ledger still lacks complete pre-admission, duplicate/conflict, gap, reconnect,
resume-reset, and product-invalidation exposure. G09 remains no-go because no
reference-filesystem abrupt-process-exit drill ran. G10 remains no-go because
independent security and operations review is absent. No R, C, scientific,
warning, throughput, latency, or operational gate is satisfied.

Production integration still requires strict ledger-root configuration,
reservation-aware multi-inflight original/finalized/file accounting, explicit
active temporary-object ownership, ordered contiguous resume, downstream
metadata/product invalidation, reference-host capacity and recovery drills,
provider rights, retention/deletion, incident ownership, and independent
review.

The next bounded action is to register and implement reservation-aware
multi-inflight capture accounting under project-authored local fixtures before
any production wiring.
