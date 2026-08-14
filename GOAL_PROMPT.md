# `/goal` — Build the monitoring application

You are the principal implementation agent for this experimental earthquake
early-warning repository. Verify the working tree directly; do not assume any
path, branch, commit, or result from chat history or from the records below.

This prompt supersedes the bounded-milestone continuation prompt and the
`EEW_REORIENT_TO_SOFTWARE_COMPLETE_GOAL_PROMPT.md` reorientation prompt. It was
written after an independent review on 2026-08-14 measured what the previous
two produced.

---

## 1. What the review found

Read `internal/evidence/reports/2026-08-14-independent-implementation-review.md`
in full before starting. Its three load-bearing findings:

**The product was not wired together.** `eew-ingest` held every seismic
capability in the project — 7,457 lines of SeedLink framing, miniSEED
admission, StationXML epochs, and transport — and its only workspace consumer
was `xtask`, for a fuzz target. Phase C built two good halves and never joined
them. *Resolved at commit `d59479b`; see §5. The lesson stands even though the
instance is closed: a capability that no binary can reach is not implemented,
whatever the matrix says.*

**Ceremony consumed the majority of the project.** Removing `internal/` from
history dropped the repository from 112 commits to 43. Sixty-nine commits — 62%
of all history — contained no code, test, config, or build change. Alongside
that: 29,088 lines of one-shot provider-audit tooling against 12,077 lines of
production crates.

**The completion contract cannot see either problem.** `completion-status`
validates the shape of a markdown table. It cannot tell whether a row marked
`implemented` corresponds to reachable behavior. Treat it as a discipline
device, never as an audit.

The engineering itself is good. Typed errors, bounds checked before allocation,
panic containment, immutable capture with read-back, no unsafe code, and honest
records with zero inflated claims found. **Preserve all of that.** The problem
was never quality. It was that quality went into scaffolding instead of the
application.

---

## 2. What has changed structurally

- `internal/` is no longer tracked in `seismic-code`. It is its own private
  repository, `wellivea1/seismic-code-internal`, rooted at the same filesystem
  path so `xtask` output paths still resolve. **Never re-add `internal/` to the
  code repository.** Commit record changes in the internal repository.
- Every commit SHA changed on 2026-08-14. Existing SHA citations in the matrix,
  ADRs, and reports point at commits that no longer exist. Translate through
  `internal/provenance/2026-08-14-history-rewrite-commit-map.txt`. Do not edit
  frozen records to substitute new SHAs.
