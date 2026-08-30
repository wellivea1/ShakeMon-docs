# Raw-capture feasibility spike plan version 1

- Plan ID: `eew.raw-capture-feasibility-plan/1`
- Iteration: 0
- Release stage: R0 - offline planning/research
- Status: complete as a planning contract; execution is `no_go`
- Evidence class: component-only planning and synthetic/fault-injection evidence
- Scope: one future, short, legally permitted Iteration 0.5 transport-capture
  spike after a separate activation decision

## Purpose and authority boundary

This plan defines the evidence that must exist before any live raw transport
payload is requested or retained. It does not select a region or provider,
grant data rights, authorize Iteration 0.5, implement an ingress adapter, or
permit scientific waveform processing.

The current disposition is **no-go**. ADR-0026 selects metropolitan France and
direct EPOS-France for development; ADR-0064 Packages A-D implement the bounded
injected ownership/loss/finalization path; and the user explicitly authorized
provider contact and a conditional RT0 start on 2026-08-28. The fresh official-
source rights observation is bound in
`../evidence/reports/2026-08-28-rt0-epos-france-rights-refresh.{md,json}`.
The strict activation-registration reader, conservative ADR-0065 local policy,
ADR-0066 closed-chunk format 2, ADR-0067 control/result/revocation/deletion/
tombstone byte contracts, ADR-0068 exact-object deletion component, and
ADR-0069 durable incremental format-2 owner, and ADR-0070 reference-host
schema/assessment/pre-contact-binding foundation are implemented and locally
gated. Those facts do not supply an immutable activation instance, end-to-end
application/provider composition, an actual reference host/clock/filesystem
profile or probe, host recovery and long-run campaigns, named owners,
actual application log-file/retention ownership or automatic expiry, complete
parser-sanitizer coverage, or independent security/operations review. ADR-0074
provides the typed ordinary-log emission and preopened-file component boundary,
but it is not wired into a run and proves no host or expiry state. The pre-ADR-
0074 raw-activation, format-2, and RT0-control parser targets have one bounded
owned Windows sanitizer campaign, and the current 17-seed `rt0_control` target
has since completed its exact-source rerun. Coverage including the separate
Windows-verifier is now bounded by the shared production decoder and its exact-
current 100,000-unit owned Windows campaign. The strict configuration parser
has now also completed its exact-current 100,000-unit owned Windows campaign;
acquisition-exposure and versioned capture-run-ledger have now completed their
exact-bound 100,000-unit owned Windows campaigns as well. StationXML has now
completed a 100,000-unit owned Windows campaign at its active 16-MiB production-
default document ceiling plus one refusal byte. Its separately configurable
64-MiB hard maximum remains incomplete. The current-policy context manifest,
pinned source inventory, and bundled context package have now also completed
100,000-unit owned Windows campaigns at their registered maximum-plus-one
bounds. The source-inventory 128-KiB and quantized-package 16-MiB compiled
maxima remain incomplete. Both source-changed format-1 capture readers have now
completed exact-current 100,000-unit campaigns as well, and artifact identity
preserves the three frozen provider-side campaign lineages. Policy and
component contracts are not named-person approval or live authority. No
SeedLink contact or waveform payload request occurred while producing these
records.

An eventual spike remains experimental research. It must not claim earthquake
detection, warning capability, provider qualification, service availability,
one-way network latency, or scientific fitness.

## Relationship to existing decisions

- ADR-0001 establishes the Rust modular-monolith, immutable record, clock, and
  format-reader boundaries.
- ADR-0002 permits only a bounded, opt-in, no-retention provider-audit
  instrument. It explicitly does not authorize a capture spike.
- ADR-0004 keeps live capture outside the current R0 release stage.
- ADR-0005 proves only synthetic workload arithmetic and states that format 1
  is unsuitable for continuous capture.
- ADR-0006 governs any later registered metric or protected outcome; this plan
  creates no gate result.

