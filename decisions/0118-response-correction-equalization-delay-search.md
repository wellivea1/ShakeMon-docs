# ADR-0118 — Response correction searches a registered equalization delay

- Status: accepted for explicit experimental development and installed use
- Date: 2026-12-04
- Decision owners: Rust waveform/response boundary; planning/10
- Related: ADR-0038 (bounded equalizer, seven-sample delay), ADR-0091 (compensated design /5), ADR-0115 and ADR-0116 (installed public live ingress)
- Supersedes: none. Generations /1 through /6 and equalizer /1 through /4 are unchanged.

## Context

The installed Southern California setup corrects each HN triplet with compensated-anchor /5 (ADR-0091). Live on 2026-12-04, /5 refused 27 of the 44 default stations with `no_registered_candidate`, so they published no direct motion.

ADR-0038 fixed the fitted equalization delay at seven samples. The refused channels have newer datalogger FIR stages with more causal delay. A causal residual FIR cannot advance the response, so no registered tap/ridge candidate met the mean-delay and delay-spread limits around seven samples. Diagnosis on the provider StationXML (private corpus, not committed):

- With the fit, grids and every limit unchanged, the smallest passing delay was 7 samples for 51 channels, 8 for 69, 10 for 9. MPM (3 channels) still failed at 12 samples: its linear-phase FIR has a 0.39 s delay.
- Passing was monotonic in delay for every recovered channel, and the three components of each station chose the same delay.

## Options

1. **Relax the delay or accuracy limits.** Rejected: ADR-0038 limits are frozen and may not move after seeing results.
2. **Raise the fixed delay for everyone.** A new generation at, say, ten samples. It would change the 51 channels that already pass, adding 30 ms of avoidable latency, and still need per-network tuning.
3. **Search a registered delay ladder, smallest first.** Try each delay from 7 samples up to a ceiling with the unchanged fit and limits. The first passing delay is recorded in the design and propagated. Channels that pass at seven keep their /5 design.
4. **Model the FIR's declared delay separately.** Subtract the declared stage delay before fitting. This makes the fit depend on provider delay declarations, which ADR-0035 does not treat as authoritative, and adds a new timing basis.

## Decision

Option 3, as a new explicit generation.

- `ResponseCorrectionProfile::CompensatedDelaySearchV7`, correction identity `eew-core/causal-sensitivity-anchored-pz-correction/7`, channel and window summaries `/8`, and equalizer `eew-core/bounded-rational-fir-full-response-correction/5`.
- Admission, root families, rational base, compensated normal system, target, tap counts, ridge exponents, sweep evaluator and all transfer, gain, L1, resolution and transient limits are those of /5.
- The registered delay ladder is every whole sample from 7 to 50. For each delay in order, build the normal system for that target delay and try the /5 candidate order. The first passing candidate wins. No candidate up to 50 samples means `no_registered_candidate`, as before. The ceiling bounds the added latency at half a second for 100 Hz channels.
- The design records `target_delay_samples`, `equalization_delay_seconds` and `known_residual_delay_seconds` for the selected delay. The phase semantics name a declared seven-to-fifty-sample delay. The detector input keeps its existing rule: a frame carries a residual delay only when all three channels agree.
- Station motion and Wood–Anderson observers gain explicit /7 constructors; working station motion accepts /7. `RecordedTripletResponse` gains `compensated_delay_search_v7`.
- Installed Southern California setups select /7 for every triplet. An existing installed cache is upgraded additively to a new content-addressed run descriptor on its next start, as for the 8 s triplet wait.

### Revision before publication: ceiling 10 to 50 samples

The first version of this decision stopped the ladder at 10 samples and left MPM refused. Before /7 was pushed or released, a diagnostic run with the ladder open to 64 samples showed that MPM's three channels pass every unchanged limit at 39 samples. Its datalogger declares a 0.39063 s correction for that FIR, so the residual is −0.63 ms. The 129 channels already recovered selected the same delays. The ceiling was then set to 50 samples as a latency bound, after seeing MPM's result; no accuracy, gain, L1, resolution or transient limit moved. The ladder ceiling remains part of the generation, so any change after publication needs a new generation. Evidence below that predates this revision says so.

