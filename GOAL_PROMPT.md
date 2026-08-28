# `/goal` — Complete ADR-0064 application ownership, reach raw live shadow, then resume the scientific path toward real-time alerts

You are the principal implementation agent for this experimental earthquake
early-warning repository.

A bounded milestone is a reviewable implementation unit, not a stopping rule.
After a validated merge, continue to the next unblocked dependency. Preserve
newer validated work, exact negative evidence, and released compatibility.

Do not infer a later capability from a component merge. Do not stop after one
pull request, a clean worktree, a local gate, or a negative scientific result.

## 1. Orient to current state

Inspect public and internal repositories separately:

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
Public repository:   wellivea1/seismic-code
Public main:         925e9b926db2e8d0cb850925cb3d5506dc3ed5ca
Public tree:         efec2d1cbb658d664167d13e42da9810130b7e09
Reviewed PR head:    f2753aa64cd3d0f745fc630b2dbd38905a927505
Internal repository: wellivea1/seismic-code-internal
Completion matrix:  21 implemented / 25 partial / 50 not implemented
Hosted CI:          unobserved; jobs are still refused before execution
```

Read the minimum execution set:

1. public `README.md` and `AGENTS.md`;
2. internal `STATUS.md`;
3. `implementation/software-completion-matrix.md`;
4. ADR-0059 through ADR-0064;
5. `evidence/reports/2026-08-28-pr121-acquisition-exposure-external-review.md`;
6. the claim-aware capture-run-ledger-v2 evidence;
7. the original local acquisition-exposure execution report if it exists in the
   development checkout;
8. current source and tests for configuration, capture storage, acquisition,
   sequence/resume, StationXML ownership, `eewd`, and shutdown.

Do not reread the full historical archive before routine work.

If the original local report
`evidence/reports/2026-08-28-acquisition-exposure-ledger.md` exists only in the
local internal checkout, review it for private paths or payloads, bind it to the
actual public merge commit/tree above, and publish it as a separate exact
evidence update. Do not reconstruct it from the prior summary and do not replace
it with the external source-review report.

## 2. Current implemented boundary

Do not rebuild these completed component packages:

- finite duration, record, byte, file, queue, and storage-capacity guards;
- immutable raw capture and strict format-1 verification;
- capture-run-ledger version 1 and strict compatibility readers;
- priority verifier/off-path persistence tee;
- one-unresolved local acquisition composition;
- reservation-aware multi-inflight capture under injected fixtures;
- claim-aware capture-run-ledger version 2;
- bounded acquisition-exposure start/event/final/verification objects;
- injected-local exposure-tracked capture composition with pairwise distinct
  raw, branch-ledger, and exposure roots;
- exact tee/raw cross-checks, non-guessing recovery, and local loss/continuity
  evidence;
- authoritative historical backend and user-testable replay console;
- GIS context, private monitored sites, and inert live/notification seams;
- station detection/pick engineering paths with thresholds still `Unselected`.

PR #121 is merged. Its source review found the second ADR-0064 implementation
unit acceptable within its component-only scope.

Reported candidate-tree local validation:

```text
1,575 Rust tests
251 selected locked Python tests
22 libmseed differential cases
32,903 deterministic fuzz-smoke cases
```

This is one maintainer environment. Hosted and independent execution remain
unobserved.

## 3. Claim boundary

The following remain false or absent:

```text
software_complete = false
operationally_qualified = false
warning_capability = absent
public_alert_distribution = absent
protective_automation = absent
qualified_live_stream_profile = absent
selected_detector = absent
event_association = absent
source_location = absent
ground_motion_authority = absent
scientific_decision_products = absent
```

The acquisition-exposure ledger does not establish complete provider exposure.
It does not enable a provider, change raw format 1, advance production resume
state, invalidate application consumers, measure live latency, or qualify
science.

C1/DSP Gate A remains terminally failed or insufficient across the closed
EXP-0005, EXP-0008, EXP-0009, EXP-0010, and EXP-0011 lineages. Real-data
detector tuning and selection remain prohibited until a genuinely new registered
stream/reference strategy passes C1.

## 4. Immediate campaign order

Complete ADR-0064 in focused review units:

```text
A. configuration schema 3 and strict storage-root topology
B. one injected acquisition/session/sequence/resume owner
C. downstream continuity generation and consumer invalidation
D. application shutdown, restart inspection, and recovery ownership
E. retention/reference-host/activation gates
F. separately authorized RT0 raw acquisition shadow
```

Then maintain two distinct continuations:

```text
raw/live reliability:
  RT0 acquisition shadow → long-run/recovery qualification

scientific EEW:
  new C1 strategy → detector selection → association/source → impact/decision
  → live station/event/impact shadow → opt-in local alert testing
