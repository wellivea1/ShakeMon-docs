# Project Status

Last updated: 2026-08-14

Terminal status: **Checkpoint — continuation required**

## Current iteration and bounded milestone

- Iteration: 2 — waveform normalization and station health, with the required
  decoder differential boundary complete.
- Completed bounded milestone: the versioned 22-case project-authored
  miniSEED 2/3 corpus against official EarthScope libmseed 3.5.4, including
  exact v2 quality/time mapping and a retained reference-process crash, at
  exact public-code commit
  `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe`, pushed to
  `origin/main`.
- Previous bounded milestone: deterministic immutable-capture replay,
  canonical input-ledger version 1, registered replay faults, and
  capture-regenerating verification at exact public-code commit
  `b18db73d0391b492fa0ef9048537a0a721ee7ec8`.
- Earlier bounded milestone: configured SeedLink-to-immutable-capture seam at
  exact public-code commit
  `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8`.
- Active bounded milestone: join an admitted waveform to exactly one
  StationXML epoch and introduce typed counts-only versus supported or
  explicitly unsupported physical-normalization states.
- Repository: private
  `https://github.com/wellivea1/seismic-code`; local public-code `main`
  tracks `origin/main`.
- Toolchain: pinned Rust 1.97.0 on `x86_64-pc-windows-msvc`.
- Release stage: R0 experimental/offline research. No warning or automated
  protective-action capability exists.
- Owner/operator: GitHub owner `wellivea1`; no public alert operator or
  life-safety authority exists.

## Authoritative software-completion state

`cargo xtask completion-status --json` was run after the matrix update. It
validated the schema, 97 exact rows, identifiers, states, and qualification
flag. It exited 1 by design because software remains incomplete.

Observed result:

- 97 total rows; 96 required and one superseded;
- 20 implemented;
- 13 partial;
- 63 not implemented;
- zero externally blocked;
- zero invalid or stale contract entries;
- `software_complete = false`;
- `operationally_qualified = false`.

Operational qualification remains a separate prospective, independent-review,
legal, governance, and operational program. It cannot be inferred from
software completion, component evidence, or a bounded live seam proof.

## Implemented capability and claim boundary

Implemented product groundwork now includes:

- a Rust modular-monolith workspace with unsafe code forbidden;
- typed provider, logical endpoint, physical peer, session, stream source,
  sequence, UTC, monotonic, evidence-class, and content-hash values;
- version-1 immutable opaque transport envelopes and manifests with bounded
  sizes, no-clobber finalization, hashes, read-back, and preserved readers;
- a bounded asynchronous capture pipeline with explicit backpressure,
  shutdown draining, and fail-closed storage acknowledgement;
- a shared configured SeedLink production runtime used by both `eewctl` and
  `eewd`;
- disabled-provider and daemon dry-run no-connect behavior;
- SeedLink 3/4 plaintext/TLS negotiation, bounded reads, in-process
  reconnect/resume, finite reconnect schedules, and explicit gap, overlap,
  reset, and v3-wrap sequence state;
- exact frame capture and read-back before strict miniSEED 2/3 admission;
- a hash-bound 22-case project-authored miniSEED differential corpus, offline
  stable verifier, and opt-in isolated official-libmseed 3.5.4 oracle covering
  both formats, all six admitted encodings, timing/quality, and malformed
  boundaries;
- per-record post-capture data age and structured acquisition events;
- `eewctl provider capture --frames N` and independent
  `eewctl provider verify` without raw-byte display;
- `eewctl replay run` with original-time, integer-accelerated, and explicit
  step pacing over independently verified immutable captures;
- bounded registered replay fault plans for delay, reorder, duplicate, loss,
  byte corruption, UTC/monotonic clock offsets, stream outage, byte-range
  replacement, and concurrent synthetic identity;
- canonical input-ledger version 1 with raw-segment hashes but no payload
  bytes, atomic no-clobber persistence, strict standalone reading, and exact
  capture-regenerating verification;
