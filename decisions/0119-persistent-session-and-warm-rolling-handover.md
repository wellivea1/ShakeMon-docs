# ADR-0119 — Persistent SeedLink session and warm in-process rolling handover

- Status: accepted for explicit experimental rolling development and installed use
- Date: 2026-12-08
- Decision owners: Rust acquisition/runtime boundary; planning/05, planning/08
- Related: ADR-0115 (default public live sources), ADR-0116 (installed public live ingress / rolling finite runs), ADR-0117 (live site policy follows saved site), ADR-0118 (delay-search response equalization)
- Supersedes: none. Standalone single-run cold recovery, cold crash restart, and finite capture run policy caps (300 s / 4,096 records / 3 reconnects) remain unchanged.

## Context

Under ADR-0116, installed live monitoring runs back-to-back finite regional runs (each capped at 4,096 records or 300 s). On the 44-station Southern California CI roster (~22 packets/s across 132 channels), each run reaches 4,096 records every ~3 minutes.

Prior to this decision, every rolling boundary tore down the entire SeedLink TLS session, discarded all in-process station filter/motion/waveform/ratio state, marked the predecessor's station views `finished = true` / `Lost`, and started the successor completely cold. In live Southern California trials on 2026-12-05, this produced an ~84-second monitoring blackout every ~3 minutes (~37 s TCP/TLS disconnect + EarthScope reconnect backoff/re-subscription, ~10 s startup/predecessor load, ~36 s cold IIR/response/motion warmup, plus a 201 s Ratio waveform warmup reset). In addition, stop-file shutdown of 44 stations on Windows NTFS exceeded the single-stage 5 s outer drain timeout (`DEVELOPMENT_CAPTURE_DRAIN_TIMEOUT`) in `serve.rs`, aborting cleanly stopping runs with `"rolling regional capture shutdown outcome unknown"`.

## Options

1. **Raise or remove the finite capture run caps (4,096 records / 300 s).** Rejected: finite run bounds, immutable per-run capture directories, and bounded disk ring retention are explicit ADR-0116 safety invariants.
2. **Keep cold disconnects and only cache response designs.** Insufficient: ADR-0118 + response-design caching removed ~2 s of preparation, leaving ~80 s of reconnect refusal and cold signal warmup every ~3 minutes and continuing to churn provider TLS connections (~20 reconnects/hour).
3. **In-process persistent SeedLink carryover and warm rolling handover within unchanged finite runs.** Carry the already-negotiated, cancel-safe `SeedLinkSession` and warmed per-station scientific + display state directly across adjacent clean rolling runs in the same supervisor process, while preserving separate per-run capture directories, disk witness verification, and cold fallback on crash, restart, or configuration change.

## Decision

Option 3, scoped strictly to adjacent clean runs of one in-process rolling supervisor (`RollingCarryover::enabled()`):

1. **Persistent SeedLink session carryover (`eew_core::SeedLinkCarryover`):**
   - `run_development_regional_seedlink_capture_buffered_with_carryover` accepts an optional `&mut Option<SeedLinkCarryover>`.
   - When a run ends cleanly at `RegisteredRecordLimit`, `DurationLimit`, `FrameLimit`, or `IngressLimit` with `excluded_frames == 0` and no shutdown requested, it stores the live cancel-safe `SeedLinkSession<BoxedSeedLinkIo>`, `session_id`, `ResumeState`, `SequenceTracker`, and `latest_payload` in the carryover slot and marks `handed_off_transport_session = true` in the capture summary.
   - The successor reuses the carried session only when `SeedLinkSessionConfig` matches identically (endpoint, protocol, subscriptions, user-agent, frame limits) and marks `reused_transport_session = true`. On shutdown, transport error, run-safety stop, or config change, carryover is dropped immediately and the socket closes cleanly.
2. **Warm in-process station runtime handover (`RegionalStationRuntime::rebind_for_warm_successor`):**
   - Run N still runs `worker.advance(true)`, closes every active motion head (`journal_admitted_motion_heads == 0`), seals its journals, writes `result.json`, and retains `closed_progress_witnesses` on disk.
   - Run N+1 still executes `predecessor::load` to verify all cryptographic disk pins and closed-progress frontiers.
   - When a station's exact configuration fingerprint (selected connection, triplet sources, metadata snapshot digests, working/motion/magnitude/diagnostic/displacement flags) AND its in-process `closed_progress()` match the verified predecessor frontier on disk, Run N+1 rebinds the warmed `DevelopmentStationProcessor` and `motion::Publisher` with a fresh run `motion_authority`, `started_at`, and zeroed per-run summary counters while retaining warmed response-correction, causal passband, displacement, station-motion, Wood–Anderson, and detector states.
   - Warm handover is recorded explicitly in the successor journal (`"signal_history_restored": true, "warm_handover_policy": "contiguous_in_process_v1"`) and in `result.json` (`verified_station_motion.motion_state_restored = true`, `warm_handover_stations`). Any mismatch, failure, or process restart falls back cleanly to cold start (`signal_history_restored: false`).
