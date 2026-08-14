# Project Status

Last updated: 2026-08-14

Terminal status: **Checkpoint — continuation required**

## Current iteration and bounded milestone

- Iteration: 3 — causal calibration, components, and station health; bounded
  causal digital waveform health, passband filtering, response-stage
  retention, narrow causal response correction, stable causal integer
  resampling, metadata-derived canonical orientation, and causal canonical-
  component correlation are complete; station/provider aggregation and
  common-mode dependency observation are active.
- Completed bounded milestone: a separately typed, causal rolling observation
  of centered zero-lag `Z-N`, `Z-E`, and `N-E` correlations over available
  canonical vectors, including 32-vector minimum and 256-vector default
  trailing state, scale-normalized compensated arithmetic, numerical-
  degeneracy and roundoff guards, zero lookahead, exact basis/grid/time/
  validity/segment/value lineage, visible warmup/reset/unavailability, no
  upstream fallback, atomic group/input bounds and rollback, fixed-size value-
  free version-7 `eewctl waveform assemble` output, and explicit observation-
  only/no-automatic-weight semantics at exact public-code commit
  `28acf652f32e2b0b168904df485197f7568185c9`, pushed to `origin/main`.
- Previous bounded milestone: a separately typed, metadata-derived canonical
  `Z(up), N, E` representation over complete supported causal-resampled
  component vectors, including FDSN direction-cosine semantics, deterministic
  source-sorted input rows, a bounded closed-form 3-by-3 solve, exact
  determinant/conditioning/handedness and unavailable uncertainty, zero
  lookahead, intersected validity, visible reset/unavailability, no label
  inference or unrotated fallback, atomic bounds and rollback, exact metadata/
  response/correction/resampling/grid/value lineage, value-free version-6
  `eewctl waveform assemble` output, and analytical identity/horizontal/
  oblique comparison at exact public-code commit
  `bbcd6783a4b8378bf5324fde9d084a2e227cecc9`, pushed to `origin/main`.
- Previous bounded milestone: separately typed stable causal identity and
  exact-integer downsampling over supported corrected physical values,
  including exact integer-Hz/whole-nanosecond rate admission, Unix-epoch UTC
  grid anchoring, a bounded unity-DC Hamming FIR, zero lookahead, explicit
  16-target-sample group delay, full-history validity, visible reset/
  unavailability, atomic bounds and rollback, exact response/rate/grid/value
  lineage, version-5 `eewctl waveform assemble` output, and pinned SciPy
  1.18.0 / NumPy 2.5.2 FIR/output/frequency-response evidence at exact public-
  code commit `02058bac2c52173b7f1946801bd906fe0613b33c`, pushed to
  `origin/main`.
- Previous bounded milestone: a separately typed, sensitivity-anchored,
  passband-limited causal correction for one exact analog two-origin-zero/two-
  stable-pole response subset, including explicit unsupported response
  families, zero lookahead, visible warmup/reset/unavailability, atomic
  resource bounds and rollback, exact value/metadata/coefficient lineage,
  version-4 `eewctl waveform assemble` output, and pinned SciPy 1.18.0 /
  NumPy 2.5.2 coefficient/output/state/frequency-response evidence at exact
  public-code commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c`, pushed
  to `origin/main`.
- Standing-lane CI repair: exact public commit
  `e0a78560f09b0312f6e9d7c69e13973a2af5e7f7` removes ordinary-test
  dependence on private `internal/` files without weakening live registration
  checks, makes the libmseed oracle source hash checkout-line-ending
  independent, and passes the complete 382-case gate in a public-only Windows
  checkout.
- Previous bounded milestone: bounded project-owned StationXML response
  retention with exact snapshot/parser/decoded-response/stage/full-model
  lineage, numeric stage order, normalized sensitivity/units, gains,
  poles/zeros, coefficients, FIR, decimation, explicit missing/sensitivity-
  only/unsupported states, fixed-size value-free version-2 normalization/CLI
  summaries, and atomic inherited admission limits at exact public-code commit
  `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b`, pushed to `origin/main`.
- Earlier bounded milestone: explicit caller-owned high/low passband and
  warmup, zero-lookahead two-section Butterworth state, visible continuity
  resets and unsupported states, exact coefficient/epoch/response provenance,
  atomic resource bounds, value-free version-3 `eewctl waveform assemble`
  output, and pinned SciPy 1.18.0 differential evidence at exact public-code
  commit `e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98`, pushed to
  `origin/main`.
- Earlier bounded milestone: exact miniSEED 2 datalogger quality flags,
  encoding-rail and exact-value-run diagnostics, causal boundary-safe spike
  state, bounded prior-record digital-noise state, visible continuity resets,
  categorical detection/amplitude recommendations, and version-2
  `eewctl waveform assemble` output at exact public-code commit
  `2d260ab96b220991319dee2633cee871e62e61a1`.
- Earlier bounded milestone: exact provider/snapshot-bound component groups,
  configurable finite deadlines, per-channel continuity, StationXML geometry
  validation, duplicate/late and overload/recovery dispositions, structured
  eligibility, and the product-reachable `eewctl waveform assemble` command at
  exact public-code commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9`.
- Earlier bounded milestone: exact verified-capture-to-StationXML epoch join,
  typed digital versus supported physical waveform states, value-free
  provenance summaries, and `eewctl waveform normalize` at exact public-code
  commit `c13ac35a298db305156ef63579d607c003417255`.
