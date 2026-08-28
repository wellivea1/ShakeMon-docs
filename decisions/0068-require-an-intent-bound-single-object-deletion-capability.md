# ADR-0068 — Require an intent-bound single-object deletion capability

- Status: accepted and implemented as a component; not live authority
- Date: 2026-08-28
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; G07, G09, G10, G11;
  SC-CR-09, SC-RS-03; R7, R8, R12, R15, R16; SEC-001; TM-07, TM-08,
  TM-12, TM-18
- Supersedes: no released reader or immutable artifact. It narrows the executor
  deferred by ADR-0067 and does not authorize provider contact or automatic
  retention cleanup.

## Context

ADR-0065 requires manual deletion after expiry or separately approved early
deletion. ADR-0067 now implements exact activation-bound deletion registration,
intent, tombstone, and result-revision contracts, but deliberately exposes no
destructive operation. The next unit must prove that only the objects frozen in
one durable intent can be removed, in exact order, and that missing/failing
objects stop the attempt.

Adding `remove` to the general immutable `CaptureStorage` trait would give every
capture writer and reader a mutation capability. Accepting a directory, glob,
recursive flag, caller-composed path, or post-intent inventory would permit scope
expansion. Deleting before proving the intent durable could leave raw state
changed without the required prior evidence.

This decision authorizes only project-authored local component and fault
evidence. It creates no activation instance, reference-host qualification,
automatic expiry service, provider construction, provider contact, or G01-G11
pass.

## Options considered

### Option A — Add deletion to every capture-storage handle

Rejected. It violates least capability and lets unrelated writers mutate raw
evidence.

### Option B — Delete or clean the registered root recursively

Rejected. A directory, wildcard, traversal, recursive walk, or caller-composed
path is broader than the immutable inventory and makes unknown-object handling
unsafe.

### Option C — Add a separate exact-object deletion capability and attempt owner

Selected. A handle that exposes only bounded inventory, its destructive-root
identity, exact verification, and exact-object deletion may remove one validated
name after checking its registered length and hash. It does not expose the raw
immutable-write API. An RT0 owner revalidates the durable intent, bounded root
inventory, actors, revocation, and immediate-prior result before invoking that
method in registered order.

### Option D — Claim race-free or secure erasure through portable path APIs

Rejected. The standard cross-platform filesystem API cannot establish storage-
device erasure and does not remove every local-administrator or filesystem race.
Reference-host ACL, mount/filesystem, hard-link, abrupt-exit, and recovery drills
remain separate G07/G09 evidence.

## Decision

### Narrow storage capability

1. Add a distinct `CaptureStorageDeletion` capability; do not extend
   `CaptureStorage` with mutation and do not expose its immutable-write method
   through the deletion trait object. The capability exposes bounded inventory,
   an opaque destructive-root identity, exact verification, and one destructive
   method receiving a validated immediate file name, exact expected byte length,
   and exact SHA-256. It cannot receive a directory, arbitrary path, wildcard,
   glob, recursive flag, caller-supplied inventory, or write arbitrary bytes.
2. The filesystem implementation validates one component, rejects a symlink,
   nonregular object, or detectable multiple hard links, reads and verifies the
   exact bytes/hash before removal, removes only that file, synchronizes the
   containing directory where the existing platform contract supports it, and
   observes absence before returning `deleted`.
3. A missing object returns `already_missing`. Hash, length, type, permission,
   removal, sync, or post-delete-presence failure returns a typed failure without
   exposing a path or provider value through the RT0 layer. No failure causes an
   automatic retry.

### Intent and authority binding

4. `Rt0DeletionExecutor` is constructed from one
   `PreparedRt0PrecontactAuthority`, the exact raw deletion handle, and the exact
   output/retention handles used by `Rt0ControlArtifactWriter`. All identities
   must match the registered topology-sensitive digests and remain pairwise
   distinct.
5. Execution requires the validated immediate-prior result, immutable
   revocation, deletion registration, deletion intent, and exact intent receipt.
   Existing ADR-0067 validators are rerun against those actual wrappers. The
   intent receipt must identify the content-addressed intent name/hash/length and
   exact retention root; the executor reads the stored bytes back through the
   production reader before any mutation.
6. The executor inventories at most the registered bound before mutation. Every
   present entry must be a registered final format-2 chunk/manifest with exact
   length and hash. Any unregistered, temporary, nonregular, excessive, or
   mismatched object refuses the entire attempt before the first removal.
   Registered objects missing after the durable intent are not silently repaired;
   they become ordered `already_missing` incident outcomes.

### Ordered attempt and evidence

7. Objects are attempted only in the intent's canonical order. `deleted` is
   recorded only after observed absence. The first `already_missing` or storage
   failure stops the attempt; every later object is
   `not_attempted_after_failure`.
8. After the ordered attempt, the executor inventories the raw root again. Any
   unregistered/temporary object, registered object marked deleted or missing
   that is still present, or retained object with changed length/hash requires
   recovery before a tombstone can be written. An object conservatively marked
   failed/not-attempted may meanwhile be absent; the tombstone continues to
   overstate, rather than understate, remaining scope and requires a new
   registration.
