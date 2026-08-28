# ADR-0064 Package B — injected acquisition ownership

## Identity

- Date: 2026-08-28
- Gate IDs: SC-CR-09, SC-RS-03, SC-RS-10, and software-only G08/G09/G10
  evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/source review
- Public source commit:
  `175b259c3f8788efccf2538298c142cf93dffc5b`, exact tree
  `aba7a60fe12f3e280fef83a3b495d8797e0d7789`
- Publication status: public PR #123 merged at
  `800c44d02216abcc298e98f107f501fc45ceeaf3`; its exact tree
  `aba7a60fe12f3e280fef83a3b495d8797e0d7789` equals the reviewed source tree
- Base: public PR #122 merge
  `52cb216210e9bed991983251e78ef9ac4437d525`, tree
  `d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4`
- Maintainer review: public PR #123 exact diff, final local gate, hosted-run
  metadata, claim boundary, and merge identity; no actionable finding remained
  after the bounded session-history correction
- Governing decision: ADR-0064, retaining ADR-0063 through ADR-0059,
  ADR-0028, ADR-0026, ADR-0002, and ADR-0045

This is ADR-0064 Package B only. It establishes one executable owner over
project-authored injected transport fixtures. It does not contact a provider,
authorize provider use, establish complete exposure, connect the StationXML
consumer through an acknowledged generation barrier, own process restart and
recovery, or enable scientific or warning behavior.

## Single injected acquisition authority

`InjectedAcquisitionOwner` owns the injected transport and negotiated session,
the acquisition-exposure writer, reservation-aware claim-bound capture tee,
speculative and durable `SequenceTracker` values, durable `ResumeState`, bounded
pending and wire-identity state, continuity generation, downstream commit
boundary, and shutdown state. No application layer outside this owner advances
sequence, resume, captured counters, or downstream publication for this path.

The public application and example wording now identifies the Package-B owner
as present while retaining the pre-transport refusal. The owner accepts only a
project-authored injected endpoint under `injected.invalid`; a network-labelled
transport, wrong transport kind, or registered-live execution is rejected
before ledger construction or evidence writes. The existing provider paths in
`eewd` and `eewctl` remain unavailable and no network connection is constructed.

Negotiated session descriptors must match the fixed provider, endpoint,
protocol, and station identity. Session identifiers are unique within a run and
are retained only as bounded hashes. The owner stops before reading from a
session whose identity cannot be represented within the registered bound.
Pending records and remembered wire-sequence relationships are likewise bounded
by the finite registration.

## Durable chronology and reconnect

Connection attempt, negotiated session, transport failure, reconnect schedule,
resume state, complete frame receipt, terminal pre-admission disposition, tee
admission/resolution, continuity invalidation, durable resume acknowledgement,
stop, and shutdown are written through the existing acquisition-exposure chain.

Receipt and admission are serial. Before another complete frame can become
unaccounted, the current frame receives a durable received event and exactly one
terminal pre-admission or tee-admission path. Framing, version, length, identity,
and bound refusals; identical/conflicting duplicates; and reordered overlap do
not enter the tee. An overbound complete frame does not poison speculative or
durable sequence state.

The owner reserves enough exposure-event capacity for the next frame path,
three events for each pending resolution, a possible stop, and normal closure.
At the in-flight or event-reserve boundary it resolves ordered work or stops
before another frame read. Failure to write the received/terminal/admission/
resolution boundary stops before the corresponding state mutation or downstream
publication.

Only ordered `acquisition_committed` resolution may:

- apply the pending classification to durable sequence state;
- advance the durable reconnect cursor and its canonical hash;
- increment captured record and byte counters; or
- publish an `InjectedAcquisitionCommit` carrying capture receipts, exact
  exposure/capture-ledger references, and the current continuity generation.

A later success cannot conceal an earlier loss. Branch loss drains already
admitted work but cannot advance resume or reconnect. A transport failure is
durable before pending work drains; reconnect is considered only after that
drain and uses only the last durable cursor. A speculative cursor is never used.

Committed discontinuity, reset, and legacy wrap invalidate continuity before
the affected commit is published. Identical duplicate, conflicting duplicate,
and reordered overlap remain explicit terminal dispositions. Reset and wrap
clear stale duplicate relationships so a prior epoch cannot silently classify a
new epoch. Package C still must deliver and acknowledge these generation
barriers at every downstream consumer.

