# Acquisition-exposure ledger and local capture-tee composition

## Identity

- Date: 2026-08-28
- Gate IDs: SC-CR-09, SC-RS-03, SC-RS-09, SC-RS-10, and software-only
  G08/G09/G10 evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/code review
- Public source commit:
  `f2753aa64cd3d0f745fc630b2dbd38905a927505`, exact tree
  `efec2d1cbb658d664167d13e42da9810130b7e09`
- Publication status: public PR #121 merged at
  `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`; its exact tree
  `efec2d1cbb658d664167d13e42da9810130b7e09` equals the reviewed source tree
- External source review:
  `evidence/reports/2026-08-28-pr121-acquisition-exposure-external-review.md`,
  acceptable within the component-only scope and not independent execution
  evidence
- Governing decision: ADR-0064, retaining ADR-0063, ADR-0062, ADR-0061,
  ADR-0060, ADR-0059, ADR-0028, ADR-0026, ADR-0002, and ADR-0045
- Machine report SHA-256:
  `bab653d6e357882a452c87b2679e92fb6b6827deea52966c527e670dd23b3cde`
- Provenance inventory SHA-256:
  `5ae96c45873be1d2ca80a7306c0cb28098d8310ca97a61ac90bb364c69794b38`

The exact source tree completed the authoritative local aggregate before any
publication attempt. This is ADR-0064's bounded acquisition-exposure-ledger and
local injected composition unit. It does not add configuration schema 3,
replace the released serial provider path, contact a provider, establish
retention rights, or authorize a live campaign.

## Immutable acquisition-exposure evidence

The new `eew.acquisition-exposure.start/1`, `event/1`, and `final/1` objects use
strict canonical JSON, fixed-width contiguous event names, a SHA-256 chain,
immutable create-only writes, exact read-back, and bounded counts and bytes. A
strict verifier reconstructs the chain and emits
`eew.acquisition-exposure.verification/1`. Start and final objects bind the exact
claim-aware execution context; local evidence remains class 5 or 6 with
`provider_contacted = false`.

Stable event families cover connection attempts, negotiated sessions,
transport failures, complete received frames, sequence classifications,
pre-admission terminal dispositions, exact tee admissions and resolutions,
intake stops, reconnect/resume states, continuity invalidation, and shutdown.
Objects retain stable identities, hashes, sizes, sequence/session references,
typed UTC/monotonic observations, bounded categories, counters, and exact
cross-ledger references. They retain no raw payload, credential, local path,
free-form peer error, or free-form provider/retention text.

The strict state machine requires a sequence classification before a received
frame can become terminal or tee-admitted. Duplicate-identical and same-
identity/different-payload conflict relations must reference an actual earlier
received frame and agree with its fingerprint. Every admitted ordinal resolves
once and contiguously. Acquisition commit cannot cross an earlier branch loss
or storage-integrity withholding. Normal finalization requires requested,
drained, and final shutdown events with no open received frame or tee admission.

Recovery reconstructs state from durable storage rather than trusting a stale
writer. A refused final write produces a non-guessing recovered final. If the
final write was durable but its immediate read-back failed, strict verification
preserves that already-durable normal final instead of appending a contradictory
event. The same storage-first rule handles a durable admission whose read-back
failed: recovery retains the unresolved cross-ledger fact and invents no
resolution.

## Local reservation-aware composition

The existing v1 capture tee and reservation APIs remain available. Internal tee
workers now support either the released v1 run-ledger writer or the claim-aware
v2 writer without duplicating branch execution. The reservation component adds
distinct `/2` admission, resolution, storage, and shutdown results that copy the
validated context. Registered-live construction is deliberately unavailable.

`ExposureTrackedCaptureTeeIngress` composes three pairwise identity-distinct,
empty roots: raw format-1 capture, capture-run-ledger v2, and acquisition-
exposure evidence. One local owner:

- checks exposure-event headroom before obtaining another complete frame;
- records received and sequence events before duplicate or tee disposition;
- terminally records a complete oversized or pre-admission-refused frame;
- keeps a bounded identity registry and stops on conflicting duplicates;
- links every admission and ordered resolution to exact file, hash,
  fingerprint, disposition, and optional raw receipt;
- records exact acquisition-commit, branch-loss, prior-loss withholding,
  storage-integrity withholding, or caller-cancellation authorization;
- invalidates continuity before returning a committed discontinuity, reset, or
  legacy-wrap resolution;
- stops and invalidates on the first branch or storage loss; and
- drains the tee, verifies its normal v2 final and raw cross-check, finalizes the
  exposure ledger, and independently cross-checks every ordinal and aggregate.

The pre-read reserve accounts conservatively for the next frame, two events for
each pending resolution, the first loss stop/invalidation pair, and normal
shutdown. Repeated duplicate traffic therefore cannot consume the events needed
to account for already-observed work and close the ledger.

An exact local normal shutdown may set
`all_observed_boundaries_accounted = true`. It still fixes
`complete_exposure = false`, `experimental = true`, and every science, warning,
latency, and throughput claim to false. There is no transport, reconnect,
durable resume, application, metadata-consumer, or provider wiring in this
unit.

## Deterministic tests and fuzz boundary