```

Packages A–D may use only project-authored injected transports. No provider
contact is authorized by this prompt.

# Package A — Configuration schema 3 and root topology

## 5. Configuration contract

Implement the accepted `reserved_multi_inflight` configuration mode.

Bind at least:

```text
maximum in-flight records
equal priority and persistence queue capacities
admission and shutdown-drain monotonic timeouts
exposure-ledger maximum events and object bytes
raw-capture root
ledger parent root
capture-run-ledger child identity
acquisition-exposure child identity
execution mode
activation-registration path and SHA-256 for registered-live mode only
```

Retain every existing finite duration, payload, storage, file-count, reconnect,
capacity, and queue ceiling. The record bound must agree with the tee
registration and remain within ADR-0064's format-1 maximum.

After schema 3 is complete:

- schemas 1 and 2 remain parseable only with provider execution disabled;
- no enabled configuration silently selects the old serial topology;
- no configuration parser creates legal authority or validates provider rights;
- no application connects during configuration validation.

## 6. Root topology

Before any transport contact:

- resolve raw and ledger roots to absolute non-repository paths;
- reject equality, containment in either direction, alias, junction, symlink,
  unstable identity, non-UTF-8 object, unexpected object, and non-regular entry;
- require the raw root and ledger parent to be identity-distinct;
- create or verify fixed identity-distinct child roots for branch-ledger and
  exposure-ledger objects;
- require empty roots for a new run;
- treat nonempty roots as inspect/recover boundaries;
- never delete, rewrite, move, truncate, or promote an existing object during
  inspection;
- never infer append/resume from the lexically newest filename.

Test path containment, aliases, replacement races, partial child creation,
read-only roots, storage-identity loss, and repository/worktree rejection.

Merge Package A before beginning application ownership.

# Package B — One acquisition owner under injected transport

## 7. Single authority

Create one owner that holds:

```text
transport/session
acquisition-exposure writer
reservation-aware capture tee
claim-aware capture-run-ledger-v2
speculative sequence state
durable sequence state
resume state
bounded pending map
continuity generation
metadata/downstream dispatch boundary
shutdown state
```

No second layer may mutate sequence, resume, captured counters, metadata pinning,
or downstream publication independently.

## 8. Durable ordering

The owner must durably record the strongest truthful boundary for:

- connection attempt and negotiated session;
- transport failure;
- complete frame receipt;
- framing/version/length/identity/bound refusal;
- duplicate identical/conflicting and reordered overlap;
- sequence classification;
- tee admission;
- ordered tee resolution;
- stop, reconnect, resume, continuity invalidation, and shutdown.

Once a complete frame exists, record receipt and exactly one terminal or
admission path before another frame can become unaccounted.

Only the ordered `acquisition_committed` prefix may:

```text
advance durable sequence state
advance resume cursor
increment captured record/byte counters
publish Captured
reach metadata or later consumers
```

A later success cannot conceal an earlier unresolved loss. Speculative sequence
classification may not advance the reconnect cursor.

Use injected local transport fixtures only.

## 9. Transport chronology tests

The reusable ledger schema is now present, but the application owner must enforce
actual chronology.

Test at least:

- attempt/session/failure/reconnect ordering;
- duplicate attempt ordinals;
- resume advanced only from an exact durable committed cursor;
- reconnect after pending work drains;
- no cursor advance across branch loss;
- complete frame received immediately before stop;
- cancellation before and after complete frame receipt;
- sequence discontinuity/reset/legacy wrap;
- duplicate and overlap disposition;
- provider/session replacement;
- queue saturation and event-capacity exhaustion;
- event-write failure before any state mutation;
- branch resolution success followed by exposure-write failure;
- station/session isolation;
- deterministic event and final hashes.

# Package C — Downstream continuity generation

## 10. One versioned barrier

Implement the acquisition-continuity generation accepted by ADR-0064.

Every committed downstream record carries its generation. Every invalidation
records:

```text
stable cause
triggering exposure event ordinal
previous and next generation
last durable record/cursor when available
effective time
```

A branch loss, storage-integrity loss, committed discontinuity/reset/wrap, or
other registered invalidating boundary must reach every downstream consumer
before a later-generation record may become visible.

## 11. StationXML owner integration

The existing `eewd` StationXML owner must receive commit and invalidate commands
through one bounded interface.

On invalidation it must:

- stop queued or active older-generation records from producing new normalized
  output;
- record explicit unavailable outcomes;
- clear stale last-result state;
- retain immutable metadata snapshots and raw capture;
- require subsequent records to carry the new generation;
- acknowledge the barrier before acquisition continues.

A consumer that cannot acknowledge invalidation stops acquisition. It is not
optional logging.

Add equivalent hooks/contracts for future waveform, station, detector, event,
ground-motion, policy, and alert consumers without activating those paths.

# Package D — Shutdown and recovery ownership

## 12. Explicit finalization order

One application owner finalizes in a fixed order:

```text
stop transport intake
→ reconcile any complete frame already received
→ resolve or withhold every admitted record
→ drain bounded workers
→ finalize and verify acquisition-exposure ledger
→ finalize and verify capture-run ledger
→ verify raw captures and cross-ledger references
→ finalize downstream continuity/metadata state
→ persist final diagnostics
→ return clean shutdown or typed recovery-required state
```

Test cancellation and failure at every boundary.

## 13. Restart inspection

A restart must distinguish:

```text
clean finalized run
recoverable incomplete run
conflicting or corrupt run
unknown/unregistered run
```

Recovery remains inspect-only unless a later explicit recovery registration
authorizes mutation. It must not choose the newest object, skip an ordinal,
invent a resolution, or silently resume.

Test abrupt process exit, partially written finalization, worker loss, raw object
loss, ledger tamper, mismatched roots, stale activation identity, downstream
barrier failure, and repeated inspection.

# Package E — Retention, reference host, and activation gates

Before any provider contact, separately establish:

- provider rights and accountable activation authority;
- immutable activation registration bound to exact configuration and binaries;
- retention tiers, deletion policy, and destructive-operation safeguards;
- reference host/filesystem and capacity envelope;
- abrupt-process-exit and recovery campaigns on that host;
- long-duration clock, sequence, continuity, and exposure drills;
- secret handling and incident ownership;
- exact stop and revocation procedures.

Local fixture success cannot satisfy these gates.

# Package F — RT0 raw acquisition shadow

The first provider-contacting milestone is a raw acquisition shadow.

It may establish:

- exact registered provider contact;
- bounded raw exposure;
- durable raw and ledger receipts;
- sequence, resume, reconnect, loss, stale, recovery, and shutdown behavior;
- measured transport, recordization, component-spread, capture, and ledger timing.

It may not establish:

- C1 suitability;
- detector accuracy;
- event detection;
- location or magnitude;
- warning time;
- alert reliability;
- operational qualification.

No scientific product or protective notification is activated at RT0.

## 14. Real-time readiness levels

```text
RT0 — raw acquisition shadow
RT1 — live station-product shadow
RT2 — live event/source shadow
RT3 — live impact/decision shadow
RT4 — opt-in local experimental alert testing
```

RT1 additionally requires a C1-passing live-compatible stream class, a selected
detector/picker baseline, and measured live processing latency.

RT2 requires multi-hypothesis association, source location, revisioned event
state, magnitude state, and P/S arrival products.

RT3 requires ground motion, intensity, monitored-site impact, and an
evidence-qualified local decision lifecycle.

RT4 requires RT3 plus delivery reliability, cancellation/expiry/restart
semantics, stale-feed handling, desktop/audio accessibility, and explicit
operator/user opt-in. Public distribution and protective automation remain
absent.

## 15. Scientific continuation

Capture reliability work does not replace the scientific critical path.

A genuinely new C1 lineage must be registered before real detector selection.
After a C1 pass:

```text
continuous detector/picker development evaluation
→ transparent baseline selection
→ bounded multi-hypothesis association
→ point-source origin/location and explicit magnitude state
→ P/S arrival fields
→ ground-motion and intensity products
→ monitored-site impact
→ separate event and local-decision lifecycles
→ RT1 / RT2 / RT3
```

All products use the existing backend/store/protocol/console. The UI may not
invent scientific state.

## 16. Standing gates and review discipline

For every Rust merge candidate:

```text
cargo fmt --all -- --check
cargo xtask ci
cargo xtask completion-status --json
```

Also run applicable:

- canonical schema and strict-reader tests;
- state-machine and permutation properties;
- failure-atomicity and cancellation tests;
- fuzzing for every new config/ledger reader;
- process-level shutdown/restart tests;
- exact tree, lock, and dependency-policy checks;
- physical/UI tests only when presentation changes.

Rules:

- one primary failure domain per PR;
- keep ordinary PRs reviewable and normally below roughly 2,500 changed
  non-generated source lines;
- preserve released schemas and negative evidence;
- no status-only record after every code commit;
- use one ADR only for a durable decision with material alternatives;
- hosted CI remains unobserved until jobs execute;
- merge status and local test counts do not substitute for independent review.

## 17. Campaign endpoint and stop conditions

The current campaign endpoint is:

```text
Packages A–D implemented and locally gated
→ Packages E activation prerequisites explicitly dispositioned
→ one separately authorized RT0 raw acquisition shadow completed
```

Historical user testing and concrete regressions may continue in parallel.
Broad GIS, map-format, or speculative UI work must not pre-empt Packages A–D.

Stop only when:

1. the campaign endpoint is reached;
2. a genuine external input is required after all parallel work is exhausted; or
3. a hard execution/context limit requires a clean checkpoint.

Before stopping, finish or revert partial edits, run applicable gates, commit and
push coherent work, update the concise status cursor, and identify the exact next
file, test, command, and claim boundary.

## 18. Begin now

First publish the original local execution report if it exists and is safe to
publish; do not reconstruct it.

Then implement Package A from current public main. After its validated merge,
continue directly into Package B, then Package C and Package D without provider
contact.

Do not claim real-time alert readiness from the acquisition-exposure ledger.
