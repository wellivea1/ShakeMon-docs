# ADR-0027 - Bounded production boundary for SeedLink, miniSEED, and StationXML

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Phase C / Iterations 0.5 and 2; DP-1,
  DP-2, DP-5, DP-8, DP-9, DP-13; SC-AD-01, SC-AD-02, SC-AD-12,
  SC-AD-14, SC-CR-01, SC-RS-03, SC-RS-10; SEC-001
- Supersedes: none; ADR-0020's strict de facto SeedLink 3 outer-frame
  profile remains compatible and its audit-only implementation remains immutable

## Context

ADR-0026 selects direct EPOS-France SeedLink 3.1 as the initial development
stream and authenticated EarthScope SeedLink 4 as the cross-provider
conformance path. Production acquisition must preserve the complete received
frame before semantic transformation, enforce wire-derived bounds before
allocation, support miniSEED 2 and 3, join exact StationXML epochs, and work on
Linux, Windows, and macOS.

The current official EarthScope releases reviewed on 2026-08-14 UTC are
`libslink` 4.3.0 (published 2026-08-12) and `libmseed` 3.5.4 (published
2026-08-06). They are mature operational C implementations and remain the
standards/differential references. Directly embedding them would introduce a
large C/FFI/build boundary into a workspace that currently forbids unsafe code.

The maintained Rust candidates are recent rather than mature:

| Package | Version / packaged source | Review result |
|---|---|---|
| `seedlink-rs-protocol` | 0.4.0 / `16f1f0f04e6da0b6fed7029618f665c4fe127a2b` | Apache-2.0, pure Rust, useful v3/v4 command and frame types. Its v4 parser is called only after project bounds. |
| `seedlink-rs-client` | 0.4.0 / same repository | Not selected: it copies only decoded payload fields, discards exact wire headers, is TCP-only, and allocates a v4 payload directly from an untrusted `u32`. |
| `miniseed-rs` | 0.2.1 / `d83caecdba9280d5d4d6bf4cd1097f22f12d9cdc` | Apache-2.0, pure Rust, miniSEED 2/3, Steim 1/2 and v3 CRC support. Direct untrusted use is rejected because malformed v2 offsets/blockette loops and arithmetic can panic or stall. |
| `stationxml-rs` | 0.2.4 / `0b063495e469a249493bfc9681a90bc3bf3fa967` | Apache-2.0, pure Rust, useful StationXML 1.2 inventory/response model. Direct authoritative use is rejected because it has no caller bounds/schema validation and accepts timezone-free dates as UTC. |
| `mseed` / `libmseed-sys` | 0.7.1 / bundled libmseed 3.1.3 | Not selected for production: the safe wrapper is inactive since 2024, bundles a materially older C release, and introduces a broad unsafe/build boundary. |

The FDSN SeedLink 4 specification defines the variable frame header, 64-bit
station-level sequence semantics, TLS port 18500, explicit v4 negotiation, and
states that a sequence discontinuity does not by itself prove packet loss. It
also states that no formal specification exists for SeedLink 3. The accepted
v3 wire profile therefore remains the strict de facto `SL` plus six hexadecimal
digits plus 512 payload bytes used by current `libslink`/RingServer behavior.

FDSN miniSEED 3 revision 3.0-d2 requires exact checked record lengths, CRC-32C,
ASCII Source Identifiers, extensible encodings/extra headers, and a signed
sample-rate/period field. StationXML 1.2 defines the metadata/response document
and recommends explicit `Z` UTC dates. Unknown future encodings must be
capturable and diagnosable even when they cannot be decoded.

## Decision drivers

- Scientific effect: preserve identity, timing quality, sample rate, response
  epoch, units, and decoder provenance before any waveform normalization.
- Critical-path latency: parse bounded records in-process without blocking the
  network reader on scientific work or waiting indefinitely for missing bytes.
- Reliability/failure containment: allocation bounds precede dependency calls;
  malformed frames, unsupported formats, parser panics, queue pressure, and
  metadata ambiguity are typed events rather than silent drops.
- Determinism/replay: capture exact full SeedLink frames and exact metadata
  snapshot bytes/hashes before producing canonical observations.
- Licensing/data/patent/FTO: project code remains GPL-3.0-only; selected Rust
  dependencies are separately Apache-2.0 or MIT/Apache-2.0; provider data and
  FDSN specifications retain separate terms.
- Security/privacy: authenticated TLS uses Rustls plus platform verification;
  plaintext is an explicit endpoint property with no credential support and no
  fallback from TLS.