- Earlier bounded milestone: the versioned 22-case project-authored miniSEED
  2/3 corpus against official EarthScope libmseed 3.5.4 at exact public-code
  commit `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe`.
- Earlier bounded milestone: deterministic immutable-capture replay, canonical
  input-ledger version 1, registered replay faults, and capture-regenerating
  verification at exact public-code commit
  `b18db73d0391b492fa0ef9048537a0a721ee7ec8`.
- Earlier bounded milestone: configured SeedLink-to-immutable-capture seam at
  exact public-code commit
  `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8`.
- Active bounded milestone: define and implement the smallest separately typed,
  bounded station/provider health aggregation and common-mode dependency
  observation over the existing channel, component, and correlation products,
  with frozen identity, causal windows, missing/excluded exposure, disagreement,
  reset, overload, provenance, and recovery semantics. It must not diagnose a
  shared fault from correlation alone or emit a calibrated numeric weight.
- Repository: private
  `https://github.com/wellivea1/seismic-code`; local public-code `main`
  tracks `origin/main`.
- Toolchain: pinned Rust 1.97.0 on `x86_64-pc-windows-msvc`.
- Release stage: R0 experimental/offline research. No warning or automated
  protective-action capability exists.
- Owner/operator: GitHub owner `wellivea1`; no public alert operator or
  life-safety authority exists.

## Authoritative software-completion state

`cargo xtask completion-status --json` was run after the matrix update. It
validated the schema, 97 exact rows, identifiers, states, and qualification
flag. It exited 1 by design because software remains incomplete.

Observed result:

- 97 total rows; 96 required and one superseded;
- 20 implemented;
- 19 partial;
- 57 not implemented;
- zero externally blocked;
- zero invalid or stale contract entries;
- `software_complete = false`;
- `operationally_qualified = false`.

Operational qualification remains a separate prospective, independent-review,
legal, governance, and operational program. It cannot be inferred from
software completion, component evidence, or a bounded live seam proof.

## Implemented capability and claim boundary

Implemented product groundwork now includes:

- a Rust modular-monolith workspace with unsafe code forbidden;
- typed provider, logical endpoint, physical peer, session, stream source,
  sequence, UTC, monotonic, evidence-class, and content-hash values;
- version-1 immutable opaque transport envelopes and manifests with bounded
  sizes, no-clobber finalization, hashes, read-back, and preserved readers;
- a bounded asynchronous capture pipeline with explicit backpressure,
  shutdown draining, and fail-closed storage acknowledgement;
- a shared configured SeedLink production runtime used by both `eewctl` and
  `eewd`;
- disabled-provider and daemon dry-run no-connect behavior;
- SeedLink 3/4 plaintext/TLS negotiation, bounded reads, in-process
  reconnect/resume, finite reconnect schedules, and explicit gap, overlap,
  reset, and v3-wrap sequence state;
- exact frame capture and read-back before strict miniSEED 2/3 admission;
- a hash-bound 22-case project-authored miniSEED differential corpus, offline
  stable verifier, and opt-in isolated official-libmseed 3.5.4 oracle covering
  both formats, all six admitted encodings, timing/quality, and malformed
  boundaries;
- per-record post-capture data age and structured acquisition events;
- `eewctl provider capture --frames N` and independent
  `eewctl provider verify` without raw-byte display;
- `eewctl replay run` with original-time, integer-accelerated, and explicit
  step pacing over independently verified immutable captures;
- bounded registered replay fault plans for delay, reorder, duplicate, loss,
  byte corruption, UTC/monotonic clock offsets, stream outage, byte-range
  replacement, and concurrent synthetic identity;
- canonical input-ledger version 1 with raw-segment hashes but no payload
  bytes, atomic no-clobber persistence, strict standalone reading, and exact
  capture-regenerating verification;
- bounded exact StationXML 1.2 preflight and channel-epoch admission;
- a bounded project-owned admitted response model with exact raw-snapshot,
  pinned-parser, decoded-response, decoded-stage, and streamed full-model
  hashes; normalized sensitivity/units; numeric stage order; poles/zeros,
  coefficient, FIR, gain-only, and decimation fields; and explicit missing,
  sensitivity-only, complete, and unsupported states;
- exact canonical-source and complete-record-interval waveform-to-epoch
  resolution with capture, transport, parser, sample, snapshot, response,
  units, calibration, timing, retrieval, and metadata-source provenance;
- unchanged digital samples plus typed acceleration, velocity, or displacement
  scalar-sensitivity series only when the admitted unit/calibration chain is
  supported, with every unsupported state explicit and response removal
  explicitly false;
- `eewctl waveform normalize` over an independently verified immutable capture,
  with value-free deterministic summaries and fail-closed record selection;
- bounded component assembly keyed by exact waveform/metadata provider,
  endpoint, station, location, channel family, and StationXML snapshot, while
  retaining every normalized record and exact component epoch unchanged;
- configurable finite component deadlines, bounded pending/group/stream/recent-
  ID state, no-silent-loss overload/reset behavior, and counted duplicate/late
  dispositions;
- deterministic per-channel sample, metadata, rate, and session continuity;
  StationXML Z/N/E and rotated 1/2 geometry validation; and structured
  eligible/degraded/ineligible reasons;
