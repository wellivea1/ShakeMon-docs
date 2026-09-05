# R0/R1 threat and privacy model

Current workflow scope (2026-09-05): [ADR-0081](../decisions/0081-proportionate-development-and-bounded-task-completion.md)
and planning/03 distinguish ordinary development acquisition from registered
RT0/deployment qualification. The threats and concrete controls below still
apply to affected exposures. Historical G01–G11/independent commissioning and
RT0-specific lifecycle rules apply to that named registered mode, not every
documentation request or development read. Current binaries remain disabled
until a focused implementation supports the development profile.

- Status: initial baseline
- Date: 2026-08-12
- Scope: authorized R0 offline research and prerequisites for a future internal
  R1 live-capture/shadow decision
- Related decisions: ADR-0001, ADR-0002, ADR-0003, ADR-0004
- Related risks: R12, R13, R14, R15, R16, R17, R18

This model describes implemented data flows and explicitly marked future R1
boundaries. It does not authorize provider ingestion, public alerts, a closed
pilot, central location collection, signing-key use, or automated action.

## Security objectives

In descending priority:

1. preserve evidence integrity and make loss, corruption, staleness, and
   uncertainty visible;
2. prevent untrusted input from escaping bounded parsing, memory, queue, and disk
   limits;
3. prevent experimental output from being mistaken for an official or qualified
   warning;
4. keep provider data, credentials, local paths, user locations, and sensor
   identities within their authorized retention and disclosure boundaries;
5. retain deterministic provenance for code, configuration, schemas, models,
   coefficients, inputs, and decisions;
6. fail closed at unsupported versions, identities, clock states, release stages,
   and trust boundaries.

Availability is important but cannot outrank evidence integrity. A visibly
degraded or stopped research process is safer than silent stale success.

## Scope, actors, and assumptions

### In scope now

- the Rust workspace and dependency/build pipeline;
- strict local configuration;
- `eewctl`, `eewd`, the bounded in-process capture pipeline, and format-1 capture;
- local capture directories and machine-readable diagnostic output;
- the opt-in audit-only EarthScope SeedLink INFO probe;
- internal planning/evidence records and the reviewed public-export boundary.

### Modeled for R1 entry, but not implemented or authorized

- a legally permitted provider transport session;
- exact raw-record capture and a nonblocking forwarding tee;
- station/provider health, clock quality, explicit loss accounting, and a
  canonical semantic decision ledger;
- internal shadow products visible only to research operators.

### Out of scope until a later model revision

- public distribution, external client trust stores, signing keys, CAP or other
  adapters;
- invited participants, central saved locations, analytics, community sensors,
  or user notification telemetry;
- scientific models, coefficients, GPU execution, model registries, and public
  policy promotion;
- protective automation and site controllers.

Those items are not considered safe because they are omitted. Their release
stages remain unauthorized.

### Actors

| Actor | Capability and trust assumption |
|---|---|
| Local research operator | May run commands and alter local configuration/files; trusted to operate R0, but mistakes and compromised accounts are modeled. |
| Maintainer/reviewer | May merge code and dependency changes; trusted only through review, gates, provenance, and separation of approval where required. |
| Provider/network operator | Supplies external bytes and metadata; not assumed uncompromised, authenticated, complete, timely, or independent. |
| Network attacker | May observe, delay, drop, replay, reorder, or alter plaintext traffic and DNS results. |
| Malicious/corrupt input author | May construct malformed envelopes, manifests, metadata, protocol frames, or future waveform records. |
| Local unprivileged process | May race filesystem operations or read files allowed by operating-system permissions. |
| Dependency/build compromise | May inject code through crates, tools, actions, artifacts, or maintainer environments. |
| Curious or mistaken recipient | May misread synthetic/replay output as current official warning information. |

The local administrator and kernel are outside the R0 trust boundary. A fully
compromised administrator can replace binaries or evidence; signed release and
remote attestation are future controls, not current claims.

## Assets and sensitivity

