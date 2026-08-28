# Claim-aware capture-run-ledger version 2

## Identity

- Date: 2026-08-27
- Gate IDs: SC-CR-09, SC-RS-09, SC-RS-10, and software-only G08/G09/G10
  evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/code review
- Public implementation: commit
  `86faddf241a7de0bb6a97b35c4dec5b046989b00`, PR #120, merged at
  `6a02eb03ed1baa14866078fdf2192da1af8d6b22`, exact tree
  `767d7532e5e35099884fe00d465743346c8a6ad2`
- Governing decision: ADR-0064, retaining ADR-0063, ADR-0062, ADR-0061,
  ADR-0060, ADR-0059, ADR-0028, ADR-0026, ADR-0002, and ADR-0045
- Machine report SHA-256:
  `bdbf55014de492ed6643ca8faa6a00943a0f44966d9ba55b89b480bf5ad0b80e`
- Provenance inventory SHA-256:
  `c5d6d3592eaeb0a8ab367bf506aa6f4e7a2d65369c46b08233ca8385b8ece2e2`

The source and merge commits have the same tree. That exact tree completed the
authoritative local aggregate before merge. This unit implements the claim-
aware run-ledger successor only. It does not compose the capture tee with an
acquisition-exposure ledger, change production configuration or application
wiring, contact a provider, or authorize a live campaign.

## Execution context and claim boundary

Version 2 adds separate immutable start, admission, resolution, and final
schemas plus verification and exact raw-capture cross-check result schemas.
The execution context has two structurally exclusive modes:

- `injected_local_fixture` accepts only evidence class 5 or 6 and carries no
  activation registration; and
- `registered_live` accepts only prospective evidence and requires one
  canonical activation-registration ID and lowercase SHA-256.

`provider_contacted` is derived from the mode and cannot be independently set.
The registered-live constructor validates structure and consistency only; it
does not establish provider rights, approve an activation, or prove that a
request occurred. Tests instantiate both modes using project-authored local
fixtures and perform no provider request.

Every start records the execution facts and keeps
`all_observed_boundaries_accounted_capable`, `complete_exposure_capable`,
`scientific_processing`, and `warning_capability` false while retaining the
experimental qualification. Admissions must use the context's exact evidence
class and bind the exact start hash. Resolutions preserve the admission and
chain identities. A final repeats and strictly verifies the context. Verification
and capture cross-check results keep complete exposure and all-boundaries-
accounted false even for a structurally registered-live ledger.

## Compatibility, recovery, and raw separation

The released version-1 writer and reader remain unchanged. The old full reader
continues to reject a version-2 root as unsupported instead of silently
upgrading it. New version-dispatching full and standalone-object readers return
the original verified version-1 type for version-1 bytes and distinct version-2
types for version-2 bytes. The four released version-1 schema meanings and
claims are therefore preserved.

The version-2 writer retains the existing bounded object and chain model. It
writes canonically, reads each object back exactly, rejects evidence/context
disagreement before admission, and exposes typed normal finalization. Strict
verification rejects noncanonical hashes, false provider-contact facts,
unknown fields, unexpected objects, broken ordinals, chain disagreement, and
unsupported schemas. Recovery resolves every still-open admission as shutdown
incomplete; it never guesses priority verification or persistence success and
preserves the original execution context.

The exact format-1 capture cross-check verifies every persisted receipt,
metadata identity, and fingerprint and rejects missing or unreferenced raw
objects. Ledger records retain hashes and metadata rather than raw payload.
Repeated fixture runs are byte-identical, and a sentinel test proves the raw
payload bytes do not appear in any ledger object.

## Deterministic tests and fuzz boundary

Nine new `eew-capture` tests and one new `xtask` test cover:

- incompatible execution mode, evidence class, activation, and provider-
  contacted combinations;
- local version-2 round trip, normal final, and exact capture cross-check;
- structurally registered-live context without scientific, warning, or
  complete-exposure claims;