- `eewctl waveform assemble` over a bounded independently verified capture
  directory using an explicit capture-arrival-derived virtual clock and
  value-free observations, windows, and statistics;
- bounded causal per-channel miniSEED 2 datalogger flags, integer
  encoding-rail contact/repetition, exact-value stuck runs, trailing
  prior-sample spike state, and prior-record digital standard-deviation noise
  state with sample-rate-aware thresholds and explicit unavailability;
- visible causal-history reset on gaps, overlaps, metadata/rate/session/
  encoding changes or analyzer restart; bounded state, atomic window rollback,
  value-free per-channel/station health, and separate categorical detection
  and amplitude recommendations;
- an optional explicitly configured causal passband over only typed physical
  samples: second-order high-pass then second-order low-pass Butterworth
  sections, zero lookahead, exact coefficients and sensitivity/epoch/response
  provenance, frequency-dependent phase, caller-owned warmup, visible resets
  and unavailable states, bounded atomic state, unchanged source samples, and
  value-free CLI summaries that state response removal is false;
- an optional separately typed, sensitivity-anchored causal response
  correction for one registered complete analog response subset: exactly one
  shaped Laplace-radians two-origin-zero/two-stable-pole stage, explicit gains
  and unit continuity, no decimation, Tustin-mapped numerator roots, anchored
  high-pass magnitude, the existing low-pass, zero lookahead, visible warmup/
  resets/unavailability, atomic bounded state, exact lineage, unchanged prior
  representations, and value-free summaries that claim response removal only
  for supported corrected products;
- an optional separately typed stable causal resampling product over only
  supported corrected values: bit-exact identity or exact integer downsampling
  on whole-nanosecond input/target rates, Unix-epoch UTC grid anchoring, a
  bounded odd-length unity-DC Hamming FIR, zero lookahead, explicit linear-
  phase group delay, full-history validity, visible upstream/grid/reset/
  unavailable state, atomic rollback, exact response/rate/grid/value lineage,
  unchanged prior representations, and value-free summaries;
- an optional separately typed metadata-derived canonical orientation product
  over complete supported resampled triads: exact FDSN azimuth/dip direction
  rows in deterministic source order, bounded determinant/condition/residual
  checks, explicit input handedness and unavailable measurement uncertainty,
  positive-up/true-north/east outputs, exact three-way validity intersection,
  zero lookahead and no retained transform state, explicit mismatches and
  unavailable states, atomic rollback, exact basis/value lineage, unchanged
  prior representations, and value-free summaries;
- deterministic audit-only HTTP/SeedLink/FDSN parsers and transports.

The earlier orphaned-ingestion finding is closed: `eew-ingest` is now
reachable through both product binaries via `eew-core::acquisition`. One
private EPOS-France v3 frame crossed the production CLI path, was finalized and
read back before decode trust, and was independently re-verified with the same
record, chunk, payload, and manifest hashes.

The repository still has no production metadata retrieval/refresh/storage or
live streaming normalization/assembly integration, archive-derived historical
replay adapter, broader digital/FIR/decimated or multi-shaped-stage response
correction, configured physical instrument rails, calibrated component-health
classification or numeric station weights, provider/station common-mode aggregation,
scientific decision ledger, detector, picker, associator, locator, magnitude
estimator, ground-motion product, alert policy, signed distribution protocol,
desktop client, installer, or warning capability.

The one live observation is component-only evidence. It is not a provider
latency/continuity benchmark, prospective operation, scientific result, public
corpus authorization, or operational qualification. Official native alerts
remain primary.

The differential result is class-5/6 synthetic/component evidence. It proves
only the registered decoder boundary on one exact official build; it does not
prove comprehensive miniSEED conformance, provider behavior, StationXML
joining, physical units, scientific accuracy, latency, or operations.

The typed normalization result is also class-5/6 synthetic/component evidence.
It proves exact identity/epoch admission and no-silent-unit-assumption
invariants for the registered single-record seam. It does not prove response
removal, physical accuracy, live metadata freshness, multi-channel continuity,
station health, latency, resource performance, or scientific behavior.

The component-assembly result is class-5/6 synthetic/component evidence. It
proves the registered bounded-wait, exact-grouping, continuity, geometry,
duplicate/late, explicit-overload, and value-free eligibility invariants for
one in-process offline seam. It does not prove persistent restart idempotence,
live daemon/provider continuity, complete signal health, latency/resource
performance, or scientific behavior.

The causal waveform-health result is class-5/6 synthetic/component evidence.
It proves the registered causal-state, exact-digital-diagnostic,
unavailability, bounded-overload, reset/recovery, atomic-rollback, and
value-free-summary invariants. It does not prove an undocumented physical
instrument rail, complete datalogger flag behavior, external metric
equivalence, natural-data performance, response-corrected noise, component
coherence, calibrated scientific weighting, latency/resource performance, or
operational station health.

The causal passband result is class-5/6 synthetic/component evidence. It
proves the registered coefficient/output/state/frequency-response tolerance,
zero-lookahead, explicit warmup/reset/unavailability, no-count-fallback,
bounded-overload, atomic-rollback, exact-provenance, and value-free-summary
invariants for one synthetic reference configuration and local product path.
It does not prove regional passband suitability, full response correction,
physical accuracy, representative natural-data behavior, cross-platform bit
identity, latency/resource performance, or any downstream scientific result.