3. **Continuous display carryover and flicker-free view replacement:**
   - `RollingCarryover` preserves each station's `LiveWaveformHistory`, `LiveDisplayRatioTracker`, and (when the persistent SeedLink `session_id` matches) latest active `Channel` receipts across clean rollovers.
   - Predecessor `station_view::Publisher` handles remain open without marking `finished = true` or `LinkState::Lost` during clean handover until the successor replaces them in `BackendService`, eliminating transient `"Stopped"` / `"Disconnected"` flashes on the console.
4. **Bounded multi-station shutdown drain:**
   - Served regional runs in `apps/eewd/src/serve.rs` use `REGIONAL_SERVED_DRAIN_TIMEOUT` (30 s) for the outer supervisor join, and rosters larger than 8 stations allow 15 s for station-worker drain, closed-progress witness verification, and primary journal finalization while keeping 5 s (`DEVELOPMENT_CAPTURE_DRAIN_TIMEOUT`) for small fixtures and individual capture pipeline shutdowns.

## Scientific and operational limits

- Warm in-process handover is an engineering continuity improvement inside a single running process. It does not claim crash-tail recovery, power-loss persistence of filter memory, continuous-runtime qualification, or prospective latency qualification.
- Every rolling run still preserves separate immutable raw capture directories, per-run journals, and verified predecessor pins.
- Automatic public warning delivery and automated protective action remain disabled.

## Evidence

- Component/integration tests:
  - `eew-core::regional_seedlink_capture::seedlink_carryover_reuses_single_connection_across_two_finite_runs`: verified two consecutive finite runs (`RegisteredRecordLimit` = 13 each) capture 26 ordered records over a single loopback TCP connection (`accepts == 1`, identical `session_id`, `reused_transport_session == true`, `handed_off_transport_session == true`).
  - Existing `eewd` rolling, standby, checkpoint, and predecessor recovery suites verify unchanged cold fallback behavior on single runs, failures, and restarts.
- Live Southern California EarthScope rolling verification (2026-12-09 UTC, commit `a36a5dd6`, static-CRT release `eewd.exe` + `eew-console.exe`, 44 CI stations / 132 channels, `rtserve.earthscope.org:18500`, host clock unqualified; live development observation, not prospective latency qualification):
  - **NTP clock offset:** `time.google.com:123` (stratum 1, offset `+679 ms`, RTT `25 ms`, uncertainty `±12 ms`), surfaced in the Stations view; zero direct-motion availability refusals (`refused_batches == 0` across all `3,209` Run 0 and `841` Run 1 batches).
  - **Response recovery:** `132/132` channels `ready` across all 44 stations (vs. 17/44 stations before ADR-0118).
  - **Persistent SeedLink session carryover:** Run 0 hit `registered_record_limit` (`4,096/4,096` read-back verified records, `transport_failures == 0`, `handed_off_transport_session == true`, final sequence `121563578832` on `CI.MUR`) and handed the live TLS session (`seedlink-46208-1796781727719444482-1`) directly to Run 1 (`reused_transport_session == true`, first sequence `121563578833` on `CI.MUR`, `0` dropped packets, `0` reconnects, `1,089/1,089` read-back verified records before stop).
  - **Warm rolling handover & measured gap:** `warm_handover_stations == 44`, `verified_station_motion.motion_state_restored == true`. Capture handover gap (Run 0 record #4096 → Run 1 record #1) was **8.625 s**, and regional direct-motion PGA/PGV grid gap (Run 0 final grid → Run 1 first PGA/PGV grid) was **8.658 s** (vs. ~84 s cold baseline before this decision). Los Angeles site policy scoring resumed 27.97 s after Run 0's final scored cut lease expired once nearby Steim-2 triplets completed.
  - **Clean multi-station shutdown drain:** Writing `--installed-stop-file` drained Run 1 cleanly in **1.78 s** with exit code `0` and zero `"rolling regional capture shutdown outcome unknown"` errors.
  - **Related live-discovered transport hardening (commits `3d878ff4`, `a36a5dd6`):** Live verification revealed that `rtserve.earthscope.org:18500` resolved to two NLB IPs where one node stalled 5 s and dropped EOF on `HELLO` while the second answered in 0.38 s, and that 44-station sequential SeedLink v4 negotiation (~224 RTTs) exceeded `10 s` at ~50 ms RTT. Multi-address failover on transient connect/negotiation errors (fail-closed on TLS auth errors) and `negotiation_timeout_ms = 45000` resolved both cleanly.