An accepted provider-, region-, filesystem-, and host-specific activation ADR
must supersede the relevant no-live-capture limits before execution. That ADR
must reference a committed, immutable run registration satisfying this plan.

## Go/no-go rule

The spike is `go` only when every hard gate G01 through G11 is evidenced,
reviewed, and linked from one committed activation registration before the
first payload request. `Partial`, `unknown`, `not applicable without a written
reason`, expired evidence, or an unassigned owner is `no_go`. A later loss of a
gate stops the run; it does not merely downgrade a dashboard.

| Gate | Required evidence before activation | Current disposition |
|---|---|---|
| G01 - provider rights | Provider/network-specific terms or written permission separately cover access, local raw-byte retention, duration, attribution, access controls, deletion, backup, derived statistics, and redistribution. Redistribution defaults to prohibited. The evidence records source URL/document, retrieval date, content hash, reviewer, expiry/recheck date, and any rate or credential conditions. | `no_go`: the 2026-08-28 refresh hash-binds current EPOS-France open-data, restricted-data, SeedLink, citation, DOI, CC BY 4.0, and DataCite sources and records user contact/start authority. ADR-0065 freezes the exact project-local duration/access/deletion/tombstone/backup/encryption/derived-statistics/redistribution/attribution/recheck ceiling. No named accountable data/provenance reviewer has accepted those in an immutable activation, and the local-retention interpretation is not legal certification. |
| G02 - selected region and exact feeds | The Iteration 0 audit compares at least two plausible regions, then an accepted region ADR names the exact provider, endpoint, protocol version, selectors, instrument classes, metadata source, expected recordization, known dependencies, and unsupported scientific tracks. | `no_go`: ADR-0026 accepts metropolitan France/direct EPOS-France, and the prior observation supplies the provisional exact set `FR_ABJF:00HH?.D`, `FR_AGO:00HH?.D`, and `FR_ARGR:00HH?.D` at `rtserve.resif.fr:18000` over plaintext SeedLink 3.1. No current no-retention preflight or final activation registration yet proves and freezes that exact open permanent-network set. |
| G03 - inventory and protocol compatibility | A no-retention preflight demonstrates that the registered client and provider advertise the exact intended streams and protocol behavior. Negative or ambiguous inventory evidence is not silently reinterpreted, retried, or widened. | `no_go`: bounded historical development and negative observations exist, but no current no-retention preflight is bound to an immutable activation registration and its exact intended streams. |
| G04 - untrusted-input security | SEC-001 is closed for the exact transport/framing parser through bounded-allocation tests, malformed and oversized cases, version negotiation tests, a fuzz target with retained regression cases, and security review. Transport authentication or its absence has an accepted threat disposition. | `no_go`: stable/component parser, malformed-input, conformance, and deterministic/cargo-fuzz evidence now include all 16 registered targets. Public PRs #136 and #138-#142 record exact-current or exact-policy 100,000-unit owned Windows AddressSanitizer campaigns for the current RT0, verifier, configuration, acquisition/ledger, StationXML, and context boundaries. PR #143 reruns both source-changed format-1 readers: the envelope binds its 22-byte prefix, 64-KiB header, and 16-MiB payload policy plus one refusal byte, and the manifest retains its exact 64-KiB object refusal. Exact artifact identity preserves the three frozen provider-side campaign lineages. Every registered campaign completed with zero crash, timeout, sanitizer finding, or failure artifact; hosted jobs executed zero steps. The StationXML 64-MiB, source-inventory 128-KiB, and quantized-package 16-MiB dispositions, remote Linux observation, longer owned campaigns, named triage ownership, an exact provider transport/authentication disposition, and independent security review remain absent. |
| G05 - clock quality | The reference host exposes monitored UTC synchronization state, estimated offset/uncertainty, source, last successful update, holdover state, and sleep/resume discontinuities. The registration fixes valid/degraded/invalid thresholds. UTC stamps cross-system receipt; injected monotonic time measures local ordering and durations. Invalid clock intervals remain recorded but cannot support data-age or latency claims. | `no_go`: ADR-0070 adds strict clock-profile/observation thresholds and binding. ADR-0071 retains one protected actual-host two-point sequence, but offset, uncertainty, and last-success facts were unavailable. ADR-0072 prevents threshold weakening and requires a policy-bound structured clock monitor. ADR-0073 implements a verifier that can consume exactly two pre-existing local samples without querying time, but no real monitor policy, monitor implementation, or usable sample exists. No clock result, long-duration, holdover, or sleep/resume campaign exists. |
| G06 - immutable format and reader compatibility | A successor capture format stores exact original payload bytes plus provider, endpoint, session, source, sequence/resume, authoritative receipt UTC, monotonic arrival, clock quality, reconnect/gap/loss, parser outcome, and integrity metadata. It uses bounded compressed chunks and content-addressed manifests. Format-1 readers remain supported; migration never rewrites old capture. | `no_go`: ADR-0066/public PR #128 implements exact closed format 2, ADR-0069/public PR #131 adds durable incremental mapping/owner commits, and ADR-0070/public PR #132 requires a fresh host token. ADR-0071/public PR #133 adds the actual Windows probe/result reader, but its retained result is no-go for filesystem/ACL/clock reasons. ADR-0073/public PR #135 adds only a read-only verifier; it produces no actual all-pass profile or token. Public PR #136 supplies a bounded owned Windows sanitizer campaign for the current format-2 target, but there is no provider reconnect/gap/loss campaign, recovery/long-run evidence, or independent review. Format-1 readers remain preserved. |
| G07 - retention, access, and storage safety | The registration fixes maximum duration, records, payload bytes, finalized bytes, temporary bytes, file count, and reconnects; hot/warm/cold disposition; deletion and evidence-tombstone procedure; backup rule; least-privilege identity; authorized readers; encryption requirement; non-repository path; and incident owner. Numeric warning, stop, and reserved-free-space thresholds are validated against the filesystem and worst-case staging allocation. | `no_go`: ADR-0065 freezes finite local policy; ADR-0067/0068 add control/deletion contracts; ADR-0069 binds format-2 storage identities; ADR-0070 binds root ACL/capacity profiles; and ADR-0071 observes adequate point capacity but unsafe ACL/sync/backup/indexing state. ADR-0072 fixes the directory-handle access defect and adds hash-bound remediation/rollback/policy/change-record requirements. ADR-0073 adds protected policy formats and read-only Cloud Files/indexing/ACL/directory-point collection. ADR-0074 adds a typed local-only/no-upload ordinary-log registration and preopened-file adapter, but its token is not host or retention evidence. No accountable policy instance, host change, verification result, actual log file, expiry/deletion owner or result, named incident owner, destructive drill, or recovery drill exists. |
| G08 - forwarding, backpressure, and loss accounting | One stamped immutable record is the source for both the bounded priority-forwarding branch and off-path persistence. Every queue has a fixed capacity and monotonic wait budget. Persistence cannot silently stall forwarding; full/closed queues, disk pressure, shutdown timeout, and rejected records create an ordered loss/gap disposition. No record is silently dropped, and any loss invalidates complete-exposure claims. | `no_go`: ADR-0064 Packages A-D now integrate the injected acquisition/session owner, bounded priority/persistence tee, acquisition-exposure ledger, continuity acknowledgements, and application finalization with explicit loss and final cross-checks. Registered-live execution remains disabled; no qualified provider path or live complete-exposure evidence exists. |
| G09 - platform and recovery evidence | The selected OS, filesystem, mount options, storage device, runtime identity, CPU/RAM, and toolchain are recorded. Tests cover restart/resume, duplicate identity, stale resume state, incomplete/orphan temporary files, no-clobber finalization, permission loss, disk full, abrupt termination, read-back, and recovery. Atomicity and durability claims are limited to measured platform guarantees. | `no_go`: Package D and ADR-0068/0069 retain injected recovery/deletion/partial-state classifications. ADR-0070 supplies strict schemas, and ADR-0071 retains one no-go Windows/NTFS point record. ADR-0072 corrects the directory-flush API access mode. ADR-0073 runs read-only collection only on disposable roots and explicitly makes no crash-durability claim; no candidate-root verifier result or re-probe exists. No abrupt process exit, disk-full/quota, permission-loss, destructive deletion, long-duration, or live restart/resume campaign exists; automatic recovery mutation remains unauthorized. |
| G10 - bounded run and measured report contract | A strict versioned registration and result schema bind code/build/config hashes, provider-rights evidence, region/feed identity, host/filesystem/clock profile, all limits, commands, start/stop rules, and report paths. The result reports every registered measure and failure without replacing prior evidence. | `no_go`: public PRs #127-#133 add strict activation/policy/format/control/deletion/live-owner/reference-host/probe contracts. ADR-0072/public PR #134 adds exact no-go/target/plan/policy/change-record/two-observation verification contracts; ADR-0073/public PR #135 adds the exact read-only Windows verifier plus protected input formats; and ADR-0074/public PR #137 adds typed activation-bound ordinary-log events plus a preopened-file adapter. No actual application composition, real log/retention result, verification registration/result, or immutable provider-specific all-pass activation/live result exists; the candidate remains no-go, and exact feed/people/reviews remain unapproved. |
| G11 - accountable activation | Named data/provenance, security, engineering, and operations reviewers sign an accepted activation ADR. It records rollback, deletion, incident response, provider contact, and who may start/stop the run. Ordinary CI remains network-free and credential-free. | `no_go`: the user grants contact and conditional start authority, and ADR-0065 freezes required role IDs plus stop/revocation/deletion/incident procedure. ADR-0074 makes ordinary-log categories representable but assigns no person or actual run owner. No exact activation ADR names accountable data/provenance, security, engineering, and operations reviewers, and independent security/operations review remains absent. |