The response-stage retention result is class-5/6 synthetic/component evidence.
It proves the registered bounded mapping, numeric stage order, field retention,
deterministic/content-sensitive lineage, explicit unsupported calibration, and
fixed-size value-free product-summary invariants. It does not prove complete
StationXML conformance, a raw response XML subtree hash, general response correction,
physical accuracy, representative provider metadata, latency/resource
performance, or scientific behavior.

The causal response-correction result is class-5/6 synthetic/component
evidence. It proves the registered supported/unsupported response contract,
coefficient/output/state/frequency-response tolerances, zero-lookahead,
explicit warmup/reset/unavailability, no-scalar-fallback, bounded overload,
atomic rollback, exact provenance, and value-free product invariants for one
synthetic two-pole response and local CLI path. It does not prove generic
evalresp or FFT-deconvolution equivalence, complete response support, regional
passband suitability, representative natural-record behavior, physical
accuracy, cross-platform numeric equivalence, latency/resource performance,
or any downstream scientific result.

The stable causal-resampling result is class-5/6 synthetic/component evidence.
It proves the registered identity/exact-integer rate contract, FIR coefficient/
output/frequency-response tolerances, zero lookahead, explicit group delay,
exact UTC grid/count/span, full-history validity, reset/unavailability, no-
fallback, bounded overload, atomic rollback, exact lineage, repeatability, and
value-free product invariants for one 100-to-50 Hz synthetic configuration and
local CLI path. It does not prove arbitrary rational resampling, upsampling,
clock-drift correction, delay compensation, regional passband suitability,
representative natural-record behavior, physical accuracy, cross-platform
numeric equivalence, latency/resource performance, or any downstream
scientific result.

The metadata-derived canonical-orientation result is class-5/6 synthetic/
component evidence. It proves the registered FDSN direction-row convention,
axis sign/order, bounded inverse and residual checks, identity/horizontal/
oblique analytical tolerances, exact three-way lineage and validity,
unavailability/no-fallback, stateless reset visibility, capacity rollback,
repeatability, and value-free product invariants for project-authored synthetic
triads and the local CLI path. It does not prove surveyed orientation accuracy,
measurement-uncertainty propagation, representative provider metadata
or natural records, regional/instrument calibration, physical accuracy, cross-
platform numeric equivalence, latency/resource performance, component
health calibration, or any downstream scientific result.

The causal canonical-component correlation result is class-5/6 synthetic/
component evidence. It proves the registered centered zero-lag pair order,
affine and tiny-amplitude analytical tolerances, rolling split/one-shot
agreement, zero lookahead, explicit warmup/constant-axis/reset/unavailability,
no-fallback, bounded overload, atomic rollback, exact basis/grid/segment/value
lineage, repeatability, and value-free observation-only product invariants for
project-authored signals and the local CLI path. It does not prove EarthScope
MUSTANG `cross_talk` equivalence, spectral coherence, causal fault attribution,
representative natural-record behavior, station health, calibrated thresholds
or weights, provider/station common-mode independence, cross-platform numeric
equivalence, latency/resource performance, or any downstream scientific result.

## Current gate verdicts

