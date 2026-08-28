# ADR-0067 — Require activation-bound RT0 control artifacts before live ownership

- Status: accepted and implemented as a component; not live authority
- Date: 2026-08-28
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; G07, G10, G11; SC-CR-09,
  SC-RS-03, SC-RS-10; R6 through R8, R12, R15, R16; SEC-001; TM-07,
  TM-08, TM-10, TM-12, TM-14, TM-18, TM-19
- Supersedes: unversioned or free-form RT0 result, revocation, deletion, and
  tombstone artifacts. It does not supersede the activation reader, ADR-0065
  policy inputs, format-1/format-2 objects, existing ledgers, or any no-contact
  gate.

## Context

ADR-0065 freezes exact result, metrics/logging, stop/revocation, and manual
deletion policy. ADR-0066 implements a strict bounded closed-chunk format 2.
Neither provides the create-new byte contracts that a registered-live owner must
consume and emit. Allowing that owner to construct ad hoc JSON would permit
post-outcome field selection, activation drift, unbounded strings or arrays,
paths or payloads in durable results, ambiguous retry state, or deletion without
an immutable prior inventory.

The released `eew.raw-capture.activation/1` reader already requires all G01-G11
decisions to pass and binds exact result/metrics/tombstone identities, report
names, policies, roots, owners, formats, limits, and claims. It does not bind the
identity-distinct retention-evidence root or file names for revocation and
manual deletion evidence. A narrow control registration must fill those gaps
without changing activation schema 1.

This decision authorizes only project-authored component implementation,
canonical readers/writers, deterministic fault evidence, and future application
composition with provider construction unreachable. It creates no activation
instance, named approval, destructive execution, provider contact, or G01-G11
pass.

## Decision drivers

- Scientific effect: the artifacts contain only operational accounting and
  integrity references. They cannot contain decoded samples, detections,
  events, warnings, or protective decisions.
- Critical-path latency: result and retention artifacts are off the priority
  branch. No latency or throughput claim follows.
- Reliability/failure containment: every object, string, vector, metric set,
  histogram, inventory, and outcome is finite; every write is no-clobber and
  verified before a receipt is returned.
- Determinism/replay: canonical JSON, exact enum vocabularies, fixed metric IDs
  and buckets, SHA-256 cross-links, revision chains, and ordered inventories
  eliminate post-outcome schema choices.
- Licensing/data/patent/FTO: the artifacts carry the registered attribution and
  policy hashes but no provider body or raw redistribution grant. No new
  dependency or patent boundary enters.
- Security/privacy: schema design has no payload, credential, address, local-
  path, machine/user-account, or free-form provider-error field. File names are
  single validated components; evidence roots remain opaque identities.
- Operational cost: retain flat immutable files in existing storage seams. Add
  no database, broker, cleanup daemon, cloud, backup, or automatic deletion.
- Migration/compatibility: retain every released reader and object unchanged;
  add successor schemas rather than mutating evidence in place.

## Options considered

### Option A — Emit one free-form final report after RT0

Rejected. It cannot enforce exact metrics, negative/partial outcomes,
revocation, deletion ordering, redaction, or immutable revision history.

### Option B — Put all control state in the application diagnostic

Rejected. The existing diagnostic has an injected application and recovery
boundary, not the provider rights, retention, actor, expiry, result revision, or
destructive-operation semantics required by G07/G10/G11.

### Option C — Add strict activation-bound control artifacts before ownership

Selected. Implement a small control registration plus exact result, revocation,
deletion-registration, deletion-intent, and tombstone objects. Exercise them
only with validated synthetic activations until later ownership and host units.

### Option D — Implement the destructive executor in the schema unit

Deferred. Deletion changes filesystem state and requires exact root/ACL/expiry,
wrong-root, permission-loss, partial-failure, abrupt-exit, and recovery evidence.
The byte contracts must be independently reviewable first.

## Decision

### Exact identities and reader boundary

