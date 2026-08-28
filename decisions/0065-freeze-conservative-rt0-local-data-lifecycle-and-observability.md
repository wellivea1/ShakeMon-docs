# ADR-0065 — Freeze a conservative RT0 local data lifecycle and observability contract

- Status: accepted as activation input; not live authority
- Date: 2026-08-28
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5 Package E; G01, G05, G07,
  G09, G10, G11; SC-CR-09, SC-RS-03; R6 through R8, R12, R15, R16;
  SEC-001; TM-07, TM-08, TM-10, TM-12, TM-14, TM-18, TM-19
- Supersedes: free-text or inferred local retention, logging, metrics, incident,
  and stop/revocation choices for the proposed EPOS-France RT0. It does not
  supersede provider terms, ADR-0026, ADR-0059 through ADR-0064, released
  readers, or any no-live-capture gate.

## Context

The user has authorized provider contact and a conditional RT0 start. The
official-source refresh hash-binds the current EPOS-France open-data, CC BY 4.0,
permanent-FR SeedLink, attribution, DOI, fair-use, and restricted-network facts.
Public PR #127 adds a strict canonical `eew.raw-capture.activation/1` reader.
Neither artifact chooses the exact local data lifecycle, metrics, logging,
incident, or revocation policy required by G01, G07, G10, and G11.

Leaving those choices as prose at activation time would invite post-contact
scope expansion and inconsistent reviewer interpretations. Conversely, choosing
a reference host, named human approvers, format-2 performance, deletion success,
or legal certification now would fabricate facts that do not exist. The project
therefore needs one conservative, machine-readable local policy ceiling that a
later activation instance may only narrow.

The exact accepted machine artifacts are:

- `policies/rt0-rights-retention-policy-v1.json`, SHA-256
  `38ee2ed14dc74122df29e4f547998112b074a5877e025194de89db7d61e4a6cb`;
- `policies/rt0-metrics-logging-contract-v1.json`, SHA-256
  `c0863cee680a65007a6fc0cfc9171e9ebdd123d44ea4c9eaacda200b4b98b759`;
  and
- `policies/rt0-incident-revocation-procedure-v1.json`, SHA-256
  `2e0815e8af8dda9204574a27a8d6c7b1dcadcf002fcdabb21f9d850de7d523fe`.

These are internal activation inputs. They contain no raw provider response,
waveform payload, credential, local path, machine account, or named-person
approval.

## Decision drivers

- Scientific effect: RT0 remains opaque raw transport capture and integrity
  measurement. Sample decoding, detector input, event detection, and warning
  products remain prohibited.
- Critical-path latency: persistence and local timing may be measured, but no
  one-way network, end-to-end warning, or performance-improvement claim follows.
- Reliability/failure containment: every limit and stop condition is finite;
  no automatic retry, selector widening, provider substitution, cleanup, or
  activation reuse can conceal a loss or failure.
- Determinism/replay: exact schemas, units, histogram buckets, role IDs, hashes,
  arithmetic, and ordered procedures are frozen before protected execution.
- Licensing/data/patent/FTO: the policy relies on the exact EPOS-France rights
  refresh but is not legal advice, provider certification, patent review, or a
  redistribution grant. Project policy remains stricter than CC BY by
  prohibiting raw redistribution and public relay.
- Security/privacy: raw bytes remain in one ACL-restricted non-repository local
  tier for a short fixed window. Backup, sync, upload, ordinary-log payloads,
  paths, IPs, credentials, and free-form provider errors are prohibited.
- Operational cost and staffing: one short run, one local host, manual reviewed
  deletion, and append-only evidence are feasible without a cleanup daemon,
  backup system, cloud account, or broker.
- Migration/compatibility: the decision creates no public format or reader. A
  later format-2 ADR must preserve every format-1 reader and bind these policy
  ceilings without rewriting prior objects.

## Options considered

### Option A — Retain no raw payload and cancel RT0

This minimizes data-lifecycle risk but cannot test immutable capture, read-back,
loss accounting, shutdown, or recovery on original transport payloads. It remains
the mandatory fallback if any rights, host, reviewer, or implementation gate
does not pass. It is not selected as the intended all-gates-pass campaign shape.

### Option B — Short hot-local retention, no backup, role-bound ACLs, manual deletion

Use one five-minute-or-shorter run, strict byte/record/file ceilings, one local
hot tier, expiry 24 hours after activation freeze, deletion within a four-hour
grace, no backup/sync/upload, no automatic deletion, no secure-erasure claim,
and append-only intent/tombstone evidence. Permit exact internal operational
metrics under fixed redaction and claim limits. Selected.