| Gate | Class | Verdict | Evidence or reason |
|---|---|---|---|
| Completion-contract parser | E | pass | Exact schema and 97-row contract validate with zero invalid/stale entries. |
| Completion contract | E | fail | The authoritative command reports 19 partial and 57 unimplemented required rows; its exit 1 is expected. |
| Configured SeedLink waveform input | E | pass | Exact commit `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8`; shared CLI/daemon runtime, deterministic negotiation/reconnect/sequence/failure tests, and one bounded live v3 proof. |
| Exact live capture with receipt/session provenance | E | pass | One 520-byte frame was finalized and read back before miniSEED trust, then independently re-verified byte-for-byte and hash-for-hash. |
| Raw-retention configuration | E | pass for current seam | Enabled live acquisition rejects absent explicit permission or printable basis; disabled and dry-run configurations do not connect. Campaign retention/capacity gates remain incomplete. |
| Bounded backpressure and storage acknowledgement | E | pass | Deterministic queue-saturation and read-back-failure tests are fail-closed and accepted work drains. |
| Complete local repository gate | E | pass | Exact public commit `28acf652f32e2b0b168904df485197f7568185c9` passed `cargo xtask ci`: 408/408 nextest cases, zero skipped, one compile-fail doctest, the required 22-case offline miniSEED differential verifier, warning-denied build/lint/docs, both dependency graphs, 23,417 deterministic fuzz-smoke cases over 95 synthetic files, spelling, Actions lint, and TOML formatting. |
| Hosted supported-OS/coverage/sanitizer CI | E | current evidence externally blocked | Earlier run `31762918019` passed Linux, Windows, macOS, coverage, dependency policy, repository/Rust lint, and five sanitizer jobs at exact Phase A commit `1a0412ac9930370b5d812b1a86755f161435710b`. Run `31827891057` for exact current commit `28acf652f32e2b0b168904df485197f7568185c9` created all 12 jobs with zero steps and no assigned runner; GitHub annotated job `94856300900` that recent account payments failed or the spending limit must be increased. This is an account-state block, not a code verdict. |
| Bounded StationXML snapshot, epoch, and response-stage admission | E | pass for current seam | Exact commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b`; 21/21 focused StationXML, 9/9 normalization, and 7/7 CLI cases pass. Exact snapshot/parser/decoded-response/stage/full-model lineage, numeric order, sensitivity/units, gains, poles/zeros, coefficients, FIR, decimation, and unsupported states are retained. Complete XSD conformance, raw response XML subtree segmentation, live retrieval/refresh, immutable version selection, broad response correction, and daemon integration remain insufficient. |
| Typed waveform normalization and unknown-unit exclusion | E | pass for registered boundary | Exact commit `c13ac35a298db305156ef63579d607c003417255`; 9/9 focused normalization and 4/4 CLI cases pass. Original samples are preserved; unsupported states cannot become physical; scalar sensitivity is not response removal. |
| Bounded component assembly and continuity | E | pass for registered boundary | Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9`; 10/10 focused component, 13/13 capture, 6/6 CLI, and 350/350 full cases pass. Original normalized records are retained; deadline, identity, geometry, continuity, duplicate/late, overload, reset, and eligibility outcomes are explicit. |
| Bounded causal digital waveform health | E | pass for registered boundary | Exact commit `2d260ab96b220991319dee2633cee871e62e61a1`; 11/11 focused health, 6/6 CLI, and 361/361 full cases pass. Original records are unchanged; flags, rails, clipping, stuck, spike, noise, reset, overload, rollback, recommendations, and unavailable states are explicit. No natural-data, external-metric, response-corrected, calibrated-weight, or operational-health claim. |
| Bounded causal passband filter | E | pass for registered boundary | Exact commit `e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98`; 8/8 focused filter, 7/7 CLI, and 370/370 full cases pass. Pinned SciPy coefficient/output/state/magnitude/phase comparisons are within registered tolerance; zero lookahead, warmup, resets, unsupported states, capacity, rollback, and value-free provenance are explicit. No response-removal, passband-suitability, natural-data, latency/resource, or scientific-accuracy claim. |
| Bounded causal response correction | E | pass for registered boundary | Exact commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c`; 8/8 focused correction, 7/7 CLI, and 381/381 full cases pass. Pinned SciPy coefficient/output/state/magnitude/phase comparisons are within registered tolerance; exact supported/unsupported response families, zero lookahead, warmup, resets, no fallback, capacity, rollback, and value-free lineage are explicit. Natural-record equivalence is insufficient evidence. No generic evalresp, passband-suitability, physical-accuracy, latency/resource, or downstream scientific claim. |
| Stable causal integer resampling | E | pass for registered boundary | Exact commit `02058bac2c52173b7f1946801bd906fe0613b33c`; 10/10 focused resampling, 8/8 CLI, and 393/393 full cases pass. Pinned SciPy FIR/output/frequency comparisons are within registered tolerance; identity/integer-rate admission, exact UTC grid/count/span, zero lookahead, explicit group delay, full-history validity, reset reasons, no fallback, capacity, rollback, repeatability, and value-free lineage are explicit. Natural-record equivalence is insufficient evidence. No arbitrary-ratio, upsampling, clock-correction, passband-suitability, physical-accuracy, latency/resource, or downstream scientific claim. |
| Metadata-derived canonical orientation | E | pass for registered boundary | Exact commit `bbcd6783a4b8378bf5324fde9d084a2e227cecc9`; 7/7 focused orientation, 84/84 `eew-core` unit, 8/8 CLI, and 400/400 full cases pass. Exact identity plus analytical horizontal/oblique comparisons are within registered tolerance; FDSN direction semantics, axis sign/order, deterministic row order, determinant/conditioning/residual limits, unavailable measurement uncertainty, exact basis/validity/value lineage, no label inference or fallback, capacity rollback, reset recovery, repeatability, and value-free serialization are explicit. Natural-record and surveyed-orientation equivalence are insufficient evidence. No calibrated-orientation, physical-accuracy, coherence, latency/resource, or downstream scientific claim. |
| Causal canonical-component correlation | E | pass for registered boundary | Exact commit `28acf652f32e2b0b168904df485197f7568185c9`; 8/8 focused correlation, 92/92 `eew-core` unit, 8/8 CLI, and 408/408 full cases pass. Analytical positive/negative/offset/scale and `1e-200` orthogonal-tone comparisons are within registered tolerance; exact pair order, rolling partial eviction, split/one-shot agreement, zero lookahead, constant-axis and upstream-unavailable states, grid/basis/explicit reset, exact lineage, group/input capacity rollback, recovery, repeatability, value-free output, and no automatic weight are explicit. Natural-record station-health equivalence is insufficient evidence. No MUSTANG equivalence, spectral-coherence, fault-cause, calibrated-health/weight, latency/resource, or downstream scientific claim. |
| Official-libmseed differential boundary | E | pass with retained negative reference result | Exact public commit `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe`; 12 admitted format/encoding cases agree exactly on compared semantics, three cases are mutually rejected, six are explicitly project-stricter, one exact reference process crashes while project preflight rejects safely, and zero outcome is unexplained. Evidence is class 5/6 only. |
| Deterministic captured replay | E | pass | Exact commit `b18db73d0391b492fa0ef9048537a0a721ee7ec8`; original-time, accelerated, and step modes repeat to exact canonical bytes and are reachable through `eewctl`. |
| Registered replay faults | E | pass | All nine version-1 operations, explicit drops, immutable-input isolation, strict conflicts/ranges/targets, and repeated hashes pass class-5/6 tests. |
| Capture-regenerating ledger verification | E | pass | Synthetic faulted and retained private capture ledgers regenerate byte-for-byte from independently verified captures; no raw payload is serialized or displayed. |
| DP-1 complete stream identity | E | pass for exact component seam | Capture, SeedLink, decoded waveform, canonical StationXML source, exact component epochs, group snapshot/provider/endpoint, rate, response, unit, and retrieval identities are retained and cross-checked. Live metadata version/refresh and daemon continuity remain insufficient. |
| DP-2 units and calibration | E | pass for registered typed boundary | Only supported `COUNTS` to acceleration, velocity, or displacement sensitivity chains emit scalar physical values; unknown states remain explicit. One separately typed analog response subset may emit a passband-limited corrected series and claim response removal only for that product; supported corrected values may then be exactly integer-downsampled without changing unit or response basis. No general response-support or physical-accuracy claim. |
| DP-3 reorder buffer | E | pass for registered component seam | Component wait is configurable, defaults to 250 ms, is rejected above 5 s, and reorders deterministically within the retained deadline. This is a configured bound, not a measured latency distribution. |
| DP-4 gap handling | E | pass for registered component seam | Missing components expire explicitly and cannot stall unrelated groups; per-channel gaps/overlaps are exact when the next record arrives. Live provider-wide feed-staleness detection remains insufficient. |
| DP-5 duplicate handling | E | pass for registered in-process horizon | Pending and recent capture record IDs are idempotent and counted; late finalized intervals do not reopen. Reset/restart clears bounded recent history, so persistent idempotence remains insufficient. |
| DP-14 canonical replay | E | pass for input boundary | Canonical input-ledger version 1 binds ordered capture hashes, original and virtual clocks, configuration, actions, and fault provenance; full scientific decisions remain SC-CR-05 work. |
| Provider latency/continuity target | R/S | insufficient evidence | One 3.5133813-second data-age observation cannot establish a distribution, continuity, or provider performance. |
| Scientific R/S gates | R/S | not run | Signal-normalization engineering exists, but no detector, source, ground-motion, or warning scientific target has run; the synthetic correction, resampling, and orientation results do not upgrade a scientific gate. |
| Public-candidate C gates | C | not run | No frozen warning candidate, prospective exposure, or independent review exists. |

## Exact seam evidence

The bounded live proof used:

- provider `epos-france`;
- logical endpoint
  `seedlink3+plaintext://rtserve.resif.fr:18000`;