1. The exact identities are:

   ```text
   control registration   eew.rt0-control-registration/1
   result                 eew.rt0-result/1
   metrics                eew.rt0-metrics/1
   revocation             eew.rt0-revocation/1
   deletion registration  eew.rt0-deletion-registration/1
   deletion intent        eew.rt0-deletion-intent/1
   final tombstone        eew.capture-retention-tombstone/1
   control reader         eew.rt0-control-reader/1
   control receipt        eew.rt0-control-receipt/1
   ```

2. Each object is canonical compact JSON, rejects unknown fields, is at most
   256 KiB, and uses SHA-256 over the exact canonical bytes. Successful APIs
   return private-field validated wrappers; downstream ownership cannot accept
   raw structs or an unvalidated hash.
3. Each artifact references one exact activation registration ID/hash and one
   control-registration ID/hash. Schema dispatch is explicit; an old reader
   rejects a new version and a new reader does not upgrade an old object's
   claims.

### Control registration and prepared authority

4. The control registration is frozen after, and never earlier than, the
   activation. It binds the activation ID/hash; output and identity-distinct
   retention-evidence root hashes; exact result/metrics/revocation/deletion/
   tombstone/reader schemas; fixed initial-result and revocation names;
   content-addressed successor-result, deletion-registration, deletion-intent,
   and tombstone suffix namespaces; maximum object bytes; the activation's
   metrics, logging, incident, revocation, and deletion policy references; and
   the exact ADR-0065 rights/retention policy reference carried by the G01/G07
   evidence. Every registered name is portable ASCII, case-insensitively
   distinct, outside Windows reserved stems, and unable to collide with another
   artifact namespace.
5. It requires manual deletion, no automatic retry, no same-activation reuse,
   no in-place scope change, no provider construction by the control artifact,
   and conservative claims. The retention root must differ from raw, ledger,
   and result-output roots.
6. A prepared pre-contact authority may exist only after strict activation and
   control validation plus exact runtime source/tree/locks/binary/config/command,
   host/clock/profile/root identities, policy hashes, schema identities, finite
   limits, and pairwise-distinct storage-handle checks. Each opaque raw, ledger,
   result-output, and retention-evidence handle must also cryptographically match
   the exact registration digest carried by the activation/control artifacts;
   pairwise inequality alone is insufficient. It records
   `provider_contacted = false` and cannot itself create a transport or a
   `registered_live` execution context. A later live owner must consume it
   exactly once at the contact boundary.

### Result and metrics

7. Result revision 1 has no predecessor. Every later result names the prior
   result SHA-256 and never replaces it. Status is one of completed-bounded,
   stopped, recovery-required, or failed-before-contact. A stable enum, never a
   free-form provider error, gives the stop/failure category.
8. Counter IDs, scalar IDs/units, duration/byte histogram IDs and inclusive
   bucket boundaries, clock states, missing/suppressed counts, and data-age
   rules are exactly those in the ADR-0065 metrics contract. Each histogram has
   an explicit sample count equal to its checked bucket sum. One integer-only
   clock-observation summary partitions observed and missing samples across the
   exact clock states and, only when observed, carries bounded maximum absolute
   offset and uncertainty. Arrays are ordered, unique, finite, and complete.
   Empty/sparse inputs do not invent percentiles, means, or clock values; data
   age is never called network latency.
9. The result binds exact ledger/exposure/application/format evidence, ordered
   raw object references, contact accounting, attribution, revocation and
   deletion state, and raw objects remaining. Each raw reference contains only
   a validated single-component content-addressed name, kind, SHA-256, and byte
   count. No raw bytes or path appears. A successor is validated against the
   actual immediate-prior result and the actual newly introduced lifecycle
   artifact. Terminal run evidence and revocation identity are immutable;
   tombstone-chain head and exact remaining-object count may advance only after
   a newly validated deletion attempt.
10. `experimental` is true. Provider qualification, complete exposure,
    scientific processing, detector accuracy, event detection, warning,
    latency, availability, operational qualification, public distribution, and
    protective automation remain false in every revision.