- Operational cost and staffing: keep the unsafe boundary empty while the Rust
  path is experimentally hardened; retain official tools as differential
  oracles instead of shipping external executables.
- Migration/compatibility: version raw envelopes, metadata snapshots, semantic
  observations, and decoder identity; never rewrite released capture.

## Options considered

### Embed current official `libslink` and `libmseed`

Deferred, not rejected permanently. This offers the strongest operational
heritage but requires vendoring/building C, a reviewed unsafe FFI crate,
cross-platform ABI and allocator ownership tests, notices, and a larger security
patch surface. It remains the rollback option if the bounded Rust implementation
cannot meet fuzz, differential, or performance gates.

### Use the Rust clients/parsers directly

Rejected. The client loses the exact SeedLink header and permits untrusted
length-driven allocation. The miniSEED parser contains malformed-input panic and
loop paths, while the StationXML reader silently interprets timezone-free dates.
These are incompatible with exact capture, fail-closed timing, and parser-boundary
requirements.

### Implement every standard from scratch

Rejected. SeedLink framing is intentionally small enough for a project-owned
reader, but independently recreating all miniSEED encodings, CRC behavior, and
StationXML response structures would add scientific and interoperability risk.

### Use selected Rust models behind project-owned admission boundaries

Selected. The project owns exact transport framing, bounds, identity and time
validation, panic containment, semantic cross-checks, metadata admission, and
versioned output. Dependency decoders run only after these checks.

## Decision

Create an `eew-ingest` crate with no unsafe code and these layers:

1. A project-owned exact SeedLink frame reader performs counted, deadline-
   bounded reads. It accepts only the explicit v3 or v4 session protocol,
   validates signatures and checked lengths before allocation, caps complete
   frames, and returns the entire byte sequence plus parsed header fields.
2. `seedlink-rs-protocol` 0.4.0 may validate an already complete bounded frame
   and provide protocol enums/command rendering. The high-level client is not
   used. Exact bytes remain authoritative.
3. A strict miniSEED preflight validates format agreement, exact record length,
   offsets/blockette traversal, timestamp ranges, sample-rate semantics, sample
   allocation bounds, ASCII identity, v3 extra-header JSON limits, and v3 CRC
   eligibility before calling `miniseed-rs` 0.2.1. The dependency call is panic-
   contained and its decoded fields must match the preflight. Unknown encodings
   remain exactly captured but are not admitted to waveform processing.
4. StationXML input is byte-capped and rejects document types/entities,
   unsupported root/schema/namespace, timezone-free epoch values, excessive
   counts, invalid numeric geometry/rates/sensitivity, duplicate/overlapping
   channel epochs, and broken response-unit chains around
   `stationxml-rs` 0.2.4. Exact snapshot bytes, source URL, retrieval/session
   provenance, content hash, and parser version remain separate from the
   normalized epoch index.
5. Tokio transport uses `tokio-rustls` 0.26.4, Rustls 0.23.42, and
   `rustls-platform-verifier` 0.7.0 for TLS. Hostname verification, SNI, TLS
   1.2/1.3, and no early data/client authentication are mandatory. TLS failure
   never falls back to plaintext. The EPOS-France plaintext profile is explicit,
   credential-free, and visibly degraded.
6. Sequence state is per provider endpoint and station. `first`, `contiguous`,
   `discontinuity`, `duplicate`, `reordered`, and legacy-v3 wrap outcomes are
   explicit. A discontinuity is never automatically labeled packet loss.
7. Exact capture precedes downstream forwarding. Backpressure stops reading or
   reconnects according to configured bounds; it cannot discard accepted bytes
   silently. Unsupported or malformed complete frames produce a quarantined
   exact-capture identity plus a typed admission event.

The official `slinktool`/`libslink` 4.3.0 and `libmseed` 3.5.4 remain version-
pinned development oracles. Their output cannot silently replace production
results, and a differential mismatch is a gate failure requiring retained
reproduction bytes where provider terms permit.

## Consequences

### Positive

- Exact wire evidence survives dependency parsing and future decoder changes.
- The initial implementation remains pure Rust and cross-platform.
- Known third-party malformed-input weaknesses are isolated behind explicit
  bounds and panic containment rather than ignored.
- SeedLink 3 plaintext and SeedLink 4 authenticated security states cannot be
  conflated.

### Negative

