# ADR-0064 Package A — configuration schema 3 and strict storage topology

## Identity

- Date: 2026-08-28
- Gate IDs: SC-CR-09, SC-RS-03, SC-RS-10, and software-only G08/G09/G10
  evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/source review
- Public source commit:
  `dbee69d810a167f03fe73a4f92c69009327e407e`, exact tree
  `d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4`
- Publication status: public PR #122 merged at
  `52cb216210e9bed991983251e78ef9ac4437d525`; its exact tree
  `d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4` equals the reviewed source tree
- Base: public PR #121 merge
  `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`, tree
  `efec2d1cbb658d664167d13e42da9810130b7e09`
- Maintainer review:
  `https://github.com/wellivea1/seismic-code/pull/122#issuecomment-5449997181`,
  no actionable finding; this is not independent execution or cross-platform
  evidence
- Governing decision: ADR-0064, retaining ADR-0063 through ADR-0059,
  ADR-0028, ADR-0026, ADR-0002, and ADR-0045
- Provenance inventory SHA-256:
  `66a3202ad3ea08c98c9c69408aa8869c9c1187799d52668949d2cafd55209eaa`

This is ADR-0064 Package A only. It makes the old serial provider application
path unavailable to enabled configurations, but it does not add the Package-B
owner, contact a provider, validate provider rights, recover a retained run,
claim complete exposure, or enable scientific or warning behavior.

## Strict configuration schema 3

The bounded configuration reader now accepts at most 64 KiB, reads at most that
bound plus one before parsing, requires UTF-8, and retains strict unknown-field
rejection. Schemas 1 and 2 remain readable only with provider execution
disabled. Schema 3 requires the accepted `reserved_multi_inflight` mode plus the
complete finite run-safety envelope.

The schema binds:

- one maximum in-flight record count;
- equal priority and persistence queue capacities;
- monotonic admission and shutdown-drain timeouts;
- acquisition-exposure event and object ceilings;
- the exact raw-capture root and a separate ledger-parent root;
- fixed `capture-run-ledger-v2` and `acquisition-exposure-v1` children;
- execution mode and evidence class; and
- an activation-registration ID, absolute path, and canonical SHA-256 for the
  structurally `registered_live` shape only.

The record bound cannot exceed the existing 4,096-record reservation ceiling.
The in-flight count times the maximum payload remains within the existing
256-MiB queued-payload representation ceiling. Exposure-event capacity must
cover every registered record plus closure events. Every existing duration,
record, payload, finalized, temporary, file, staging, warning, stop, operator-
reserve, capacity-check, transport-frame, and reconnect limit remains finite.

Configuration parsing neither opens nor authoritatively verifies the activation
registration, validates provider rights, nor authorizes provider contact. The
public `provider_execution_ready` fact is fixed false for Package A. Schema 3
rejects the legacy permission boolean and free-text retention assertion rather
than treating either as authority.

## Empty-root topology boundary

`eew.capture-storage-topology/1` creates or verifies only the exact empty new-run
shape. It obtains canonical paths and stable filesystem handles for the raw
root, ledger parent, and both children. The identity returned for the raw root
matches the identity later used by `FilesystemCaptureStorage`.

Before any transport construction it rejects:

- raw/ledger equality or containment in either direction;
- filesystem aliases and identity replacement during preparation;
- repository/worktree equality, containment, or identity alias;
- symlinks, junctions, reparse points, and those object types in ancestors;
- read-only markers and, on Unix, roots without any write bit;
- non-UTF-8, unexpected, or non-regular entries;
- nonempty raw or fixed-child state; and
- a ledger parent with only one fixed child or any other child set.

A nonempty recognized root returns `RecoveryRequired`; partial or unexpected
topology requires inspection. Preparation never deletes, rewrites, moves,
truncates, promotes, or chooses an existing object and never selects the
lexically newest filename. Package D retains explicit inspect/recover ownership.

The schema-3 doctor prepares or reverifies this exact topology without a
destructive temporary-file probe. A schema-3 `eewd --dry-run` may do the same.
Non-dry daemon execution and `eewctl provider capture` both stop before a
transport is constructed. Legacy fixture, verification, waveform, and replay
commands reject schema 3 rather than applying a raw-root-only override or
silently selecting the serial topology.

## Deterministic tests and fuzz boundary

The exact tree adds a net 15 registered Rust tests. Focused results include 14
configuration tests, eight topology tests on the Windows host, all 55
`eew-capture` tests, 69 `eewctl` tests, and 14 `eewd` tests. They cover strict
schema dispatch and bounds, create/reverify, storage-identity handoff, nonempty
raw and child recovery boundaries, partial children, unexpected nonregular
entries, root-file preservation, replacement races, read-only roots, application
contact refusal, and schema-3 legacy-path refusal.