This option limits exposure and scope while preserving enough original evidence
for immediate integrity, shutdown, recovery, and deletion verification. It
accepts manual operator burden and does not pretend that deletion has succeeded
until the later implementation and host drill prove it.

### Option C — Encrypted backup and multi-tier retention

This could improve availability for a longer campaign, but it introduces key
ownership, backup copies, restore/deletion propagation, cloud or additional-
device boundaries, and a larger breach surface without an RT0 requirement.
Deferred. A future need requires a superseding ADR and new provider/host review.

### Option D — Automatic deletion immediately after capture

Automation would reduce routine operator work but adds a destructive path before
the exact inventory, tombstone, crash-recovery, permission-loss, and wrong-root
guards have been implemented and drilled. Rejected for RT0. Deletion remains a
separately registered manual whole-object operation.

## Decision

### Rights and data scope

1. The only provider/network scope is direct EPOS-France permanent open network
   `FR` under the exact provisional selectors later confirmed by no-retention
   preflight. Restricted or temporary networks, credentials, failover, selector
   widening, provider substitution, and multiple simultaneous connections are
   prohibited.
2. The exact attribution string is:

   ```text
   Data source: EPOS-France FR network, DOI 10.15778/RESIF.FR, licensed CC BY 4.0.
   ```

   Every retained derived result carries it. Raw redistribution and public relay
   are prohibited by project policy. Derived operational results remain internal
   until a separate publication review.
3. Permitted retained categories are exact original transport payload,
   provider/session/receipt/sequence/resume/clock/loss metadata, integrity
   hashes, operational metrics/failures, and retention/tombstone evidence.
   Sample decoding and all scientific or warning processing are prohibited.
4. Rights evidence must be rechecked no more than 24 hours before the first
   payload request and again at start. Terms ambiguity or drift stops and revokes
   the activation; it never widens scope.

### Finite run and capacity ceiling

5. A later activation may choose lower values but may not exceed:

   ```text
   run duration                         300,000 ms
   records                              4,096
   original payload bytes               64 MiB
   finalized bytes                      96 MiB
   temporary bytes                      32 MiB
   raw files                            64
   payload bytes per record             16 MiB
   in-flight / each branch queue        8 / 8
   each branch wait                     10 ms
   shutdown drain                       30,000 ms
   exposure events / object bytes       65,536 / 65,536
   reconnects / retries                 1 / 0
   capacity-check interval              1,000 ms
   staging / operator reserve           32 MiB / 64 MiB
   stop / warning free bytes            96 MiB / 192 MiB
   required available bytes             192 MiB
   ```

   The first reached limit stops intake. The checked relationships are:

   ```text
   warning 192 MiB > stop 96 MiB
   stop 96 MiB = staging 32 MiB + reserve 64 MiB
   available 192 MiB = finalized 96 MiB + staging 32 MiB + reserve 64 MiB
   exposure 65,536 >= 5 * 4,096 + 8 required events
   ```

### Retention and deletion

6. The activation must start no later than 15 minutes after freeze and fixes raw
   expiry exactly 24 hours after freeze. Whole-object deletion is due no later
   than four hours after expiry. Starting late, missing a deadline, or failing a
   deletion/tombstone step is a stop/incident, not permission to extend.
7. Raw objects have one `hot_local` tier on identity-bound non-repository,
   non-sync storage. Role IDs are `rt0-capture-service`,
   `rt0-data-provenance-owner`, `rt0-incident-owner`, and
   `rt0-operations-owner`; an activation must map each required role to a named
   identity and the host must prove least-privilege ACLs.
8. Backup, cloud sync, indexing, telemetry upload, repository storage,
   automatic deletion, in-place rewrite, and secure-erasure claims are
   prohibited. At-rest encryption is `not_required_approved` only for this open-
   data, no-backup, short-retention scope. No encryption claim is made.
9. Deletion uses an identity-distinct retention evidence root. A create-new
   intent binds exact verified inventory and manifest hashes before deleting
   individually named whole objects without glob or recursive directory
   deletion. A final create-new tombstone records each deleted/missing/failed
   outcome without raw bytes or paths. Any failure stops, preserves remaining
   objects, opens an incident, and requires a new deletion registration.

### Metrics, logs, incident, and revocation