Twenty-three new Rust tests cover the new boundary:

- nine `eew-capture` tests for normal and recovered chains, pre-admission
  terminal accounting, context/order/relation/authorization refusal, durable
  final read-back uncertainty, bounds, canonical form, structural live claim
  limits, deterministic bytes, and payload exclusion;
- eleven `eew-core` tests for ordered successes, exact final cross-check,
  identical/conflicting duplicates, branch loss, sequence discontinuity,
  caller-cancelled shutdown, complete oversized-frame exclusion, event reserve,
  root/budget refusal, and write/read-back recovery faults; and
- three `xtask` harness tests for arbitrary input, exact size-bound directives,
  and every reviewed successful object kind.

The new `acquisition_exposure` fuzz target calls the production standalone
object reader. Eight reviewed seeds cover empty, malformed, overbound, unknown-
field, unknown-schema, valid-start, valid-event, and valid-final inputs. The
target contributes 1,864 deterministic cases over 8 files and 3,070 bytes with
corpus SHA-256
`557c950cb2f695a37d6d5b9841fae5673edeb8b1e9789a73e360fb67e3761753`.

All test inputs are project-authored local fixtures. No provider, network,
external raw data, model, coefficient, scientific stage, or warning path
participates.

## Exact local aggregate

Exact tree `efec2d1cbb658d664167d13e42da9810130b7e09` completed
`cargo xtask ci` on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,575/1,575 registered Rust nextest cases passed, zero failed or skipped;
- this is 23 additional Rust tests relative to the preceding exact tree;
- 251/251 selected locked offline Python tests passed with zero failures or
  skips; one caller-supplied-StationXML-XSD boundary test was explicitly
  deselected;
- Ruff format/lint over 35 files and strict mypy over 33 source/test files
  passed;
- 22 EarthScope libmseed differential cases passed;
- 32,903 deterministic offline fuzz-smoke executions over 145 corpus files and
  58,160 bytes passed, with corpus-set SHA-256
  `70b7234223efb6183521ce132f039f36b7b6df2fbfa68de8dec3b410bb98128e`;
  and
- root/fuzz formatting, checks, strict Clippy, doctests, rustdoc, both dependency
  policies, bundled-context verification, spelling, workflow, and TOML gates
  passed.

The first sandboxed invocation passed formatting, all-feature checks, Clippy,
fuzz checks, all 1,575 Rust tests, doctests, differential/context verification,
and rustdoc, then could not acquire Cargo Deny's advisory-database lock in the
read-only Cargo home. This was an execution-environment failure, not a code
failure. The uninterrupted same-tree rerun with ordinary advisory-lock access
passed the complete command and is authoritative. The aggregate used no
network, provider endpoint, or provider raw data.

## Dependency, licensing, and provenance

The unit adds no third-party dependency, broker, database, service, or sidecar.
It changes no provider-terms, redistribution, patent/FTO, privacy, credential,
model, coefficient, or public-source boundary. It does not implement retention
or deletion and does not authorize a provider request.

The fresh provenance inventory at
`evidence/reports/2026-08-28-acquisition-exposure-ledger-provenance.json` is
schema 2, 1,211,169 bytes, and contains 568 records: 15 workspace components,
505 locked Cargo packages, 35 locked Python packages, 22 curated records, and
six internal references. It is not a release SBOM, legal opinion, notice bundle,
or reproducible-build attestation.

## Hosted observation

Private public-source PR #121 merged reviewed head
`f2753aa64cd3d0f745fc630b2dbd38905a927505` at main commit
`925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`. Both resolve to exact tree
`efec2d1cbb658d664167d13e42da9810130b7e09`; no unreviewed source entered the
merge. Run `33144376094` created 13 jobs; all failed before executing any step
with GitHub's account-payment/spending-limit refusal. It supplies no hosted test
evidence and is not interpreted as a code-test failure. The authoritative local
aggregate remains the only execution evidence for this implementation.

The separately merged external report accepts this unit within its component-
only scope after source and contract review. The reviewer did not rerun the
local gate, so that review adds no independent or cross-platform execution
evidence.

## Verdict, limits, and next action

The bounded acquisition-exposure-ledger and local capture-tee composition
engineering slice passes at evidence classes 5 and 6. It extends SC-CR-09,
SC-RS-03, SC-RS-09, and SC-RS-10 evidence but changes no matrix state:
SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; SC-RS-09 remains
`implemented`; completion counts remain 21 implemented, 25 partial, and 50 not
implemented.

G08 remains no-go because configuration schema 3, fixed ledger-parent topology,
production transport/application ownership, durable reconnect/resume,
speculative-versus-durable sequence state, metadata/downstream continuity
acknowledgement, retention, provider-rights activation, and full application
shutdown are absent. G09 remains no-go because no reference-filesystem disk-
full, permission-loss, abrupt-process-exit, or long-run clock/continuity drill
ran. G10 remains no-go because independent security and operations review is
absent. No R, C, scientific, warning, latency, throughput, live-capacity,
complete-exposure, or operational gate is satisfied.

The next bounded action is to publish and merge this exact internal evidence
update, then implement ADR-0064 Package A: configuration schema 3 and strict
storage-root topology without provider contact.