Unix builds contain explicit symlink and non-UTF-8-entry cases. The Windows
reparse case attempts to create a symlink and asserts rejection when permitted;
this maintainer host returned OS error 1314 because it lacks the symlink-
creation privilege, so no Windows reparse object was actually exercised here.
That limitation is not a skipped Nextest case, but it remains unobserved runtime
evidence together with Linux and macOS behavior.

The new `configuration` fuzz target calls the production bounded byte reader.
Seven reviewed seeds cover malformed TOML, schema-1 and schema-2 disabled
compatibility, schema-3 injected and registered-live shapes, an unknown field,
and an unknown schema. The deterministic smoke harness executes 1,793 cases
over 3,432 bytes with corpus SHA-256
`1a840544cd332b165a3d0f611393f5d9d0cc54f9c886704a7d3ca7bd77af52bf`.
No sanitizer campaign has yet run for this target.

All inputs are project-authored local fixtures. No provider, network, external
raw data, model, coefficient, scientific stage, or warning path participates.

## Exact local aggregate

Exact tree `d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4` completed one full
`cargo xtask ci` run with exit 0 on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,590/1,590 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python tests passed with zero failures or
  skips; one caller-supplied-StationXML-XSD boundary test was explicitly
  deselected;
- Ruff format/lint over 35 files and strict mypy over 33 source/test files
  passed;
- 22 EarthScope libmseed differential cases passed;
- 34,696 deterministic offline fuzz-smoke executions over 152 corpus files and
  61,592 bytes passed, with corpus-set SHA-256
  `45e96fe36dc5e48bc099db6ae9cabad21a36887776bd50cfc7d3a1e8bcd96ca6`;
  and
- root/fuzz formatting, checks, strict Clippy, doctests, rustdoc, both dependency
  policies, bundled-context verification, spelling, workflow, and TOML gates
  passed.

Cargo Deny reported existing duplicate-package and unmatched-allowance warnings
but returned `advisories ok, bans ok, licenses ok, sources ok` for both graphs.
The authoritative full run had access to the existing advisory cache. It used no
provider endpoint or provider raw data.

## Dependency, licensing, and provenance

The implementation adds no locked third-party package. `same-file` 1.0.6 was
already present transitively and is now a direct `eew-core` dependency for
stable filesystem-handle identity checks. No broker, database, service, or
sidecar enters the architecture.

The change does not establish or alter provider terms, retention/deletion,
redistribution permission, patents/FTO, privacy, credentials, models,
coefficients, or the public/internal publication boundary. The fresh provenance
inventory at
`evidence/reports/2026-08-28-adr0064-package-a-topology-provenance.json` is
schema 2, 1,211,173 bytes, and contains 568 records: 15 workspace components,
505 locked Cargo packages, 35 locked Python packages, 22 curated records, and
six internal references. It is not a release SBOM, legal opinion, notice bundle,
or reproducible-build attestation.

## Hosted observation and review

Public PR #122 merged reviewed source commit
`dbee69d810a167f03fe73a4f92c69009327e407e` at main commit
`52cb216210e9bed991983251e78ef9ac4437d525`. Both resolve to exact tree
`d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4`; no unreviewed source entered the
merge.

Run `33153583336` created 13 jobs. Every job had runner ID 0 and zero executed
steps. The representative annotation says the job was not started because
recent account payments failed or the spending limit must be increased. The run
supplies no hosted test, sanitizer, coverage, Linux, macOS, or independent
execution evidence and is not interpreted as a code-test failure under
ADR-0045.

The maintainer audited the exact PR diff, local gate, contact paths, staged file
set, upstream base, and merge identity and recorded no actionable finding. This
is source/contract and one-environment execution review, not independent review.

## Verdict, limits, and next action

ADR-0064 Package A passes its bounded engineering invariants at evidence classes
5 and 6. It extends SC-CR-09, SC-RS-03, and SC-RS-10 evidence but changes no
matrix state: all three remain `partial`; completion counts remain 21
implemented, 25 partial, and 50 not implemented.

G08 remains no-go because a single application/session/sequence/resume owner,
actual transport chronology, downstream continuity acknowledgements, shutdown
and restart-inspection ownership, retention, provider-rights activation, and the
reference-host campaign are absent. G09 remains no-go because no reference-
filesystem disk-full, permission-loss, abrupt-process-exit, or long-run clock/
continuity drill ran. G10 remains no-go because independent security and
operations review is absent.

No R, C, scientific, warning, latency, throughput, live-capacity, complete-
exposure, or operational gate is satisfied. Package E and a separately
authorized RT0 provider-contacting shadow remain later decisions.

The next bounded action is ADR-0064 Package B: implement one injected
acquisition/session/sequence/resume owner, with every complete frame and durable
cursor transition ordered through the existing exposure and claim-aware tee
ledgers. No provider contact is authorized.
