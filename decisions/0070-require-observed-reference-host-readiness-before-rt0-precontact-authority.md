# ADR-0070 — Require observed reference-host readiness before RT0 pre-contact authority

- Status: accepted and implemented as a component; no reference host is qualified
- Date: 2026-08-29
- Decision owners: initial maintainers
- Related iteration/gates/risks: Iteration 0.5; G04, G05, G06, G07, G08,
  G09, G10, G11; SC-CR-09, SC-RS-03, SC-RS-10; R7, R8, R12, R15, R16;
  SEC-001; TM-01, TM-04, TM-07, TM-08, TM-09, TM-10, TM-12, TM-18,
  TM-19
- Supersedes: no released reader or immutable artifact. It narrows the
  reference-host preparation deferred by ADR-0065 through ADR-0069 and
  preserves every released activation, control, capture, owner, and deletion
  reader.

## Context

The RT0 activation schema already carries host, filesystem, storage-root,
capacity, and clock fields. Those fields are necessary but not sufficient:
without a separately observed and hash-bound host boundary, an activation can
repeat intended values without demonstrating that a selected runtime and its
four storage roots currently match them.

ADR-0065 fixes conservative policy; ADR-0066 provides the closed format;
ADR-0067 provides activation-bound control artifacts; ADR-0068 provides one
exact-object deletion capability; and ADR-0069 delays acquisition commitment
until provisional bytes are durably mapped to released format-2 objects. Their
remaining reference-host dependencies include:

1. immutable, path-free host and clock profiles;
2. repeated redacted observations that can preserve negative facts;
3. exact capacity, filesystem, ACL, runtime-identity, and clock-drift checks;
4. a ready-only token that cannot be constructed from a no-go sequence; and
5. strict binding of that token into pre-contact authority.

This component cannot probe or qualify an actual machine by assertion. The
platform-specific probe, exact profile artifacts, long-duration campaign,
abrupt-exit/recovery and destructive drills, named operations ownership, and
independent review remain separate evidence.

## Decision drivers

- Scientific effect: none; no provider or waveform bytes are contacted or
  interpreted.
- Critical-path latency: none in this component; it prepares a future
  pre-contact boundary and makes no timing-performance claim.
- Reliability/failure containment: missing facts, drift, unsafe filesystem or
  ACL state, insufficient capacity, monitor loss, stale observations, time
  regressions, and sleep/resume must remain typed no-go results.
- Determinism/replay: identical canonical profiles and observations must yield
  identical hashes and assessments.
- Licensing/data/patent/FTO: artifacts contain no provider bytes, endpoint
  contact evidence, credentials, or local paths; ADR-0065 remains authoritative.
- Security/privacy: machine name, user name, account identity, paths, ACL text,
  mount-option text, and probe error text must not enter GitHub or ordinary logs.
- Operational cost and staffing: actual host collection, protected storage,
  clock monitoring, drills, and named review remain explicit later work.
- Migration/compatibility: the new artifacts use new schema identities and all
  existing readers remain unchanged.

## Options considered

### Option A — Trust the host and clock values repeated in an activation

Rejected. Self-consistent registration fields do not demonstrate current
filesystem, ACL, capacity, runtime identity, or clock state, and they cannot
preserve an observed no-go sequence.

### Option B — Perform operating-system probes inside the activation reader

Rejected. It would mix untrusted artifact parsing with privileged,
platform-specific I/O, expose machine-local values to a general reader, and
make deterministic tests depend on the current host.

### Option C — Accept path-free canonical profiles and repeated observations
from a separate probe, then require a ready-only token

Selected. The core validates exact redacted facts and their temporal sequence;
the platform probe and evidence custody remain narrow, separately reviewable
boundaries.

### Option D — Treat one successful point observation as qualification

Rejected. One point cannot demonstrate continuity, detect a sequence gap or
cross-domain discontinuity, or establish that the clock monitor remains live.

## Decision

### Canonical profiles and observations

1. Add strict canonical schemas:
   `eew.rt0-reference-host-profile/1`,
   `eew.rt0-reference-clock-profile/1`, and
   `eew.rt0-reference-host-observation/1`.