10. Result schema `eew.rt0-result/1` and metrics schema `eew.rt0-metrics/1`
    retain fixed counters, scalar units, duration/byte histograms, clock slices,
    missing/suppressed sample counts, and an explicitly conditional data-age
    metric. Fixed inclusive buckets plus overflow avoid post-outcome percentile
    choices. Data age is never called network latency.
11. Ordinary logs are structured, local, retained at most 24 hours, and contain
    only registered IDs, ordinals, bounded counts/sizes, clock health, continuity
    generation, and enum categories. Raw bytes/excerpts/hashes, credentials,
    paths, peer IP/DNS addresses, restricted metadata, machine/user names,
    response bodies, and free-form provider errors are prohibited. Exact hashes
    stay in immutable ledgers and redacted result artifacts.
12. All eight activation-reader stop rules are mandatory. Stop closes intake,
    records the strongest truthful exposure boundary, reconciles received and
    admitted work, finalizes or returns recovery-required evidence, notifies the
    assigned roles, and revokes the exact activation ID/hash. There is no
    automatic retry or same-registration reuse.
13. Named accountable and independent people are intentionally not invented by
    this ADR. The later activation must assign them, and independent security and
    operations review must accept the exact build/config/host/procedures before
    G11 can pass.

## Consequences

### Positive

- The largest legally/operationally permitted RT0 shape and every destructive,
  observable, and publishable boundary are fixed before format-2 and host work.
- A later activation can only narrow limits and must hash-bind three exact
  machine artifacts.
- Project policy minimizes copies and accidental disclosure beyond what the open
  license would permit.
- Negative, stopped, partial, recovery-required, and deletion-failed results
  remain first-class evidence.

### Negative

- Manual deletion and four role assignments add operator work.
- No backup means host loss can destroy raw evidence; this is accepted for one
  short experimental run and must be reported, not hidden.
- A 24-hour raw window and five-minute run may be too short for some platform
  drills. That is a reason to run synthetic/reference-host drills first or create
  a successor policy, not to extend the frozen activation.
- `not_required_approved` encryption provides no confidentiality claim and is
  valid only with the exact open-data/no-backup/ACL constraints.

### Unknown/residual risk

- Qualified legal review has not certified the local-retention inference.
- Named accountable/independent reviewers and the reference host are absent.
- Format 2, result/tombstone schemas, deletion execution, revocation enforcement,
  and ordinary-log redaction are not implemented by this ADR.
- Filesystem allocation, durability, compression ratio, clock behavior, and
  actual provider recordization remain unmeasured.
- The unauthenticated plaintext transport remains vulnerable to DNS/network
  alteration and requires the exact threat disposition and independent review.

## Validation and rollback

- Registered gate: machine JSON parsing, unique/sorted identifiers, exact
  SHA-256, checked capacity/event arithmetic, scope/claim booleans, and later
  admission through `eew.raw-capture.activation/1`.
- Success criterion: the three files parse exactly; arithmetic and cross-file
  IDs agree; later format/result/tombstone implementations enforce every value;
  the reference-host drill passes; named and independent reviewers sign one
  immutable activation; and no provider contact precedes all-pass G01-G11.
- Failure/rollback trigger: contradiction in provider rights, inability to
  enforce any ceiling/redaction/deletion rule, host incompatibility, reviewer
  rejection, or evidence that another option is necessary. The safe rollback is
  no provider contact or immediate stop/revocation.
- Compatibility plan: never edit a policy artifact referenced by an activation.
  Add a successor schema/ADR, preserve the old file/hash/reader, and require a
  new activation and approvals. Never rewrite captured evidence in place.

## Gate and claim impact

The local policy subcheck improves G01, G07, G10, and G11 inputs but passes none
of them. No activation instance, named-person assignment, independent review,
format 2, result/tombstone implementation, reference host, deletion drill, or
provider campaign exists. Every G01-G11 gate and aggregate activation remain
`no_go`; completion-matrix counts remain 21/25/50.

This decision establishes no provider permission certification, complete
exposure, latency, throughput, availability, recovery, scientific, warning,
public-candidate, or operational claim. It does not authorize a waveform request
by itself.

## Provenance

- `evidence/reports/2026-08-28-rt0-epos-france-rights-refresh.{md,json}`
- `evidence/reports/2026-08-28-rt0-activation-reader.{md,json}`
- `audits/raw-capture-feasibility-spike-plan-v1.md`
- `policies/SECURITY.md`
- `policies/THREAT_AND_PRIVACY_MODEL.md`
- `policies/PUBLISHING.md`
- `planning/05-licensing-and-governance.md`
- ADR-0026, ADR-0059, and ADR-0064