- The project owns more framing, validation, fuzzing, and differential tests.
- Recent Rust dependencies are not sufficient evidence of production maturity.
- Panic containment reports a dependency defect but cannot make a defective
  decoded record scientifically usable.
- StationXML validation and metadata snapshot management add memory/storage cost.

### Unknown/residual risk

- The Rust decoders may contain malformed or valid-record incompatibilities not
  found by preflight, fuzzing, or current reference vectors.
- Legacy SeedLink 3 producer behavior can diverge because no formal v3 standard
  exists.
- Platform trust-store and revocation behavior remain OS-dependent.
- Official implementations may change; upgrades require a new exact source
  review and renewed differential evidence.

## Validation and rollback

- Engineering gates: fragmentation/EOF/stall/oversize tests for v3/v4; exact-
  byte round trips; all header/length/sequence boundary values; miniSEED 2/3
  reference and malformed corpus; parser panic containment; StationXML root,
  time, epoch, unit, count, and overlap faults; generated-CA TLS and hostname
  failures; backpressure/reconnect/resume tests; stable fuzz targets; supported-
  OS CI and sanitizers.
- Differential gate: compare admitted miniSEED identity, timing, sample count,
  sample values, and quality fields against exact `libmseed` 3.5.4 on the
  registered corpus before scientific use. Report pass/fail by encoding and
  format; sparse formats remain insufficient.
- Success criterion: every complete consumed frame is exactly reconstructable;
  no wire length bypasses allocation bounds; admitted waveform and metadata
  identity/time/units are unambiguous; all failure/drop/reconnect states are
  observable and replayable.
- Failure/rollback trigger: silent byte loss, unbounded allocation/stall,
  identity or epoch ambiguity, uncaught parser crash, TLS downgrade, or a
  differential mismatch affecting admitted data. Disable the affected format or
  provider profile; preserve raw readers; then migrate the narrow decoder layer
  to current official `libmseed`/`libslink` behind a reviewed FFI boundary.
- Compatibility plan: preserve readers for every released raw frame, metadata
  snapshot, and observation schema. New dependency/source versions create a new
  decoder provenance version and rerun the gates.

## Validation result - 2026-08-14

Public commits `80300c2a97c04fa66ba75854ef2b071da93e2297` and
`d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe` implement and tighten the
required official-libmseed differential corpus. The exact external
`v3.5.4` checkout at
`d6e6ad306de5b7bdde072e5a5e3d58ddcc11abd8` passed 89/89 upstream tests,
and the project-authored oracle compiled with MSVC warnings treated as errors.
Neither libmseed source nor binary enters the repository or product link graph.

The 22-case synthetic corpus contains 12 miniSEED 2/3 format-by-encoding cases
that both implementations accept with exact agreement on the compared
identity, time, rate, quality, flags, sample, and next-sample semantics. Three
malformed cases are mutually rejected, six are explicitly rejected more
strictly by the project, and zero outcome is unexplained. One retained negative
result is material: the exact Windows reference process terminated with access
violation `0xc0000005` when a 512-byte v2 input declared a 1024-byte record
length. Project preflight rejected the same bytes as truncated before decoder
entry.

This result confirms the selected boundary rather than changing it. Official C
tools remain isolated development references; malformed project input remains
bounded and preflighted before the Rust decoder; and a future production FFI
migration still requires its own ADR, ABI/allocator review, cross-platform
failure containment, and renewed corpus. The reference crash is specific to
the recorded build and is not generalized to every platform.

Evidence:
`../evidence/reports/2026-08-14-libmseed-differential-corpus.md` and
`../evidence/reports/2026-08-14-libmseed-differential-corpus.json`.

## Validation result - typed waveform normalization boundary - 2026-08-14

Exact public commit `c13ac35a298db305156ef63579d607c003417255`
implements the first product-reachable join from independently verified
immutable SeedLink capture through strict miniSEED admission to exactly one
StationXML channel epoch covering the record's complete start-inclusive,
expected-next-sample-exclusive interval. There is no nearest-epoch,
same-station, alternate-snapshot, or partial-interval fallback.

Before metadata resolution, the boundary cross-checks capture/frame sequence,
configured SeedLink source, configured subscription station, and SeedLink 4
wire station against decoded waveform identity. It then requires canonical
source equality and sample-rate agreement within the registered relative
engineering tolerance. The admitted record and original digital samples are
retained unchanged.