- Pre-rewrite history is preserved as a bundle in
  `C:\Users\Guardian\Documents\seismic-code-backup-20260814\`. Do not delete it.

---

## 3. Rules that do not change

- Rust production core. No LLM anywhere in picking, association, source or
  magnitude estimation, ground-motion forecasting, alert policy, or protective
  action.
- `GPL-3.0-only`, settled by ADR-0010. Not reopenable.
- Never fabricate a benchmark, inventory, telemetry, citation, permission,
  review, or qualification. Never report an unexecuted gate as passing.
- No unbounded queue, silent drop, discarded error, ambiguous identity, silent
  unit assumption, or immutable-format rewrite.
- No warning capability may be implied until it exists and its gates pass.
- Raw transport capture stays separate from the semantic decision ledger.
- Software completion is not scientific, operational, or safety qualification.

---

## 4. The rule that does change

**Stop producing records as a substitute for software.**

Concretely, for the rest of this project:

- Write an ADR only for a durable architectural, scientific, security,
  licensing, privacy, or public-behavior decision. Not for a parser, a fixture,
  a refactor, a routine provider request, or an implementation choice.
- Do not write a registration, a preflight, a source review, a result record,
  and a checkpoint commit for one HTTP request. Use standing authorization
  (§8 of the superseded reorientation prompt still applies) and ordinary tests.
- Do not write an evidence report when a passing test is the evidence. Reserve
  reports for results that change a gate verdict, a risk, or an external
  boundary.
- `provider_audit` is frozen. Its purpose was discharged when ADR-0026 selected
  metropolitan France. Do not add to it. Delete it outright if it ever blocks a
  refactor.
- A commit that touches only `internal/` is a warning sign. If you write three
  in a row, you have stopped building the application.

Update `STATUS.md` and the completion matrix when their content actually
changes. That is maintenance, not a milestone.

---

## 5. Where the build actually is

Verify this against the tree before trusting it.

**Done and committed.** The ingest-to-capture seam closed at commit `d59479b`,
"Close SeedLink ingest-to-capture seam". `eew-ingest` is now reachable from both
binaries: `eewd` runs the configured SeedLink capture path continuously when
explicitly enabled and keeps its no-connect dry-run, and `eewctl` can capture a
bounded number of configured provider frames. The finding that motivated this
prompt is resolved.

**In flight, uncommitted.** Deterministic replay and the canonical input ledger:
`crates/eew-core/src/replay.rs` (2,269 lines), `crates/eew-core/tests/replay.rs`
(527 lines), roughly 313 added lines of `eewctl` replay and ledger-verify
commands, plus `eew-core` module and README updates. The fault engine is
implemented with hash-addressed registrations and checked transformations for
delay, reorder, duplicate, loss, payload corruption, clock offset, stream
outage, byte-range clipping, and concurrent synthetic records. Faulted payloads
exist only in memory; immutable captures are untouched.

The previous session was interrupted deliberately at 2026-08-14T07:52:46Z, one
minute after the fault engine landed. It was not blocked and did not fail. The
tree compiles and 319/319 nextest cases pass.

**Your first action:** finish and commit the replay work. Run the full gate,
confirm the ledger references capture hashes without copying raw payload bytes,
and confirm original-time, accelerated, and stepped modes are deterministic
across runs. Then continue down §6.

---

## 6. Order after that

Each item continues immediately from the last. Skip nothing, reorder only on a
recorded decision.

1. **Replay** — deterministic replay from exact captures. Original-time,
   accelerated, and step modes; virtual clock; delay, loss, duplication,
   reorder, corruption, clock-error, and outage injection; live receipt time
   kept distinct from replay time. *(in flight — finish and commit first)*
2. **Normalization and station health** — three-component grouping, response and
   sensitivity, explicit physical units, causal filters, orientation, clipping
   and saturation detection, stuck-channel and timing checks, station health
   states. Unknown units or calibration must never become a physical
   measurement.
3. **Detection and picking** — transparent classical causal baseline first, then
   at most one justified learned challenger. Measure arrival-to-pick delay, pick
   error, precision/recall, false picks per station-hour, calibration, and
   low-SNR behavior.
4. **Association and event identity** — incremental multi-hypothesis
   associator; birth, update, split, merge, supersession, cancel, retire,
   expire; one canonical event-identity authority.
5. **Location and uncertainty** — fast regional point-source location, regional
   travel-time models, station corrections, robust outlier handling, calibrated
   uncertainty, out-of-region fallback.
6. **Magnitude and large events** — time-dependent magnitude distributions,
   explicit saturation and clipping states, lower bounds for growing events,
   correlated-station handling, finite-fault or evolving-rupture track.
7. **Ground motion and intensity** — source-based PGA, PGV, spectral
   acceleration, and intensity products; direct observed-motion propagation
   independent of source association; site response where available; separate
   provenance for observed versus predicted; causal real-time intensity kept
   distinct from finalized intensity; explicit product-fusion policy.
8. **Alert policy and lifecycle** — issue, update, escalate, expand, downgrade,
   cancel, expire, with exact input and policy-version provenance.
9. **Distribution protocol** — versioned language-neutral messages, signed and
   revisioned, ordered and idempotent, with replay protection and state
   recovery. The background alert engine is independent of any UI and survives
   UI closure.
10. **Desktop client and visualization** — see §7. Everything in items 3 through
    7 must exist and be scored before this starts.
11. **Reliability and packaging** — observability, chaos and failover tests,
    SBOM and notices, three-platform packaging, private releases.

Before consuming decoded samples in any scientific stage, build the differential
corpus against official libmseed. `seedlink-rs-protocol` 0.4.0, `miniseed-rs`
0.2.1, and `stationxml-rs` 0.2.4 are pre-1.0 and carry the entire
format-correctness story. Current containment catches crashes and resource
abuse; it cannot catch a structurally valid wrong decode.

---

## 7. Visualization comes after the analysis chain — decided

**This is a settled maintainer decision. Do not reopen it and do not route
around it.**

An earlier draft of this prompt suggested pulling a monitoring surface forward
to just after normalization, on the argument that waveform and health display
needs no science. The maintainer rejected that ordering. The product must
develop **automated seismic analysis and interpretation — including intensity
and magnitude estimation — before any user interface is built.**

Concretely: items 3 through 7 of §6 — detection and picking, association,
location, magnitude, and ground motion and intensity — must all exist, be
tested, and be scored against their registered metrics before work starts on
item 10.

What this rules out:

- No waveform viewer, station map, health dashboard, or "just a small debug UI"
  ahead of the analysis chain.
- No visualization built as a side effect of something else. If you find
  yourself adding a rendering dependency before item 10, stop.
- No treating a plotting script as a deliverable. Offline diagnostic plots
  produced during scientific evaluation are research artifacts under
  `internal/`, not product surface, and they do not migrate into the client.

What this does **not** rule out: structured, machine-readable observability.
Health, data age, queue depth, per-stream continuity, and gap and sequence state
should be emitted as versioned structured records throughout, exactly as
`SC-RS-01` requires. That is instrumentation, and later it is what the client
consumes. Emitting it is required; drawing it is deferred.

When item 10 does begin, the client is the full one: saved locations, policy
profiles, full-screen visual alerts, audio and spoken alerts, P/S arrival
information, observed versus predicted shaking, uncertainty and solution
disagreement, finite rupture display, station and data-age health, replay and
scenario mode, waveform inspection, accessibility, background operation, and
protection against presenting stale or expired alerts as current.

---

## 8. Evidence, sized to the claim

Use the existing evidence-class hierarchy. Component tests and synthetic
fixtures cannot satisfy scientific or public-candidate gates — that rule stands.

What changes is volume. For routine engineering, the test is the evidence. Write
a report when a result changes a gate verdict, a recorded risk, an external
boundary, or a provider-rights position. Preserve negative results; a provider
failure is evidence and is never a reason to stop.

For scientific components: define the baseline, register metrics before
inspecting the final holdout, measure observation wait separately from compute,
keep continuous negative exposure, retain false positives and misses and
catastrophic errors, report calibration, test domain shift and network edges and
concurrent events, and never weaken a threshold after outcomes are known.

---

## 9. Gates

Run before each commit:

```text
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo nextest run --workspace --all-features
```

Run before closing a milestone:

```text
cargo xtask ci
cargo xtask completion-status --json
```

Baseline at the time of writing: 319/319 nextest cases pass on the uncommitted
replay tree; the completion contract reports 18 implemented, 13 partial, 65 not
implemented, `software_complete = false`. A drop below that test count without an
explicit reason is a regression.

Do not claim hosted CI success unless you observed the GitHub checks.

---

## 10. Continue, and when to stop

A milestone is a reviewable commit unit, not a session boundary. After
committing one, start the next immediately. Routine uncertainty, a failed
experiment, a hard algorithm, a passing gate, a clean worktree, or a provider
failure is not a stopping condition.

Stop only when one of these is true, and open the report with exactly that line:

```text
Software-complete — operational qualification pending
Externally blocked — not complete
Checkpoint — continuation required
```

`Software-complete` requires `completion-status` to exit zero **and** every
required capability to be reachable from a product binary. The seam finding in
§1 is precisely the failure this second condition exists to catch: a green
contract over unreachable code is not completion.

Before stopping, finish all independent work, leave the tree building and
tested, state the exact next action, and distinguish what is implemented from
what is merely recorded.
