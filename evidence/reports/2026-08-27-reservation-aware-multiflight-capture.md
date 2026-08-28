# Reservation-aware multi-inflight capture component

## Identity

- Date: 2026-08-27
- Gate IDs: SC-RA-05, SC-RA-06, SC-CR-09, SC-RS-03, SC-RS-09, and
  software-only G08/G09/G10 evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/code review
- Public implementation: commit
  `4258be51cb0426d22fb22a2db90eb1a173b472c1`, PR #119, merged at
  `957124bc6b7f3e571f0bc7103847d449cb22e344`, exact tree
  `a77dc60ef605adeb9571ad5583fa544d996d56e8`
- Governing decisions: ADR-0062 and its pre-release ADR-0063 correction,
  retaining ADR-0061, ADR-0060, ADR-0059, ADR-0028, ADR-0026, ADR-0002,
  and ADR-0045
- Machine report SHA-256:
  `755e5d01e40e8298143c10a7b9b5d1e1c3afcef324fd625396bb55db6a173280`
- Provenance inventory SHA-256:
  `fd533b13f944bf6db439d1c38ca59dd3b164dd3dd316e95f623082cd8dfb8292`

The source and merge commits have the same tree. That exact tree completed the
authoritative local aggregate before merge. The package is a separately
constructible local-fixture component; it is not production provider wiring,
a live campaign, or a throughput/capacity qualification.

## Exact format-1 plan and target-bound temporary identity

`CaptureFormatV1ObjectPlan` and `CaptureWriter` now use one canonical
preparation path. The plan exposes the exact record, payload, chunk, manifest,
final-name, exact-size, and conservative storage-budget identities without
retaining envelope, manifest, or payload bytes. A caller-supplied plan is
checked against the exact record before durable tee admission.

Format-1 final names and bytes are unchanged. A new write still uses the
released `.eew-capture-*.tmp` incomplete-state boundary, but its temporary
prefix now includes the complete SHA-256 of the intended final filename before
the random no-clobber suffix. The target helper compares that identity exactly
without parsing or exposing a path. Existing readers continue to reject both
legacy random-only and new target-bound abandoned temporary names.

`CaptureStorageInventoryMonitor` adds a bounded exact-inventory seam beside the
released aggregate monitor. The filesystem implementation accepts a nonzero
caller maximum, stops before retaining an object beyond that bound, rejects
non-files and non-UTF-8 names, and returns caller-available space plus a
lexically sorted list of immediate names, exact logical sizes, and
finalized/temporary classification. Injected inventories derive aggregate
counters and reject duplicate names or classification/name disagreement.

Reservation component version 1 permits at most 4,096 records and therefore
at most 8,193 raw-root objects: two planned final objects per record and one
serial active temporary. Unknown final names, wrong final sizes, manifest
without chunk, a temporary without an active lease, wrong-target temporary,
oversize temporary, multiple temporaries, monitor overbound output, and
writer/monitor identity disagreement all fail closed.

## Blocking-worker activity and reservations

The ADR-0060 persistence worker now installs the exact ingress ordinal and the
same shared object-plan allocation before scheduling the blocking capture.
The activity lease is moved into that blocking closure. Aborting the awaiting
async worker does not clear activity while filesystem work remains alive; the
lease clears only after the closure actually returns. Inventory holds the
activity lock across its filesystem observation, so a temporary object cannot
be compared with a stale nominal owner.

`ReservedCaptureTeeIngress` requires matching finite policy/ledger record
bounds, no more than 4,096 total records, at least two in flight, both branch
queues exactly equal to the in-flight bound, and an in-flight payload product
no greater than the existing 256-MiB queue ceiling. Its maximum payload must
also fit every registered original/finalized/temporary/staging/file policy
minimum. Raw and inventory interfaces must identify the same dedicated root;
raw and ledger roots remain distinct through the underlying tee.

Before durable admission it prepares the exact plan, inventories under the
activity lock, and reserves cumulative original payload bytes, conservative
worst-case finalized bytes, two final file slots, pending payload ownership,
one full serial staging allocation, and the operator reserve. Available-space
authorization requires all not-yet-materialized worst-case bytes plus staging
and reserve. Cumulative reservations do not shrink after resolution because
final raw objects persist and failed writes may require recovery.

The registered record, original-byte, finalized-byte, file, pending-payload,
available-space, payload-policy, in-flight, queue-shape, and identity limits
all have deterministic pre-admission refusals. High-water pending records and
payload bytes, cumulative reservations, exact storage totals, active ordinal,
and persistent stop reason are value-free result fields.

## Ordered authorization and ADR-0063 correction

Admissions and consumed completions must be contiguous and agree with the
shared plan, admission fingerprint, durable priority disposition, and exact
persisted receipt. Several records may be admitted before the serial
persistence branch resolves, but only ordered results are classified.

The first current `branch_loss` records a permanent loss ordinal and closes
intake. Every already-admitted later successful pair is
`withheld_after_prior_loss`; its verified raw receipt remains raw-only evidence
and cannot advance acquisition. No throughput or latency improvement is
claimed from having more than one unresolved record.

Implementation exposed an ambiguity in ADR-0062's original three labels.
ADR-0063 was accepted and merged internally through PR #104 before the public
implementation: a successful pair drained after its caller stopped observing
is `caller_cancelled`, and a successful pair blocked by a pre-return inventory
failure is `withheld_after_storage_violation`. Neither is falsely counted as a
branch loss or prior loss. If the normal caller path tentatively classifies a
successful completion and its immediate inventory then fails, the component
subtracts the unreturned tentative commit, records one storage-integrity
withholding, and returns the typed error. The caller never receives a commit.