### Revocation

11. Every contacted or completed activation becomes single-use and is revoked
    after its result or recovery-required record. The immutable revocation binds
    activation/control/immediate-prior-result hashes, effective UTC, exact actor
    role/name from the activation, stable reason enum, and last durable
    event/record hashes when available. It contains no retry permission. A
    successor result cannot replace or reinterpret the revocation.
12. Revocation failure is not clean completion. It yields recovery-required or
    incident state, and no later contact may reuse the activation.

### Manual deletion registration, intent, and tombstone

13. A deletion registration is separate from the activation and from execution.
    It binds named operations and data/provenance actors, stopped/finalized
    result and revocation hashes, activation expiry/deadline, early-deletion
    approval only when applicable, exact root identities, an attempt ordinal and
    previous-tombstone chain, and a sorted bounded inventory of verified format-2
    chunk/manifest objects. Its inventory hash is SHA-256 over the canonical
    ordered inventory only. A later attempt is admitted only after the previous
    attempt has a validated nonterminal tombstone and a latest result revision
    that binds it; its inventory is exactly the prior remaining set.
14. Before any destructive call, a create-new deletion intent copies the exact
    registration/inventory identity and is written/read back in the identity-
    distinct retention-evidence root. A reader mismatch, existing object, wrong
    root, unknown object, temporary object, or inventory drift refuses deletion.
15. The executor, implemented later, may address only individually registered
    single-component names. It cannot accept a directory, wildcard, glob,
    recursive flag, caller-composed path, or unregistered object.
16. The final create-new tombstone copies the intent/inventory and records one
    ordered outcome for every object: deleted, already-missing, failed, or not-
    attempted-after-failure. Failed or already-missing is an incident and stops
    later deletion in that attempt. An already-missing last object still records
    the incident but does not force an impossible empty retry. Failed and not-
    attempted objects remain and require a new deletion registration; a missed
    deletion deadline requires incident state even when no object remains.
17. A successful tombstone proves only observed whole-object absence under the
    registered storage seam. `secure_erasure_claimed` is always false. A later
    result revision binds the tombstone-chain head and exact remaining-object
    count. That count cannot change without a new validated tombstone, and every
    tombstone requires the same immutable revocation chain.

### Storage and logging

18. Result, revocation, registration, intent, and tombstone writers use
    create-new/no-clobber immutable writes and production-reader read-back. Each
    target name must equal its activation/control registration and all target
    namespaces are collision-safe. The writer owns only the result-output and
    retention-evidence handles; it cannot open or mutate raw or ledger roots.
19. Ordinary logs may contain only registered IDs, ordinals, bounded counts/
    sizes, clock health, continuity generation, schema ID, and stable enum
    categories. Exact evidence hashes remain in immutable objects, not ordinary
    logs. No artifact writer logs a raw-object name or hash.

## Consequences

### Positive

- live ownership receives one prevalidated, activation-bound control plane;
- stopped, recovery-required, revoked, partially deleted, and deletion-failed
  outcomes are first-class immutable evidence;
- destructive scope is frozen and readable before deletion code exists; and
- result metrics and claims cannot drift after observing RT0.

### Negative

- complete fixed metrics make even empty/failed results verbose;
- a retention evidence root and several small immutable objects add operator
  setup and review; and
- a post-deletion result is a new revision rather than an in-place update.

### Unknown/residual risk

- no destructive executor or host drill yet proves deletion behavior; the
  implemented writer cannot delete or reach the raw/ledger roots;
- no live incremental format-2 owner maps provisional records to final chunks;
- no reference host, named people, owned sanitizer campaign, or independent
  review exists; and
- unauthenticated provider transport risk remains unresolved.

## Validation and rollback

- Registered gate: G07/G10/G11 component subchecks and SEC-001 parser scope;
  evidence classes 5 and 6.