A typed scalar-sensitivity representation is emitted only for finite,
positive sensitivities mapping `COUNTS` to `M/S**2`, `M/S`, or `M`.
Unsupported or missing units, response, calibration, and non-finite converted
outputs preserve the digital samples in an explicit non-physical state. The
basis retains the complete response hash and calibration support, but
`response_removed` is explicitly false: this boundary is not causal
passband-limited response removal or a physical-accuracy qualification.

Nine focused core cases, four CLI cases, and the complete 337-test local gate
pass on class-5 registered synthetic/fault-injection and class-6 component
evidence. The result validates ADR-0027's exact identity, epoch, unit,
calibration, and provenance contract without changing the decision. It adds
no FFI, dependency, provider-terms, licensing, patent/FTO, privacy, or
security boundary.

Evidence:
`../evidence/reports/2026-08-14-typed-waveform-normalization.md` and
`../evidence/reports/2026-08-14-typed-waveform-normalization.json`.

## Validation result - bounded component assembly and continuity - 2026-08-14

Exact public commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9`
implements a bounded causal assembly layer over unchanged normalized records.
Its exact group identity retains waveform provider/endpoint, network, station,
location, channel family, StationXML snapshot hash, and metadata
provider/endpoint. Every component continues to retain its own exact metadata
epoch, response, unit, timing, transport, capture, and parser provenance.

The assembler uses a caller-supplied monotonic processing clock, defaults to a
250 ms component-reorder wait, rejects waits above 5 s, and bounds pending
records, windows, tracked groups, tracked streams, recent record IDs, and
records per interval. Missing components expire without blocking unrelated
groups. Duplicate and late records, per-channel gaps/overlaps, metadata
epoch/snapshot changes, sample-rate changes, and transport-session changes are
explicit. Capacity exhaustion, backwards clocks, arithmetic overflow, and
reset with pending work fail without silent eviction.

StationXML azimuth/dip supplies vertical, horizontal, oblique, channel-code,
and orthogonality checks for conventional Z/N/E and rotated 1/2 axes.
Eligibility is emitted as eligible, degraded, or ineligible with structured,
value-free reasons. This is an interface for the next station-health stage; it
does not transform components, remove response, filter, resample, classify
clipping/noise, or apply scientific weights.

Ten focused component cases, thirteen capture cases, six CLI cases, and the
complete 350-test local gate pass on class-5 registered synthetic/fault-
injection and class-6 component evidence. The result validates ADR-0027's
identity, bounded wait, explicit continuity, and fail-closed resource contract
without changing the decision. It adds no production dependency, FFI,
provider-terms, data-redistribution, patent/FTO, privacy, credential, or
network boundary.

Evidence:
`../evidence/reports/2026-08-14-component-assembly-continuity.md` and
`../evidence/reports/2026-08-14-component-assembly-continuity.json`.

## Validation result - bounded causal waveform health - 2026-08-14

Exact public commit `2d260ab96b220991319dee2633cee871e62e61a1`
implements bounded causal digital-health observations over the unchanged
records emitted by the component assembler. miniSEED 2 datalogger quality bits
are exposed exactly; miniSEED 3 legacy flags remain explicitly unavailable.
Integer encodings expose exact representable-rail contact and repeated
same-rail runs, while floating encodings receive no invented finite rail.

Exact-value stuck runs and a trailing prior-sample median/MAD spike state cross
only records classified as continuous. Boundary spike candidates remain
pending until a later recovery sample confirms them. A bounded prior-record
baseline compares per-record digital sample standard deviation after explicit
clean-exposure warmup and emits nominal, elevated, quiet, warmup, or unavailable
states. Gap, overlap, duplicate-source conflict, metadata epoch/snapshot,
sample-rate, transport-session, encoding, assembler restart, and explicit
analyzer reset boundaries visibly discard causal history.

The analyzer bounds tracked streams, spike history, and noise history. Window
errors restore every affected stream state and counter. Per-channel and station
summaries retain categorical detection/amplitude recommendations and structured
reasons without including sample values or changing the underlying records.

Eleven focused health cases, six CLI cases, and the complete 361-test local
gate pass on class-5 registered synthetic/fault-injection and class-6 component
evidence. This validates ADR-0027's explicit quality, provenance, causal-state,
and fail-closed resource contract without changing the decision. It does not
validate physical instrument rails, external metric equivalence, natural-data
behavior, component coherence, response correction, calibrated weights,
latency/resource performance, or operational station health. No production
dependency, FFI, provider-terms, redistribution, patent/FTO, privacy,
credential, signing, or network boundary changed.

Evidence:
`../evidence/reports/2026-08-14-causal-waveform-health.md` and
`../evidence/reports/2026-08-14-causal-waveform-health.json`.

## Validation result - bounded causal passband filter - 2026-08-14

Exact public commit `e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98`
implements a separate derived passband representation over only the typed
physical samples authorized by the normalization boundary. It applies a
second-order Butterworth high-pass section followed by a second-order
Butterworth low-pass section using direct-form II transposed state. Cutoffs and
warmup are caller supplied as an all-or-none configuration; no region or
instrument passband default is implied.

State crosses only component records classified as supported continuity. Gap,
overlap, duplicate-source conflict, metadata epoch/snapshot, sample-rate,
transport-session, unavailable physical input, unsupported Nyquist geometry,
assembler restart, and explicit analyzer reset boundaries discard state
visibly and restart warmup from zero state. Tracked streams and samples per
record are bounded. A window error restores every affected stream and counter,
and capacity never silently evicts an existing stream.

The exact sensitivity basis, metadata epoch and response hashes, derived
coefficients, initialization, phase semantics, validity interval, input/output
value hashes, health recommendations, and reset reasons are retained. Original
digital and typed physical samples remain unchanged. The filter has zero
lookahead but frequency-dependent phase and no claimed constant group delay.
Every summary explicitly states `response_removed: false`.

A pinned project-authored 64-sample three-tone/impulse/step fixture compares
coefficients, one-shot and streaming output/state, and eight frequency
responses with offline SciPy 1.18.0 and NumPy 2.5.2. Maximum absolute errors
are `2.220446049250313e-16` for coefficients,
`9.325873406851315e-15` for output, `9.769962616701378e-15` for state,
`1.1927264731426135e-13` for response magnitude, and
`3.1530333899354446e-14` radians for phase, all within the registered
tolerances. The generator, exact requirements, and observation fixture are
committed and hash-identified. SciPy and NumPy are not linked, vendored, or
available as runtime fallbacks.

Eight focused filter cases, seven CLI cases, and the complete 370-test local
gate pass on class-5 registered synthetic/fault-injection and class-6 component
evidence. This validates ADR-0027's typed input, exact provenance, causal-state,
bounded-resource, explicit-unavailability, and independent-comparison
contracts without changing the decision. It does not validate passband
suitability, full StationXML response processing, response correction,
resampling, orientation transformation, component coherence, representative
natural records, latency/resource performance, scientific accuracy, or
operational station health. No production dependency, FFI, provider-terms,
redistribution, patent/FTO, privacy, credential, signing, or network boundary
changed.

Evidence:
`../evidence/reports/2026-08-14-causal-passband-filter.md` and
`../evidence/reports/2026-08-14-causal-passband-filter.json`.

## Validation result - bounded StationXML response-stage retention - 2026-08-14

Exact public commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b`
retains every validated decoded response under the project-owned
`eew.stationxml.instrument-response/1` schema instead of discarding stage
parameters after calibration classification. Each admitted channel epoch now
keeps the pinned parser identity, exact raw snapshot hash, decoded-response
hash, streaming full-model hash, normalized sensitivity/unit data, and stages
sorted by unique contiguous one-based number. Each stage retains a decoded
stage hash, resolved units, optional gain, one poles/zeros, coefficient, FIR,
or gain-only representation, and optional decimation parameters.