The five unreleased version-1 outcomes are therefore:

- `acquisition_committed`;
- `branch_loss`;
- `withheld_after_prior_loss`;
- `withheld_after_storage_violation`; and
- `caller_cancelled`.

An actual branch loss remains the only source of `first_loss_ordinal`.

## Shutdown, cancellation, and recovery

Normal shutdown closes intake, drains every admitted ordinal, classifies
caller-unobserved work without committing it, requires a normal ledger final,
re-inventories idle raw storage, and runs the exact ledger-to-capture
cross-check. Every persisted receipt must verify; no temporary, unknown,
wrong-size, orphan, or unreferenced raw object is accepted as successful
shutdown.

Cancellation during durable admission leaves the ledger open and returns typed
recovery-required state rather than guessing work was forwarded. A deadline
that aborts the async persistence owner leaves the blocking activity lease
present until the filesystem call returns. A registered manifest-write failure
retains its known planned orphan chunk; normal cross-check rejects it and the
component does not delete, promote, or report it as a successful final.

## Deterministic tests and failure modes

Twenty-four new test functions plus the strengthened existing shutdown-timeout
test cover:

- writer-identical value-free planning, exact plan/record binding, and
  unchanged format-1 read-back;
- bounded, sorted, exact filesystem and injected inventories, duplicate and
  classification refusal, and target-bound temporary identity;
- worker activity before timeout, after async abort, and after actual blocking
  return;
- three ordered successes with multiple unresolved admissions;
- an inner priority loss and a first persistence loss, with every later
  success withheld;
- caller-cancelled success drain without acquisition commit;
- post-completion foreign storage that revokes the unreturned tentative commit;
- record, original, finalized, file, in-flight, queued-payload, payload-policy,
  available-space, queue-shape, and storage-identity refusals;
- valid active temporary observation plus rejection of a simultaneous foreign
  temporary;
- wrong-size final, unknown final, and manifest-without-chunk inventory states;
- cancellation during admission with non-guessing recovery; and
- a retained mid-write orphan that prevents successful shutdown.

All payloads and faults are project-authored local fixtures. No provider,
network, model, coefficient, scientific stage, or warning path participates.

## Exact local aggregate

Exact tree `a77dc60ef605adeb9571ad5583fa544d996d56e8` completed
`cargo xtask ci` on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,542/1,542 registered Rust nextest cases passed, zero failed or skipped;
- this is 24 additional Rust tests relative to the preceding exact tree;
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

The first sandboxed aggregate had already passed compilation, lint, all 1,542
Rust tests, doctests, differential/context checks, and rustdoc when
`cargo-deny` could not create its advisory-database lock under the sandbox's
read-only Cargo home. That was an execution-environment lock failure, not a
code result. The authoritative rerun used the same command, commit, and tree
with access to the existing Cargo advisory cache and passed end to end. Neither
run contacted a provider or used provider raw data.

## Dependency, licensing, and provenance

The package adds no third-party dependency, broker, database, service, or
sidecar. It changes no provider-terms, redistribution, patent/FTO, privacy,
credential, model, coefficient, or public-source boundary. It does not
authorize a provider request, retention policy, production integration, or
live campaign.

The fresh provenance inventory at
`evidence/reports/2026-08-27-reservation-aware-multiflight-capture-provenance.json`
is schema 2, 1,211,169 bytes, and contains 568 records: 15 workspace
components, 505 locked Cargo packages, 35 locked Python packages, 22 curated
records, and six internal references. It is not a release SBOM, legal opinion,
notice bundle, or reproducible-build attestation.

## Hosted observation

GitHub Actions run `33131843678` for PR #119 created all 13 expected jobs.
Every job had runner ID 0, executed zero steps, and carried the account
payment/spending-limit annotation. The run supplies no Linux, macOS,
additional-Windows, sanitizer, or coverage evidence and is neither a code pass
nor a code failure. The user explicitly directed local testing rather than
waiting for the billing state; PR #119 was merged from the passing exact local
tree.

## Verdict, limits, and next action

The ADR-0062/0063 local reservation engineering slice passes at evidence
classes 5 and 6. It re-proves SC-RA-05, SC-RA-06, and SC-RS-09 for the new
boundary but changes no matrix state. SC-CR-09 and SC-RS-03 remain `partial`;
completion counts remain 21 implemented, 25 partial, and 50 not implemented.

G08 remains no-go because the component is local-fixture only and the released
provider path still lacks complete pre-admission, conflict, gap, reconnect,
resume-reset, retention, ordered resume, and product-invalidation exposure.
G09 remains no-go because no reference-filesystem disk-full, permission-loss,
or abrupt-process-exit drill ran. G10 remains no-go because independent
security and operations review is absent. No R, C, scientific, warning,
throughput, latency, live-capacity, or operational gate is satisfied.

The completed reservation slice removes unowned in-process multi-inflight
bytes/files/temporary objects and unordered branch success from the immediate
software gap. Production integration still requires strict raw/ledger root
configuration, complete pre-admission and transport-loss exposure, ordered
resume consumption, metadata/product invalidation, retention/deletion,
reference-host capacity and abrupt-exit recovery, provider rights, incident
ownership, and independent review.

The next bounded action is to register the production multi-inflight
acquisition integration contract before changing the released provider path.