| Asset | Integrity need | Confidentiality/privacy | Availability need |
|---|---|---|---|
| Original transport bytes and session/receipt metadata | Critical for replay evidence | Provider terms may restrict retention/redistribution | High during authorized capture |
| Capture chunks, manifests, and hashes | Critical; immutable after finalization | May contain restricted raw provider data | High for audit/replay |
| Canonical decision ledger | Critical and append-only | May expose sensitive operational context | High once implemented |
| Configuration and release-stage policy | Critical | Paths and future secret references can be sensitive | High |
| Model/coefficient/schema artifacts | Critical | Usually low, but license/model terms vary | High once used |
| Clocks, sequence state, and loss records | Critical | Low | High |
| Internal audits, incidents, and negative results | High | May contain endpoint/IP/security detail and nonpublic review material | Medium |
| Build dependencies and CI definitions | Critical | Low | High |
| Credentials and signing keys | Critical | Secret | Critical when introduced |
| Precise user or household-sensor location | High | Highly sensitive personal data | Not collected at R0/R1 |
| Device identity and behavioral/alert telemetry | High | Personal/linkable | Not collected at R0/R1 |

## Data flows and trust boundaries

### Implemented R0 synthetic path

```text
committed synthetic bytes + manual clock
    -> validated RawTransportRecord
    -> bounded in-process channel
    -> blocking-pool filesystem capture
    -> temporary chunk + atomic no-clobber finalization
    -> versioned manifest
    -> read-back/hash/byte verification
    -> local human or versioned JSON result
```

Trust boundaries are the CLI input/config boundary, async-to-blocking worker
boundary, filesystem boundary, and stdout/stderr boundary. The payload is trusted
synthetic evidence, but local manifests and chunks may later be corrupt or
malicious and therefore must still fail verification.

### Implemented provider-audit path

```text
explicit xtask command
    -> DNS + plaintext TCP to registered EarthScope endpoint
    -> bounded SeedLink 4 negotiation and one INFO packet
    -> bounded framing + JSON validation
    -> raw INFO bytes discarded
    -> structured append-only audit observation
```

The network and provider are untrusted. This path is isolated in `xtask`, sends
no data command, is unavailable to `eewd`, and is not reusable as a production
adapter. The provider records the caller IP under its terms.

### Proposed R1 path requiring a later activation decision

```text
provider transport (untrusted)
    -> protocol framing/parser boundary
    -> one authoritative receipt UTC + process-monotonic timestamp
    -> exact immutable capture + explicit loss accounting
    -> nonblocking bounded forward path
    -> validation/normalization/ledger (future)
    -> internal shadow diagnostics only
```

R1 must not allow persistence latency to block priority forwarding. It must not
silently drop, replay, normalize, or reinterpret raw records. Capture and ledger
stores must be distinct.

## Threat register

Severity describes plausible impact at the highest modeled stage, not evidence
that exploitation has occurred.

