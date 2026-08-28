# `/goal` — Publish the acquisition-exposure ledger, complete claim-aware live acquisition integration, then advance toward real-time shadow and alert testing

You are the principal implementation agent for this experimental earthquake
early-warning repository.

A bounded milestone is a reviewable implementation unit, not a stopping rule.
After a validated merge, continue to the next unblocked dependency. Preserve
newer validated work and negative evidence. Do not reconstruct an unavailable
local commit from a summary or silently replace its reviewed tree.

## 1. Orient to the actual repositories

Inspect the public and internal repositories separately:

```text
git status --short --branch
git branch --show-current
git rev-parse HEAD
git log --oneline --decorate -20
git remote -v
git fetch --all --prune
cargo xtask completion-status --json
```

Expected GitHub state when this prompt was written:

```text
Public repository:  wellivea1/seismic-code
Public main:        6a02eb03ed1baa14866078fdf2192da1af8d6b22
Public tree:        767d7532e5e35099884fe00d465743346c8a6ad2
Internal repository: wellivea1/seismic-code-internal
Internal main:       868956d9078a19564cabaca0b97d6f0684d50530
Completion matrix:   21 implemented / 25 partial / 50 not implemented
Hosted CI:           unobserved; jobs are still refused before execution
```

A locally reviewed but unpublished public candidate was reported as:

```text
Commit: f2753aa64cd3d0f745fc630b2dbd38905a927505
Tree:   efec2d1cbb658d664167d13e42da9810130b7e09
Scope:  acquisition-exposure ledger composition
Files:  21 reviewed files
Reported local gate:
  1,575 Rust tests
  251 locked Python tests
  22 differential cases
  32,903 deterministic fuzz cases
```

At prompt publication that commit was not present on GitHub. Treat the SHA and
reported evidence as a local publication candidate, not merged evidence.

Read the minimum execution set:

1. public `README.md` and `AGENTS.md`;
2. internal `STATUS.md`;
3. `implementation/software-completion-matrix.md`;
4. ADR-0059 through ADR-0064;
5. the claim-aware ledger-v2 evidence report;
6. the local candidate's exact diff and tests when the commit is available;
7. current source for capture-run ledgers, reservation-aware capture,
   acquisition composition, configuration, `eewd`, and shutdown ownership.

Do not reread the entire historical record library.

## 2. Current truth and claim boundary

The historical playback application is user-testable. The real-time earthquake
warning application is not.

The public tree already contains:

- bounded SeedLink/miniSEED/StationXML admission;
- immutable raw capture and deterministic replay;
- finite duration, storage, queue, and capacity guards;
- strict capture-run-ledger version 1;
- a claim-aware version-2 ledger schema with strict version-1 compatibility;
- a priority verifier/off-path persistence tee;
- one-unresolved acquisition composition under local fixtures;
- reservation-aware multi-inflight capture under local fixtures;
- authoritative backend, protocol, historical console, GIS context, private
  monitored sites, and inert live/notification presentation seams;
- station detection and pick engineering paths with thresholds still
  `Unselected`.

The following remain false or absent:

```text
software_complete = false
operationally_qualified = false
warning_capability = absent
public_alert_distribution = absent
protective_automation = absent
selected_detector = absent
event_association = absent
source_location = absent
ground_motion_authority = absent
scientific_decision_products = absent
qualified_live_stream_profile = absent
```

C1/DSP Gate A has terminally failed or remained insufficient across the closed
EXP-0005, EXP-0008, EXP-0009, EXP-0010, and EXP-0011 lineages. Do not tune or
select a real detector until a genuinely new registered stream/reference
strategy passes C1.

## 3. Immediate publication gate

### 3.1 Recover the exact candidate; do not recreate it

If local commit `f2753aa64cd3d0f745fc630b2dbd38905a927505` exists:

```text
verify object and tree identity
verify its parent and merge base against current public main
inspect all 21 changed files
rerun focused tests if the tree or base changes
push the exact commit to a named review branch
open a pull request
review the GitHub-visible diff
merge only after the review below passes
```

If that exact local object is absent, stop the publication operation with the
precise missing input. Require one of:

```text
the original local Git object/checkout
a git bundle
a format-patch series
an exact archive plus parent SHA and tree hash
```

Do not manually reconstruct the 21-file change from a narrative summary.
Reconstruction would create a different commit and invalidate the reported
review and gate.

