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

**The product is not wired together.** `eew-ingest` holds every seismic
capability in the project — 7,457 lines of SeedLink framing, miniSEED
admission, StationXML epochs, and transport. Its only workspace consumer is
`xtask`, for a fuzz target. `eewd` and `eewctl` do not reference it. The daemon
still runs a synthetic fixture pipeline. Phase C built two good halves and never
joined them.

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

## 5. Milestone 1 — close the ingest-to-capture seam

This is the next thing you build. Nothing else starts first.

Make a configured SeedLink session persist its received frames through the
existing immutable capture path, reachable from both binaries.

Required behavior:

- `eewctl` gains a command that connects to a configured provider, subscribes to
  a configured selector, and captures received frames.
- `eewd` can run the same path continuously under its existing bounded queue and
  shutdown semantics.
- Every captured record carries provider, endpoint, session, and sequence
  provenance end to end. No identity is reconstructed downstream.
- Exact received bytes are captured before any decode is trusted.
- Gaps, overlaps, and sequence resets produce explicit typed dispositions, not
  silence and not a stall.
- Per-stream data age is observable.
- Reconnect and resume use the existing `ResumeState` without duplicating or
  silently dropping records across the boundary.
- Backpressure is explicit. A full queue rejects visibly.
- Live raw retention stays disabled until permitted retention is configured.

Both halves already exist and expose the types the seam needs. This is wiring,
provenance threading, and failure behavior — not new subsystem design. If it
starts looking like a new subsystem, stop and re-read the existing types.

Definition of done: a real frame from a configured provider lands in an
immutable capture object with complete provenance, verified by read-back, with
failure-mode tests for disconnect, malformed frame, sequence reset, and queue
saturation. `SC-CR-01` and `SC-AD-01` change state on evidence, not assertion.

---

## 6. Order after that

Each item continues immediately from the last. Skip nothing, reorder only on a
recorded decision.

1. **Replay** — deterministic replay from exact captures. Original-time,
   accelerated, and step modes; virtual clock; delay, loss, duplication,
   reorder, corruption, clock-error, and outage injection; live receipt time
   kept distinct from replay time.
2. **Normalization and station health** — three-component grouping, response and
   sensitivity, explicit physical units, causal filters, orientation, clipping
   and saturation detection, stuck-channel and timing checks, station health
   states. Unknown units or calibration must never become a physical
   measurement.
3. **Monitoring surface** — see §7. This is where the maintainer's stated goal
   of a visualization system can first be served.
4. **Detection and picking** — transparent classical causal baseline first, then
   at most one justified learned challenger. Measure arrival-to-pick delay, pick
   error, precision/recall, false picks per station-hour, calibration, and
   low-SNR behavior.
5. **Association and event identity** — incremental multi-hypothesis
   associator; birth, update, split, merge, supersession, cancel, retire,
   expire; one canonical event-identity authority.
6. **Location and uncertainty** — fast regional point-source location, regional
   travel-time models, station corrections, robust outlier handling, calibrated
   uncertainty, out-of-region fallback.
7. **Magnitude and large events** — time-dependent magnitude distributions,
   explicit saturation and clipping states, lower bounds for growing events.
8. **Ground motion** — source-based and direct-observed products on separate
   inspectable tracks with separate provenance.
9. **Alert policy and lifecycle** — issue, update, escalate, expand, downgrade,
   cancel, expire, with exact input and policy-version provenance.
10. **Distribution and client** — versioned language-neutral protocol, signed
    revisioned messages, background alert engine independent of any UI.
11. **Reliability and packaging** — observability, chaos and failover tests,
    SBOM and notices, three-platform packaging, private releases.

Before consuming decoded samples in any scientific stage, build the differential
corpus against official libmseed. `seedlink-rs-protocol` 0.4.0, `miniseed-rs`
0.2.1, and `stationxml-rs` 0.2.4 are pre-1.0 and carry the entire
format-correctness story. Current containment catches crashes and resource
abuse; it cannot catch a structurally valid wrong decode.

---

## 7. The visualization question — decide it, do not drift

The maintainer's stated goal is a "robust seismic monitoring program **and
visualization system**." The inherited roadmap defers all UI to Phase L, twelfth
of thirteen. That ordering is probably wrong for this goal.

A monitoring and visualization surface — live waveform display, station and
channel health, data age, gap and sequence state, capture throughput — depends
only on ingestion and normalization. It needs **no** detector, associator,
locator, magnitude estimator, or alert policy. It can therefore land at position
3 above, immediately after normalization, and it would make every later stage
easier to debug and demonstrate.

An *alerting* UI is different: it depends on the full science chain and stays at
position 10.

Raise this with the maintainer once, take the decision, record it in one ADR,
and follow it. Do not defer it silently and do not build a UI as a side effect
of something else.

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

Baseline at the time of writing: 300/300 nextest cases pass; the completion
contract reports 16 implemented, 15 partial, 65 not implemented,
`software_complete = false`. A drop below that test count without an explicit
reason is a regression.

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
