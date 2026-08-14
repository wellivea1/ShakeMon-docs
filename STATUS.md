# Project Status

Last updated: 2026-08-14

Terminal status: **Checkpoint — continuation required**

## Current iteration and bounded milestone

- Iteration: 0 — charter, legal/data reality, region/provider decision, and
  architecture foundations.
- Milestone: Phase C bounded SeedLink 3/4, strict miniSEED 2/3, and bounded
  StationXML 1.2 channel-epoch admission are complete; configured production
  transport and exact-capture integration are the next bounded slice.
- Initial orientation point: clean `main` at
  `6a229fbab8d82bbe951b4d3a33ca46757d3c5f5a`, with no remote or tags.
- Repository: private `https://github.com/wellivea1/seismic-code`; local `main`
  tracks `origin/main` and the complete pre-existing history is pushed.
- Product tracking: milestone `v0.1 Experimental Software Complete` with six
  dependency-ordered issues; it does not represent operational qualification.
- Toolchain: pinned Rust 1.97.0 on `x86_64-pc-windows-msvc`.
- Owner/operator: GitHub owner `wellivea1`; no public alert operator or
  life-safety authority exists.

## Authoritative software-completion state

Run `cargo xtask completion-status --json`. The command reads
`internal/implementation/software-completion-matrix.md`, validates its schema,
row count, identifiers, unique rows, exact states, and qualification flag, then
exits nonzero until every required software row is implemented.

Observed current result:

- 97 total rows; 96 required and one superseded;
- 16 implemented;
- 15 partial;
- 65 not implemented;
- zero software rows classified externally blocked;
- zero invalid or stale contract entries;
- `software_complete = false`;
- `operationally_qualified = false`.

Operational qualification remains a separate prospective, independent-review,
legal, governance, and operational program. It cannot be inferred from
software completion or synthetic evidence.

## Implemented capability and claim boundary

Implemented product groundwork:

- a Rust modular-monolith workspace with unsafe code forbidden;
- typed provider, endpoint, session, stream-source, sequence, UTC, monotonic,
  evidence-class, and content-hash domain values;
- version-1 immutable opaque transport envelopes and manifests with bounded
  sizes, no-clobber finalization, hashes, read-back, and failure tests;
- a bounded asynchronous capture pipeline with explicit backpressure,
  shutdown draining, and structured local health;
- `eewctl` configuration, diagnostics, deterministic fixture capture, and
  verification;
- a provider-disabled `eewd` background process with dry-run behavior;
- deterministic audit-only HTTP/SeedLink/FDSN parsers and transports.
- a pure-Rust `eew-ingest` boundary with byte-exact bounded SeedLink 3/4
  frames, explicit station sequence diagnostics, and strict provenance-bearing
  miniSEED 2/3 waveform admission;
- bounded exact StationXML 1.2 preflight and panic-contained decoding with
  retrieval/parser provenance, response support classification, canonical FDSN
  channel identities, and non-overlapping start-inclusive/end-exclusive epochs.

Audit tooling and the parser/admission boundaries are supporting components,
not a production acquisition path. The repository still has no configured/live
waveform or metadata adapter, metadata refresh/storage/waveform join, canonical
replay/decision ledger, waveform normalization, detector, picker, associator, locator,
magnitude estimator, ground-motion product, alert policy, signed distribution
protocol, desktop client, installer, or warning capability.

**`eew-ingest` is not reachable from any product binary.** The independent
review of 2026-08-14 established that the crate holding every seismic capability
has exactly one workspace consumer — `xtask`, for a fuzz target. `apps/eewd`
depends on `eew-capture` and `eew-core`; `apps/eewctl` depends on `eew-core`.
Neither references `eew-ingest`, and `apps/eewd/src/main.rs:91` still starts the
synthetic `GroundworkPipeline`. Phase C has therefore produced a horizontal
slice: an ingestion library and a capture pipeline that both exist and have
never been connected. This is a wiring gap rather than a defect in either half,
but it blocks `SC-CR-01` and every phase after C.

Release stage remains R0 experimental/offline research. Automated protective
action is disabled by absence and by policy. Official native alerts remain the
primary alert source.

## Current gate verdicts

