# ADR-0064 Package D — application finalization and inspect-only restart

## Identity

- Date: 2026-08-28
- Gate IDs: SC-CR-09, SC-RS-03, SC-RS-10, and software-only G08/G09/G10
  evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/source review
- Public source commit:
  `352ba7b89b4a3ce58770c3ad6be15391e76a0528`, exact tree
  `efcd8b6035af329a121d88664e12b07efeea7a72`
- Publication status: public PR #125 merged at
  `95054e933fae627ce1607bc17eb2cd7611c26252`; its exact tree
  `efcd8b6035af329a121d88664e12b07efeea7a72` equals the reviewed source tree
- Base: public PR #124 merge
  `fbe699e60cbd7b72f3c5af8721cf1b5036e595d4`, tree
  `732026e1ef357c3ec232cbf59b467695581fe92f`
- Maintainer review: public PR #125 exact diff, application ordering, failure
  categories, inspect-only behavior, storage-topology binding, immutable-reader
  compatibility, final local gate, hosted-run metadata, claim boundary, and
  merge identity; the review added explicit ledger-tamper, cross-root, and
  stale registered-live cases before publication and no actionable finding
  remained
- Governing decision: ADR-0064, retaining ADR-0063 through ADR-0059,
  ADR-0028, ADR-0026, ADR-0002, and ADR-0045

This is ADR-0064 Package D only. It establishes one injected application owner
for normal finalization, one immutable final diagnostic, and a strict read-only
restart classifier. It does not contact a provider, authorize provider use,
perform recovery mutation, establish complete provider exposure, qualify an
abrupt process exit on a reference host, activate science, or enable warning
behavior.

## One ordered application finalization owner

`InjectedAcquisitionApplicationOwner` accepts only the validated
`injected_local_fixture` context. Construction opens the already prepared
application-diagnostics child without creating it, verifies the expected
storage identity, requires it to be empty, binds the run identity and configured
root topology, and then starts the Package-B/C acquisition owner. A
registered-live context is rejected before any ledger or diagnostic write.

The normal path follows ADR-0064's dependency order:

1. transport intake closes and an in-progress complete-frame/admission boundary
   is reconciled;
2. every pending tee resolution is consumed in ordinal order, with required
   continuity operations applied;
3. the tee drains, finalizes and verifies capture-run-ledger v2, and exact raw
   capture cross-checks pass;
4. the exposure ledger records the drained/final boundary, finalizes, verifies,
   and cross-checks exact tee authorization and raw receipts;
5. one versioned continuity-finalization command carries the exact generation,
   committed-record acknowledgement count, invalidation count, and coherent
   clock reading;
6. every registered downstream consumer applies that command before
   acknowledgement; the active StationXML consumer validates the counts, sends
   one FIFO worker shutdown, waits for its acknowledgement, and joins the worker;
7. the owner cross-checks the ledger, exposure, continuity, consumer, and claim
   summaries; and
8. the application writes, reads back, and strictly verifies one canonical
   immutable final diagnostic before returning clean shutdown.

The continuity hub summary advances to `/2`, records finalization acknowledgement
count and closed state, and rejects later commit or invalidation commands. The
injected acquisition-owner summary advances to `/3`; its `/1` and `/2` identity
constants remain. The StationXML summary schema stays `/2`.

Any runtime failure returns versioned `RecoveryRequired` with a stable category:
acquisition, capture/ledger finalization, downstream continuity, clock, final
cross-check, or diagnostic persistence. It attempts one create-only recovery
diagnostic without retaining a path, raw error text, provider data, or a guessed
normal result. Diagnostic persistence failure is explicit. No failure path
rewrites an existing diagnostic or appends a guessed ledger resolution.

## Fixed diagnostics topology and binding

Package D derives `application-diagnostics-v1` as the third fixed child beneath
the schema-3 ledger parent without adding or changing a configuration field.
The topology result advances to `/2` and retains the `/1` identity constant.
Preparation may upgrade only an exact empty prior two-child topology after both
old children are independently verified empty; partial, nonempty, unexpected,
aliased, or nonregular state remains an inspect/recover boundary.

The final diagnostic uses strict canonical
`eew.acquisition.application-final/1` JSON. It records the run hash, a
domain-separated SHA-256 binding of every configured storage root, exact tee and
exposure final hashes, verified raw count, continuity generation and counts,
registered/finalized consumer counts, fixed completion-step facts, a coherent
clock observation when clean, stable failure category when incomplete, and the
unchanged false claim fields. The topology hash prevents an identically
populated raw root from another configuration from being combined with a valid
ledger/diagnostic tree and classified clean. It stores no path string.

## Inspect-only restart classification

`inspect_acquisition_application_restart` first rejects registered-live context
as unknown/unregistered for Package D. For injected context it uses the
read-only topology inspector, `FilesystemCaptureStorage::open_existing`, and
strict released raw, capture-run-ledger-v2, and acquisition-exposure readers.
It verifies execution/evidence context, run identity, exact raw receipts,
exposure/tee authorizations, canonical diagnostic bytes/name, final hashes,
topology binding, continuity counts, and all claim limits.

It returns exactly one of:

- clean finalized run;
- recoverable incomplete run;
- conflicting or corrupt run; or
- unknown or unregistered run.

Every result states `mutation_performed = false`, `provider_contacted = false`,
`complete_exposure = false`, `scientific_processing = false`,
`warning_capability = false`, and `operationally_qualified = false`. Missing or
empty topology is unknown; an exact open ledger tree or missing final diagnostic
is recoverable; strict parse, chain, raw, cross-root, final-hash, or diagnostic
mismatch is conflicting/corrupt. A recovery diagnostic remains recoverable and
is not promoted to clean. Inspection never creates a root, writes an object,
chooses a newest file, skips an ordinal, deletes evidence, or resumes a run.