## Deterministic tests

The exact tree adds 17 registered owner tests. They cover:

- network transport rejection before execution or evidence writes;
- shutdown before connect;
- multi-inflight ordered durable-prefix advancement;
- connect/read failure chronology, pending drain, and durable-cursor reconnect;
- branch loss without resume or reconnect advance;
- discontinuity, reset, legacy wrap, identical/conflicting duplicate, and
  reordered-overlap dispositions;
- provider/session descriptor mismatch, reuse, replacement, isolation, and the
  bounded session-identity registry;
- exposure-event exhaustion before an unaccountable frame;
- frame-event write failure before raw admission or state mutation;
- durable branch success followed by exposure-resolution-write failure;
- terminal injected framing/version/length/identity/bound refusals;
- an oversized complete frame followed by a valid durable sequence;
- event-reserve drain across discontinuous pending work; and
- identical event, final, and summary hashes across identical runs.

All inputs are project-authored fixtures. No provider, external raw payload,
network transport, model, coefficient, scientific stage, or warning path
participates.

## Exact local aggregate

Exact tree `aba7a60fe12f3e280fef83a3b495d8797e0d7789` completed one full
`cargo xtask ci` run with exit 0 on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,607/1,607 registered Rust Nextest cases passed, zero failed or skipped;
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
The authoritative full run had access to the existing advisory and Python
caches. It used no provider endpoint or provider raw data.

## Dependency, licensing, and provenance

Package B changes nine public files and adds no locked third-party package,
broker, database, service, sidecar, raw format, or released reader. It does not
alter provider terms, retention/deletion, redistribution permission,
patents/FTO, privacy, credentials, models, coefficients, or the public/internal
publication boundary. Package A's exact-tree provenance remains the applicable
dependency inventory because Package B leaves both lock files unchanged; this
report does not mislabel that prior inventory as a fresh scan.

## Hosted observation and review

Public PR #123 merged reviewed source commit
`175b259c3f8788efccf2538298c142cf93dffc5b` at main commit
`800c44d02216abcc298e98f107f501fc45ceeaf3`. Both resolve to exact tree
`aba7a60fe12f3e280fef83a3b495d8797e0d7789`; no unreviewed source entered the
merge.

GitHub Actions run `33161576552` targeted the exact source commit and created 13
jobs. Every job had runner ID 0, an empty runner name, and zero executed steps.
The representative annotation says the job was not started because recent
account payments failed or the spending limit must be increased. The run
supplies no hosted test, sanitizer, coverage, Linux, macOS, or independent
execution evidence and is not interpreted as a code-test failure under
ADR-0045.

The maintainer audited the exact PR diff, implementation chronology, local
gate, transport/contact boundaries, session-state bound, staged file set,
upstream base, and merge identity. The initial review found that retained
session identifiers lacked an explicit finite history bound; commit
`175b259c3f8788efccf2538298c142cf93dffc5b` added the bound and its registered
test before the final exact-tree gate and merge. No actionable finding remained.
This is source/contract and one-environment execution review, not independent
review or cross-platform execution.

## Verdict, limits, and next action

ADR-0064 Package B passes its bounded engineering invariants at evidence classes
5 and 6. It extends SC-CR-09, SC-RS-03, and SC-RS-10 evidence but changes no
matrix state: all three remain `partial`; completion counts remain 21
implemented, 25 partial, and 50 not implemented.

G08 remains no-go because downstream consumers do not yet acknowledge the
versioned invalidation barrier, one application owner does not yet enforce the
complete shutdown/finalization order, and restart inspection/recovery is absent.
G09 remains no-go because no reference-filesystem disk-full, permission-loss,
abrupt-process-exit, or long-run clock/continuity drill ran. G10 remains no-go
because independent security and operations review is absent.

No R, C, scientific, warning, latency, throughput, live-capacity,
complete-exposure, provider-rights, or operational gate is satisfied. Package E
and a separately authorized RT0 provider-contacting shadow remain later
decisions.

The next bounded action is ADR-0064 Package C: add one versioned downstream
continuity command/barrier, integrate the existing `eewd` StationXML owner, and
require acknowledgement before acquisition may expose a later generation. No
provider contact is authorized.