| Gate | Class | Verdict | Evidence or reason |
|---|---|---|---|
| Completion-contract parser | E | pass | Five focused Rust tests cover incomplete, complete-but-unqualified, external-only, stale-state, and deleted-row cases. |
| Completion contract | E | fail | Authoritative command reports 15 partial and 65 unimplemented required rows. |
| Complete local repository gate | E | pass | Last full `cargo xtask ci` at the committed tree: 278/278 nextest cases, one compile-fail doctest, warning-denied build/lint/docs, both dependency graphs, 23,417 deterministic fuzz-smoke cases over 95 synthetic corpus files, spelling, Actions lint, and TOML formatting. The working tree now runs 300/300 nextest cases including the untracked transport work; the full aggregate has not been re-executed against it. |
| Hosted supported-OS/coverage/sanitizer CI | E | pass | Exact Phase A commit `1a0412ac9930370b5d812b1a86755f161435710b` passed run `31762918019`: Linux, Windows, and macOS tests; coverage; dependency policy; repository and Rust lint; and all five sanitizer jobs. |
| GPL project-license consistency | E | pass | Root `LICENSE` is 35,149 bytes with SHA-256 `3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986`; all seven workspace packages declare `GPL-3.0-only`. |
| Bounded SeedLink framing and miniSEED admission | E | pass | Class-6 synthetic evidence: 23 focused tests, 512 arbitrary-byte cases, warning-denied Clippy, exact v3/v4 framing, declared-format enforcement, strict v2/v3 admission, panic containment, and complete repository gate. No live adapter or provider claim. |
| Bounded StationXML snapshot and epoch admission | E | pass | Class-6 synthetic evidence: 18 focused StationXML tests, 512 arbitrary-byte cases, six-seed/1,498-case fuzz smoke, strict root/time/resource/geometry/response checks, panic containment/count cross-checks, and non-overlapping epoch lookup. No full-XSD, live-retrieval, or provider claim. |
| DP-1 complete stream identity | E | insufficient evidence | Synthetic identity/capture types exist; no production packet and metadata-epoch path exists. |
| DP-5 duplicate handling | E | insufficient evidence | Capture duplicate behavior is tested; no packet/sample normalization path exists. |
| DP-14 canonical replay | E | insufficient evidence | Fixtures are deterministic; no canonical decision ledger or replay engine exists. |
| Phase B development-region selection | E | pass | Bounded current metadata and short waveform observations support metropolitan France with direct EPOS-France as the initial experimental development path; evidence class 6, with no general latency or qualification claim. |
| Provider latency/continuity target | R/S | insufficient evidence | Two short non-simultaneous record-summary samples cannot establish general latency, continuity, or provider performance. |
| Scientific R/S gates | R/S | not run | No scientific processing exists. |
| Public-candidate C gates | C | not run | No frozen warning candidate, prospective exposure, or independent review exists. |

Evidence class for the Phase A tests and the current parser/admission milestones
is class 6 (component tests and analytical reasoning). It makes no latency,
accuracy, reliability, compatibility, continuity, or provider claim.

## Blockers and changed risks

No external input blocks the next software milestone. The following inputs
remain external boundaries for later activation or qualification:

- provider/network-specific rights and attribution review before sharing any
  reusable waveform corpus beyond the private development boundary;
- authorship/employer clearance, complete notices/SBOM, security review, and
  qualified legal approval for any public source export;
- operator entity, funding, support, liability allocation, signing keys, and
  deployment accounts for public or signed service activation;
- representative hardware/facilities for measured resource, audio, sleep/wake,
  GPU, and protective-action qualification;
- elapsed prospective exposure, independent review, and safety/governance
  approval for operational qualification.

The earlier one-use audit registrations and results remain immutable historical
evidence. The current operator request supplies standing authorization for
controlled, legally accessible public-provider metadata probes within documented
rate, retention, credential, and safety bounds; it does not grant waveform
redistribution rights or authorize public warning operation.

Metropolitan France with direct EPOS-France SeedLink is now the selected first
development path. Southern California `CI` through authenticated EarthScope
SeedLink remains the serious alternative and conformance provider, not a France
failover. No same-region secondary has been confirmed. EPOS-France's documented
open-data policy supplies a development capture basis with attribution, but the
primary SeedLink transport is plaintext and reusable public corpora remain a
separate rights/provenance decision.