The existing preflight and decoded-structure bounds remain authoritative.
The full-model hash streams the retained representation into SHA-256 without
allocating another complete serialization. Missing response remains absent;
sensitivity-only response remains a zero-stage model; unsupported unit chains
remain retained for audit while calibration stays explicitly unsupported.
Ambiguous transfer functions, malformed numbering, duplicate pole/zero IDs,
non-finite values, zero decimation factors, and overbound input continue to
fail closed.

Normalized product schema `eew.waveform-normalization.summary/2` and CLI schema
`eewctl.waveform.normalize/2` expose fixed-size schema/parser/hash, stage-family,
gain, and decimation observations only. Response arrays and sample values are
not serialized. Original digital and scalar-sensitivity values remain
unchanged, and no response correction or removal occurs.

Twenty-one focused StationXML cases, nine focused normalization cases, seven
CLI cases, and the complete 373-test local gate pass on class-5 registered
synthetic/fault-injection and class-6 component evidence. This validates
ADR-0027's bounded metadata, exact provenance, explicit unsupported-state, and
product-reachability contracts without changing the decision. It does not
validate complete StationXML conformance, a raw response XML subtree hash,
response correction, physical accuracy, representative metadata, latency,
resource performance, or operational behavior. No dependency, FFI,
provider-terms, redistribution, patent/FTO, privacy, credential, signing, or
network boundary changed.