- bounded exact StationXML 1.2 preflight and channel-epoch admission;
- deterministic audit-only HTTP/SeedLink/FDSN parsers and transports.

The earlier orphaned-ingestion finding is closed: `eew-ingest` is now
reachable through both product binaries via `eew-core::acquisition`. One
private EPOS-France v3 frame crossed the production CLI path, was finalized and
read back before decode trust, and was independently re-verified with the same
record, chunk, payload, and manifest hashes.

The repository still has no production metadata retrieval/refresh/storage or
waveform-to-epoch join, archive-derived historical replay adapter, typed
physical waveform normalization, three-component/health processing,
scientific decision ledger, detector, picker, associator, locator, magnitude
estimator, ground-motion product, alert policy, signed distribution protocol,
desktop client, installer, or warning capability.

The one live observation is component-only evidence. It is not a provider
latency/continuity benchmark, prospective operation, scientific result, public
corpus authorization, or operational qualification. Official native alerts
remain primary.

The differential result is class-5/6 synthetic/component evidence. It proves
only the registered decoder boundary on one exact official build; it does not
prove comprehensive miniSEED conformance, provider behavior, StationXML
joining, physical units, scientific accuracy, latency, or operations.

## Current gate verdicts

| Gate | Class | Verdict | Evidence or reason |
|---|---|---|---|
| Completion-contract parser | E | pass | Exact schema and 97-row contract validate with zero invalid/stale entries. |
| Completion contract | E | fail | The authoritative command reports 13 partial and 63 unimplemented required rows; its exit 1 is expected. |
| Configured SeedLink waveform input | E | pass | Exact commit `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8`; shared CLI/daemon runtime, deterministic negotiation/reconnect/sequence/failure tests, and one bounded live v3 proof. |
| Exact live capture with receipt/session provenance | E | pass | One 520-byte frame was finalized and read back before miniSEED trust, then independently re-verified byte-for-byte and hash-for-hash. |
| Raw-retention configuration | E | pass for current seam | Enabled live acquisition rejects absent explicit permission or printable basis; disabled and dry-run configurations do not connect. Campaign retention/capacity gates remain incomplete. |
| Bounded backpressure and storage acknowledgement | E | pass | Deterministic queue-saturation and read-back-failure tests are fail-closed and accepted work drains. |
| Complete local repository gate | E | pass | Exact public commit `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe` passed `cargo xtask ci`: 324/324 nextest cases, zero skipped, one compile-fail doctest, the required 22-case offline differential verifier, warning-denied build/lint/docs, both dependency graphs, 23,417 deterministic fuzz-smoke cases over 95 synthetic files, spelling, Actions lint, and TOML formatting. |
| Hosted supported-OS/coverage/sanitizer CI | E | pass on earlier lineage | Run `31762918019` passed Linux, Windows, macOS, coverage, dependency policy, repository/Rust lint, and five sanitizer jobs at exact Phase A commit `1a0412ac9930370b5d812b1a86755f161435710b`. Hosted evidence for the current differential commit has not been observed. |
| Bounded StationXML snapshot and epoch admission | E | pass | Class-6 synthetic boundary evidence; complete XSD, live retrieval, and waveform join remain insufficient. |
| Official-libmseed differential boundary | E | pass with retained negative reference result | Exact public commit `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe`; 12 admitted format/encoding cases agree exactly on compared semantics, three cases are mutually rejected, six are explicitly project-stricter, one exact reference process crashes while project preflight rejects safely, and zero outcome is unexplained. Evidence is class 5/6 only. |
| Deterministic captured replay | E | pass | Exact commit `b18db73d0391b492fa0ef9048537a0a721ee7ec8`; original-time, accelerated, and step modes repeat to exact canonical bytes and are reachable through `eewctl`. |
| Registered replay faults | E | pass | All nine version-1 operations, explicit drops, immutable-input isolation, strict conflicts/ranges/targets, and repeated hashes pass class-5/6 tests. |
| Capture-regenerating ledger verification | E | pass | Synthetic faulted and retained private capture ledgers regenerate byte-for-byte from independently verified captures; no raw payload is serialized or displayed. |
| DP-1 complete stream identity | E | insufficient evidence | Transport and waveform identity are complete for the current capture; no metadata-epoch join or physical sample identity exists. |
| DP-5 duplicate handling | E | insufficient evidence for samples | Reconnect overlap frames are explicitly reported and skipped; packet/sample normalization and duplicate policy do not exist. |
| DP-14 canonical replay | E | pass for input boundary | Canonical input-ledger version 1 binds ordered capture hashes, original and virtual clocks, configuration, actions, and fault provenance; full scientific decisions remain SC-CR-05 work. |
| Provider latency/continuity target | R/S | insufficient evidence | One 3.5133813-second data-age observation cannot establish a distribution, continuity, or provider performance. |
| Scientific R/S gates | R/S | not run | No scientific processing exists. |
| Public-candidate C gates | C | not run | No frozen warning candidate, prospective exposure, or independent review exists. |