## Required activation registration

The future registration is a strict, versioned machine-readable object. It must
be committed before contact and must reject unknown fields. At minimum it binds:

- registration ID/version, R0/R1 stage, creation/freeze UTC, owner, reviewers,
  and activation-ADR commit;
- exact terms/permission artifact hashes, attribution text, allowed operations,
  data categories, access restrictions, retention expiry, and redistribution
  verdict;
- region ADR, provider/network, endpoint, protocol/version, selector set,
  metadata epoch source, and preflight evidence hash;
- source commit, lockfile, build provenance, binary hash, configuration hash,
  command, Rust/tool versions, and parser/fuzzer evidence;
- host, OS, filesystem, mount/storage facts, runtime identity, CPU/RAM, and
  available-space preflight;
- UTC synchronization source, offset/uncertainty thresholds, monotonic-clock
  source, sleep/resume handling, and invalid-clock stop/degrade rules;
- capture-envelope, chunk, manifest, compression, checksum, reader, and loss-
  ledger versions;
- maximum run duration, records, original bytes, finalized bytes, temporary
  bytes, file count, payload length, queue capacities, queue wait budgets,
  reconnects, and retry policy;
- capacity warning/stop/reserved-space values, retention tiers, deletion time,
  backup rule, access list, log redaction, and incident path;