| ID | Threat | Severity | Implemented control | Required control or residual risk |
|---|---|---|---|---|
| TM-01 | Oversized or malformed external input causes memory corruption, panic, or resource exhaustion | critical | Safe Rust, fixed header/payload limits, typed errors, local malformed-input tests, shared stable/cargo-fuzz coverage for the audit framing/INFO, FDSN station channel-text, narrow HTTP/1.1, format-1/2 capture readers, the 1,024-byte ordinary-log reader, strict Windows-verifier and configuration readers, acquisition-exposure and versioned capture-run-ledger decoders, StationXML admission, and context manifest/source/package admission, plus current-implementation bounded owned Windows sanitizer identities for all 16 registered targets. PR #144 makes larger StationXML/source/package maxima dormant and non-inheriting. PR #145 adds a canonical source/limit/corpus/campaign review scope and enforces identical 16-target/limit sets across the fuzz manifest and both runners. PR #146 binds five selected audit callers to shared inventory/HTTP byte-limit profiles and adds exact selected-boundary campaigns for the two changed targets. | Global SEC-001 remains open. The exact inventory row-count and global-parser properties are unclaimed; remote/longer campaigns, named triage/reviewer roles, actual independent review and finding disposition, future parsers and callers, production transport authentication, and parser-specific conformance before production provider bytes remain absent. |
| TM-02 | Ambiguous/colliding source identity attaches evidence to the wrong stream | critical | Validated exact and canonical identities are stored separately; no silent normalization | Full FDSN identity, metadata epoch, units, and provider provenance are required before waveform admission. |
| TM-03 | Plaintext provider traffic or DNS is intercepted or modified | high | Audit-only scope, exact limits, hashes, no retained waveform, and no claims; ADR-0008 adds platform-root Rustls hostname authentication for only the version-2 GeoNet/GEOFON metadata comparison | The older EarthScope audit remains plaintext; DNS has no DNSSEC evidence; production ingestion still requires provider-specific authentication and independent consistency controls. |
| TM-04 | Old, duplicate, reordered, or forged records appear current | critical | Session, sequence, UTC, monotonic receipt, duplicate policy, immutable IDs | R1 needs resume/reconnect state, replay windows, clock quality, gap/loss ledger, and adversarial tests. |
| TM-05 | Provider/metadata compromise supplies wrong station coordinates, response, or units | critical | No scientific processing exists; unknown physical metadata is not admitted | Signed/authenticated metadata where available, epoch pinning, provenance, cross-checks, and physical consistency before science. |
| TM-06 | Shared upstreams are mistaken for independent corroboration | critical | Canonical plans prohibit that claim | Region package must model provider/network/station/power/cable/clock dependencies before corroboration policy. |
| TM-07 | Disk full, permission loss, partial write, path traversal, or tamper destroys evidence | high | Worktree path rejection, path traversal rejection, sync, temp files, no-clobber finalization, hashes, incomplete-write and storage-failure tests | Capacity alarms, retention policy, directory permissions, startup orphan handling, backup/restore drill, and platform filesystem validation remain. |
| TM-08 | Symlink, hard-link, network filesystem, or non-atomic rename invalidates immutability assumptions | high | No replacement and same-directory rename on supported local filesystems; limitations documented | R1 must restrict supported storage, detect unsafe configurations where practical, and test each deployment filesystem. |
| TM-09 | Capture persistence silently blocks or drops the priority path | critical | Existing bounded queue rejects full/closed states and drains accepted work | Current fixture waits for persistence by design. R1 needs a measured nonblocking tee, explicit loss records, priority policy, and overload tests. |
| TM-10 | Clock rollback/drift fabricates latency or corrupts ordering | high | UTC and monotonic types are distinct; monotonic ordering tests exist | R1 requires clock-quality observation, offset/holdover alarms, injected clock faults, and exclusion/degraded rules. |
| TM-11 | Configuration error enables a provider or unsafe path | high | Strict TOML, unknown-field rejection, provider enablement rejection, conservative defaults | Signed deployment bundles, least privilege, audit trail, and staged approval are required later. |
| TM-12 | Credentials, raw payloads, or sensitive paths leak through source, logs, JSON, or reports | high | No credentials exist; payloads are not logged; capture/log/env ignores; examples are secret-free; ADR-0074 ordinary events accept no caller text, enforce the exact nine-field allowlist, reduce errors to closed categories, and can write only through a registered preopened-file adapter | Local diagnostic paths are sensitive when shared. The adapter does not prove host locality, ACL/exclusive ownership, retention deletion, or the trustworthiness of another sink implementation. Add secret scanning before credentials or public issue intake. |
| TM-13 | Audit tooling is mistaken for or repurposed as production ingestion | high | Audit is isolated in `xtask`, opt-in, exact-command bounded, and cannot enter data phase in the inventory protocol | Keep it out of daemon/core dependencies; production adapter requires a separate ADR, parser gate, and provider rights. |
| TM-14 | Provider endpoint, protocol, inventory, or terms drift silently | high | Immutable dated audit evidence and explicit negative result | Living provider inventory, announcement monitoring, compatibility tests, and reauthorization rules are required for R1. |
| TM-15 | Compromised dependency, action, tool, or build injects behavior | critical | Lockfile, pinned toolchain, action revisions, minimal CI permissions, `cargo deny`, trusted registry policy, no unsafe code | SBOM, release provenance, reproducible-build comparison, secret scanning, signed artifacts, and key ownership remain. |
| TM-16 | Internal records, provider evidence, or machine history leak through public publication | high | Export-ignore boundary, reviewed archive procedure, no publication authorization | Public history must be created from reviewed archive content, never by mirroring this worktree history. |
| TM-17 | Synthetic/replay/experimental output is mistaken for current official warning | critical | No alert path; warnings are disclaimed; machine/human diagnostics now include `r0_offline_research` | Every future message/UI needs source, stage, creation/expiry, simulation state, and stale-state enforcement plus human-factors testing. |
| TM-18 | Local process/account tampering changes evidence while appearing valid | high | Content hashes and no-clobber writes expose accidental changes | Hashes are not signatures. Least privilege, append-only storage, signed manifests, audit logging, and recovery drills are future controls. |
| TM-19 | Queue, CPU, network, or disk flood creates silent stale operation | critical | Current queue/memory bounds and explicit errors | R1 needs rate/priority policy, queue/data-age metrics, provider isolation, disk alarms, and visible degraded/stale state. |
| TM-20 | Future artifact/signing key compromise legitimizes poisoned config, model, or alerts | critical | No keys or signed artifacts exist, so no signing claim | Key IDs, offline roots, rotation/revocation, compromise playbook, two-person promotion, and client trust-store recovery precede external feeds. |
| TM-21 | Future FFI violates memory-safety assumptions | high | Unsafe code is workspace-forbidden and no FFI crate exists | Any FFI requires a dedicated crate/ADR, safety invariants, fuzzing, sanitizer/conformance evidence, and narrow ownership boundary. |
| TM-22 | Local doctor success is interpreted as scientific/security qualification | high | Doctor embeds false warning/scientific flags and explicit qualification text | Keep release-stage labeling and separate engineering, research, public-candidate, and security verdicts. |