- physical peer `129.88.201.40:18000`;
- subscription `SEEDLINK:FR_ABJF:00HH?.D`;
- session `seedlink-18936-1786689878547653000-1`;
- sequence `4344776`;
- receipt UTC `1786689881913381300` ns;
- receipt monotonic `3365822700` ns;
- exact payload length 520 bytes;
- record ID
  `ca5320fc659951615460899a0a186dfe7ce40d641ff427490938678e104605d3`;
- chunk ID
  `a8228f836112d4eadadf37c718b59388518240bedd174654ccd3d8bfafdaac61`;
- payload SHA-256
  `c93219ba0befb907697f255b4662d579349eb30761d277cafe2029ac21e73a1b`;
- manifest SHA-256
  `4de7d04545460be5466bb0ccd1fe9b63f68e288245d740151c6616f48fa8c98c`;
- admitted stream `FDSN:FR_ABJF_00_H_H_Z`;
- data age 3,513,381,300 ns and timing quality 100;
- one connection, zero transport failures, reconnects, overlaps, gaps, or
  resets; stop reason `frame_limit`.

The private capture remains outside both repositories at
`C:\Users\Guardian\AppData\Local\Temp\eew-seam-proof-20260814-001`.
The temporary live configuration was deleted. No provider raw byte is recorded
in this status or the Git repositories.

## Blockers and changed risks

No external input blocks the next synthetic station/provider aggregation
engineering milestone. Hosted CI evidence for the current lineage is
externally blocked because GitHub refuses every job before step 1 under the
account billing/spending-limit state. That does not block local implementation,
but current supported-OS/coverage/sanitizer evidence cannot be claimed until
the account state is repaired and the exact commit reruns. Later external
boundaries remain:

- provider/network-specific rights and attribution review before sharing any
  reusable waveform corpus beyond the private development boundary;
- authorship/employer clearance, complete notices/SBOM, security review, and
  qualified legal approval for public source export;
- an operator entity, funding, support, liability allocation, signing keys,
  and deployment accounts for public or signed activation;
- representative hardware/facilities for measured resource, audio,
  sleep/wake, GPU, and protective-action qualification;
- elapsed prospective exposure, independent review, and safety/governance
  approval for operational qualification.

Current technical risks:

- the selected SeedLink 3 transport is plaintext and has no server
  authentication;
- resume state survives reconnects only within one process and is not durable
  across daemon restart;
- the current profile is single-station so SeedLink v3 source attribution is
  unambiguous before decode;
- repeated/reordered overlap frames are explicitly reported and skipped rather
  than finalized twice;
- a malformed frame rejected at the framing boundary is not an accepted raw
  record;
- one live frame supplies no long-run continuity, capacity, clock, outage, or
  excluded-exposure evidence;
- metadata retrieval/refresh/storage, current-snapshot selection, and live
  streaming normalization/assembly integration are absent;