- exact metrics, report schema, human/machine output paths, and all stop rules.

Missing or zero-valued bounds are invalid unless zero explicitly disables an
operation such as retries or redistribution. A registration cannot use
"provider default", "reasonable", "until complete", or another unbounded
value.

## Minimal authorized implementation, if all gates later pass

The spike may add only what is necessary to observe one audited feed and test
the capture contract:

```text
one registered provider endpoint and selector set
    -> bounded transport/framing parser
    -> one authoritative RawTransportRecord stamp
    -> bounded priority forwarding to a non-scientific verifier
    -> bounded off-path immutable chunk persistence
    -> manifest, loss/gap ledger, health, and read-back verification
```

The verifier confirms identity and byte equality; it does not decode samples or
perform detection. The spike stays within the modular monolith unless a later
ADR demonstrates that a narrow capture sidecar is required by a measured trust,
licensing, or failure boundary. No broker, database cluster, generic plugin
system, scientific worker, or public API is permitted.

## Storage, capacity, and retention contract

Before startup, the implementation validates this ordered relationship using
checked arithmetic:

```text
warning_free_bytes > stop_free_bytes
stop_free_bytes >= max_staging_bytes + reserved_operator_bytes
available_bytes >= authorized_finalized_bytes + max_staging_bytes
                 + reserved_operator_bytes
```