2. Bound each artifact to 64 KiB before deserialization, deny unknown fields,
   require canonical JSON, and retain the exact canonical SHA-256.
3. Artifacts contain no path, machine name, user/account name, provider byte,
   credential, endpoint constructor, socket, command, or free-form probe error.
   Host-local text is represented only by bounded identifiers or SHA-256 values.
4. The host profile records exact OS, architecture, filesystem, mount-option
   hash, storage-device hash, runtime role and identity hash, CPU/RAM/volume/
   allocation facts, checked capacity terms, safety capabilities, and exactly
   four root profiles: raw, ledger, output, and retention.
5. Each root profile records a path-free root identity hash, ACL descriptor and
   owner hashes, inheritance protection, least privilege, required access,
   authorized-reader disposition, and unexpected read/write-principal counts.
   The roots must be identity-distinct.
6. The clock profile records exact UTC and monotonic source identifiers,
   monitor backend, ordered valid/degraded/stop offset thresholds, uncertainty,
   observation interval, holdover, maximum sequence gap, cross-domain delta,
   and fail-closed monitor-loss and sleep/resume rules.
7. Profiles and observations carry only conservative RT0 claims. Validation of
   their shape is not host qualification.

### Point observations and no-go assessment

8. Each observation binds both profile hashes, a probe-implementation hash, a
   probe-evidence hash, contiguous sequence, UTC and monotonic instants, exact
   host/storage/runtime facts, available capacity, four re-observed root/ACL
   facts, filesystem safety facts, and typed clock state.
9. A probe that cannot obtain a fact records one of five bounded failure
   categories instead of copying a platform error or silently omitting the
   observation.
10. Assessment accepts 2 through 4,096 validated observations. It preserves a
    deterministic set of no-go reasons covering probe failure, host/storage/ACL
    drift, unsafe filesystem or ACL state, insufficient capacity, clock-source
    drift, monitor loss or unsynchronized state, degraded/invalid offset,
    invalid uncertainty or holdover, UTC/monotonic regressions, sequence or
    observation gaps, cross-domain discontinuity, and sleep/resume.
11. The assessment reports the exact interval, minimum available bytes, maximum
    observed absolute offset and uncertainty, canonical observation-chain hash,
    conservative claims, and either `ready` or `no_go`. Negative observations
    remain representable and must not be discarded.
12. `PreparedRt0ReferenceHostBoundary` can be produced only from a ready
    assessment with at least two observations. It retains the exact profiles,
    first/latest observations, and assessment. Its provider-contact fact is
    always false.

### Binding to RT0 pre-contact authority

13. `prepare_rt0_precontact_authority` now requires the ready-only reference-
    host boundary. A caller cannot prepare authority through the prior
    activation/control/runtime/root arguments alone.
14. The host and clock profile hashes must equal both activation and runtime
    registration hashes. Exact OS, architecture, filesystem, mount/storage,
    runtime role, CPU/RAM, capacity, clock source, and clock thresholds must
    agree with the activation.
15. The host profile's four root hashes must equal the activation/control
    registrations and the four pairwise-distinct opaque runtime handles.
16. Profiles and the latest observation must precede the activation freeze.
    The latest ready observation must be no older than the clock profile's
    registered maximum observation gap at that freeze.
17. Monitor loss and sleep/resume remain fail-closed in both clock profile and
    activation. A stale, drifted, or differently bound token cannot prepare
    authority.
18. The pre-contact authority still contains no provider constructor, DNS,
    socket, SeedLink command, credential, retry, live activation instance, or
    application selection. The new dependency narrows authority; it does not
    advance provider contact.

### Claim limits

19. Unit tests use project-authored synthetic host facts. A ready synthetic
    token proves only that the deterministic component accepts a self-consistent
    safe sequence; it does not qualify this or any other machine.
20. No actual host profile, observation campaign, protected evidence bundle,
    abrupt-process-exit, recovery, deletion, disk-full, permission-loss,
    long-duration clock, sanitizer, or independent review result is created by
    this unit.

## Consequences

### Positive

- Pre-contact authority can no longer be built from unobserved activation fields.
- Negative host and clock facts remain typed, deterministic, and reviewable.
- Machine-local paths, names, ACL text, and probe error text remain outside the
  canonical public artifacts.