9. The executor constructs the existing schema-1 tombstone with one outcome per
   registered object, exact remaining count, incident/deadline state, prior
   result, and conservative claims. It writes/read-backs that tombstone in the
   retention root before returning a completed attempt receipt.
10. A tombstone-write/read-back failure is `recovery_required`, never clean
   completion. A later manual inspection of the same intent may observe an
   already-missing object and must record the incident; it cannot infer success,
   continue past the missing object, or automatically reuse the activation.
11. A successor result remains a distinct later operation. It must bind the
    exact durable tombstone and remaining-object count under ADR-0067. The
    executor cannot write a favorable result when tombstone durability is
    unknown.

### Scope and claim boundary

12. The executor has no ledger mutation, transport, DNS, INFO, provider,
    configuration-selection, timer, background cleanup, or recursive API. No
    application constructs it in this unit.
13. Successful component execution proves only observed absence of registered
    names under the injected/local storage seam. `secure_erasure_claimed`
    remains false. Filesystem durability, local-administrator resistance,
    abrupt-exit recovery, retention compliance, and operational qualification
    remain unproven.

## Validation and rollback

- Registered gate: local G07/G09/G10 component subchecks and SC-CR-09/SC-RS-03;
  evidence classes 5 and 6.
- Required success cases: exact intent durability, two-object ordered deletion,
  post-delete absence, tombstone read-back, and no mutation of output/ledger/
  retention artifacts.
- Required failure cases: wrong root or receipt, absent/unreadable intent,
  unregistered/temporary/nonregular/excessive inventory, length/hash drift,
  symlink and detectable hard-link object, permission/removal failure, already-
  missing object, failure-stop ordering, tombstone write/read-back failure,
  false-success absence verification, post-mutation unknown inventory, repeated
  execution, and checked bounds. Every preflight failure leaves all raw objects
  unchanged.
- Failure/rollback trigger: any API accepts a directory/path pattern, mutation
  occurs before durable intent/preflight, later objects are removed after a
  missing/failure outcome, raw/ledger handles leak to the control writer, or a
  secure-erasure/durability/provider claim strengthens. Remove the executor while
  retaining the released storage reader, artifact readers, and negative tests.
- Compatibility plan: retain all format-1/2 and ADR-0067 readers. Any change to
  tombstone semantics requires a successor schema/ADR; never rewrite prior
  intents or tombstones.

## Implementation record — 2026-08-28

The component is implemented by exact public source commit
`cbce9d6a5f0ff057613df8b4bebb00168a4b3a1d`, merged through public PR #130 at
`7ae078ef2763b76315e050e127e3f702d1047fea`; both resolve to tree
`496d4d0847b92f766fff05ef1eacfd44c42b58bb`. The authoritative implementation
description and evidence are `../implementation/rt0-deletion-executor.md` and
`../evidence/reports/2026-08-28-rt0-deletion-executor.{md,json}`.

The public component adds a deletion-only trait object that exposes no raw
writer method, bounded exact-object verification/removal with stable handle
identity checks, and the single-use `eew.rt0-deletion-executor/1` owner. It
requires the actual durable control chain and receipt before mutation, stops on
the first missing/failure, re-inventories after mutation, and returns only after
the existing schema-1 tombstone is written and read back. It adds no application
constructor, timer, provider, transport, automatic expiry service, recursive
operation, or ledger mutation.

One exact committed-tree `cargo xtask ci` aggregate passed 1,671 Rust cases,
251 selected locked Python cases, 22 EarthScope libmseed differential cases,
and 38,362 deterministic fuzz-smoke executions over 174 reviewed corpus files.
GitHub Actions run `33210446852` created 16 jobs, but all 16 executed zero steps
under the account billing/spending-limit refusal and supply no hosted,
sanitizer, cross-platform, coverage, or independent execution evidence. No
SeedLink endpoint was contacted and no INFO or waveform command was sent.

The local ADR-0068 executor subcheck passes at evidence classes 5 and 6. G07 and
G09 remain `no_go` without named ownership and reference-host ACL/filesystem/
capacity, permission-loss, real abrupt-exit, recovery, and expiry/destructive
drills. Every other G01-G11 gate and aggregate activation remain `no_go`.

## Gate and claim impact

Component completion passes only the local executor subcheck. G07 remains
`no_go` until named ownership, reference-host ACL/capacity facts, expiry and
destructive/recovery drills pass. G09 remains `no_go` until exact-filesystem real
abrupt-exit and recovery evidence exists. G10/G11 and every other G01-G11 gate
remain `no_go`; no provider contact or waveform request is authorized.

## Provenance

- `0065-freeze-conservative-rt0-local-data-lifecycle-and-observability.md`
- `0067-require-activation-bound-rt0-control-artifacts-before-live-ownership.md`
- `../implementation/rt0-control-artifacts.md`
- `../implementation/rt0-deletion-executor.md`
- `../audits/raw-capture-feasibility-spike-plan-v1.md`
- `../policies/SECURITY.md`
- `../policies/THREAT_AND_PRIVACY_MODEL.md`
- `../policies/PUBLISHING.md`