The registration supplies every numeric term and explains filesystem allocation
overhead. The implementation rechecks space periodically and before opening a
new chunk. Crossing the warning threshold changes structured health to degraded.
Crossing the stop threshold prevents a new chunk, records the loss/exposure
boundary, continues the priority branch only when its registered policy allows,
and initiates bounded shutdown. It never deletes unexpired data or blocks the
priority path while attempting emergency cleanup.

Retention actions operate on whole immutable objects. Moving a chunk between
authorized tiers preserves identity. Expiry removes the object only under the
registered policy and appends a tombstone containing object ID, manifest hash,
reason, UTC time, actor, and deletion outcome. Secure-erasure guarantees are not
claimed unless the selected storage stack proves them. Unregistered cloud sync,
backup, indexing, telemetry upload, and repository storage are prohibited.

## Clock and measurement contract

The ingress boundary assigns the receipt UTC and monotonic arrival once. Later
components cannot replace them. The report distinguishes:

- provider record/sample time or record span, when available without scientific
  waveform decoding;
- local receipt UTC plus clock state and uncertainty;
- monotonic framing, enqueue, persistence, sync, and verification durations;
- data age at receipt, only when both timestamps and clock state are valid;
- local capture overhead, separately from provider packetization/data age.

The spike must not call data age "network latency" or infer one-way latency as
half an RTT. Clock-invalid intervals, sleep/resume, offset excursions, and
monitor loss are explicit slices and exposure gaps.

## Backpressure, shutdown, and loss contract

Every accepted record receives one stable identity and a terminal disposition
for each registered branch. At minimum the ordered ledger distinguishes:

- forwarded and persisted;
- forwarded but persistence rejected before acceptance;
- accepted for persistence but failed or incomplete;
- rejected before forwarding because framing, identity, version, or bound
  validation failed;
- duplicate-identical, duplicate-conflicting, gap, reconnect, resume reset, and
  shutdown-incomplete.

Queue full never means silent waiting or dropping. The registration fixes a
monotonic wait/try policy for each branch and states whether priority forwarding
may continue after capture degradation. Shutdown closes producers, drains
accepted work within a monotonic deadline, finalizes only verified chunks, and
records every unresolved item before exit. A run with any unexplained sequence,
loss, or manifest gap cannot claim complete captured exposure.

## Required tests before live execution

All default tests use synthetic fixtures and local mock servers. Before G04,
G08, and G09 can pass, evidence must cover:

- arbitrary payload byte-preservation and serialization round trips;
- malformed lengths, unsupported versions, oversized frames, truncated frames,
  invalid identity, sequence wrap/bounds, duplicate conflicts, and stale resume
  state;
- a time-bounded fuzz target for every untrusted framing/envelope parser, with
  crashes and hangs retained as deterministic regression inputs;
- reconnect before/after acceptance, duplicate-safe resume, provider close,
  channel full/closed, consumer failure, and clean shutdown with work in flight;
- permission loss, simulated and real quota/disk-full behavior where safe,
  incomplete temporary files, pre-existing destination, abrupt process exit,
  orphan discovery, manifest/chunk corruption, and read-back mismatch;
- warning/stop threshold boundaries and arithmetic overflow;
- UTC offset, rollback, holdover, monitor loss, sleep/resume, and monotonic
  boundary injection without wall-clock sleeps;
- Linux, Windows, and macOS format-reader/build tests, plus recovery evidence on
  the exact activation filesystem.

Network-dependent checks remain opt-in, rate-limited, separately classified,
and absent from pull-request CI.