No critical threat is retired for R1 merely by this document. TM-01, TM-03,
TM-04, TM-05, TM-07 through TM-10, TM-14, TM-15, TM-18, and TM-19 are R1 entry
work.

## Privacy model

### R0/R1 data-minimization decision

- No central user account, saved location, household location, device identifier,
  behavioral analytics, notification receipt, or community-sensor submission is
  collected.
- Site-policy calculation is local when it is eventually implemented. Regional
  feeds must not require continuous precise client location.
- Diagnostics remain local and opt-in. They are not uploaded by the application.
- Local capture paths can reveal usernames or directory structure. Human/JSON
  diagnostic output containing paths must be treated as potentially identifying
  when copied into reports or issues.
- Provider station locations and network identifiers are provenance data, not
  user locations, but their provider terms still govern retention and
  redistribution.
- The audit provider may record the caller IP. That disclosure follows the
  operator's explicit command and the reviewed provider terms; the repository
  does not retain the IP as a user profile.

### Data-category policy

| Category | R0/R1 collection | Storage/retention | Disclosure |
|---|---|---|---|
| Synthetic fixtures and results | allowed | Repository fixture and local temporary/capture directory | Public source export may include synthetic fixture only. |
| Raw provider waveform/metadata | Registered RT0 remains no-go; ordinary development integration is planned under ADR-0081 | Development: allowed source-specific retention and restricted local storage under planning/03; registered RT0: exact ADR-0065 lifecycle | Never commit or put raw payloads in ordinary logs; redistribution requires separate permission. |
| Provider inventory observation | one registered structured result retained | Append-only internal evidence | Internal working repository; cite provider when used. |
| Local configuration/path | local only | Operator-controlled file; no secrets in TOML | Redact paths before public reports when identifying. |
| Logs and doctor output | local only | ADR-0065 fixes an RT0 maximum of 86,400 seconds; ADR-0074 validates that ceiling but no actual host expiry/deletion owner or result exists. Other operator diagnostics remain separately controlled. | No automatic upload. RT0 ordinary events have an exact typed allowlist; generic diagnostics and copied reports still require path/endpoint review. |
| Precise user/saved location | prohibited centrally | None | None. Future R2 requires consent and local-first design. |
| Community-sensor location/device ID | prohibited | None | None. Future use requires separate terms, consent, deletion, minimization, and abuse controls. |
| Alert interaction/behavior telemetry | prohibited | None | None. Future diagnostics must be opt-in, purpose-limited, and retained briefly. |
| Credentials/signing keys | absent | Future dedicated secret/key source only | Never logs, TOML, fixtures, reports, or source. |