- Exact host/clock/root identity and freshness are enforced at the authority
  boundary without adding a provider path.

### Negative

- Three new schemas require permanent compatibility readers.
- A platform probe and protected evidence custodian still have to be built;
  the pure core deliberately cannot collect its own facts.
- At least two fresh observations add preparation latency before any future
  activation can be frozen.

### Unknown/residual risk

- Windows ACL interpretation, hard-link counts, reparse-point detection,
  directory synchronization, filesystem crash durability, allocation reporting,
  local-administrator races, and clock-monitor accuracy are not measured here.
- The observation sequence has component tests but no real long-duration,
  suspend/resume, abrupt-exit, disk-full/quota, permission-loss, or recovery
  campaign.
- No owned sanitizer, hosted runner, coverage, second-environment, or
  independent execution evidence exists for the new readers.
- Application logging/redaction, expiry owner, provider composition, named
  authority, and an immutable all-pass activation remain absent.

## Validation and rollback

- Registered gate: local reference-host component subcheck supporting G05,
  G06, G07, G09, G10 and SC-CR-09/SC-RS-03/SC-RS-10; evidence classes 5 and 6.
- Success criterion: strict bounded canonical readers; exact profile and root
  binding; checked capacity and threshold relations; deterministic no-go
  reasons; at least two contiguous fresh ready observations; and mandatory
  ready-token binding before pre-contact authority.
- Required fault cases: noncanonical, unknown-field, overbound, aliasing-root,
  capacity, filesystem, ACL, monitor loss, unsynchronized/degraded/uncertain
  clock, holdover, stale observation, sequence/UTC/monotonic regression,
  sleep/resume, cross-domain discontinuity, host/profile/root drift, and stale
  activation binding.
- Failure/rollback trigger: a no-go or single observation creates a ready token;
  pre-contact authority can omit the token; stale or mismatched facts pass;
  artifacts expose machine-local paths/names or free-form probe errors; provider
  construction becomes reachable; or an existing reader regresses. Remove the
  authority integration while retaining every released reader and negative
  artifact.
- Compatibility plan: retain all three schema-1 readers. Any incompatible
  profile or observation change requires a successor schema and ADR; never
  rewrite a frozen profile or observation in place.

## Implementation record — 2026-08-29

The component is implemented by exact public source commit
`7b275d86d66a2e429dc2f3b37b8dcd99f497cdf7`, merged through public PR #132 at
`daa79d20f8dd802082160f3db09d24b2fb1f168b`; both resolve to tree
`b5ad6b0402849c2df79741ba7055c6d294c41b59`. The authoritative implementation
description and evidence are `../implementation/rt0-reference-host-foundation.md`
and `../evidence/reports/2026-08-29-rt0-reference-host-foundation.{md,json}`.

One exact committed-tree `cargo xtask ci` aggregate passed 1,698 Rust tests,
251 selected locked Python tests, 22 EarthScope libmseed differential cases,
and 39,748 deterministic fuzz-smoke executions over 180 reviewed corpus files.
GitHub Actions run `33281373395` created 16 jobs; all 16 executed zero steps
under the account billing/spending-limit refusal and supply no hosted,
sanitizer, coverage, cross-platform, or independent execution evidence. No
SeedLink endpoint was contacted and no INFO or waveform command was sent.

Only the local reference-host schema/assessment/binding component subcheck
passes at evidence classes 5 and 6. No actual reference host is qualified and
every G01-G11 gate plus aggregate activation remain `no_go`.

## Provenance

- `0065-freeze-conservative-rt0-local-data-lifecycle-and-observability.md`
- `0066-adopt-bounded-zlib-compressed-capture-format-2.md`
- `0067-require-activation-bound-rt0-control-artifacts-before-live-ownership.md`
- `0068-require-an-intent-bound-single-object-deletion-capability.md`
- `0069-require-durable-provisional-mapping-before-format-2-acquisition-commit.md`
- `../implementation/rt0-reference-host-foundation.md`
- `../audits/raw-capture-feasibility-spike-plan-v1.md`
- `../policies/SECURITY.md`
- `../policies/THREAT_AND_PRIVACY_MODEL.md`
- `../policies/PUBLISHING.md`