## Run stop and abort rules

Stop without automatic scope expansion when any of these occurs:

- terms, permission, attribution, retention, access, or redistribution status
  is missing, changes, expires, or is disputed;
- the endpoint, certificate/authentication state, protocol version, selector,
  stream identity, payload class, or observed rate falls outside registration;
- clock monitoring is unavailable or enters the registered stop state;
- payload, record, byte, duration, file, reconnect, retry, queue, or capacity
  bound is reached;
- framing, hash, manifest, loss-ledger, no-clobber, sync, read-back, or recovery
  invariant fails;
- credentials or raw bytes enter logs, repository paths, unapproved backup/sync,
  or an unauthorized account;
- the provider requests a stop, rate limits the client, or signals maintenance;
- an operator cannot account for accepted work or safely finalize the run.

A stop is evidence, not permission to retry. Any retry, selector change,
endpoint change, expanded duration, or higher bound requires a new immutable
registration and the approvals specified there.

## Required result and provenance

The future machine result must be strict and versioned. It records:

- registration, activation ADR, source commit, build, config, lockfile, binary,
  terms, region, preflight, schema, and retained-object hashes;
- actual UTC boundaries, monotonic duration, clock-quality slices, host,
  filesystem, storage, CPU/RAM, and tool versions;
- requested/accepted/forwarded/persisted/verified/rejected/duplicate/lost record
  counts and original/finalized/temporary byte and file counts;
- record-size, record-span, inter-arrival, data-age, local enqueue/persist/sync/
  verify duration, queue-depth, and storage-rate distributions with units and
  sample counts;
- reconnects, gaps, stop reason, alarms, incomplete objects, recovery actions,
  exclusions, and every failure;
- retention location/class, access-log hash, deletion deadline, redistribution
  verdict, and whether any raw object remains;
- evidence class and explicit scientific, operational, warning, and provider-
  qualification flags, all false.

The human report explains limitations and adverse slices and links the machine
result. Raw provider bytes, credentials, restricted metadata, machine-specific
secrets, and local capture paths are never committed. If terms prohibit even
derived statistics or identifiers, retain only the permitted local artifact and
a non-sensitive existence/hash record. Failure and negative results remain
append-only.

## Current verdict and next evidence

Planning-contract verdict: `pass` for defining a bounded no-go decision process.
Capture-feasibility verdict: `no_go` / `insufficient_evidence` for every live
execution claim. No provider was contacted and no raw payload was requested,
received, retained, or redistributed while producing this plan.