### Requirements before R2 or any external client pilot

1. document controller/operator identity, purpose, jurisdiction, and contact;
2. obtain informed participant consent and provide deletion/export procedures;
3. use coarse regional subscription and local site filtering by default;
4. define field-level collection, retention, access, encryption, backup, and
   breach-notification rules;
5. prohibit sale, advertising use, unrelated research reuse, and public exposure
   of household sensors;
6. expose diagnostics as opt-in with a preview and explicit retention period;
7. complete privacy, security, accessibility, and human-factors review;
8. exercise incident response and demonstrate that deletion propagates to
   replicas and derived personal-data indexes where legally required.

Hashing a precise location or stable device ID does not make it anonymous. Such
values remain linkable and must be treated as personal data.

## Release-stage entry controls

### R0 controls required now

- provider connectivity disabled by default;
- release stage on every operator-facing command/report;
- no raw payload logging or committed capture;
- bounded queues, payloads, and parser allocations;
- strict config and explicit typed errors;
- current dependency/advisory/source checks;
- append-only security/audit evidence and honest gate verdicts.

### Additional controls before registered R1 shadow activation

- provider/network access, retention, attribution, and redistribution verdict;
- first-region and supported-stream ADR;
- SEC-001 fuzz and parser conformance evidence;
- provider-specific transport/authentication decision;
- exact receipt/session provenance, reconnect/resume, gap, duplicate, and loss
  semantics;
- nonblocking forwarding/persistence architecture with overload tests;
- filesystem/capacity/retention profile and recovery drill;
- clock-quality, data-age, queue-depth, capture-loss, and stale-state metrics;
- canonical ledger boundary that cannot be contaminated by replay;
- least-privilege runtime identity, log retention/redaction, incident template,
  and named R1 operations owner;
- accepted R1 activation ADR. No public call to action is permitted.

Bounded development acquisition uses the engineering controls in planning/03
and SECURITY instead of this registered-shadow commissioning sequence. It still
needs implemented parser/clock/identity/capacity/loss/storage controls, applicable
provider rights, and existing task authorization; no public alert is permitted.

ADR-0065 now fixes the maximum RT0 local rights/retention, capacity, metrics,
logging, incident, revocation, and manual deletion/tombstone policy. It selects
no named person or reference host and implements no format, result, logging,
revocation, deletion, or provider path. The policy is activation input, not an
R1 entry decision; every G01-G11 gate remains no-go.

### R2 and later

ADR-0004 and the canonical release stages remain authoritative. Signed messages,
privacy/consent, support, independent review, prospective evidence, legal review,
key ownership, accessibility, and liability are additional gates; R5 remains a
separate program.

## Verification and incident handling

Current evidence includes malformed/oversized protocol framing tests, property
round trips, hash/corruption checks, incomplete/storage failures, duplicate and
path traversal rejection, bounded channel closure/full behavior, deterministic
manual clocks, strict config tests, warning-denied builds, dependency policy, and
the synthetic end-to-end fixture.

Security tests must preserve the exact malicious input when legally safe, or its
hash and generator when raw retention is not permitted. An incident must record
event time, receipt time, discovery time, affected candidate/configuration,
evidence loss, exposure excluded from scorecards, containment, recovery, and
whether a frozen lineage remains valid. Never repair immutable evidence in
place; add a superseding record.

## Residual risk and next evidence

R12, R14, R15, R16, R17, and R18 remain open. R13 and location privacy exposure
are reduced at R0 because no alert UI or central personal-data collection exists,
but future feature implementation reopens those surfaces.