## Evidence

Evidence class: component tests and a historical natural-metadata design check, plus a live development run. No detector, magnitude or alerting claim follows.

- Authored tests: a four-zero/six-pole fixture whose FIR is delayed three samples is refused by /5 and recovered at 8 samples by /7; a zero/four family delayed four samples recovers at 10; the four-zero/six-pole fixture delayed 32 samples, standing in for a linear-phase filter, recovers at 37; a 46-sample delay, which needs 51, is refused past the ceiling. Every unshifted family and the two-zero/five-pole fixture give byte-identical /5 sections, taps and residual delay under /7. A full detector-input composition of the shifted fixture reaches valid canonical frames with a 60 ms residual delay, PGV, PGA and Wood–Anderson samples; the /5 observers refuse those frames.
- Natural metadata (installed provider StationXML, 132 HN channels at 100 Hz, 0.5–20 Hz). The last row was refused at the 10-sample ceiling and recovered at 50:

  | Result | Channels | Stations |
  | --- | --- | --- |
  | Unchanged /5 design at 7 samples | 51 | 17 |
  | Recovered at 8 samples | 69 | 23 |
  | Recovered at 10 samples | 9 | 3 |
  | Recovered at 39 samples (MPM, 17 taps) | 3 | 1 |

  All components within each station selected the same delay.
- Independent reference: the complete StationXML response recomputed with ObsPy 1.5.0 parsing and direct coefficient evaluation, the HP4/LP4 target from SciPy 1.18.0 `butter`, and each design's SOS and FIR. All 129 designs pass the frozen limits. The worst values were 0.050% maximum magnitude error, 0.0064% RMS, 0.86 µs mean-delay error and 0.152 ms delay spread. The reference agrees with the Rust evaluator to within 1e-14 in the magnitude errors and 3e-13 s in the delay quantities. Repeated on a later metadata snapshot with the 50-sample ceiling, all 132 designs pass; MPM's worst values were 0.20% maximum magnitude error, 0.069% RMS, 5.7 µs mean-delay error and 0.176 ms delay spread, agreeing with Rust to within 1.5e-12.
- Metadata-only design time for all 132 channels rose from 88 s to 151 s on one release thread. A follow-up change builds each channel's response, target and tap-phasor grids once and shares them across the delay, tap and ridge candidates. With the arithmetic order unchanged, all 264 designs (/5 and /7) stayed bit-identical, and the time fell to 22 s for /7 and 15 s for /5. Rolling runs reuse designs while the station set is unchanged, so the cost recurs only when the setup or station set changes.

- Live development run, 2026-12-04 16:00–16:12 UTC, from a fresh installed preparation of the EarthScope metadata. The host clock was unsynchronized and 8 s behind the station data, so no latency or timing result is claimed.
  - Response preparation was ready for 129 of 132 channels, with MPM's three refused, matching the metadata check. The first run, before the shared-grid change, designed everything in 105 s; the second reused all 132 designs in about 1 ms.
  - 42 stations passed response correction into station motion, against 16 under /5 earlier the same day. Recovered stations, among them CIA, DAN, DGR, GSC, MUR, PLM, RPV, SHO and SWS, published PGA.
  - Every station's motion then stopped on the existing host-clock availability check, as it did under /5. Sustained live motion needs a synchronized host clock and is not shown here.
- Repeat live development run with the shared-grid change, 2026-12-04 17:30–17:41 UTC, from another fresh installed preparation. The Windows Time service was not running. A check against an HTTPS `Date` header just after the run put the host clock about 2 s behind (one-second header resolution). No latency or timing result is claimed.
  - The first run designed all channels in 15.9 s, against 105.4 s before the change, with the same 40 designs reused from preparation. The second reused all 132 in 0.7 ms. Readiness again matched the metadata check: 129 ready, MPM's 3 refused.
  - With the smaller clock offset, no station motion stopped. In each of two complete rolling runs (213 s and 223 s) and a third stopped after 88 s, all 44 stations produced motion windows and 42 published PGA. The two without PGA were MPM (refused response) and TUQ, whose records all carry the questionable-time-tag quality flag, so its amplitude was excluded by design.
  - This is consistent with the availability check: motion continues while the host clock lags the station data by less than their arrival delay. An 8 s lag still stops it, and nothing here corrects the host clock.