The strict `eew.raw-capture.activation/1` reader, ADR-0065 local policy,
ADR-0066 closed-chunk format 2, ADR-0067 control-artifact contracts, and
ADR-0068 intent-bound deletion component, ADR-0069 durable incremental format-2
owner, ADR-0070 reference-host schema/assessment/binding foundation, and
ADR-0071 protected Windows negative-first probe, ADR-0072 verify-only
remediation contract/directory-point correction, and ADR-0073 read-only Windows
verifier/protected input formats are implemented and locally gated without
provider execution. Public PR #136 additionally supplies one bounded owned
Windows AddressSanitizer campaign for each of the current raw-activation,
format-2, and RT0-control targets, with no crash, timeout, or sanitizer finding.
ADR-0074/public PR #137 additionally supplies typed activation-bound ordinary-
log emission and a preopened-file adapter without creating an actual file or
run; its new reader was added after that sanitizer campaign. The exact merged
17-seed target subsequently completed 100,000 owned Windows AddressSanitizer
units with zero crash, timeout, sanitizer finding, or artifact.
Public PR #138 subsequently shares the Windows-verifier production decoder with
deterministic smoke and cargo-fuzz, binds its strict 1-MiB maximum plus one
refusal byte, and records a 100,000-unit owned Windows AddressSanitizer pass;
the refactored RT0-control target records a second 100,000-unit regression.
Both completed with zero crash, timeout, finding, or artifact, while hosted run
`33300448873` executed zero steps.
Public PR #139 subsequently registers the existing strict configuration parser
at its 64-KiB maximum plus one refusal byte. Its unchanged seven-seed corpus
completed 100,000 owned Windows AddressSanitizer units with zero crash, timeout,
finding, or failure artifact file, while hosted run `33302666539` executed zero
steps.
Public PR #140 subsequently registers the existing acquisition-exposure and
versioned capture-run-ledger decoders at the 66,048-byte harness bound. Compact
directives reach the 64-KiB production object maximum plus one refusal byte;
both unchanged corpora completed 100,000 owned Windows AddressSanitizer units
with zero crash, timeout, finding, or failure artifact file, while hosted run
`33304147538` executed zero steps.
Public PR #141 subsequently registers the existing StationXML admission target
at the active 16-MiB production-default document ceiling plus one refusal byte.
Its seven-file corpus completed 100,000 owned Windows AddressSanitizer units
with zero crash, timeout, finding, or failure artifact file, while hosted run
`33305772387` executed zero steps. The configurable 64-MiB compiled hard maximum
is outside that verdict.
Public PR #142 subsequently registers the current context-manifest, pinned
source-inventory, and bundled quantized-package boundaries at 64 KiB, 16 KiB,
and 2 MiB plus one refusal byte respectively. Each target completed 100,000
owned Windows AddressSanitizer units with zero crash, timeout, finding, or
failure artifact file, while hosted run `33319917652` executed zero steps. The
source-inventory 128-KiB and quantized-package 16-MiB compiled maxima are
outside those verdicts.
Public PR #143 subsequently reruns both source-changed format-1 capture readers
on the current implementation. The envelope binds its 22-byte prefix, 64-KiB
header, and 16-MiB payload policy plus one refusal byte; the manifest retains
its exact 64-KiB object refusal. Both completed 100,000 owned Windows
AddressSanitizer units with zero crash, timeout, finding, or failure artifact,
while hosted run `33322050983` executed zero steps. Exact artifact identity
preserves the three frozen provider-side campaign lineages.
The retained actual-host result remains `complete_no_go`;
no real protected policy, registration, host change, verification result, or
re-probe exists. The next host-specific action requires accountable protected
policy choices and separately authorized rollback-bound remediation, followed
by verifier execution and a fresh probe before recovery/long-duration drills.
Other unblocked software and standing-lane work—next, recording explicit
larger-limit dispositions and preparing the named parser-review inventory—may
continue, but cannot substitute for that host evidence. A later separately
registered no-retention INFO/inventory
preflight may contact only the authorized EPOS-France endpoint; no waveform
payload request may occur until every G01-G11 gate passes in one committed
activation registration.

## Provenance

- [`../planning/01-direction-and-architecture.md`](../planning/01-direction-and-architecture.md), raw-capture exact-input rule
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md), Iterations 0 and 0.5
- [`../planning/05-licensing-and-governance.md`](../planning/05-licensing-and-governance.md), R0/R1 release stages
- [`../planning/06-risks-and-open-questions.md`](../planning/06-risks-and-open-questions.md), R1, R2, R6, R7, R12, R15, and R16
- [`../policies/THREAT_AND_PRIVACY_MODEL.md`](../policies/THREAT_AND_PRIVACY_MODEL.md), R1 entry controls
- [`../implementation/capture-format-v1.md`](../implementation/capture-format-v1.md)
- [`../decisions/0001-groundwork-repository-architecture.md`](../decisions/0001-groundwork-repository-architecture.md)
- [`../decisions/0002-iteration-0-provider-audit-boundary.md`](../decisions/0002-iteration-0-provider-audit-boundary.md)
- [`../decisions/0005-r0-workload-and-deployment-envelope.md`](../decisions/0005-r0-workload-and-deployment-envelope.md)
- [`provider-data-audit-v1.md`](provider-data-audit-v1.md)
- [`../evidence/reports/2026-08-12-r0-workload-and-deployment.md`](../evidence/reports/2026-08-12-r0-workload-and-deployment.md)