Primary current risks are the unintegrated `eew-ingest` crate described above,
the accumulated effort imbalance (29,088 lines of `provider_audit` against
12,077 lines of production crates and 23,161 lines of internal prose), silent
misinterpretation risk from pre-1.0 format dependencies
(`seedlink-rs-protocol` 0.4.0, `miniseed-rs` 0.2.1, `stationxml-rs` 0.2.4)
whose containment cannot detect a structurally valid but wrong decode,
missing production transport/capture and scientific
paths, plaintext primary transport, no confirmed same-region failover,
unmeasured long-run continuity/clock/workload behavior, absent metadata
retrieval/refresh/storage and waveform-epoch joining, no complete StationXML XSD
conformance result, no official-libmseed differential corpus result, recent Rust
decoder maturity, and incomplete release provenance. GPL selection itself is
settled by ADR-0010 and is not an open design question.

## Standing-lane health

- Capture/integrity: synthetic immutable capture and byte-exact bounded frame
  parsing pass component tests; a selected open development data path now
  exists, but no production live adapter or exact received-frame persistence
  integration exists yet.
- CI/replay/evidence: the complete local gate passes with 278 tests and 23,417
  deterministic fuzz-smoke cases over 95 synthetic corpus files; hosted run
  `31762918019` remains the latest supported-OS/coverage/dependency/lint/five-
  sanitizer evidence for the earlier Phase A commit. Hosted evidence for the
  new ingestion crate and canonical replay remain pending/unimplemented.
- Security/licensing: no committed credentials observed; GPL declarations and
  both dependency-policy graphs pass with reviewed Apache-2.0
  `stationxml-rs` 0.2.4; release review remains open.
- Documentation/schema: current plan, matrix, README, and status now agree that
  bounded milestones continue and that the product is far from complete.

## Current evidence paths

- Completion contract:
  `internal/implementation/software-completion-matrix.md`
- Phase A orientation report:
  `internal/evidence/reports/2026-08-13-repository-reorientation.md`
- Machine-readable orientation evidence:
  `internal/evidence/reports/2026-08-13-repository-reorientation.json`
- Latest France FDSN implementation evidence:
  `internal/evidence/reports/2026-08-13-france-fdsn-station-metadata-implementation.md`
- GPL evidence:
  `internal/evidence/reports/2026-08-13-gplv3-adoption.md`
- Phase B selection report:
  `internal/evidence/reports/2026-08-13-current-region-provider-selection.md`
- Phase B machine record:
  `internal/evidence/reports/2026-08-13-current-region-provider-selection.json`
- Initial-region decision:
  `internal/decisions/0026-initial-region-and-provider.md`
- Production seismic standards decision:
  `internal/decisions/0027-production-seismic-standards-boundary.md`
- SeedLink/miniSEED admission report:
  `internal/evidence/reports/2026-08-13-seedlink-miniseed-admission.md`
- Machine-readable SeedLink/miniSEED evidence:
  `internal/evidence/reports/2026-08-13-seedlink-miniseed-admission.json`
- StationXML admission report:
  `internal/evidence/reports/2026-08-14-stationxml-admission.md`
- Machine-readable StationXML evidence:
  `internal/evidence/reports/2026-08-14-stationxml-admission.json`
- Independent implementation review:
  `internal/evidence/reports/2026-08-14-independent-implementation-review.md`
- Machine-readable review record:
  `internal/evidence/reports/2026-08-14-independent-implementation-review.json`

## Next bounded action

Commit the untracked `crates/eew-ingest/src/transport/` work so the seam is
built on a gated tree, then **close the ingest-to-capture seam**: make
`eew-ingest` reachable from `eewctl` and `eewd`, and persist received SeedLink
frames through the existing immutable capture path with provider, session, and
sequence provenance threaded end to end.

Both halves already exist. This milestone is wiring, provenance threading, and
failure behavior — not new subsystem design. It is the smallest change that
converts Phase C from a horizontal slice into a vertical one and unblocks
`SC-CR-01`.

Only after that seam holds: metadata retrieval/refresh and waveform-epoch
joining, without claiming full XSD conformance. Keep live raw retention disabled
until explicit permitted retention configuration.