- the causal correction admits only one analog two-origin-zero/two-stable-pole
  response subset, remains passband limited, and is not generic evalresp,
  noncausal FFT deconvolution, complete StationXML response support, or a
  physical-accuracy qualification;
- the retained response model is a deterministic bounded mapping of the pinned
  decoded model plus the exact raw snapshot; it does not independently segment
  or hash raw XML response subtrees, and every response family outside the one
  registered correction subset remains explicitly unavailable;
- the 0.5-20 Hz SciPy differential configuration is a synthetic test vector,
  not a regional/instrument passband selection; CLI cutoffs and warmup have no
  defaults and no representative natural record has been compared;
- the causal resampler supports only identity and exact integer downsampling
  on whole-nanosecond rate grids; its 80-percent target-Nyquist cutoff and
  16-target-sample group delay are explicit engineering choices, not regional,
  instrument, clock-correction, interpolation, or delay-compensation policy;
- the three maintained offline Python reference generators pin NumPy/SciPy and
  regenerate exact bytes, but no automated Python lint/type-check gate exists;
- the `1e-9` relative sample-rate tolerance is an engineering representation
  bound used before the resampling boundary; the resampler requires exact
  integer rates and does not treat that tolerance as clock-drift policy;
- the reference assembly CLI processes one bounded verified capture directory
  against one supplied snapshot; its final flush is offline completion, not a
  live deadline, and `eewd` retains no assembler state;
- component coordinates currently require exact equality upstream, and the
  assembler's 5-degree geometry eligibility tolerance remains an independent
  engineering policy; an oblique triad may therefore retain upstream
  ineligibility even when the separate orientation solve is admissible;
- orientation measurement uncertainty is unavailable because the current
  admitted StationXML representation does not retain optional azimuth/dip
  error attributes; it is not interpreted as zero uncertainty;
- the orientation determinant floor `0.1`, infinity-norm condition ceiling
  `10`, normalized solve residual `1e-12`, and direction-cosine snap tolerance
  `1e-15` are synthetic engineering bounds, not surveyed, regional, or
  instrument calibration;
- duplicate idempotence uses bounded pending/recent record-ID history; an
  explicit reset or process restart clears that history;
- encoding-rail and datalogger-flag observations do not establish undocumented
  physical sensor/ADC rails or complete device flag behavior; miniSEED 3 legacy
  flags remain unavailable;
- the trailing spike and prior-record digital-noise thresholds are provisional,
  synthetic-only, not response corrected, and not independently compared or
  calibrated by region, instrument, station class, event, or continuous noise;
- component correlation is synthetic-only and uncalibrated; it cannot separate
  shared ground motion from installation, processing, noise, or instrumental
  cross-talk and therefore emits no health class or weight;
- feed-staleness timers, calibrated numeric downstream weights, station/provider
  aggregation, and common-mode dependency models do not yet exist;
- pre-1.0 seismic decoders remain a structurally-valid-but-wrong interpretation
  risk outside the 22 registered differential cases; complete StationXML XSD
  conformance evidence remains absent;
- the exact Windows official-libmseed reference build crashed on one declared-
  length fault, so it remains an isolated development oracle rather than an
  in-process fallback; other platform/build behavior is unobserved;
- archive-derived historical replay lacks a versioned adapter and explicit
  modeled-arrival/evidence provenance;
- canonical corpus/snapshot identity, causal health, passband, retained
  response-stage, narrow correction, causal-resampling, and canonical-
  orientation checks pass on the pinned Windows target but have not been
  observed in hosted Linux or macOS CI for the current commit because every
  hosted job was refused before step 1;
- replay byte-range replacement is a transport fault surrogate, not decoded
  sample clipping or saturation detection;
- no confirmed same-region secondary provider exists;
- release provenance remains incomplete; hosted evidence for the current
  commit is account-state blocked.

## Standing-lane health

- Capture/integrity: exact configured live capture, finalized read-back,
  independent verification, bounded backpressure, and disabled fail-closed
  behavior pass. Replay regenerates ledgers from the same immutable bytes.
  Long-run capture/capacity/retention monitoring is not run.
- CI/replay/evidence: exact code commit
  `28acf652f32e2b0b168904df485197f7568185c9` passes every local gate with
  408 tests, the 22-case offline miniSEED differential verifier, and 23,417
  deterministic fuzz-smoke cases. Deterministic captured replay, the decoder
  differential corpus, typed normalization, and bounded component assembly/
  continuity, causal digital waveform health, and the bounded causal passband
  response-stage retention, narrow correction, stable causal-resampling, and
  metadata-derived canonical-orientation, and causal canonical-component
  correlation boundaries are complete. Public-only checkout independence also
  passes locally. Hosted run `31827891057` has 12
  zero-step jobs and the explicit GitHub billing/spending-limit annotation.
- Security/licensing: no committed credentials observed; GPL declarations and
  both dependency-policy graphs pass. External Apache-2.0 libmseed remains
  unvendored and unlinked. Plaintext transport, the retained reference crash,
  and release review remain explicit risks.
- Documentation/schema: ADR-0027, ADR-0028, matrix, normalization, component-
  assembly, causal-health, causal-passband, response-stage, correction,
  resampling, orientation, component-correlation, and differential human/
  machine reports, and this
  status agree on
  the decoder, replay, exact-join, typed-unit, bounded continuity/health/filter/
  response retention/correction/resampling/orientation, response-removal,
  grid/delay, axis/uncertainty, and class-5/6 claim limits.

