# Priority capture tee and capture-run-ledger engineering slice

## Identity

- Date: 2026-08-26
- Gate IDs: SC-RA-05, SC-RA-06, SC-CR-09, SC-RS-03, SC-RS-09, and
  software-only G08/G09/G10 evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/code review
- Public ledger commit and PR: commit
  `62cf272118a8c3dad2bbfe1fd1d9c62c4453194b`, PR #116, merged at
  `565094552a5c0c5137461d5718391ac8ea398704`, tree
  `7947369bf7266957ba8563244c939d361b2e143a`
- Public tee/fuzz commits and PR: commits
  `3e65aa891965d6eb26eb3033bf130fb9af0b02c6` and
  `bf342b935dc866f18ae6c41d887476fca1350169`, PR #117, merged at
  `dbcfb385eed8592057e5db70632962a77cf80498`, final tree
  `74a01b186899f0975ced41293ce710b003bf371a`
- Governing decision: ADR-0060, retaining ADR-0059, ADR-0028, ADR-0026,
  ADR-0002, and ADR-0045
- Machine report SHA-256:
  `3b9cd8d6964cb24b0bf0262c12d385beedad4fe80f7e78bff85ee9bdcbd8afbe`
- Provenance inventory SHA-256:
  `50dbe34a4557a427a96a09116a1898ca30b842449647b8bf7e7588597837acd1`

The two public PRs are bounded review units for one ADR-0060 component package.
Both source heads and merge commits have identical trees at their respective
boundaries. The second merge tree is byte-identical to the tree that completed
the local aggregate.

## Implemented boundary

The package exposes a new component seam; it does not replace or modify the
released serial SeedLink path. One submitted `RawTransportRecord` is wrapped in
one `Arc`, assigned a nonzero ingress ordinal, fingerprinted, and durably
admitted before either branch is offered. The same allocation is offered first
to a non-scientific exact fingerprint verifier and then to format-1 persistence.
Both offers use zero-wait `try_send` against fixed-capacity queues. Maximum
unobserved in-flight records, result buffering, ordered coordinator state, and
shutdown completion collection are independently bounded.

The stable priority outcomes are `verified`, `queue_full`, `channel_closed`,
`verification_failed`, and `shutdown_incomplete`. The stable persistence
outcomes are `persisted`, `queue_full`, `channel_closed`, `capture_failed`, and
`shutdown_incomplete`. The coordinator retains no more than the registered
in-flight maximum, requires both results to refer to the same allocation, and
writes resolutions strictly in ingress order before exposing completions.

`CaptureStorage` now has an optional opaque, process-comparable root identity.
The filesystem implementation hashes its canonical root without exposing the
path. The tee refuses an unidentified store and refuses two distinct handles
that alias one root. Test wrappers must forward the wrapped identity. This is
an accidental-alias guard, not a storage durability or adversarial identity
attestation.

The first priority consumer only recomputes the format-1 record-identity hash,
payload SHA-256, and payload length. It does not decode miniSEED, produce a
station observation, detect or pick a phase, associate an event, estimate a
source or shaking field, evaluate policy, or issue an alert.

## Capture-run ledger version 1

The separate ledger root uses strict canonical compact JSON and immutable
no-clobber writes with exact post-finalization read-back. Start, admission,
resolution, and final objects are independently versioned. Every object is
capped at 64 KiB; records, queues, admission timeout, shutdown timeout, total
objects, and therefore maximum ledger bytes are checked before use.

Admissions and resolutions form separate SHA-256 chains. Both use deterministic
run-hash names and fixed-width ingress ordinals. The strict reader verifies
schemas, canonical bytes, names, bounds, contiguous ordinals, both hash chains,
full transport identity, receipt clocks, evidence class, fingerprints,
disposition/receipt shape, final counts, and claim limits. Version 1 accepts
only synthetic fault-injection or component-only evidence and rejects stronger
evidence labels.

The ledger contains hashes, identities, clocks, stable categories, and capture
receipts, but no raw payload, filesystem path, or unrestricted error string.
The stronger cross-check opens every format-1 capture referenced as persisted
and compares the exact receipt, manifest, envelope, payload fingerprint, full
transport identity, UTC and monotonic receipt clocks, and evidence class. Extra
raw capture objects are counted as unreferenced rather than assigned to an
unknown branch outcome.

A normal final is allowed only after every admission has one durable resolution
and no branch is `shutdown_incomplete`. Explicit recovery first strictly
verifies an open ledger, appends unknown outcomes in order, and writes a
recovered final. It never guesses success from an orphan capture. Recovered
summaries retain the count of records with at least one shutdown-incomplete
branch.

## Shutdown and cancellation behavior