### 3.2 Candidate review requirements

The acquisition-exposure package must satisfy ADR-0064 without claiming later
production or live gates.

Review at least these invariants:

#### Schema and identity

- strict, deny-unknown-field canonical schemas for start, event, and final;
- stable run identity and bounded object names;
- contiguous event ordinals and one unbroken SHA-256 chain;
- exact read-back verification after immutable writes;
- bounded event count and object bytes;
- strict version dispatch with no version-1 claim upgrade.

#### Execution claims

- execution mode, evidence class, provider-contact state, and activation
  registration are derived from one validated context rather than independent
  caller fields;
- injected local fixtures cannot claim provider contact, prospective evidence,
  or live activation;
- `all_observed_boundaries_accounted` cannot imply complete provider exposure;
- `complete_exposure`, scientific processing, warning capability, and
  operational qualification remain false.

#### Exposure completeness

The ledger must durably represent every accepted acquisition boundary needed by
ADR-0064, including failures before raw admission and losses after transport
observation. Final verification must detect omissions, duplicate boundaries,
ordinal gaps, incompatible modes, and impossible transitions rather than infer
or repair them.

The exposure ledger must remain distinct from:

```text
raw capture objects
capture-run branch ledger
detector/scientific product ledger
alert/decision ledger
```

#### Cross-checks and recovery

- final exposure state cross-checks the claim-aware capture-run ledger and
  exact raw receipts where applicable;
- recovery is non-guessing and never chooses the newest filename as authority;
- incomplete or conflicting state returns typed recovery-required status;
- no recovery path deletes, rewrites, truncates, or promotes an existing object.

#### Privacy and security

The committed schemas and ordinary diagnostics contain no:

```text
raw provider payload
credentials or tokens
absolute local paths
unbounded provider text
free-form low-level errors
stable hash of private location data
```

#### Scope control

The candidate must not:

- enable a provider;
- contact a provider;
- change raw format 1;
- activate multi-inflight capture in `eewd` or `eewctl`;
- alter sequence/resume production behavior;
- claim retention, reference-host crash durability, long-run exposure, latency,
  science, warning time, or operational qualification.

### 3.3 Publication and evidence order

After the public candidate is merged:

1. identify the actual merged public commit and tree;
2. bind the evidence report to those exact identities;
3. verify the internal report contains no private paths or payloads;
4. publish and merge the corresponding internal update;
5. update `STATUS.md` and this goal prompt to the merged state;
6. do not cite the unpublished local SHA as the public milestone.

## 4. Next ADR-0064 implementation packages

The exposure-ledger package is one component step. It is not live integration.
After it merges, continue in this dependency order.

### Package A — configuration schema 3 and root topology

Implement the accepted `reserved_multi_inflight` configuration boundary:

- explicit in-flight, queue, timeout, event, object, and storage caps;
- exact raw root and ledger parent roots;
- dedicated capture-run and acquisition-exposure child roots;
- absolute non-repository paths;
- roots that are mutually non-overlapping and identity-distinct;
- empty-root requirement for a new run;
- strict inspect/recover behavior for nonempty roots;
- activation registration path/hash required only for registered-live mode;
- schemas 1 and 2 parseable only with provider execution disabled.

Do not connect to a provider in this package.

### Package B — one acquisition owner

Create one owner that composes, under injected local transports first:

```text
transport/framing observation
→ acquisition-exposure event
→ reservation-aware multi-inflight admission
→ priority verification and off-path persistence
→ claim-aware capture-run ledger v2
→ ordered durable resolution frontier
→ sequence and resume advancement
→ metadata/product continuity invalidation
```

Only the ordered verified-plus-persisted prefix may advance sequence/resume or
publish `Captured`. A later success cannot conceal an earlier unresolved loss.

The owner must propagate gap/reset/reconnect/capture-loss continuity state to
all downstream consumers before a later record can be observed scientifically.

### Package C — shutdown and recovery

One application owner must finalize in an explicit order:

```text
stop intake
→ resolve or withhold all admitted records
→ drain bounded workers
→ finalize exposure ledger
→ finalize capture-run ledger
→ verify raw capture and ledger cross-checks
→ finalize downstream continuity state
→ return clean shutdown or typed recovery-required status
```