## Exact seam evidence

The bounded live proof used:

- provider `epos-france`;
- logical endpoint
  `seedlink3+plaintext://rtserve.resif.fr:18000`;
- physical peer `129.88.201.40:18000`;
- subscription `SEEDLINK:FR_ABJF:00HH?.D`;
- session `seedlink-18936-1786689878547653000-1`;
- sequence `4344776`;
- receipt UTC `1786689881913381300` ns;
- receipt monotonic `3365822700` ns;
- exact payload length 520 bytes;
- record ID
  `ca5320fc659951615460899a0a186dfe7ce40d641ff427490938678e104605d3`;
- chunk ID
  `a8228f836112d4eadadf37c718b59388518240bedd174654ccd3d8bfafdaac61`;
- payload SHA-256
  `c93219ba0befb907697f255b4662d579349eb30761d277cafe2029ac21e73a1b`;
- manifest SHA-256
  `4de7d04545460be5466bb0ccd1fe9b63f68e288245d740151c6616f48fa8c98c`;
- admitted stream `FDSN:FR_ABJF_00_H_H_Z`;
- data age 3,513,381,300 ns and timing quality 100;
- one connection, zero transport failures, reconnects, overlaps, gaps, or
  resets; stop reason `frame_limit`.

The private capture remains outside both repositories at
`C:\Users\Guardian\AppData\Local\Temp\eew-seam-proof-20260814-001`.
The temporary live configuration was deleted. No provider raw byte is recorded
in this status or the Git repositories.

## Blockers and changed risks

No external input blocks the first waveform-to-epoch join and typed
normalization seam. Later external boundaries remain:

- provider/network-specific rights and attribution review before sharing any
  reusable waveform corpus beyond the private development boundary;
- authorship/employer clearance, complete notices/SBOM, security review, and
  qualified legal approval for public source export;
- an operator entity, funding, support, liability allocation, signing keys,
  and deployment accounts for public or signed activation;
- representative hardware/facilities for measured resource, audio,
  sleep/wake, GPU, and protective-action qualification;
- elapsed prospective exposure, independent review, and safety/governance
  approval for operational qualification.

Current technical risks:

- the selected SeedLink 3 transport is plaintext and has no server
  authentication;
- resume state survives reconnects only within one process and is not durable
  across daemon restart;
- the current profile is single-station so SeedLink v3 source attribution is
  unambiguous before decode;
- repeated/reordered overlap frames are explicitly reported and skipped rather
  than finalized twice;
- a malformed frame rejected at the framing boundary is not an accepted raw
  record;
- one live frame supplies no long-run continuity, capacity, clock, outage, or
  excluded-exposure evidence;
- metadata retrieval/refresh/storage and waveform-epoch joining are absent;
- pre-1.0 seismic decoders remain a structurally-valid-but-wrong interpretation
  risk outside the 22 registered differential cases; complete StationXML XSD
  conformance evidence remains absent;
- the exact Windows official-libmseed reference build crashed on one declared-
  length fault, so it remains an isolated development oracle rather than an
  in-process fallback; other platform/build behavior is unobserved;