Normal shutdown closes producers and drains the admission, priority,
persistence, coordinator, ledger, and completion work under one registered
process-monotonic deadline. Dropping the pipeline aborts its async worker tasks
rather than detaching them. Already-started blocking filesystem work is not
claimed cancellable and may outlive the async deadline; in that case the ledger
stays open and a later cross-check can report a raw object that no durable
resolution references.

Submission is cancellation-safe at its durable-admission await point. The
pending blocking task remains owned by the pipeline and admission closes before
the await. If the caller cancels or the internal deadline expires, later submits
are refused, shutdown accounts for the pending task, and recovery handles any
eventual admission without silently forwarding it.

## Deterministic tests and failure modes

The component/fault tests cover:

- same-root aliasing through independent storage handles and missing storage
  identity;
- priority verification completing while persistence is blocked;
- independent priority/persistence queue-full and channel-closed outcomes;
- verifier and persistence storage failures;
- maximum unobserved in-flight refusal and bounded coordinator/completion state;
- canceled admission, admission closure, and recoverable unresolved evidence;
- normal drain, shutdown timeout, a blocking write outliving async shutdown,
  explicit recovery, and an unreferenced raw object;
- exact shared `Arc` verification and ordered completion only after durable
  resolution;
- normal-final refusal for shutdown-incomplete outcomes and preserved recovered
  unresolved counts;
- repeated-run byte determinism and raw-payload absence from the ledger;
- identity, fingerprint, receipt-time metadata, ordering, noncanonical JSON,
  missing member, unexpected object, size, and object-count faults; and
- format-1 capture cross-check with released-reader compatibility.

The new untrusted-object fuzz harness has eight reviewed corpus files totaling
3,099 bytes. Its deterministic smoke run executed 1,848 cases and produced
corpus SHA-256
`b9e3a0fa02bb0cf365512bc7588a640bbcf2913d53c12eff1e32d70de00b686f`.
This is bounded deterministic smoke evidence, not a sanitizer campaign.

No provider was contacted, no provider bytes were read, no live clock or
filesystem campaign was run, and no scientific accuracy, warning-time,
throughput, or latency comparison was performed.

## Exact local aggregate

Final tree `74a01b186899f0975ced41293ce710b003bf371a` completed one uninterrupted
`cargo xtask ci` on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,506/1,506 registered Rust nextest cases passed, zero failed or skipped;
- 32 focused `eew-capture` tests, nine focused tee tests, and three ledger-fuzz
  harness tests passed;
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
sidecar. It does not change provider terms, raw redistribution, patent/FTO,
privacy, credential, or public-source publication boundaries. No new legal or
operational approval follows from the code.

The fresh immutable provenance inventory at
`evidence/reports/2026-08-26-priority-capture-tee-provenance.json` is schema 2,
1,211,169 bytes, and contains 568 records:

| Class | Records |
|---|---:|
| Workspace components | 15 |
| Locked Cargo packages | 505 |
| Locked Python packages | 35 |
| Curated records | 22 |
| Internal reference records | 6 |

It is not a release SBOM, legal opinion, notice bundle, or reproducible-build
attestation.

## Hosted observation

GitHub Actions runs `32975400886` for PR #116 and `32975556574` for PR #117
each created all 13 expected jobs. All 26 jobs had runner ID 0, executed zero
steps, and carried the account payment/spending-limit annotation. The runs
supply no Linux, macOS, additional-Windows, sanitizer, or coverage evidence and
are not interpreted as code-test failures or passes.

## Verdict, limits, and next action

The ADR-0060 component engineering slice passes at evidence classes 5 and 6.
It re-proves SC-RA-05, SC-RA-06, and SC-RS-09 for the new component but changes
no matrix state. SC-CR-09 and SC-RS-03 remain `partial`; completion counts stay
21 implemented, 25 partial, and 50 not implemented.

G08 remains no-go for a live campaign because the released provider path is
still serial and lacks the complete pre-admission framing, duplicate/conflict,
gap, reconnect, resume-reset, capacity, and product-invalidation ledger. G09
remains no-go because no abrupt-process-exit drill ran on the reference
filesystem. G10 remains no-go because independent security and operations
review is absent. No R, C, scientific, warning, or operational gate is
satisfied.

Provider rights, retention tiers/deletion, live integration, active temporary-
object and in-flight capacity accounting, reconnect/resume semantics, metadata
ownership, downstream invalidation after capture loss, reference-host capacity,
long-run clock/continuity evidence, format 2, incident ownership, and independent
review remain absent. No live campaign or complete-exposure claim is authorized.

The next bounded action is to register a successor integration decision that
resolves those live-path semantics before wiring the component tee into
SeedLink acquisition. Its first implementation must remain synthetic/local-
mock software evidence without provider contact or a complete-exposure claim.