- Live development run with the 50-sample ceiling, 2026-12-04 18:07–18:19 UTC, from another fresh installed preparation. Same clock limits; no latency or timing result is claimed.
  - All 132 channels were ready. The first run designed them in 19.4 s, with MPM's longer search included; the second reused all 132 in 0.7 ms.
  - In two complete rolling runs (228 s and 197 s), 43 of 44 stations published PGA; TUQ again carried the questionable-time-tag flag. MPM published PGA in 88 of 182 and 67 of 183 windows. Most of its other windows had no valid samples after an upstream input-unavailable reset (117 of 184 in the second run, against 36 of 180 at ADO). That input behaviour was not investigated here.
- Follow-up from the same journals, 2026-12-04. The MPM shortfall came from station assembly, not response correction. Every record delivery is journalled with its processing time; the figures below use that monotonic clock, and no UTC latency is claimed. A release model built from those deliveries reproduced 99.8% (18:07) and 99.5% (17:30) of observed release times within 0.5 s.
  - MPM's records span 6.9 s, so its components often finish seconds apart. A window closed with a component missing triggers the station barrier, and PGA then waits 30 s for the correction to settle again. In the 18:07 runs the missing components were either before that component's first record at stream start (538) or processed after the 8 s deadline (225; median 1.0 s late, at most 5.3 s). No record was lost inside a stream.
  - The exact-phase release also held 8–9% of windows to their deadline although all three components covered them. 11% of record joins differed within the 2 µs timing allowance, up to half at VES.
  - Modeled for the 18:07 runs, the existing precision-aligned release with a 15 s ceiling gives 16,591 PGA windows instead of 11,506 (MPM 381 instead of 202) and a 90th-percentile release of 7.9 s instead of 8.0 s after first observation. The 99th percentile rises from 8 to 15 s, mostly windows queued behind start-up windows. The 17:30 runs gain 12,616 → 13,730. Raising the ceiling alone would have put the 90th percentile at 13.3 s.
  - Installed setups use that release and ceiling from `d408bcd5` on `claude/triplet-wait-15s`.
- Live checks of that change, 2026-12-04, installed preparation, same clock limits.
  - 20:40 UTC, 15 s for every window: the first rolling run failed after 50 s. Every station's start-up windows were held to 15 s and released together, about 700 station-motion products (75 KB each) in three seconds. That overfilled the 16 MiB direct-motion input budget, and the run stopped as an authority failure. The 8 s baseline's start-up burst peaked at 11 MiB in one second. The model predicted this burst (304 and 696 windows in the peak one and three seconds).
  - Fix (`65fd351d`, same branch): a window opened before all three components have been admitted waits at most 8 s; later windows keep the 15 s bound. Modeled for the 18:07 runs: 16,321 PGA windows (MPM 377), with the same start-up burst as the 8 s rule.
  - 20:51–21:03 UTC with the fix: three rolling runs completed with no refused direct-motion input. Start-up bursts were 10.3–12.3 MiB in the peak second. Release after first observation: p50 3.9 s, p90 7.3 s, p99 10.1 s (modeled 3.9, 7.3, 10.0). 74% of station windows published PGA (14,279 of 19,363), against 52% (10,982 of 20,931) in the 18:07 runs. MPM published PGA in 144 of 178, 141 of 177 and 66 of 100 windows, against 88 of 175, 67 of 179 and 43 of 128. Windows held to the deadline despite full coverage fell from 1,855 to 542. The runs are at different times, so this is not a paired comparison.
  - One window was serviced 6.6 s after its deadline, at MWC after its feed stopped mid-run. That deadline service was not investigated here.

## Consequences

- Recovered stations publish direct motion 10–30 ms later than a seven-sample design would; MPM's is 320 ms later. Every product carries the declared residual delay.
- A channel the ladder cannot correct costs about 3 s of design time on one release thread before it is refused.
- The ladder ceiling is part of the generation. Raising it after publication needs a new generation and new evidence.
- Not evidence for: corrected-waveform accuracy against independent natural records beyond the transfer function, detector or magnitude performance, or operational qualification.