- Success criterion: canonical/golden round trips; every unknown/oversized/
  noncanonical object, hash or activation mismatch, schema/version mismatch,
  incomplete metric set, invalid bucket/count relation, claim escalation,
  unsorted/duplicate/unknown inventory, path-bearing name, revision break,
  runtime-root/registration-digest mismatch, actor mismatch, revocation reuse,
  deletion-order or lifecycle-head mismatch, unauthorized remaining-count
  change, and outcome-count inconsistency fails closed; deterministic fuzz and
  the full local aggregate pass.
- Failure/rollback trigger: any artifact admits raw bytes/paths/free-form errors,
  an unvalidated activation can prepare authority, output can clobber, mutation
  becomes reachable, prior readers regress, or claims strengthen. Remove the
  preparation/writer path while retaining released readers and negative cases.
- Compatibility plan: preserve all released control readers and immutable
  artifacts. Add successor schemas/ADRs and new activation/control registration
  for any semantic change; never rewrite an old result or tombstone.

## Implementation record — 2026-08-28

The component is implemented by exact public source commit
`e02805cc039669b672f8fdd0df95b3d2cda37ccc`, merged through public PR #129 at
`09ad527a63bfbd1bf93844dc81f69b075db49392`; both resolve to tree
`b5352e6690cb9feabd0a855d3ede5be0a5a68846`. The authoritative implementation
description and evidence are `../implementation/rt0-control-artifacts.md` and
`../evidence/reports/2026-08-28-rt0-control-artifacts.{md,json}`.

The public component adds the nine strict schemas above, activation-bound
pre-contact preparation, exact metrics, lifecycle-aware result revisions,
single-use revocation, retry-chained deletion registrations/intents/tombstones,
and immutable no-clobber/read-back writers. Opaque runtime storage handles must
match the registered topology-sensitive digests. The writer has only output and
retention handles; no deletion executor, raw mutation, ledger mutation,
application owner, configuration selection, transport constructor, or provider
path was added.

One complete local `cargo xtask ci` aggregate passed 1,662 Rust cases, 251
selected locked Python cases, 22 EarthScope libmseed differential cases, and
38,362 deterministic fuzz-smoke executions over 174 reviewed corpus files. The
new nine-seed RT0 target contributed 1,303 executions. GitHub Actions run
`33203579153` created 16 jobs, including `rt0_control` AddressSanitizer, but every
job executed zero steps under the account billing/spending-limit refusal. It
therefore supplies no hosted, sanitizer, cross-platform, coverage, or independent
execution evidence.

The local control-artifact subchecks pass at evidence classes 5 and 6. Every
G01-G11 hard gate and aggregate activation remain `no_go`: there is no deletion
executor, incremental registered-live format-2 owner, reference-host/clock/
recovery/long-run campaign, owned sanitizer result, immutable activation, named
accountable approval, or independent security/operations review. No SeedLink
endpoint was contacted and no INFO or waveform command was sent.

## Gate and claim impact

Component completion may pass only local control-artifact subchecks. G07 remains
`no_go` until the executor, reference-host ACL/capacity facts, named incident
owner, and destructive/recovery drills pass. G10 remains `no_go` until one exact
activation, live owner, and result exist. G11 remains `no_go` until named and
independent approvals exist. Every G01-G11 gate and aggregate activation remain
`no_go`; no provider contact or waveform request is authorized.

## Provenance

- `0064-require-claim-aware-exposure-ledger-before-production-multiflight-capture.md`
- `0065-freeze-conservative-rt0-local-data-lifecycle-and-observability.md`
- `0066-adopt-bounded-zlib-compressed-capture-format-2.md`
- `../audits/raw-capture-feasibility-spike-plan-v1.md`
- `../policies/rt0-rights-retention-policy-v1.json`
- `../policies/rt0-metrics-logging-contract-v1.json`
- `../policies/rt0-incident-revocation-procedure-v1.json`
- `../policies/SECURITY.md`
- `../policies/THREAT_AND_PRIVACY_MODEL.md`
- `../policies/PUBLISHING.md`