- archive-derived historical replay lacks a versioned adapter and explicit
  modeled-arrival/evidence provenance;
- canonical corpus/snapshot identity and new v2 quality comparisons pass on
  the pinned Windows target but have not been observed in hosted Linux or
  macOS CI for the current commit;
- replay byte-range replacement is a transport fault surrogate, not decoded
  sample clipping or saturation detection;
- no confirmed same-region secondary provider exists;
- release provenance and hosted evidence for the current differential commit
  remain incomplete.

## Standing-lane health

- Capture/integrity: exact configured live capture, finalized read-back,
  independent verification, bounded backpressure, and disabled fail-closed
  behavior pass. Replay regenerates ledgers from the same immutable bytes.
  Long-run capture/capacity/retention monitoring is not run.
- CI/replay/evidence: exact code commit
  `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe` passes every local gate with
  324 tests, the 22-case offline differential verifier, and 23,417
  deterministic fuzz-smoke cases. Deterministic captured replay and the
  required decoder differential corpus are complete.
- Security/licensing: no committed credentials observed; GPL declarations and
  both dependency-policy graphs pass. External Apache-2.0 libmseed remains
  unvendored and unlinked. Plaintext transport, the retained reference crash,
  and release review remain explicit risks.
- Documentation/schema: ADR-0027, ADR-0028, matrix, differential human/machine
  reports, and this status agree on the decoder gate, negative result,
  input-only ledger boundary, and class-5/6 claim limit.

## Current evidence paths

- Completion contract:
  `internal/implementation/software-completion-matrix.md`
- Official-libmseed differential report:
  `internal/evidence/reports/2026-08-14-libmseed-differential-corpus.md`
- Machine-readable differential evidence:
  `internal/evidence/reports/2026-08-14-libmseed-differential-corpus.json`
- Deterministic capture-replay report:
  `internal/evidence/reports/2026-08-14-deterministic-capture-replay.md`
- Machine-readable replay evidence:
  `internal/evidence/reports/2026-08-14-deterministic-capture-replay.json`
- Canonical replay decision:
  `internal/decisions/0028-canonical-capture-replay-and-ledger-v1.md`
- SeedLink capture-seam report:
  `internal/evidence/reports/2026-08-14-seedlink-capture-seam.md`
- Machine-readable capture-seam evidence:
  `internal/evidence/reports/2026-08-14-seedlink-capture-seam.json`
- Initial-region decision:
  `internal/decisions/0026-initial-region-and-provider.md`
- Production seismic standards decision:
  `internal/decisions/0027-production-seismic-standards-boundary.md`
- Independent implementation review:
  `internal/evidence/reports/2026-08-14-independent-implementation-review.md`
- SeedLink/miniSEED admission report:
  `internal/evidence/reports/2026-08-13-seedlink-miniseed-admission.md`
- StationXML admission report:
  `internal/evidence/reports/2026-08-14-stationxml-admission.md`
- Phase B selection report:
  `internal/evidence/reports/2026-08-13-current-region-provider-selection.md`
- GPL evidence:
  `internal/evidence/reports/2026-08-13-gplv3-adoption.md`

## Next bounded action

Implement the first typed normalization seam:

1. join an `AdmittedMiniSeedRecord` to exactly one matching StationXML channel
   epoch by canonical source and the complete record interval, failing closed
   on missing, ambiguous, or epoch-crossing metadata;
2. retain raw-record, metadata-snapshot, epoch, response, parser, units,
   timing-quality, and sample provenance in the joined observation;
3. preserve original counts independently of physical conversion;
4. define typed acceleration, velocity, and displacement units and emit
   physical values only when the admitted sensitivity/response and unit chain
   support the conversion; otherwise emit an explicit non-physical reason; and
5. test epoch boundaries, identity mismatch, unknown/mismatched units, missing
   calibration, invalid gain, non-finite output, deterministic replay, and the
   no-silent-unit-assumption invariant before the next component-grouping step.

Do not consume decoded samples in scientific processing until the exact
metadata join and typed physical-unit admission boundary pass.
