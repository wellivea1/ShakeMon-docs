# ADR-0116 — How an installed copy keeps public live ingress running

- Status: accepted (option 1, rolling local successors)
- Date: 2026-12-02 (proposed and accepted by the project maintainer the same day)
- Decision owners: project maintainer
- Related: ADR-0115 (required work, step 1), [regional ingress](../../guide/reference/development-regional-ingress.md), [bounded live development](../../guide/live-development.md)
- Supersedes: none

## Context

ADR-0115 requires an installed copy to stay connected to its region's public SeedLink feed. The existing regional ingress already reconnects and resumes inside a run: a deterministic `ReconnectPolicy` (at most 1,000 attempts, back-off up to one hour) with per-stream resume, and every gap, duplicate and reconnect recorded. What makes it finite is the run itself:

- Every capture run has registered bounds: at most 7 days, 1,000,000 records, byte and file limits, and the reconnect budget (`eew-core` config limits).
- A run writes a new raw capture and journal directory. Successor runs need a separately pinned, signed capture grant supervised by one station host (`development_regional/capture_grants.rs`). An installed copy has no signing key.
- Raw capture is retained in full. At 100 samples/s in Steim-2, roughly 360 channels for Southern California is several GB a day (estimate, not measured), which no consumer install should keep without bound.
- The descriptors are private development files with explicit station assignments and pinned local StationXML.

So continuous operation for an install needs three choices: who authorizes the next run, how much raw capture is retained, and who restarts after a run ends or the process stops.

## Options

1. **Rolling local successors in the daemon.** A new installed-live mode that, when a run reaches its bound, finalizes it and starts a successor from the predecessor's last sequence numbers with the same pinned profiles. The successor is authorized by a local continuation record that the daemon writes and verifies against the finalized predecessor, valid only for providers whose profile declares public, unrestricted access. Raw capture and journals are kept as a bounded ring (for example the last 24 hours or N GB, whichever is smaller), deleting whole finalized runs oldest first and recording each deletion. Gaps at run boundaries are recorded like any reconnect gap.
2. **Launcher-supervised finite runs.** Keep the daemon unchanged. The launcher starts a 7-day run, starts a new one when it ends or crashes, and prunes old run directories. Smallest code change, but each restart opens a fresh session without resume (a gap at every boundary), working state starts cold, and loss accounting across runs lives outside the daemon.
3. **Process-only public mode.** Consume the public feed without retaining raw capture, keeping only derived products and loss counters. Least disk, but it discards the original payloads the project relies on for replay and audit, and diverges from the capture-first design.

## Recommendation

Option 1, with option 2 as a temporary test-build stopgap if a tester build is needed before option 1 lands. Option 1 keeps resume, loss accounting and working-state continuity inside the daemon, and bounds disk explicitly. Keep signed grants mandatory for restricted or private providers; the local continuation applies only to profiles that declare public, unrestricted access. The retention bound and its deletions must be visible in health and Details, never silent.

## Decision

Accepted: option 1. The maintainer chose rolling local successors in the daemon. The two open questions below stay open; the first implementation uses a conservative default retention bound that the descriptor can lower.

## Consequences

- A new mode flag and descriptor field for public profiles. Released journal, checkpoint and capture readers stay unchanged; a new continuation record needs its own versioned reader.
- Tests: an authored SeedLink peer that drops and reconnects inside a run; a run that reaches its bound and continues in a successor with resume and a recorded boundary; retention deletion at the bound; a refusal when a non-public profile asks for a local continuation.
- The 64-station limit, automatic StationXML retrieval and the launcher change remain the later ADR-0115 steps.

## Open questions for the maintainer

- The retention bound: hours or gigabytes, and whether testers can raise it.
- Whether EarthScope's and Résif's terms permit unattended continuous use by many installs before a project relay exists (ADR-0115 already flags the relay).