ADR-0008's metadata-audit HTTPS/TLS boundary, bounded framing, local adversarial
TLS tests, explicit dependency/trust-root decision, and pinned local HTTP-parser
sanitizer campaign are implemented. The strict activation reader, ADR-0065 local
policy, ADR-0066 closed-chunk format 2, ADR-0067 control artifacts, ADR-0068
intent-bound deletion component, ADR-0069 durable incremental owner, and
ADR-0070 reference-host schema/assessment/binding foundation are also present.
Format 2 uses a bounded pure-
Rust zlib backend and retains exact opaque payloads plus causal metadata. The RT0
control boundary adds strict canonical result/revocation/deletion/tombstone
lifecycles and output/retention-only writers. The deletion component separately
exposes no raw writer, accepts one registered exact object, stops after missing/
failure, checks post-mutation inventory, and requires tombstone read-back. It has
no application constructor and does not prove Windows hard-link detection,
administrator-resistant race freedom, crash durability, or secure erasure.
The incremental owner durably maps exact provisional bytes to verified released
chunks and one read-back owner commit before acquisition commitment, binds exact
storage identities/inventory, and classifies ambiguity without mutation. It has
no application/provider constructor; application/provider selection remains
disabled, and the applicable hosted jobs executed zero steps.
The reference-host component makes exact redacted profile/observation facts and
a fresh ready-only token mandatory before pre-contact authority. ADR-0071 now
collects one exact protected negative-first Windows sequence while keeping
paths, SIDs, ACL text/rules, and raw clock output outside every repository. Its
strict redacted result is no-go for probe/filesystem/ACL/clock-monitor reasons,
prepares no token, and qualifies no host. The next security evidence is a
separate remediation/verification contract for those blockers without
weakening thresholds. ADR-0072 now supplies that pure verify-only contract and
binds protected plan/policy/change-record hashes while rejecting mutation,
network/provider contact, or authority escalation. ADR-0073 supplies the narrow
read-only Windows verifier and strict protected input formats. Native Cloud
Files enumeration and bounded root/indexing/ACL/directory-point collection
retain sensitive facts only outside repositories; two pre-existing clock
samples are consumed without a new time query. No accountable policy instance,
change record, host remediation, actual verification result, or fresh probe
exists. Exact public PR #136 now supplies one bounded owned Windows
AddressSanitizer campaign for each of the current raw-activation, format-2, and
RT0 control/reference-host parser targets: 300,000 aggregate units with no
crash, timeout, or sanitizer finding. That improves only those exact
class-5 parser subchecks; other registered targets, longer/remote observation,
named triage, and independent security review remain absent. ADR-0074 now
supplies a typed, activation-bound ordinary-
log emitter and preopened-file adapter: no event API accepts free-form text,
only the frozen nine fields are representable, and sink failures are closed and
non-retriable. The strict ordinary-log reader adds one reviewed deterministic
seed after the prior sanitizer campaign. The exact merged 17-seed target has
since completed 100,000 owned Windows AddressSanitizer units with zero crash,
timeout, sanitizer finding, or artifact, closing only that bounded local gap.
No actual host log file, non-sync/ACL/exclusive-owner proof,
expiry/deletion action, application composition, or provider contact exists.
Exact public PR #138 now routes the CLI, deterministic smoke, and cargo-fuzz
target through the same strict Windows-verifier production decoder, binds its
1-MiB maximum plus one refusal byte, and records a 100,000-unit owned Windows
AddressSanitizer pass with zero crash, timeout, finding, or artifact. The
refactored RT0-control target completed a second 100,000-unit exact-source
regression with the same disposition. This is bounded local class-5 evidence,
not proof of defect absence; the remaining registered targets, remote/longer
campaigns, named triage, transport disposition, and independent review remain
absent.
Exact public PR #139 registers the existing production configuration parser at
its strict 64-KiB ceiling plus one refusal byte. Its unchanged seven-seed corpus
completed 100,000 owned Windows AddressSanitizer units with zero crash, timeout,
sanitizer finding, or failure artifact file. This closes only that bounded
local class-5 gap. Acquisition-exposure and the other registered targets,
remote/longer campaigns, named triage, transport disposition, and independent
review remain absent.
Exact public PR #140 registers the acquisition-exposure and versioned capture-
run-ledger production decoders at a 66,048-byte harness bound whose compact
directives reach the 64-KiB production object maximum plus one refusal byte.
Both unchanged corpora completed 100,000 owned Windows AddressSanitizer units
with zero crash, timeout, sanitizer finding, or failure artifact file. This
closes only those bounded local class-5 gaps. StationXML first needs an honest
16-MiB production-maximum harness and owned campaign; context targets,
remote/longer campaigns, named triage, transport disposition, and independent
review remain absent.
Exact public PR #141 registers the existing StationXML admission target at the
active 16-MiB production-default document ceiling plus one refusal byte. One
30-byte exact-only compact seed reaches that boundary, and the seven-file
corpus completed 100,000 owned Windows AddressSanitizer units with zero crash,
timeout, sanitizer finding, or failure artifact file. This closes only that
bounded local default-production class-5 gap. The configurable 64-MiB compiled
hard maximum, context targets, remote/longer campaigns, named triage, transport
disposition, and independent review remain absent.
Exact public PR #142 registers the context-manifest, pinned source-inventory,
and bundled quantized-package boundaries at their current policy maximum plus
one. Each target completed 100,000 owned Windows AddressSanitizer units with
zero crash, timeout, sanitizer finding, or failure artifact file. This closes
only those three bounded local class-5 gaps. The StationXML 64-MiB, source-
inventory 128-KiB, and quantized-package 16-MiB dispositions plus exact-current
audit of older parser campaigns, remote/longer campaigns, named triage,
transport disposition, and independent review remain absent.
Exact public PR #143 reruns both source-changed format-1 capture readers on the
current implementation. The envelope target binds its 22-byte prefix, 64-KiB
header, and 16-MiB payload policy plus one refusal byte; the manifest target
retains its compact exact 64-KiB object refusal. Both completed 100,000 owned
Windows AddressSanitizer units with zero crash, timeout, sanitizer finding, or
failure artifact. Exact artifact identity preserves the three frozen provider-
side campaign lineages, so all 16 registered target implementation identities
now have bounded campaign evidence. This is not defect-absence, remote,
independent, transport, or operational evidence.
Exact public PR #144 adds a strict canonical disposition registry for the
StationXML 64-MiB, source-inventory 128-KiB, and quantized-package 16-MiB
compiled maxima. Current repository policies, maximum-plus-one harness limits,
hard constants, selected asset sizes, false selection/inheritance flags, and
future selection requirements are one `cargo xtask check`/`ci` invariant. Each
larger limit is dormant and `not_run_no_inherited_verdict`; no new campaign or
hard-limit selection occurred. This closes the explicit disposition subcheck,
not global SEC-001.
The next host security evidence requires separately
authorized rollback-bound remediation followed by re-observation and abrupt-
exit/recovery controls. Other unblocked security work begins with named parser-
review inventory/preparation, then future parser and transport-
threat tests. Provider
bytes remain outside the production capture path while global SEC-001, named
ownership, production transport review, and activation are open.