- evidence mismatch before an admission object is written;
- original version-1 claims through the version-dispatching reader;
- context and claim tamper refusal;
- open-ledger recovery without guessed success;
- deterministic bytes and raw-payload exclusion; and
- all four standalone version-2 object kinds.

Four reviewed valid seeds add version-2 start, admission, resolution, and final
success paths to the existing capture-run-ledger fuzz boundary. The production
version-dispatching object reader is now the shared harness entry point. The
target has 12 files, 7,150 bytes, and 2,932 deterministic cases with corpus
SHA-256
`1abcfad24dace25c9c0adc5939c5952af8d88d2e59ac5d74af9cabfaaac24a5a`.

All test inputs are project-authored local fixtures. No provider, network,
external raw data, model, coefficient, scientific stage, or warning path
participates.

## Exact local aggregate

Exact tree `767d7532e5e35099884fe00d465743346c8a6ad2` completed
`cargo xtask ci` on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,552/1,552 registered Rust nextest cases passed, zero failed or skipped;
- this is ten additional Rust tests relative to the preceding exact tree;
- 251/251 selected locked offline Python tests passed with zero failures or
  skips; the one caller-supplied-StationXML-XSD boundary test was explicitly
  deselected;
- Ruff format/lint over 35 files and strict mypy over 33 source/test files
  passed;
- 22 EarthScope libmseed differential cases passed;
- 31,039 deterministic offline fuzz-smoke executions over 137 corpus files and
  55,090 bytes passed, with corpus-set SHA-256
  `1f695c472bd552e45bd451e9aa35fd2acce6d8d6d6bde38a3bc0453eb06b1f62`;
  and
- root/fuzz formatting, checks, strict Clippy, doctests, rustdoc, dependency
  policy, bundled-context verification, spelling, workflow, and TOML gates
  passed.

The aggregate used no network, provider endpoint, or provider raw data.

## Dependency, licensing, and provenance

The unit adds no third-party dependency, broker, database, service, or sidecar.
It changes no provider-terms, redistribution, patent/FTO, privacy, credential,
model, coefficient, or public-source boundary. It does not authorize a provider
request, retention policy, production integration, or live campaign.

The fresh provenance inventory at
`evidence/reports/2026-08-27-claim-aware-capture-ledger-v2-provenance.json` is
schema 2, 1,211,169 bytes, and contains 568 records: 15 workspace components,
505 locked Cargo packages, 35 locked Python packages, 22 curated records, and
six internal references. It is not a release SBOM, legal opinion, notice
bundle, or reproducible-build attestation.

## Hosted observation

GitHub Actions run `33135244624` for PR #120 created all 13 expected jobs.
Every job completed with zero steps. The check annotation states that the job
was not started because recent account payments failed or the spending limit
must be increased. The run supplies no Linux, macOS, additional-Windows,
sanitizer, or coverage evidence and is neither a code pass nor a code failure.
The user explicitly directed local testing rather than waiting for the billing
state; PR #120 was merged from the passing exact local tree.

## Verdict, limits, and next action

The claim-aware capture-run-ledger version-2 engineering slice passes at
evidence classes 5 and 6. It re-proves SC-RS-09 for the new boundary and extends
the SC-RS-10 parser corpus, but changes no matrix state. SC-CR-09 and SC-RS-10
remain `partial`; completion counts remain 21 implemented, 25 partial, and 50
not implemented.

G08 remains no-go because the separate bounded acquisition-exposure ledger,
claim-aware tee composition, strict schema-3 configuration/root topology,
complete transport dispositions, ordered durable resume, continuity-generation
invalidation, retention, provider-rights activation, and application ownership
are absent. G09 remains no-go because no reference-filesystem disk-full,
permission-loss, abrupt-process-exit, or long-run clock/continuity drill ran.
G10 remains no-go because independent security and operations review is absent.
No R, C, scientific, warning, latency, throughput, live-capacity, complete-
exposure, or operational gate is satisfied.

The next bounded action is to implement the bounded claim-aware acquisition-
exposure ledger and local capture-tee composition while retaining the serial
production path and making no provider contact.