## Current evidence paths

- Completion contract:
  `internal/implementation/software-completion-matrix.md`
- Causal canonical-component correlation report:
  `internal/evidence/reports/2026-08-14-component-coherence.md`
- Machine-readable component-correlation evidence:
  `internal/evidence/reports/2026-08-14-component-coherence.json`
- Metadata-derived canonical-orientation report:
  `internal/evidence/reports/2026-08-14-canonical-orientation.md`
- Machine-readable canonical-orientation evidence:
  `internal/evidence/reports/2026-08-14-canonical-orientation.json`
- Stable causal-resampling report:
  `internal/evidence/reports/2026-08-14-causal-resampling.md`
- Machine-readable causal-resampling evidence:
  `internal/evidence/reports/2026-08-14-causal-resampling.json`
- Bounded causal response-correction report:
  `internal/evidence/reports/2026-08-14-causal-response-correction.md`
- Machine-readable causal response-correction evidence:
  `internal/evidence/reports/2026-08-14-causal-response-correction.json`
- Bounded StationXML response-stage retention report:
  `internal/evidence/reports/2026-08-14-stationxml-response-stage-retention.md`
- Machine-readable StationXML response-stage evidence:
  `internal/evidence/reports/2026-08-14-stationxml-response-stage-retention.json`
- Bounded causal passband report:
  `internal/evidence/reports/2026-08-14-causal-passband-filter.md`
- Machine-readable causal passband evidence:
  `internal/evidence/reports/2026-08-14-causal-passband-filter.json`
- Bounded causal waveform-health report:
  `internal/evidence/reports/2026-08-14-causal-waveform-health.md`
- Machine-readable causal waveform-health evidence:
  `internal/evidence/reports/2026-08-14-causal-waveform-health.json`
- Bounded component assembly and continuity report:
  `internal/evidence/reports/2026-08-14-component-assembly-continuity.md`
- Machine-readable component assembly and continuity evidence:
  `internal/evidence/reports/2026-08-14-component-assembly-continuity.json`
- Typed waveform normalization report:
  `internal/evidence/reports/2026-08-14-typed-waveform-normalization.md`
- Machine-readable typed normalization evidence:
  `internal/evidence/reports/2026-08-14-typed-waveform-normalization.json`
- Official-libmseed differential report:
  `internal/evidence/reports/2026-08-14-libmseed-differential-corpus.md`
- Machine-readable differential evidence:
  `internal/evidence/reports/2026-08-14-libmseed-differential-corpus.json`
- Deterministic capture-replay report:
  `internal/evidence/reports/2026-08-14-deterministic-capture-replay.md`
- Machine-readable replay evidence:
  `internal/evidence/reports/2026-08-14-deterministic-capture-replay.json`
- Canonical replay decision:
  `internal/decisions/0028-canonical-capture-replay-and-ledger-v1.md`
- SeedLink capture-seam report:
  `internal/evidence/reports/2026-08-14-seedlink-capture-seam.md`
- Machine-readable capture-seam evidence:
  `internal/evidence/reports/2026-08-14-seedlink-capture-seam.json`
- Initial-region decision:
  `internal/decisions/0026-initial-region-and-provider.md`
- Production seismic standards decision:
  `internal/decisions/0027-production-seismic-standards-boundary.md`
- Independent implementation review:
  `internal/evidence/reports/2026-08-14-independent-implementation-review.md`
- SeedLink/miniSEED admission report:
  `internal/evidence/reports/2026-08-13-seedlink-miniseed-admission.md`
- StationXML admission report:
  `internal/evidence/reports/2026-08-14-stationxml-admission.md`
- Phase B selection report:
  `internal/evidence/reports/2026-08-13-current-region-provider-selection.md`
- GPL evidence:
  `internal/evidence/reports/2026-08-13-gplv3-adoption.md`

## Next bounded action

Implement the next bounded Iteration 3 / Phase E station/provider aggregation
and common-mode dependency observation:

1. freeze separately typed station, provider, transport, power/clock, and
   shared-dependency identities before implementation; do not infer dependency
   identity from correlated waveforms alone;
2. aggregate only explicit existing channel/component health and correlation
   observations over a bounded causal window, retaining missing, excluded,
   stale, unavailable, and reset exposure rather than counting it as healthy;
3. preserve station-local evidence and expose provider/common-mode disagreement
   separately, with exact observation/configuration/input lineage and no single
   enabled flag or silent fallback;
4. make group/input/window capacity, overload, rollback, recovery, clock/grid
   discontinuity, and restart behavior explicit, with fixed-size value-free
   summaries reachable through the reference CLI; and
5. register synthetic independent-station, shared-provider outage, mixed
   availability, stale/reset, disagreement, capacity, repeatability, and
   serialization cases. Emit categories and reasons only; no calibrated numeric
   station weight or downstream scientific admission follows.

After that aggregation boundary, continue the station eligibility/weight
interface and specialized OBS/DAS metadata only for selected supported streams.
Legally usable
representative natural records remain required before changing a scientific
gate or calibrating numeric weights. Do not begin detector or picker work
until the applicable Phase E normalization/station-health boundary is complete.
No desktop or other UI work begins before scientific analysis through
intensity products exists.