Exact public PR #145 makes the independent parser-review input scope a strict
repository invariant. Public PR #146 extends it with shared selected-caller
limit profiles and exact selected byte-boundary campaigns for `inventory_text`
and `http_response`. All 16 targets bind exact source paths, reviewed corpus
identities, campaign limits, production-limit sources, and the same hosted/
Windows runner policy; the machine commissioning record hash-binds every cited
campaign artifact. This closes the mechanical inventory gap and the L1
selected-caller byte-limit gate only. It does not establish an exact inventory
row-count or global-parser property, name a triage owner or reviewer, attest
independence, execute review, dispose findings, or produce a review verdict.
Remote/longer campaigns, transport authentication, future parsers and callers,
SEC-001, G04, and activation remain open.

## Provenance

- [`../decisions/0001-groundwork-repository-architecture.md`](../decisions/0001-groundwork-repository-architecture.md)
- [`../decisions/0002-iteration-0-provider-audit-boundary.md`](../decisions/0002-iteration-0-provider-audit-boundary.md)
- [`../decisions/0003-internal-records-and-public-export-boundary.md`](../decisions/0003-internal-records-and-public-export-boundary.md)
- [`../decisions/0004-initial-users-operator-and-release-boundary.md`](../decisions/0004-initial-users-operator-and-release-boundary.md)
- [`../planning/01-direction-and-architecture.md`](../planning/01-direction-and-architecture.md)
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md)
- [`../planning/05-licensing-and-governance.md`](../planning/05-licensing-and-governance.md)
- [`../planning/06-risks-and-open-questions.md`](../planning/06-risks-and-open-questions.md)
- [`SECURITY.md`](SECURITY.md)