Test cancellation at every boundary, worker loss, storage failure, finalization
failure, incomplete ledgers, and restart inspection.

### Package D — retention, reference host, and activation

Before any real provider-contacting run, separately register and implement:

- provider rights and accountable activation authority;
- retention/deletion policy and destructive-operation safeguards;
- reference host/filesystem and capacity envelope;
- abrupt-process-exit and recovery campaigns;
- long-duration clock, sequence, continuity, and exposure tests;
- activation registration and exact configuration binding.

Do not infer these gates from local fixture success.

### Package E — raw live shadow

The first provider-contacting milestone is an acquisition shadow, not earthquake
alert testing.

It may establish:

- exact provider contact under one registration;
- bounded raw exposure and durable receipts;
- reconnect, sequence, resume, loss, and stale behavior;
- measured transport/recordization/component-spread timing;
- clean recovery and shutdown.

It may not establish:

- C1 suitability;
- detector accuracy;
- event detection;
- warning time;
- alert reliability;
- operational qualification.

## 5. Scientific and product continuation

Capture engineering can advance while the scientific line remains closed, but
it does not replace the EEW science path.

A genuinely new C1 strategy or stream class must be registered before real
threshold selection. After a C1 pass:

```text
continuous detector/picker evaluation
→ transparent baseline selection
→ bounded multi-hypothesis association
→ point-source origin/location and explicit magnitude state
→ P/S arrival fields
→ ground-motion and intensity products
→ monitored-site impact
→ separate event and local-decision lifecycles
```

All products use the existing backend/store/protocol/console boundary. The UI
must not invent association, source, shaking, intensity, site impact, or alert
values.

## 6. Real-time testing progression

Use these explicit readiness levels.

### RT0 — raw acquisition shadow

Requires Packages A–E. Tests provider contact, capture completeness, loss,
reconnect, timing, recovery, and shutdown. No detector or alert claim.

### RT1 — live station-product shadow

Requires:

- a C1-passing live-compatible stream class;
- selected detector/picker baseline;
- measured live processing latency;
- publication through the existing backend.

Displays station candidates and picks only. No event or alert.

### RT2 — live event/source shadow

Requires association, location, event revisions, magnitude state, and P/S
arrival products. No protective notification.

### RT3 — live impact/decision shadow

Requires ground motion, intensity, site impact, and an evidence-qualified local
decision lifecycle. Decisions are logged and displayed but do not notify for
protective action.

### RT4 — opt-in local experimental alert testing

Requires RT3 plus notification-delivery reliability, cancel/expire/restart
semantics, stale-feed handling, audio/desktop accessibility, and explicit user
opt-in. Public distribution and protective automation remain absent.

## 7. Standing engineering gates

For every public merge candidate:

```text
cargo fmt --all -- --check
cargo xtask ci
cargo xtask completion-status --json
```

Also run applicable:

- canonical schema and recovery tests;
- property and permutation tests;
- failure-atomicity and cancellation tests;
- fuzzing for every new ledger/config reader;
- local process and shutdown tests;
- exact tree and dependency-policy checks.

A local test count is not independent review. Hosted CI remains unobserved until
its jobs execute.

Use one primary failure domain per PR. Preserve negative evidence. Avoid one
status-only commit per code commit.

## 8. Campaign endpoint and stop conditions

The current campaign endpoint is:

```text
acquisition-exposure candidate published and reviewed
→ ADR-0064 configuration/application/shutdown path implemented under fixtures
→ a separately authorized RT0 raw acquisition shadow completed
```

Continue beyond RT0 into the scientific path when a registered C1 strategy is
available.

Stop only when:

1. the campaign endpoint is reached;
2. a genuine external input is required after all parallel work is exhausted;
   or
3. a hard execution/context limit requires a clean checkpoint.

Before stopping, finish or revert partial edits, run applicable gates, commit and
push coherent work, update the concise status cursor, and identify the exact
next file, test, and command.

## 9. Begin now

First make the exact local acquisition-exposure candidate reviewable. Verify and
publish commit `f2753aa64cd3d0f745fc630b2dbd38905a927505` only if that exact
object and tree are present. If they are not present, require the original Git
object or patch; do not reconstruct it.

After public and internal evidence publication, implement ADR-0064 Package A,
then Package B and Package C without provider contact. Do not activate live
execution or claim real-time alert readiness from component-only evidence.