Evidence:
`../evidence/reports/2026-08-14-stationxml-response-stage-retention.md` and
`../evidence/reports/2026-08-14-stationxml-response-stage-retention.json`.

## Validation result - bounded causal response correction - 2026-08-14

Exact public commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c`
implements response-correction availability over the retained response model
and a separate corrected representation for one deliberately narrow subset.
The subset requires complete scalar-sensitivity physical values, exactly one
shaped continuous-time `LAPLACE (RADIANS/SECOND)` poles/zeros stage, two exact
origin zeros, two stable real or conjugate poles, explicit finite positive
gains and contiguous units at every stage, no decimation, and a valid
sensitivity reference frequency below Nyquist. Additional stages may be only
shape-neutral gain-only or empty poles/zeros stages.

The scalar sensitivity anchors absolute amplitude. The sensor origin zeros
are cancelled only inside the configured second-order causal high-pass; the
sensor poles map to numerator zeros under a Tustin transform. The numerator is
anchored to the ordinary high-pass magnitude at the sensitivity frequency,
then the existing second-order causal low-pass is applied. Both sections use
direct-form II transposed state, zero state after visible reset, zero
lookahead, caller-owned warmup, and frequency-dependent phase. Original
counts, scalar-sensitivity values, and passband-only values remain separate
and unchanged.

Digital poles/zeros, coefficients, FIR, decimation, multiple shaped stages,
missing gains, unsupported conventions, invalid root structure, unstable
poles, Nyquist conflicts, and numerical failures are explicit. Sensitivity-
only metadata clears correction state, preserves scalar values, and cannot
claim response removal. Gap, overlap, metadata/rate/session change, explicit
reset, overload, and summary mismatch behavior is visible and atomic.

A pinned project-authored 128-sample three-tone/impulse/step fixture compares
coefficients, corrected output, split streaming state, and eight frequency
responses with offline SciPy 1.18.0 and NumPy 2.5.2. Maximum absolute errors
are `8.881784197001252e-16` for coefficients,
`7.882583474838611e-14` for output, `7.716050021144838e-14` for state,
`1.6484591469634324e-12` for response magnitude, and
`3.0475622025960547e-14` radians for phase, all within the registered
tolerances. Fixture regeneration is byte-identical. SciPy and NumPy are not
linked, vendored, imported by production code, or available as runtime
fallbacks.

Eight focused correction cases, seven CLI cases, and the complete 381-test
local gate pass on class-5 registered synthetic/fault-injection and class-6
component evidence. This validates ADR-0027's stable causal subset, exact
provenance, explicit unavailability, bounded state, reset/recovery, atomic
failure, and independent synthetic comparison contracts without changing the
decision. No legally reusable representative natural record was evaluated,
so natural-record equivalence is insufficient evidence and no scientific gate
changed. This does not validate generic evalresp equivalence, noncausal FFT
deconvolution, complete StationXML response support, regional passband
selection, physical accuracy, resampling, orientation transformation,
component coherence, latency/resource performance, scientific accuracy, or
operational station health.

No Cargo dependency, FFI, provider data, provider-terms, redistribution,
patent/FTO, privacy, credential, signing, deployment, or network boundary
changed. The maintained offline Python generators are now acknowledged in the
completion matrix: they are version-pinned and deterministically checked, but
lack an automated lint/type gate.

Evidence:
`../evidence/reports/2026-08-14-causal-response-correction.md` and
`../evidence/reports/2026-08-14-causal-response-correction.json`.

## Provenance

- FDSN SeedLink 4 protocol: `https://docs.fdsn.org/projects/seedlink/en/latest/protocol.html`
- FDSN SeedLink source: `https://github.com/FDSN/SeedLink`
- FDSN miniSEED 3 revision 3.0-d2: `https://docs.fdsn.org/projects/miniseed3/`
- FDSN miniSEED source: `https://github.com/FDSN/miniSEED3`
- FDSN StationXML 1.2: `https://docs.fdsn.org/projects/stationxml/en/latest/`
- EarthScope `libslink` 4.3.0 and `libmseed` 3.5.4 release/source repositories
- Crates and packaged source commits listed above, reviewed from the exact local
  crates.io packages on 2026-08-14 UTC