`eewctl provider inspect` exposes the versioned report and exits non-success for
every non-clean disposition. Both `eewctl provider capture` and `eewd` inspect
before storage preparation. Only missing or exact empty topology may reach
empty-root preparation; every other existing state is classified and refused.
Both applications still reject registered-live/provider execution before
transport construction. Package-E activation remains separate.

## Compatibility and change boundary

Raw format 1, capture-run-ledger versions 1/2, acquisition-exposure version 1,
and their strict readers are unchanged. The read-only capture-run-ledger-v2
cross-check accepts a strictly valid open ledger only for restart inspection;
the released normal verifier still requires a final. Configuration schema-3
bytes and fields are unchanged; its third child is derived. The prior exact
empty two-child topology has an additive empty-only migration, while nonempty
prior state remains untouched.

Package D changes 18 public files and adds no locked third-party package,
broker, database, service, sidecar, model, coefficient, raw format, provider
permission, retention policy, deletion operation, credential path, or released
reader removal. Both Cargo lock files remain unchanged, so no fresh dependency
provenance inventory is claimed.

## Deterministic tests and exact local aggregate

The exact tree adds 12 registered Rust cases. Focused suites pass 9/9
application-restart tests, 9/9 storage-topology tests on the authoritative
Windows host, 5/5 continuity-hub tests, 19/19 injected-owner tests, and 10/10
StationXML ownership integration tests. Together with retained lower-layer
tests they cover:

- empty-topology repeatability with no mutation;
- clean finalization, immutable diagnostic read-back, and repeated clean
  inspection;
- abrupt owner lifetime end with strictly valid open ledgers;
- missing final diagnostic after otherwise normal ledger finalization;
- downstream worker/finalization failure and typed recovery-required state;
- raw object loss;
- capture-run-ledger and final-diagnostic tamper without rewrite;
- raw/ledger root substitution with otherwise identical capture bytes;
- registered-live stale activation shape refused before root creation or
  provider contact;
- exact finalization generation/count acknowledgement and hub closure;
- StationXML FIFO worker drain and join before final acknowledgement; and
- additive empty prior-topology migration plus retained alias, race, partial,
  nonempty, read-only, and nonregular failures.

Exact tree `efcd8b6035af329a121d88664e12b07efeea7a72` completed one full
`cargo xtask ci` run with exit 0 on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,626/1,626 registered Rust Nextest cases passed, zero failed or skipped;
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

The first sandboxed full invocation completed the code, test, documentation,
and conformance phases but could not acquire the read-only shared Cargo advisory
database lock. No source changed. The exact command was rerun with ordinary
access to the existing advisory and Python caches and returned exit 0; that
rerun is the authoritative aggregate. Cargo Deny reported existing duplicate-
package and unmatched-allowance warnings but returned `advisories ok, bans ok,
licenses ok, sources ok` for both graphs. No provider endpoint or provider raw
data was used.

## Hosted observation and review

Public PR #125 merged reviewed source commit
`352ba7b89b4a3ce58770c3ad6be15391e76a0528` at main commit
`95054e933fae627ce1607bc17eb2cd7611c26252`. Both resolve to exact tree
`efcd8b6035af329a121d88664e12b07efeea7a72`; no unreviewed source entered the
merge.

GitHub Actions run `33170642009` targeted the exact source commit and created 13
jobs. Every job had runner ID 0, an empty runner name, and zero executed steps.
GitHub annotated the jobs that they were not started because recent account
payments failed or the spending limit must be increased. The run supplies no
hosted test, sanitizer, coverage, Linux, macOS, or independent execution
evidence and is not interpreted as a code-test failure under ADR-0045.

The maintainer audited the exact PR diff, finalization ordering, continuity
closure, diagnostic claims and topology binding, read-only classification,
failure/tamper behavior, application reachability, released compatibility,
local gate, contact boundary, upstream base, and merge identity. The review
added the explicit ledger-tamper, mixed-root, and stale registered-live tests and
the topology binding before publication. No actionable finding remained. This
is source/contract and one-environment execution review, not independent review
or cross-platform execution.

## Verdict, limits, and next action

ADR-0064 Package D passes its bounded engineering invariants at evidence classes
5 and 6. It extends SC-CR-09 and SC-RS-03 evidence but changes no matrix state:
SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; completion counts remain 21
implemented, 25 partial, and 50 not implemented, with zero stale rows.

G08 remains no-go: the injected application can account for every boundary it
observes, but that is explicitly not qualified provider exposure and no enabled
provider path exists. G09 remains no-go: a dropped in-process owner is a
synthetic inspect case, not an abrupt-process-exit campaign on a selected
reference host/filesystem, and no real disk-full, quota, permission-loss, or
long-run clock/continuity drill ran. G10 remains no-go because no immutable live
activation/result package binds rights, host, filesystem, clock, commands, and
accountable reviewers. Independent security and operations review is absent.

No R, C, scientific, warning, latency, throughput, live-capacity,
complete-exposure, provider-rights, recovery-mutation, or operational gate is
satisfied. The separately authorized RT0 provider-contacting shadow cannot
start from this prompt because provider-contact authority is absent.

The next bounded action is Package E disposition: inventory the exact provider-
rights, activation-registration, retention/deletion, reference-host,
capacity/recovery/clock, secret/incident, stop/revocation, and independent-review
prerequisites; mark each pass, no-go, insufficient, or externally blocked from
existing evidence without provider contact. RT0 remains a later separately
authorized milestone.
