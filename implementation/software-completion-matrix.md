# Software-completion matrix

Status date: 2026-08-30.

Completion contract schema: `eew.software-completion-contract/1`

Expected matrix rows: `97`

Operationally qualified: `false`

The first full baseline was audited at commit
`2fffe3830da7b441b32f0b553883d46e7145c4b0`; rows below include subsequent
provenance, R0 workload/deployment, bounded parser-hardening, deterministic
inventory-comparison executor, authenticated metadata-audit transport,
candidate-isolated versions 3 and 4 live evidence, GPL-3.0-only licensing, and
ADR-0018's shared direct-Rust documentation transport plus its one-shot
official-page observation, ADR-0022's implemented exact offline legacy XML
profile and parser evidence, and ADR-0023's implemented no-retention metadata
compatibility transport plus its consumed bounded `missing_final_frame` result,
ADR-0024's offline classification of that result as an insufficient registered
ceiling for an unpaginated full listing, ADR-0025's implemented live-disabled
four-request France FDSN metadata contract, plus ADR-0013's
standards-compatible station-text implementation and renewed deterministic/
sanitizer evidence. ADR-0026 now selects metropolitan France and direct
EPOS-France as the initial development path from bounded current metadata and
waveform diagnostics while retaining Southern California `CI` through
EarthScope as an authenticated conformance provider.
ADR-0027 now also supplies bounded exact StationXML 1.2 snapshot admission and
a non-overlapping channel-epoch catalog around the reviewed Rust decoder.
Exact code commit
`d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8` closes the configured
SeedLink-to-immutable-capture seam through both product binaries with
negotiation, bounded reconnect/resume, explicit sequence state, capture
read-back before miniSEED admission, and live data-age reporting. Provider-backed
metadata retrieval, daemon ownership, and refresh remain absent. Exact commit
`c13ac35a298db305156ef63579d607c003417255` adds a product-reachable,
verified-capture-to-StationXML typed normalization seam with exact record-
interval epoch resolution, unchanged digital samples, supported SI scalar-
sensitivity conversion, and explicit non-physical states. Exact commit
`ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` adds bounded component
assembly, per-channel continuity, StationXML geometry validation, duplicate/
late dispositions, and structured eligibility through an offline reference
CLI. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1`
adds bounded causal digital quality flags, encoding-rail, stuck, spike, and
prior-record noise observations plus categorical detection/amplitude
recommendations. Exact commit
`ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` retains a project-owned bounded
StationXML response model with numeric stage order, sensitivity/units, gains,
poles/zeros, coefficients, FIR, decimation, parser/snapshot/response/stage/model
 hashes, and fixed-size value-free product summaries. Exact commit
 `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` adds a separately typed,
 sensitivity-anchored, passband-limited causal correction for one registered
 analog two-origin-zero/two-stable-pole response subset, with pinned SciPy
 transfer/output/state comparison and explicit unavailable states for every
 unsupported chain. Exact commit
 `02058bac2c52173b7f1946801bd906fe0613b33c` adds a separately typed stable
 causal identity/exact-integer downsampling representation with explicit rate,
 UTC grid, delay, validity, reset, bounds, value lineage, and a pinned SciPy
 FIR/output/frequency comparison. Exact commit
 `bbcd6783a4b8378bf5324fde9d084a2e227cecc9` adds a separately typed,
 metadata-derived canonical `Z(up), N, E` representation with FDSN direction
 cosines, a bounded closed-form solve, explicit determinant/conditioning/
 uncertainty, intersected validity, exact basis/value lineage, unavailable
 states, atomic bounds, and analytical synthetic comparison. Exact commit
 `28acf652f32e2b0b168904df485197f7568185c9` adds a separately typed,
 bounded causal rolling observation of centered zero-lag `Z-N`, `Z-E`, and
 `N-E` correlations, with exact valid-sample/basis/grid/segment lineage,
 numerical-degeneracy guards, explicit reset/unavailability, atomic bounds,
 analytical synthetic comparison, and no automatic weight change. Exact commit
 `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` makes component timing and every
 internal processing-basis boundary explicit and fail closed. Exact commit
 `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8` binds digital-chain evidence to
 one exact waveform epoch, declared response families and rates, bounded
 nested-grid numerics, individual delay declarations, and full response/stage/
 coefficient lineage. Exact commit
 `e2f062815b7392f7f45d637e310b3ee9ae28f025` implements ADR-0038's bounded
 causal full-response correction for the registered `0/4`, `2/4`, and `4/6`
 families, with direct dense-grid response validation, exact SOS/FIR and timing
 lineage, visible startup, independent SciPy evidence, and typed failure cases.
 Live metadata version selection, refresh, daemon streaming integration,
 broader unregistered response families, station/provider aggregation,
 common-mode dependencies, calibrated weights, and operational station health
 remain absent.
Version 4 validates the exact previously rejected GEOFON body into 69 `BH?`
rows, but GeoNet again returned HTTP 400 and the two-candidate comparison
remains insufficient.

This is an honest implementation map for the continuous software-completion
objective. It is not a qualification scorecard. A row is `implemented` only
when useful behavior and evidence exist for the full current criterion; a
placeholder type, planned iteration, or CI configuration alone does not count.

States:

- `implemented` - the criterion is implemented and locally evidenced;
- `partial` - useful implementation exists, but the complete criterion does not;
- `not_implemented` - no claim of support;
- `externally_blocked` - software work cannot finish without the named external input;
- `superseded` - a newer accepted repository decision replaced the literal
  requirement while preserving its intent.

Canonical iteration ordering still applies. Rows for future scientific stages
are not permission to begin them before Iteration 0 exits.

## Repository and architecture

| ID | Criterion | State | Current evidence or remaining work |
|---|---|---|---|
| SC-RA-01 | Coherent documented architecture | implemented | ADR-0001, workspace crate boundaries, implementation notes, and modular-monolith layout. |
| SC-RA-02 | Rust production real-time path | implemented | Rust 2024 workspace; Python is absent from runtime. |
| SC-RA-03 | Python restricted to research/artifacts | implemented | Python remains restricted to project-authored offline research, evaluation, and artifact boundaries with exact locked requirements and deterministic byte checks. Exact public commit `b5acef794b0645a9eb2e9650c31230d735aa4360` adds locked lxml 6.1.2 only as a network-free StationXML XSD reference; it is not imported, invoked, linked, or available as a fallback in the Rust production runtime. |
| SC-RA-04 | Modular monolith until measurement justifies separation | implemented | ADR-0005 fixes one single-host process, two async workers, one serial capture consumer, and at most one capture blocking job; no broker or service topology. |
| SC-RA-05 | All internal queues bounded | implemented | Tokio channel capacity is validated, queue slots times maximum payload cannot exceed 256 MiB, and full queues reject explicitly. Exact commit `beb5ae110219ce4be267309183dfcff1e68db1b1` separately bounds component-assembler pending records, pending windows, per-record window fan-out, groups, streams, recent IDs, and per-window slices. Exact public commits `62cf272118a8c3dad2bbfe1fd1d9c62c4453194b` and `3e65aa891965d6eb3033bf130fb9af0b02c6`, merged through PRs #116/#117 at final tree `74a01b186899f0975ced41293ce710b003bf371a`, bound ledger records/objects/bytes/timeouts, both tee queues, unobserved in-flight records, result/coordinator state, and shutdown completion collection; full queues are durable terminal outcomes. Exact public commit `30af8710fa08e7cb523d0846705308548f3dd1f0`, merged through PR #118 at tree `aa2c01b58928ab541275a972af6e1def7dae8522`, adds a composition wrapper that refuses any shape other than one unresolved record and one slot per branch and retains only fixed counters plus one resolution identity. Exact public commit `4258be51cb0426d22fb22a2db90eb1a173b472c1`, merged through PR #119 at tree `a77dc60ef605adeb9571ad5583fa544d996d56e8`, bounds 4,096 retained plans/results, 8,193 capture-root inventory objects, both branch queues exactly to the in-flight bound, pending records/payload, and the existing 256-MiB payload product; overload remains a typed pre-admission refusal. Every future queue or retained-state collection must repeat this evidence. |
| SC-RA-06 | Explicit backpressure, overflow, shutdown, and failure behavior | implemented | Tests cover full/closed channels and draining accepted work; exact commit `beb5ae110219ce4be267309183dfcff1e68db1b1` adds typed component record-fan-out and pending-window overload, preflights every target window before mutation, and retains unique pending-record accounting until the last window reference releases. Exact public commits `62cf272118a8c3dad2bbfe1fd1d9c62c4453194b` and `3e65aa891965d6eb26eb3033bf130fb9af0b02c6` add a component-only priority-first tee with zero-wait full/closed dispositions, independent persistence, typed branch failure, cancellation-safe durable admission, maximum-in-flight refusal, bounded drain, non-cancellable blocking-write limits, open-ledger timeout, and explicit non-guessing recovery. Exact public commit `30af8710fa08e7cb523d0846705308548f3dd1f0` composes that tee under local mocks: any non-success branch pair stops intake without retry/reconnect, cancellation after admission drains without acquisition commit, cancellation during admission requires recovery, and normal shutdown requires an exact ledger/capture cross-check. Exact public commit `4258be51cb0426d22fb22a2db90eb1a173b472c1`, merged through PR #119 at tree `a77dc60ef605adeb9571ad5583fa544d996d56e8`, adds local reservation-aware multi-inflight admission, exact active-temporary ownership, pre-admission record/byte/file/space refusal, an ordered permanent loss barrier, truthful caller-cancellation/storage withholding, blocking-work activity after async abort, draining shutdown, retained-orphan failure, and exact final/capture cross-check. The released provider path remains serial and does not construct this component. |
| SC-RA-07 | Clock domains cannot be conflated | partial | UTC and monotonic types are distinct with compile-fail evidence. Exact commit `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` distinguishes the selected window UTC basis, each slice's observed UTC grid/phase/residual/precision, and monotonic assembly observation/deadline; finalization compares semantic window ordinals rather than phase-shifted instants. Exact public commit `d709c264d928fcdc5d1498ca705c78512c19f12d`, merged through PR #107 at `5a4b5e87a11093859c5006d605511e3fd2e79fbf`, tree `e05106d2c181716bcdc81560c79b46d4bc3880a6`, adds strict schema-3 station-product timing with contiguous process-monotonic observation accumulation, preprocessing compute, adapter handoff, adapter compute through completed refinement, and arrival-to-product total plus separately typed UTC boundaries. Legacy scalars must agree exactly, schema-1/2 readers remain available and cannot smuggle current timing, and a behind-frame adapter clock fails before station state advances. A versioned client-local transit record preserves replay generation and client validation UTC and refuses a measured duration without observed publication, disciplined endpoint clocks, uncertainty bounds, and exact UTC agreement. Exact public commit `6030720f5af8ce14743282c5399a8ecb2470d65a`, merged through PR #113 at `d27e065b760911cadd4cee7e3783741c2714d117`, tree `aa3bd1ef95812357c614387d32f6d933c0d48fc6`, advances the local protocol to version 3 and requires a typed state-message writer-admission record on snapshots and deltas while retaining strict protocol-1/2 readers. Draft preflight precedes the clock read; clock failure or monotonic backstep writes no state frame; writer timeout remains distinct from delivery; and committed state reconnects through a publication-stamped snapshot. The console retains replay generation, host-unqualified backend publication, and client validation as separate boundaries and reports one-way delivery as unavailable. The complete exact-tree 1,468-test/252-Python/28,107-fuzz gate passes. Backend/client clock discipline, monitored cross-process delivery, external signed publication, and device render/audio boundaries remain unimplemented, so no live latency claim exists. |
| SC-RA-08 | Typed source identity, units, calibration, orientation, provenance, provider | partial | Exact commit `c13ac35a298db305156ef63579d607c003417255` cross-checks capture, SeedLink, decoded miniSEED, canonical FDSN source, exact complete-record epoch, rate, StationXML snapshot, response, unit, calibration, and retrieval provenance while preserving digital samples and typing supported scalar-sensitivity physical series. Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` adds provider/endpoint-bound instrument-group identity, preserves every component's exact epoch/provenance, and validates StationXML orientation geometry. Exact commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` retains the bounded project-owned response-stage model with parser, snapshot, decoded-response, full-model, and stage hashes plus units, sensitivity, gains, transfer parameters, and decimation. Exact commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` makes one exact analog two-origin-zero/two-stable-pole subset causally correctable with sensitivity/epoch/response/coefficient/value lineage and explicit unavailable reasons. Exact commit `02058bac2c52173b7f1946801bd906fe0613b33c` retains the corrected-input hash, FIR hash, exact input/target rates and ratio, UTC grid, group delay, validity, unit/response/epoch basis, and resampled-value hash for supported integer downsampling. Exact commit `bbcd6783a4b8378bf5324fde9d084a2e227cecc9` retains each sorted input source and channel label, exact StationXML azimuth/dip and metadata epoch, direction row, response/correction/resampling basis, unit, rate, grid, group delay, intersected validity, determinant, condition number, uncertainty availability, geometry/input/output hashes, and separately typed canonical-axis values. Exact commit `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` retains each component slice's observed grid/phase/precision/residual and every internal sample, metadata snapshot/epoch, response, rate, session, and encoding boundary; no rejected processing-basis transition can silently materialize under the representative record. Exact commit `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8` joins a named waveform source/rate/UTC instant to exactly one half-open StationXML epoch and retains acquisition, snapshot, epoch, decoded/retained response, decoded-stage, evaluated-coefficient, and cumulative-chain hashes. Exact commit `e2f062815b7392f7f45d637e310b3ee9ae28f025` retains registered full-response target/root/SOS/FIR identities, coefficient hashes, validation metrics, exact native unit, startup, declared correction, equalization delay, and signed residual timing for `0/4`, `2/4`, and `4/6` families. ADR-0055 registers one atomically active immutable live snapshot, per-record pinning, identical-content freshness confirmation, exact staleness, failure retention, and explicit forward-only rollback without authorizing provider access. Exact public commit `363c33632ad5f9e30d471ca42c29ca981f3ec0e9`, merged through PR #108 at `94f946331bea00352e331a7d0f5b0f0b68813921`, tree `3b55dc6e7fc41bfa1f06867b076cb766e7fdde10`, implements the bounded process-local registry, binds provenance UTC to retrieval monotonic time, rejects mismatched/out-of-order/stale/incomplete/capacity candidates atomically, retains fixed-size state/transition/pin evidence, and drives a verified capture through exactly one pinned snapshot with no fallback. Exact public commit `4893f3a98031f40926f34575564d902d1f249786`, merged through PR #109 at `646e2c853892c35a3ff9463b42a955011621134f`, tree `b05f7470267b617409d9a990e528c5740ceb241c`, adds create-only content-addressed StationXML bytes, strict first-admission manifests, read-back re-admission, deterministic hash-chained transition records, streaming active-version/content continuity verification, explicit count bounds, and rejection of tampering, incomplete stores, absent successful snapshots, gaps, and immutable conflicts. Exact public commit `18e1a47328f67fb67942c4d0b6b2061614e6df00`, merged through PR #110 at `c5a0905c945e3195409e404286172e549241d503`, tree `f8f971c41fa145083ae42e3671a8615e6508bb0f`, composes the accepted bounded HTTPS transport with exact request/profile identities, fresh deadlines, strict response/admission rules, durable schema-2 attempt/transition evidence, and visibility only after snapshot/transition read-back; injected local fixtures cover typed transport, HTTP, media, bounds, parser, registry, and storage failures plus mixed schema-2 retrieval/schema-1 rollback chains. Exact public commit `38b9bd4835941125f959ab02db638f8afd135b37`, merged through PR #111 at `688ce0ab1695440a36d71cf7299d4d24c8850842`, tree `5299df88c9b52b1dd5fa56fc8e4d49e2c100b3f6`, adds disabled-by-default `eewd` ownership of a separately bounded pin-before-normalization queue after durable capture, exact manifest and pin re-verification, typed staleness/overload/failure state, draining shutdown, forward-only rollback for future pins, restart-unavailable behavior, and refusal of network-labelled transport before execution. Eight injected fixture tests preserve every raw capture through metadata failure and overload; no provider was contacted. Exact public commit `b5acef794b0645a9eb2e9650c31230d735aa4360`, merged through PR #112 at `c06f1c84d4cec2dda29329e2ca57681342220ef6`, tree `584ab9c76ddb1000c7631312347ebcdd56656785`, adds the caller-supplied hash-pinned StationXML 1.2 XSD reference without redistributing schema bytes or adding a production dependency. Thirteen project-authored cases cross-check the Rust semantic boundary: 2 XSD-valid/admitted, 2 XSD-valid/project-rejected, 9 XSD-invalid/rejected, and zero XSD-invalid/admitted. The first cross-check exposed and corrected root `Source`/`Created` sequence and undeclared-child admission, advancing the parser identity to `stationxml-rs/0.2.4+eew-preflight/2`. The complete exact-tree 1,460-test/252-Python/28,107-fuzz gate passes. Provider authorization and live retrieval evidence, downstream scientific product integration, broader unregistered response support, and complete station health remain unimplemented. |
| SC-RA-09 | Unsafe code confined to reviewed boundary | implemented | Workspace forbids unsafe code; no FFI crate exists. |
| SC-RA-10 | No global mutable state or undocumented singleton | implemented | Ownership and explicit handles are used in current code. |
| SC-RA-11 | Separate event lifecycle and alert-action state machines | not_implemented | Iteration 10 after event/product foundations. |
| SC-RA-12 | Raw evidence separate from semantic decision ledger | partial | Immutable raw capture is separate by design; no semantic ledger exists. |
| SC-RA-13 | Scientific results trace to exact records/models/coefficients/config | not_implemented | No scientific result or canonical decision trace exists. |

## Acquisition and data streams

One experimental configured SeedLink waveform-input class now reaches exact
immutable capture and post-capture miniSEED admission. It is a single-station
development profile, not a scientifically admitted or operationally qualified
stream class. The older audit-only SeedLink INFO probe remains separate.

| ID | Required stream or capability | State | Current evidence or remaining work |
|---|---|---|---|
| SC-AD-01 | SeedLink and miniSEED waveform input | implemented | ADR-0027 and exact code commit `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8` provide configured SeedLink 3/4 plaintext/TLS negotiation, bounded frame reads, in-process reconnect/resume, explicit gap/overlap/reset diagnostics, exact immutable capture and read-back before strict miniSEED 2/3 admission, provider/endpoint/session/source/sequence provenance, data age, and shared `eewctl`/`eewd` activation. Exact commit `d9093e8aabdf15d1550bc8cd5e6b8f3d6eab4bfe` adds the official-libmseed 3.5.4 differential gate; exact audit commit `fff200d62ff61eaafacfdbed77165cddbcb85f6c`, merged through PR #156 at `820c3b857db166ffb13a079bbcf041dc2272e061`, tree `1b8defaf4c52ff2fa1ed9ddf3fff535fac72f51a`, extends it to 23 cases with a 200-sample, multi-frame, big-endian miniSEED 2 Steim-2 profile. The project decoder, locked ObsPy, and official libmseed recover the exact authored samples; this is profile-specific component evidence, not universal decoder equivalence. Exact source commit `34a8b25fa593253c00c25a80ea130d726608c183`, merged through PR #157 at `6a22d7553cb0f7c69b0fe1055986f0d39a723ea9`, tree `a3a8d8237c0ab76dfdaf335dbe219b5a9cf58110`, adds ADR-0077's composed project-authored Steim-2-big/INT16-big fixture: production-admitted samples, times, record ownership, and StationXML feed the actual typed Rust artifact and independent locked ObsPy/SciPy evaluator with fail-closed mutations. A preregistration audit found the composed INT16 records were 1,024 bytes while the cited official case was 512 bytes; exact correction commit `2581c7157b54b15835880186f65f73f7efb63777`, merged through PR #158 at `98c3e2dfbc75485779182611e527796be187650d`, tree `ff5da1c0393bf584101c410014557d879c08920e`, makes both composed profiles 512-byte, binds record length in the strict artifact/evaluator, adds a framing mutation, and passes the full local gate before EXP-0014 registration. Exact source commit `ba5883dc3970e317efe603bfe95941816b593fe6`, merged through PR #159 at `9f113c94283bdaf1eb4d00200a52bda4b4993ddb`, tree `109584698f1fe74a1498d8e03a50bcb951c2b94d`, adds a strict no-amplitude header inspection API plus independently cross-checked EXP-0014 exact-profile preflight and value-free planning; unknown profiles, warning-producing secondary reads, flag-semantic changes, mutations, and clobber fail closed. This is exact-profile class-5/6 contract evidence, not natural suitability or universal decode equivalence. Exact commit `c13ac35a298db305156ef63579d607c003417255` rechecks transport sequence and station identity before exact waveform/metadata joining. One private EPOS-France v3 frame remains component-only input evidence. Live metadata integration, process-restart resume, multi-station v3 attribution, and operational qualification remain separate work and claim limits. |
| SC-AD-02 | StationXML metadata | partial | ADR-0027 and `eew-ingest` preflight bounded exact StationXML 1.2 bytes, reject unsafe XML/time/geometry/response structures, panic-contain and cross-check `stationxml-rs` 0.2.4, retain snapshot/retrieval/parser provenance, classify calibration support, and index non-overlapping start-inclusive/end-exclusive channel epochs. Exact commit `c13ac35a298db305156ef63579d607c003417255` resolves one admitted waveform's complete interval against exactly one canonical-source epoch with no nearest-epoch or cross-snapshot fallback. Exact commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` retains a project-owned response model that exposes no parser-crate types in every response-bearing epoch, including sensitivity, normalized units, numeric stage order, gains, poles/zeros, coefficients, FIR, decimation, and exact snapshot/decoded-response/stage/model lineage. Exact public commit `363c33632ad5f9e30d471ca42c29ca981f3ec0e9` adds deterministic current-content selection, confirmation, per-record pinning, staleness, failure retention, and explicit rollback over already admitted snapshots. Exact public commit `4893f3a98031f40926f34575564d902d1f249786`, merged through PR #109 at `646e2c853892c35a3ff9463b42a955011621134f`, adds bounded content-addressed exact bytes, strict first-admission manifests, create-only/read-back persistence, hash-chained registry transitions, and whole-store verification while preserving restart-unavailable semantics. Exact public commit `18e1a47328f67fb67942c4d0b6b2061614e6df00`, merged through PR #110 at `c5a0905c945e3195409e404286172e549241d503`, tree `f8f971c41fa145083ae42e3671a8615e6508bb0f`, adds an exact profile-bound request adapter with fresh deadlines, strict HTTP/media/admission policy, configured rate enforcement, durable redacted attempt evidence, typed failure transitions, and atomic snapshot/transition-before-visibility ordering. All retrieval tests use injected local fixtures and no provider was contacted. Exact public commit `38b9bd4835941125f959ab02db638f8afd135b37`, merged through PR #111 at `688ce0ab1695440a36d71cf7299d4d24c8850842`, tree `5299df88c9b52b1dd5fa56fc8e4d49e2c100b3f6`, integrates disabled-by-default process ownership into `eewd`, pins after durable capture and before a separate bounded normalization queue, re-verifies the exact capture and pin, refuses unavailable or stale metadata, preserves capture under overload/failure, drains accepted work, keeps restart freshness unavailable, and refuses network-labelled transport before execution. Eight injected fixture tests pass and no provider was contacted. Exact public commit `b5acef794b0645a9eb2e9650c31230d735aa4360`, merged through PR #112 at `c06f1c84d4cec2dda29329e2ca57681342220ef6`, tree `584ab9c76ddb1000c7631312347ebcdd56656785`, adds a bounded network-free lxml/libxml2 reference over 13 project-authored fixtures and cross-checks each result against production admission. The exact 86,162-byte official schema is caller-supplied and hash-checked before fixture access; no XSD is committed because redistribution rights are unknown. The final oracle has zero XSD-invalid semantic admissions after project preflight rejects invalid root order/cardinality and undeclared root children. The exact merged tree passes 1,460 Rust tests, 252 locked Python tests, and 28,107 fuzz-smoke cases with zero skips. Provider authorization and live retrieval evidence, operational metadata qualification, and downstream scientific product integration remain unimplemented. |
| SC-AD-03 | Terrestrial seismic channels | not_implemented | ADR-0026 selects open permanent-network `FR/HH?` channels, and one configured `FR_ABJF:00HH?.D` development frame reaches raw capture and strict miniSEED admission. Generic synthetic seams can normalize and assemble three exact metadata-bound components, but no live France metadata snapshot/triplet, stream support policy, health admission, or scientific admission exists, so no terrestrial scientific stream is supported yet. |
| SC-AD-04 | Strong-motion channels | not_implemented | Current `FR/HN?` and `RA/HN?` metadata plus bounded live `CI/HN?` establish development candidates. The generic StationXML boundary can explicitly classify units/response support, but no selected strong-motion stream is configured, joined, normalized, or scientifically admitted. |
| SC-AD-05 | Borehole channels where available | not_implemented | Region-dependent. |
| SC-AD-06 | Ocean-bottom observations where available | not_implemented | Region-dependent specialized metadata and common-mode model required. |
| SC-AD-07 | GNSS observations/displacement products | not_implemented | Access, latency, geometry, and rights audit required. |
| SC-AD-08 | DAS edge products/arrays | not_implemented | Specialized metadata, edge-product contract, and provider agreement required. |
| SC-AD-09 | External picks and amplitudes | not_implemented | Language-neutral observation schema and provenance policy required. |
| SC-AD-10 | Official/agency event products | not_implemented | Must remain distinct from experimental identity and products. |
| SC-AD-11 | Source-based/direct observed-motion products | not_implemented | Iterations 8-10. |
| SC-AD-12 | Health, latency, timing, and quality observations | partial | Structured acquisition events expose connection attempts, transport failures, reconnects, captured/skipped-overlap counts, sequence dispositions, receipt UTC/monotonic clocks, post-capture data age, miniSEED timing quality/flags, correction, and expected-next-sample time. Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` adds bounded per-channel gap/overlap, metadata/rate/session transitions, duplicate/late records, group eligibility, and value-free counters. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds causal datalogger-flag, encoding-rail, clipping, stuck, spike, adaptive digital-noise, reset, recommendation, and outcome observations. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds value-free causal canonical-component correlation availability, numerical-degeneracy, reset, capacity, lineage, and observation-only recommendation summaries. Exact commit `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` adds a deterministic window timing basis, per-slice raw residual/precision/alignment, ordinal finalization, response continuity, every within-window sample/metadata/response/rate/session/encoding boundary, processing-reset reasons, and typed downstream unavailable observations. The one live proof remains only a 3.5133813 s data-age observation; no long-run station/provider continuity, clock-relation model, durable export, aggregation, SLO, or alerting exists. |
| SC-AD-13 | Deterministic historical and captured replay input | partial | Exact public commit `b18db73d0391b492fa0ef9048537a0a721ee7ec8` verifies and deterministically replays released immutable captures through original-time, integer-accelerated, and explicit-step modes, retains original UTC/monotonic receipt clocks separately from virtual time, and regenerates canonical input-ledger bytes from supplied captures. The archive-derived historical miniSEED adapter with explicit modeled-arrival provenance remains unimplemented. |
| SC-AD-14 | Per-stream support level, admission, metrics, provenance, legal status, fixtures, failures, assumptions | not_implemented | Must be delivered with each selected stream; no placeholder support claim. |

## Capture and deterministic replay

| ID | Criterion | State | Current evidence or remaining work |
|---|---|---|---|
| SC-CR-01 | Capture exact live records with receipt/session provenance | implemented | Exact code commit `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8` captured one 520-byte EPOS-France SeedLink v3 frame through the production `eewctl` path before miniSEED trust, retained UTC and monotonic receipt time plus provider/endpoint/physical-peer/session/source/sequence identity, finalized immutable envelope/chunk/manifest hashes, read the record back before acknowledgement, and independently re-verified the same bytes and hashes with `eewctl provider verify`. Synthetic failure tests cover malformed framing, reconnect duplicate suppression, reset-to-zero, backpressure, read-back failure, and retention denial. Evidence is component-only and does not qualify continuity or operations. |
| SC-CR-02 | Immutable integrity-checked finalized capture | implemented | Atomic no-clobber finalization, hashes, manifests, read-back, corruption and incomplete-write tests. |
| SC-CR-03 | Original-time, accelerated, and step replay | implemented | Exact public commit `b18db73d0391b492fa0ef9048537a0a721ee7ec8` exposes all three modes through `eewctl replay run`; controlled virtual-clock tests prove exact repeated ledger bytes for each mode, reverse time and incomplete execution fail closed, and capture-regenerating verification requires exact canonical output. |
| SC-CR-04 | Delay/reorder/duplicate/loss/corruption/clock/clipping/outage/concurrency faults | implemented | Versioned bounded fault-plan schema `eew.replay.fault-plan/1` implements registered delay, reorder, duplicate, explicit loss, byte corruption, separate UTC/monotonic clock offsets, byte-range replacement, stream outage, and concurrent synthetic identity faults. Exact deterministic tests cover all operations together, drop/delivery semantics, immutable-capture preservation, conflict/range/target failures, fault hashes, and repeated canonical bytes. Byte-range replacement is a transport-fault surrogate, not calibrated sample saturation detection. |
| SC-CR-05 | Deterministic canonical decisions on pinned platform | not_implemented | Canonical input-delivery decisions now exist, but no canonical scientific decision, model/coefficient lineage, degradation decision, or scientific baseline exists. |
| SC-CR-06 | Cross-platform tolerances and decision-boundary behavior | not_implemented | Requires numerical/scientific outputs. |
| SC-CR-07 | Reconstruct complete alert from raw evidence | not_implemented | Raw evidence and an input ledger exist, but no alert or scientific decision ledger exists. |
| SC-CR-08 | Historical replay isolated from prospective results | not_implemented | Requires lineage and evidence stores. |
| SC-CR-09 | Raw-capture spike entry, stop, retention, capacity, clock, security, and evidence contract | partial | `eew.raw-capture-feasibility-plan/1` defines eleven hard go/no-go gates. Exact public commit `055a112134e75ae1ed87b1a00e59fbd303c1567f`, merged through PR #115 at `fa27d1c85f2448d6864c4f33cc5899e8e3d36c0e`, tree `9e4c750845706a19fbcc867a450aad2ecb5cf174`, requires schema-2 finite duration/record/byte/file/staging/reserve bounds for every enabled provider; performs empty-root and quota-aware capacity preflight; rechecks quiet-wait, pre-write, and post-receipt storage; and records a received refused frame. Exact public ledger/tee commits `62cf272118a8c3dad2bbfe1fd1d9c62c4453194b` and `3e65aa891965d6eb26eb3033bf130fb9af0b02c6`, merged through PRs #116/#117 at `565094552a5c0c5137461d5718391ac8ea398704` and `dbcfb385eed8592057e5db70632962a77cf80498`, final tree `74a01b186899f0975ced41293ce710b003bf371a`, add a separate component-only priority-first tee and strict capture-run-ledger v1. One shared record allocation crosses bounded zero-wait branches; every full/closed/failure/shutdown-incomplete outcome is ordered and durable; cancellation and timeout fail closed; recovery never guesses; and persisted capture is cross-checked against full stamped metadata. Exact public commit `30af8710fa08e7cb523d0846705308548f3dd1f0`, merged through PR #118 at `6636fc57b390b4f8f3901cc0b42e7d770c322299`, tree `aa2c01b58928ab541275a972af6e1def7dae8522`, composes the acquisition state machine with exactly one unresolved local-mock tee record while retaining the released serial production adapter. Sequence, resume, counters, waveform observation, `Captured`, and metadata stay behind verified-plus-persisted durable resolution; priority loss retains raw-only evidence; persistence loss has no raw; either loss stops without retry; pre-submit overlap/capacity refusal creates no admission; cancellation and recovery remain non-guessing; and normal shutdown requires exact final/capture cross-check. The exact local 1,518-Rust/251-Python/29,955-fuzz aggregate passes at evidence classes 5/6; hosted run `32980937732` executed zero steps under billing refusal. Exact public commit `4258be51cb0426d22fb22a2db90eb1a173b472c1`, merged through PR #119 at `957124bc6b7f3e571f0bc7103847d449cb22e344`, tree `a77dc60ef605adeb9571ad5583fa544d996d56e8`, implements the local ADR-0062/0063 reservation slice: shared exact format-1 plans, target-bound temporary names, bounded exact inventory, a blocking-worker-owned activity lease, conservative record/original/finalized/file/staging/operator/available-space reservations, multiple unresolved admissions, an ordered loss frontier, cancellation/storage-integrity withholding, non-guessing recovery, retained-orphan failure, and exact normal shutdown. Final format-1 bytes/names and production serial wiring remain unchanged. The exact local 1,542-Rust/251-Python/29,955-fuzz aggregate passes at evidence classes 5/6; hosted run `33131843678` executed zero steps under billing refusal. Exact public commit `86faddf241a7de0bb6a97b35c4dec5b046989b00`, merged through PR #120 at `6a02eb03ed1baa14866078fdf2192da1af8d6b22`, tree `767d7532e5e35099884fe00d465743346c8a6ad2`, implements claim-aware capture-run-ledger v2: mutually exclusive local/live execution context, exact evidence and activation binding, derived provider-contact fact, immutable context-bound chains, non-guessing recovery, exact raw cross-check, strict version-1-preserving dispatch, and four reviewed successor-object seeds. Every complete-exposure, all-boundaries-accounted, science, and warning claim remains false; production configuration, acquisition/tee composition, applications, and the released serial provider path remain unchanged. The exact local 1,552-Rust/251-Python/31,039-fuzz aggregate passes at evidence classes 5/6; hosted run `33135244624` executed zero steps under billing refusal. Exact public ADR-0064 commit `f2753aa64cd3d0f745fc630b2dbd38905a927505`, merged through PR #121 at `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`, tree `efec2d1cbb658d664167d13e42da9810130b7e09`, adds strict bounded acquisition-exposure start/event/final/verification chains and locally composes identity-distinct raw, capture-run-ledger-v2, and exposure roots. It terminally accounts every complete frame, validates duplicate/conflict relations, links exact admission/resolution authorization, blocks commits after loss or storage withholding, invalidates continuity before affected commits return, recovers durable writes without guessing, and performs an exact three-way final cross-check. Production configuration, applications, and the released serial provider path remain unchanged; no provider was contacted; complete exposure and every science, warning, latency, throughput, and operational claim remain false. The exact local 1,575-Rust/251-Python/32,903-fuzz aggregate passes at evidence classes 5/6. Hosted run `33144376094` executed zero steps under the account-payment/spending-limit refusal and supplies no test evidence. The external source/contract review accepted the component-only unit and adds no independent execution evidence. Exact public Package A commit `dbee69d810a167f03fe73a4f92c69009327e407e`, merged through PR #122 at `52cb216210e9bed991983251e78ef9ac4437d525`, tree `d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4`, adds strict 64-KiB configuration schema 3, the bounded `reserved_multi_inflight` contract, fixed identity-distinct raw/ledger roots, empty-state-only preparation, stable filesystem-handle checks, and application refusal before transport construction. The exact local 1,590-Rust/251-Python/34,696-fuzz aggregate passes at evidence classes 5/6; hosted run `33153583336` executed zero steps under billing refusal. Exact public Package B commit `175b259c3f8788efccf2538298c142cf93dffc5b`, merged through PR #123 at `800c44d02216abcc298e98f107f501fc45ceeaf3`, tree `aba7a60fe12f3e280fef83a3b495d8797e0d7789`, adds the single injected transport/session/sequence/resume owner. Every complete frame is serially terminally accounted or admitted; only the ordered durable `acquisition_committed` prefix advances durable sequence, resume, capture counters, or downstream publication; transport failure precedes pending drain; reconnect uses only the durable cursor; and retained pending, wire-identity, and session-identity state is bounded. The exact local 1,607-Rust/251-Python/34,696-fuzz aggregate passes at evidence classes 5/6; hosted run `33161576552` executed zero steps under billing refusal. No provider was contacted and no complete-exposure, scientific, warning, latency, throughput, or operational claim changed. Exact public Package C commit `c70b1bb34337477f51f9f6b9ae611ce1432e9ea0`, merged through PR #124 at `fbe699e60cbd7b72f3c5af8721cf1b5036e595d4`, tree `732026e1ef357c3ec232cbf59b467695581fe92f`, adds the bounded downstream continuity hub and existing `eewd` StationXML consumer. Exact commit and invalidation acknowledgements precede later-generation visibility; mismatch, consumer error, or finite timeout poisons the hub and stops acquisition; queued or active stale StationXML work becomes explicitly unavailable while immutable evidence remains; and seven future consumer kinds remain inert contract slots. Acquisition-exposure capture-admission JSON remains schema `/1`. The exact local 1,614-Rust/251-Python/34,696-fuzz aggregate passes at evidence classes 5/6; hosted run `33165826659` executed zero steps under billing refusal. No provider was contacted and no complete-exposure, scientific, warning, latency, throughput, or operational claim changed. Exact public Package D commit `352ba7b89b4a3ce58770c3ad6be15391e76a0528`, merged through PR #125 at `95054e933fae627ce1607bc17eb2cd7611c26252`, tree `efcd8b6035af329a121d88664e12b07efeea7a72`, adds the injected application finalization and inspect-only restart owner. Clean return requires ordered intake closure, pending reconciliation, strict tee/raw/exposure verification, exact downstream finalization acknowledgement and worker drain, final cross-check, and one immutable topology-bound diagnostic. Restart opens existing roots only and classifies clean, recoverable, corrupt/conflicting, or unknown/unregistered state without mutation; raw loss, ledger/diagnostic tamper, mixed roots, missing final state, worker loss, and stale registered-live shape fail closed. The exact local 1,626-Rust/251-Python/34,696-fuzz aggregate passes at evidence classes 5/6; hosted run `33170642009` executed zero steps under billing refusal. No provider was contacted and no complete-exposure, science, warning, latency, throughput, recovery-mutation, or operational claim changed. Exact public Package E disposition commit `77d71299e60d4f1f97f3c1f468c54a6739a6ff38`, merged through PR #126 at `e787defb7b7af702895d2090e2d7be33eb1c8978`, tree `613136986a79590d55ce81ea91088c193b4bcfab`, records every G01-G11 hard activation gate as no-go. The exact local 1,626-Rust/251-Python/34,696-fuzz aggregate passes at evidence classes 5/6; hosted run `33172747794` executed zero steps under billing refusal. Package E is complete only as a class-6 prerequisite disposition; no provider was contacted and no live campaign began in that phase. On 2026-08-28 the user supplied provider-contact and conditional RT0-start authority. The internal rights refresh hash-binds five current EPOS-France pages, the CC BY 4.0 legal code, and the FR DataCite record, carries the provisional exact ABJF/AGO/ARGR `00HH?.D` set, and records zero SeedLink contact or payload requests. This improves G01/G02/G11 inputs but changes no gate or row state. Exact public activation-reader commit `3eb7bbbb1fa49b164b3eb990717f55bb0d126ff4`, merged through PR #127 at `fb63e366c34b43a92431f468700cd6230b184dde`, tree `f366e117fd0fb0c13968500745cfd00696b1fecc`, adds the canonical 256-KiB-bounded `eew.raw-capture.activation/1` reader, exact G01-G11/reviewer/evidence binding, checked cross-field safety, conservative claims, and a deterministic fuzz boundary while leaving provider execution disabled. The exact local 1,641-Rust/251-Python/35,794-fuzz aggregate passes at evidence classes 5/6; hosted run `33186024171` created 14 jobs and executed zero steps. Internal ADR-0065 and `evidence/reports/2026-08-28-rt0-local-policy-freeze.{md,json}` freeze an exact five-minute-or-shorter/4,096-record/64-MiB-original ceiling, one hot-local tier, 24-hour expiry plus four-hour deletion grace, no backup/sync/upload, role-based ACLs, manual intent/tombstone deletion, fixed metrics/log redaction, eight stop triggers, revocation, and no retry or activation reuse. The local policy subcheck passes without assigning a person or enabling execution. Exact public ADR-0066 source commit `f490d4cd2006725d133bd7f1fdae55a7fae283ed`, merged through PR #128 at `656b6da4d19742e08c2746171fbc5f0fc81fda05`, tree `00a440c9ffe0e28de3f851de92797a8a8716dec3`, adds the bounded compressed closed-chunk format-2 writer/readers with exact opaque payloads, causal observations, content-addressed manifests, checked RT0 arithmetic, and unchanged format-1 readers. Its exact local 1,655-Rust/251-Python/37,059-fuzz aggregate passes at evidence classes 5/6; hosted run `33193801415` executed zero steps. Exact public ADR-0067 source commit `e02805cc039669b672f8fdd0df95b3d2cda37ccc`, merged through PR #129 at `09ad527a63bfbd1bf93844dc81f69b075db49392`, tree `b5352e6690cb9feabd0a855d3ede5be0a5a68846`, adds activation-bound canonical control/result/metrics/revocation/deletion/tombstone readers, immediate-prior lifecycle enforcement, registered storage-digest matching, and output/retention-only no-clobber/read-back writers. Its exact local 1,662-Rust/251-Python/38,362-fuzz aggregate passes at evidence classes 5/6; hosted run `33203579153` created 16 jobs with zero steps. The row remains partial: named accountable rights review, an immutable activation instance, incremental registered-live format-2 ownership, the individually addressed deletion executor, application logging/emission, reference-host capacity and long-run clock/continuity drills, real abrupt-process-exit recovery, named incident/operations ownership, owned sanitizer evidence, and independent review remain absent. No provider was contacted; no live campaign or complete-exposure claim is authorized. |

## Waveform normalization and station health

| ID | Criterion group | State | Current evidence or remaining work |
|---|---|---|---|
| SC-WN-01 | Three-component grouping, orientation, epochs, units, response | partial | Exact commit `c13ac35a298db305156ef63579d607c003417255` joins a verified admitted record to exactly one complete StationXML epoch, preserves counts, and types supported scalar-sensitivity SI values without claiming response removal. Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` assembles exact snapshot/provider-bound channel families, retains each component and epoch unchanged, validates Z/N/E and rotated 1/2 geometry, and emits explicit eligibility. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds bounded causal digital channel-health summaries without transforming samples. Exact commit `e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98` adds a product-reachable, explicitly configured, zero-lookahead Butterworth passband over typed sensitivity samples with exact coefficient/epoch/response provenance, visible warmup/reset/unavailability, value-free output, atomic bounds, and a pinned SciPy 1.18.0 differential fixture; every output says response removal is false. Exact commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` retains the bounded project-owned response-stage chain, deterministic full-model/stage lineage, and fixed-size value-free product observations while preserving unsupported states. Exact commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` adds a separately typed, sensitivity-anchored, passband-limited correction for one registered analog two-origin-zero/two-stable-pole subset, with explicit warmup/reset/unavailability, atomic bounds, value-free lineage, and pinned SciPy coefficient/output/state/frequency comparison. Exact commit `02058bac2c52173b7f1946801bd906fe0613b33c` adds stable causal identity and exact-integer downsampling of supported corrected values, with exact rate/grid/delay/validity/reset semantics, atomic bounds, value-free lineage, and a pinned SciPy FIR/output/frequency fixture. Exact commit `bbcd6783a4b8378bf5324fde9d084a2e227cecc9` adds a product-reachable, separately typed canonical `Z(up), N, E` transform derived only from exact StationXML azimuth/dip, with source-sorted direction rows, a bounded closed-form inverse, explicit determinant/conditioning/handedness/uncertainty, exact validity intersection and lineage, no label inference or fallback, atomic bounds, and analytical identity/horizontal/oblique comparisons. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds a product-reachable, separately typed causal rolling centered zero-lag correlation observation over valid canonical vectors, with exact pair order, basis/grid/segment/value lineage, numerical-degeneracy guards, visible reset/unavailability, atomic bounds, analytical comparison, and no automatic weighting. Exact commit `beb5ae110219ce4be267309183dfcff1e68db1b1` bounds record-to-window fan-out and total retained windows, preflights multi-window insertion atomically, and keeps unique pending-record counts until the last window reference releases. Exact commit `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` makes within-window timing residuals and processing-basis transitions explicit and withholds continuous materialization on disagreement. Exact commit `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8` makes digital-chain admission epoch-bound, family-safe, resource-bounded, nested-grid checked, and individually delay-checked. Exact commit `e2f062815b7392f7f45d637e310b3ee9ae28f025` adds a deterministic bounded full-response correction for the registered `0/4`, `2/4`, and `4/6` families, directly validates the analog-plus-digital response, retains native units and exact lineage, propagates startup/equalization/residual timing, and passes all six exact open-development targets plus independent SciPy and registered fault cases. Representative natural detector frames, broader unregistered response families, regional passband selection, and calibrated downstream use remain unimplemented. |
| SC-WN-02 | Separate causal and finalized processing | partial | Exact commit `e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98` emits a separately identified causal passband representation with zero lookahead, frequency-dependent phase, explicit validity/warmup, exact derived coefficients, and unchanged original samples. Exact commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` adds an independently identified causal corrected representation while preserving counts, scalar-sensitivity values, and passband-only values. Exact commit `02058bac2c52173b7f1946801bd906fe0613b33c` adds an independently identified zero-lookahead causal resampled representation with explicit linear-phase group delay while preserving every prior representation. Exact commit `e2f062815b7392f7f45d637e310b3ee9ae28f025` extends the causal corrected representation with a registered seven-sample equalization delay, signed residual timing, zero lookahead, and a 30-second visible post-reset invalid interval for bounded full-response families. No finalized/noncausal processing counterpart, comparison, or product exists. |
| SC-WN-03 | Detect gaps, overlaps, timing anomalies, clipping, saturation, stuck/noisy channels, metadata failures | partial | Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` deterministically reports per-channel gaps/overlaps, sample-rate and transport-session changes, metadata epoch/snapshot changes, duplicates, late records, geometry faults, and missing components under bounded deadline/overload behavior. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds exact miniSEED 2 datalogger quality flags, explicit miniSEED 3 unavailability, integer encoding-rail contact/repetition, exact-value stuck runs, a causal trailing spike state, and a bounded prior-record digital standard-deviation baseline with visible reset/recovery. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds bounded causal centered zero-lag canonical-component correlation observations with explicit warmup, constant-axis, upstream-unavailable, reset, capacity, rollback, and no-inference states. Configured physical instrument rails, complete datalogger support knowledge, feed-staleness timers, representative natural records, independent scientific comparison, causal common-mode diagnosis, and calibrated thresholds remain incomplete. |
| SC-WN-04 | Station health affects downstream weighting | partial | Exact commits `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` and `2d260ab96b220991319dee2633cee871e62e61a1` emit structured eligible/degraded/ineligible states and categorical `no_restriction`, `downweight`, or `exclude` recommendations. Exact commit `bdcb784466590ba315a1c3eebb38030040bd076c` makes bounded station/provider aggregation product-reachable while preserving current/stale/never-observed exposure and reasons over exact station-instrument paths and declared dependencies. No calibrated numeric weight or detector/associator/source/ground-motion/policy consumer exists, so scientific weighting remains incomplete. |
| SC-WN-05 | Unknown units/calibration cannot become physical measurements | implemented | Exact commit `c13ac35a298db305156ef63579d607c003417255` emits physical values only for admitted finite positive scalar sensitivities mapping `COUNTS` to typed `M/S**2`, `M/S`, or `M`; unknown/missing/unsupported units, response, sensitivity, or non-finite conversion preserve original digital samples in a structured non-physical state. Registered class-5/6 tests and the product CLI prove no silent unit fallback. |
| SC-WN-06 | Specialized OBS/DAS metadata and dependency models | not_implemented | Region-dependent later tracks. |
| SC-WN-07 | Common-mode cable/clock/provider/power/landing/interrogator dependencies | partial | Exact commit `bdcb784466590ba315a1c3eebb38030040bd076c` adds caller-declared bounded transport-path, clock, power, cable, landing, and interrogator identities plus provider/endpoint/network aggregation. It never infers a dependency or cause from waveform correlation and emits no numeric weight. Live dependency registries, daemon integration, representative outage evidence, causal-attribution limits, and downstream use remain incomplete. |

## Scientific processing

All rows below are `not implemented` except SC-SP-01, which is `partial` for
the record contracts, bounded state, and synthetic invariants its own
destination note permits in parallel with DSP Gate A. Starting the rest before
Iteration 0 exits would violate the canonical build order.

| ID | Criterion group | State | Canonical destination/prerequisite |
|---|---|---|---|
| SC-SP-01 | Transparent classical causal detector | partial | `eew-detect` implements recursive STA/LTA and explicitly named `baer-kradolfer-recursive` candidate methods under one invariant suite, bounded AIC onset refinement, and distinct P/S assessment paths. Every shipped threshold carries `ThresholdBasis::Unselected`; no test or report selects a method or claims accuracy, sensitivity, or warning time. `eew-station` connects production `DetectorInputFrame` values to the narrow detector layer while retaining source, metadata epoch, units, sample grid, eligibility, clipping/saturation, reset lineage, stage identities, observation wait, and measured adapter compute time. Synthetic miniSEED integration proves packetization invariance, station isolation, mutually exclusive P/S declarations, stable product identity, candidate-to-pick lineage, and publication as `DetectionObservation` and `PhasePick` envelopes through the authoritative backend ledger. Exact public commit `8dd04c0a0db6e575c512d1541ffe5cc67d269519` moves the language-neutral record readers into `eew-products`, preserves released schema-1/source-path readers, requires schema-2 threshold/refiner/exact-contributor provenance, binds candidate identity to the complete station representation, and makes both products inspectable in the native console without creating an event. Exact public commit `e01cd6f60a362e12f9435eaf79adf611ac920869` aligns those products to waveform lanes only by exact contributors and candidate identity, positions them by their observation times, and withholds them until causal product creation. Exact public commit `d709c264d928fcdc5d1498ca705c78512c19f12d` requires schema-3 disjoint station-product timing through completed refinement, preserves strict schema-1/2 readers, binds all retained legacy timing scalars, and shows typed intervals in the console without a latency claim. No natural-waveform comparison, real-data tuning, calibrated threshold, protected evaluation, baseline selection, association, or event claim exists. |
| SC-SP-02 | Justified learned/advanced challenger with continuous-noise evaluation | not_implemented | Iteration 4 after the classical development benchmark, DSP Gate B, and one frozen primary protected registration. |
| SC-SP-03 | Calibrated P/S uncertainty, false picks per station-hour, difficult-condition tests | not_implemented | Iterations 3-4. |
| SC-SP-04 | CPU fallback, bounded batching delay, reproducible models | not_implemented | Required with any production learned inference. |
| SC-SP-05 | Multiple simultaneous probabilistic event hypotheses | not_implemented | Iteration 5. |
| SC-SP-06 | Event birth/update/split/merge/supersession/cancel/retire/expire | not_implemented | Iterations 5 and 10. |
| SC-SP-07 | Duplicate/merge, edge, and teleseismic association tests | not_implemented | Iteration 5 registered corpus. |
| SC-SP-08 | One canonical event-identity authority; no station-count-only alert eligibility | not_implemented | Iterations 5 and 10. |
| SC-SP-09 | Fast regional locator and global/out-of-region fallback | not_implemented | Iteration 6 after region selection. |
| SC-SP-10 | Versioned travel-time models/corrections and calibrated source uncertainty | not_implemented | Iteration 6. |
| SC-SP-11 | Catastrophic-error, poor-geometry, offshore/edge tracking and refinement path | not_implemented | Iteration 6. |
| SC-SP-12 | Time-dependent magnitude distribution and correlated evidence | not_implemented | Iteration 7. |
| SC-SP-13 | Explicit saturation/clipping/incomplete/growing states and large-event sentinel | not_implemented | Iteration 7. |
| SC-SP-14 | Separately inspectable finite-fault, geodetic, point-source, and direct-motion tracks | not_implemented | Iterations 7-10; region/data dependent. |
| SC-SP-15 | Source-based PGA/PGV/SA/intensity products | not_implemented | Iteration 8. |
| SC-SP-16 | Direct observed-motion path independent of association | not_implemented | Iteration 9. |
| SC-SP-17 | Site response, separate observed/predicted provenance, calibrated uncertainty | not_implemented | Iterations 8-9. |
| SC-SP-18 | Distinct MMI/JMA/finalized/causal/long-period semantics | not_implemented | Region decision plus Iterations 8-9. |
| SC-SP-19 | Explicit ground-motion product fusion policy | not_implemented | Iteration 10 after independent track evidence. |

## Alert policy, distribution, desktop, and post-event products

| ID | Criterion group | State | Current evidence or remaining work |
|---|---|---|---|
| SC-AP-01 | Probability/arrival-based regional or site policy | not_implemented | Iteration 10. |
| SC-AP-02 | Separate human, fixed-asset, and protective-action policy classes | not_implemented | Iteration 10; R5 remains a separate program. |
| SC-AP-03 | Issue/update/escalate/expand/downgrade/cancel/expire with hysteresis | not_implemented | Iteration 10. |
| SC-AP-04 | Exact policy/science provenance and separated outcome metrics | not_implemented | Iteration 10 ledger and evaluation. |
| SC-AP-05 | Distinguish physically unwarnable sites from software failures | not_implemented | Iteration 10 evaluation. |
| SC-DP-01 | Versioned language-neutral internal schemas for all products/health | partial | `eew-protocol` provides the common language-neutral envelope and product-kind boundary. Exact public commit `8dd04c0a0db6e575c512d1541ffe5cc67d269519` places detection-candidate and phase-pick schema-2 readers in neutral `eew-products`, preserves immutable schema-1 readers, and rejects unsupported or incomplete current payloads. Exact public commit `2355f13e809477014d35cdb3b17bbade0cf7cce1`, merged by PR #79 as main `e654c6371c81330b903b1de18a6525e35647b5de`, adds canonical local protocol/product-envelope v2, executes retained strict v1 schemas/vectors/readers, and adds bounded monitored-site commands/state plus explicit value-free site-impact-unavailable contracts. Exact public `9f1e67f289034a8854df55f3e7df025b5cf29f67` strictly projects those site schemas in the console, verifies envelope/payload identity and revision, and withholds duplicate site identities or multiple impact statements rather than selecting silently. Complete schemas and conformance evidence for every health, hypothesis, magnitude, intensity, decision, available site-impact, and external-distribution product remain absent. |
| SC-DP-02 | Ordered, idempotent, expiring revisions with stable IDs/provenance/uncertainty | not_implemented | Iteration 11. |
| SC-DP-03 | Signing, replay protection, reconnect, and state recovery | not_implemented | Iterations 11 and 13; keys/operator externally blocked for activation. |
| SC-DP-04 | Appropriate external adapters without dictating internal model | not_implemented | Iteration 11, consumer-driven. |
| SC-DP-05 | Distribution latency separate from scientific latency | not_implemented | Iteration 11. |
| SC-UI-01 | Alert engine independent of visible UI and survives UI closure | partial | `eewd` is an authoritative background process and `eew-console` is a separate native client projection with tested disconnect/reconnect and stale-state behavior. The notification presentation seam is closed by default and no scientific alert engine, operating-system delivery service, restart-persistent decision router, or qualified UI-independent alert path exists. |
| SC-UI-02 | Saved locations/policies and lifecycle/uncertainty/provenance/status UI | partial | Exact public commit `8dd04c0a0db6e575c512d1541ffe5cc67d269519` renders detection/pick envelope lifecycle, revision, uncertainty, confidence state, exact input, detector/picker/refiner, threshold, reset, and latency provenance plus payload-refusal status. Exact public commit `2355f13e809477014d35cdb3b17bbade0cf7cce1` adds the bounded backend registry, explicit session/local-file policy, uncertainty/source retention, optimistic edit/delete lifecycle, coherent site/unavailable-impact products, and privacy-safe diagnostics. Exact public `9f1e67f289034a8854df55f3e7df025b5cf29f67` plus provenance correction `3991eddb55512e42e3574c475ebdd170b1880359`, merged through PR #81 as final main `8c46fea1c95d6540f322a2a8c820ca77078c2921`, adds the client-local manual/map-click draft, explicit save/persistence choice, typed site/unavailable-impact projection, live marks/inspector/edit/two-step-delete/select controls, stale/reconnect refusal, and selection-gated exact accessibility. Available site impact, later scientific/decision product states, OS/geocoder consent, and broader export/preview policy remain absent. |
| SC-UI-03 | Distinguish product/source types and expose P/S arrivals | partial | The native console already distinguishes source/ground-motion product bases and modeled P/S arrival fields. Exact public commit `8dd04c0a0db6e575c512d1541ffe5cc67d269519` separately labels station detection candidates and P/S/indeterminate phase-pick families, joining a pick only through explicit candidate identity and adding no event/map mark without authoritative geometry. Exact public commit `e01cd6f60a362e12f9435eaf79adf611ac920869` adds detection/P/S/indeterminate waveform markers with non-color geometry, explicit withdrawal, numeric uncertainty brackets, and persistent no-event/no-warning scope. Future multi-track source products and full product-chain comparison remain absent. |
| SC-UI-04 | Full-screen, audio, speech, device-change, sleep/wake behavior | not_implemented | Iteration 12 with accessibility and platform tests. |
| SC-UI-05 | Replay/scenario and waveform/health/latency/disagreement inspection | partial | Backend-owned replay/seek/step, bounded waveform viewports, feed health/data age, product ledger, source-basis disagreement, and diagnostics are product-reachable. Exact public commit `8dd04c0a0db6e575c512d1541ffe5cc67d269519` adds station detection/pick provenance and latency inspection in Products and Stations. Exact public commit `e01cd6f60a362e12f9435eaf79adf611ac920869` synchronizes exact-source markers to waveform observation time and product-creation availability, preserves lifecycle and uncertainty, and omits rather than edge-pins out-of-window evidence. Exact public commit `1b50480f55871a508932927d8b6aa65933c4c26b` makes the fitted map camera a retained presentation-only state with one-scale fit, locally owned scale bar, multi-grid alignment, and typed unsupported geometry rather than a silent fallback. Exact public commit `fba6036a9aae0d1a7186669eb254d9739eb9d762` adds bounded exact offline context, source/hash/attribution status, a context toggle, one-entry projected cache, and failure-isolated no-basemap continuity without altering science. Exact public commit `01b39d9fb709b13e511128ea58c9e67af4175a3f`, merged by PR #78 as main `980f4308bc37b351124466fcf5e9296f303444b9`, adds bounded pointer/keyboard pan, zoom, fit/follow restoration, visible controls, deterministic cache replacement, a collapsible map-side column, and a persistent fixed-domain product key while preserving native product geometry. Exact public commit `2355f13e809477014d35cdb3b17bbade0cf7cce1`, merged by PR #79 as main `e654c6371c81330b903b1de18a6525e35647b5de`, makes monitored-site configuration and value-free site-impact unavailability product-reachable through versioned commands, snapshots/deltas, restart, reconnect, privacy deletion, and aggregate diagnostics. Exact public `9f1e67f289034a8854df55f3e7df025b5cf29f67` adds revision-exact console site inspection, live backend-ID marks, explicit unavailable/no-numeric-value impact, and local draft/mutation status without sampling the scientific field. Exact public `24a6b39573f9b3076173fc21ae513b161f05adf6`, merged by PR #88 as main `32f39ebec1e0cd6579e523dea3a684fbc169072a`, improves the existing live field with scale-dependent coalesced native-grid boundaries, fixed-domain perceptual separation, context/science paint priority, and lower-density supporting chrome without inventing an intensity product or new topology. Realistic product-rate/long-session testing, detailed local context, and the later scientific/decision chain remain absent. |
| SC-UI-06 | Keyboard/screen-reader/contrast/scaling/non-color accessibility | partial | Existing console tests cover named keyboard controls, screen-reader text, contrast tokens, non-color map encodings, and supported UI scales. Exact public commit `8dd04c0a0db6e575c512d1541ffe5cc67d269519` proves the station detection/pick scope and provenance reach the accessibility tree in both views. Exact public commit `e01cd6f60a362e12f9435eaf79adf611ac920869` adds marker shapes, deterministic grayscale-safe raster coverage, complete per-lane AccessKit equivalents at scales 1.0/1.25/1.5, visible click/keyboard focus, and a 1440×900 Windows physical-display check. Exact public commit `1b50480f55871a508932927d8b6aa65933c4c26b` adds the map profile, center, logical scale, DPI, no-basemap state, presentation-only authority, and typed refusal as an AccessKit textual equivalent; a Windows replay-end/maximize check confirms the camera refits while retaining center. Exact public commit `fba6036a9aae0d1a7186669eb254d9739eb9d762`, finalized by accessibility follow-up `0d09817d52f5b4753528f129ef3f146cbe40d0cb`, exposes full context source/version/hash/attribution, display-only and no-network status, loading/off/unavailable behavior, class-preserving solid/dashed/dotted/dash-dot legend text, and every retained place name in deterministic order as a placement beneath science. Exact public commit `01b39d9fb709b13e511128ea58c9e67af4175a3f` adds declared keyboard camera actions, named visible map controls, named collapse/restore affordances, exact binary-golden integrity checks, reduced qualification texture, and a physical exact-package glyph review for five western North American places. Exact public `9f1e67f289034a8854df55f3e7df025b5cf29f67` adds named site controls, aggregate coordinate-omitting default text, complete exact selected-site text, and grayscale-safe selected/inactive diamond geometry; corrective `3991eddb55512e42e3574c475ebdd170b1880359` proves keyboard focus traversal cannot silently quantize or relabel a map pick. Exact public `24a6b39573f9b3076173fc21ae513b161f05adf6` retains named keyboard collapse/restore while making the complete right column default-collapsed behind a visible labelled restore tab, preserves non-colour qualification and actual-grid boundary geometry, refreshes exact color/grayscale goldens, and passes a one-machine 1440×900 AccessKit/physical check. Independent assistive technology, supported-platform, device, and representative-user review remain absent. |
| SC-UI-07 | Never present stale/expired alerts as current | not_implemented | Iterations 11-12 conformance tests. |
| SC-PE-01 | Warning and later impact products remain separate | not_implemented | Later product lifecycle. |
| SC-PE-02 | Post-event products cannot rewrite alert record | not_implemented | Immutable ledger required. |
| SC-PE-03 | Final products labeled and original-time evaluation preserved | not_implemented | Ledger/replay and post-event schemas required. |

## Reliability, security, observability, and gates

| ID | Criterion | State | Current evidence or remaining work |
|---|---|---|---|
| SC-RS-01 | Critical health, latency, data-age, queue, failure, and version metrics | partial | Structured local/acquisition health includes provider/endpoint/session identity, connection/reconnect/failure counters, sequence dispositions, bounded-queue rejection, receipt clocks, and per-record post-capture data age. Exact commit `ad8423fa10e1279b6404bbc6048dbb3b5cf077d9` adds value-free component input dispositions, eligibility/reason summaries, bounded-state sizes, duplicate/late/overload/reset counters, and emitted-window outcomes. Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds versioned saturation/clipping/stuck/spike/noise, health-level, recommendation, reset, and tracked-state counters. Exact commit `e0bb82b55a1b2cdc82cc05f16aa8589f48eb4a98` adds value-free passband availability, validity/warmup, reset, input/output hash, sample, capacity-rejection, and tracked-stream observations. Exact commit `ec1c6b7a8ab5ce60d62c460a0fe8b5c8dfd9787b` adds fixed-size response schema/parser/hash, stage-family, gain, and decimation observations without exposing response arrays. Exact commit `5faf60669584d40b37f36527d18ce6fd6ebf9f5c` adds response-correction availability/reason, validity/warmup, reset, input/output hash, response/basis/coefficient lineage, response-removal, sample, capacity-rejection, rollback, and tracked-stream observations. Exact commit `02058bac2c52173b7f1946801bd906fe0613b33c` adds resampling availability/reason, exact rate/ratio/grid/delay, validity/history, reset, FIR/input/output hash lineage, response-removal, sample, capacity-rejection, rollback, and tracked-stream observations. Exact commit `bbcd6783a4b8378bf5324fde9d084a2e227cecc9` adds orientation availability/reasons, determinant, condition number, handedness, uncertainty availability, direction geometry and hashes, intersected validity, upstream reset, input/output counts, capacity rejection, rollback, and stateless-transform observations. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds component-correlation availability/reasons, fixed pair order, normalized centered energies, exact analysis span/basis/input/observation lineage, reset/discard counts, sample/group/capacity/rollback statistics, and explicit no-automatic-weight semantics. Exact commit `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` adds versioned window timing-basis, per-slice residual/precision/alignment, internal-boundary and processing-reset observations plus health/filter/correction availability and reset counters for rejected continuous input. Exact commit `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8` adds versioned epoch-bound digital-chain target, family/rate/resource/numerical resolution, per-stage delay, complete lineage, and all-limit verdict observations. Exact commit `e2f062815b7392f7f45d637e310b3ee9ae28f025` adds versioned correction family/candidate, root/SOS/FIR lineage, dense-grid and transient verdicts, startup/equalization/residual timing, cache/state reset, capacity rejection, and rollback observations. Durable metric export, aggregation, station/model/client dashboards, SLOs, and paging do not exist. |
| SC-RS-02 | Model divergence and stream-quality shift observability | partial | Exact commit `2d260ab96b220991319dee2633cee871e62e61a1` adds a bounded causal per-stream baseline over prior accepted digital sample standard deviations and exposes elevated/quiet ratios after explicit warmup, resets, and adaptation limits. Exact commit `28acf652f32e2b0b168904df485197f7568185c9` adds a bounded causal relationship observation over canonical component pairs, while explicitly declining a health class or automatic weight. These are useful class-5/6 stream-quality observations, but they have no representative continuous-data calibration, station/provider aggregation, durable alert, common-mode cause model, or model-divergence consumer; one live input frame remains insufficient. |
| SC-RS-03 | Server/gateway/client/disk/GPU/network failure tests | partial | Disk/storage and local channel failures plus deterministic DNS/connect/deadline, generated-CA TLS, plaintext, certificate, HTTP framing, HTTP policy, cookie-name, strict temporary-output, registration-window, evidence-tamper, unregistered-output, and dirty-worktree faults exist for audit-only tooling. Consumed live versions 2-4 demonstrate append-only fail-closed HTTP/parser evidence and zero retries. Versions 3 and 4 prove candidate isolation after GeoNet HTTP 400; version 4 continues through all four GEOFON requests, validates 138 rows, handles two 204 responses, durably reads back the result, and retains no raw body. ADR-0018's France documentation fixture proves exact body routing and value-free cookie evidence; its one registered official-page request then passed with one connection, zero retry, no provider endpoint access, strict read-back, and exact cleanup. ADR-0019 adds first-address-only/peer-match, DNS/connect/read/total-timeout, malformed/incomplete/oversized greeting, strict failure-record, storage, corruption, and no-retry coverage. Its one identity execution consumed one DNS/address/connection/write, returned two bounded SeedLink 3.1 lines, sent no INFO/data command, retried nothing, and retained no raw bytes or addresses. ADR-0020 adds empty/truncated/overbound, bad-signature/filler/marker, missing-final, and trailing-after-final failure coverage for strict offline legacy INFO frames. ADR-0021 adds every inner identity/time/blockette/count/text/padding fault plus error-channel, sequence/timestamp disagreement, and short-continuation coverage. ADR-0023 adds injected DNS/connect/peer/partial-read/partial-write/phase-timeout/closure/allocation/reservation/finalization/schema/hash/retention/expiry/dirty-worktree faults, exact final-frame stop, and no-retry/no-retention validation for the composed transport. Its sole registered live attempt matched the greeting, wrote INFO once, received exactly 512 valid continued frames without a final marker, stopped with typed `missing_final_frame`, retried nothing, retained no provider content or parser summary, and cleaned its temporary output. ADR-0024's offline exact-source review classifies that as an insufficient registered ceiling for the producer's unpaginated full listing, rejects retry and arbitrary cap escalation, and authorizes no endpoint. ADR-0060 adds deterministic same-root alias, full/closed queue, branch failure, canceled admission, in-flight overload, shutdown timeout, blocking-write overrun, open-ledger recovery, corruption, missing/extra/oversized object, and capture-metadata mismatch faults for the component-only tee. ADR-0061 adds local acquisition priority/persistence loss, permanent intake stop, no retry/reconnect, overlap/capacity refusal before admission, cancellation before/after admission, normal-final/cross-check, and open-ledger recovery evidence. ADR-0062/0063 adds local wrong-size/unknown/impossible/foreign/overbound inventory, storage-identity, record/byte/file/space/payload-policy/in-flight, inner priority/persistence loss, caller cancellation, post-completion integrity, admission cancellation, async-abort/blocking-lease, and retained mid-write orphan faults. Exact public ADR-0064 commit `f2753aa64cd3d0f745fc630b2dbd38905a927505`, merged through PR #121 at `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`, tree `efec2d1cbb658d664167d13e42da9810130b7e09` adds local exposure-root alias/nonempty/budget refusal, complete oversized-frame exclusion, identical/conflicting duplicates, sequence discontinuity, branch loss, caller-cancelled shutdown, exposure-event reserve exhaustion, durable admission/final write with failed read-back, corrupt/missing/extra/oversized exposure objects, and exact three-way final-cross-check faults. Package A adds deterministic root equality/containment/alias, repository overlap, partial-child, nonempty raw/ledger, unexpected nonregular entry, root-file preservation, read-only marker, identity-replacement race, application pre-transport refusal, and schema-3 legacy-path refusal faults; the Windows reparse fixture could not be created on the authoritative host because OS privilege error 1314 left that runtime case unobserved. Package D adds injected abrupt-owner-drop/open-ledger inspection, missing final diagnostic, downstream finalization/worker loss, raw loss, ledger and diagnostic tamper, mixed raw/ledger roots, stale registered-live activation shape, repeated no-mutation inspection, exact continuity closure, and StationXML worker-drain-before-acknowledgement faults. ADR-0066 adds bounded format-2 corrupt-length/hash/canonicality/identity/ordinal/offset, trailing/concatenated/over-expanding zlib, duplicate/conflict, no-clobber, orphan, version-compatibility, and mixed-directory faults. ADR-0067 adds activation/control/runtime/storage-digest drift, filename alias/namespace collision, metric overflow/completeness, contact/claim/inventory tamper, immediate-prior lifecycle, revocation reuse, partial/successor deletion, deadline/incident, and output/retention no-clobber/read-back faults without exposing a deletion executor. Reference-host disk-full/permission-loss/abrupt-exit, production provider, gateway, GPU, and client failure evidence remains absent. |
| SC-RS-04 | No committed secrets | implemented | Examples contain no credentials; local env/capture paths are ignored. |
| SC-RS-05 | Signed configuration/model artifacts | not_implemented | Requires schema, keys, and ownership decision. |
| SC-RS-06 | Dependency/license/advisory/source checks | implemented | ADR-0010 selects `GPL-3.0-only`; every project Cargo package reports that expression and root/fuzz `cargo deny` license checks pass. The current schema-2, 568-record provenance observation separates 505 locked Cargo packages, 35 locked Python packages, 22 curated provider/dataset/generated/tool records, and six internal references. Every Python record binds its exact PyPI sdist URL, size, and SHA-256; package license expressions and redistribution remain explicitly unknown pending separate review. The inventory also retains exact no-feature `quick-xml` 0.41.0, `fs4` 1.1.0, and the Natural Earth source/generated renderer profile. Release legal review remains separate. |
| SC-RS-07 | Release provenance and SBOM | partial | Root `LICENSE` and scoped `NOTICE` exist and a validated machine-readable schema-2 inventory records 568 items, including exact locked Python sdist identities and Natural Earth source/build/package/renderer limitations. The 35 Python package licenses remain unknown pending separate review. Release-grade SPDX/CycloneDX, complete third-party notices, Corresponding Source packaging, attestations, authorship approval, and reproducible-build evidence remain Iteration 13 work. |
| SC-RS-08 | Location/community-sensor privacy policy enforced | partial | ADR-0004 and the R0/R1 threat/privacy model forbid central collection. ADR-0046 and exact public commit `2355f13e809477014d35cdb3b17bbade0cf7cce1` enforce private-local-exact monitored sites, manual/map-click-only current admission, explicit session/local-file persistence, no coordinate hash/external request, aggregate-only default diagnostics, and deletion that removes disk state and rotates the live stream/journal. Exact public `9f1e67f289034a8854df55f3e7df025b5cf29f67` keeps map capture and drafts local until explicit save, labels the exact selected view as unsuitable for reports, omits coordinates from default/unselected accessibility, and exposes exact values only after selection; corrective `3991eddb55512e42e3574c475ebdd170b1880359` prevents presentation precision from rewriting higher-precision provenance. Console export/preview flows beyond this warning, OS/geocoder permission handling, community sensors, independent privacy review, and deletion propagation beyond this local backend do not exist. |
| SC-RS-09 | No silent failure | implemented | Typed errors and failure tests cover existing paths. Exact commit `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` proves registered timing, epoch, response, rate, session, encoding, snapshot, gap, and overlap conditions remain explicit; an unaccepted component processing basis produces typed health/filter/correction unavailability and clears state without poisoning the pipeline. Exact commit `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8` proves missing/noncovering/ambiguous target epochs, rate/family/numerical/resource/Nyquist/tolerance faults, unresolved grids, and individual delay disagreements remain typed and cannot silently admit a digital chain. Exact commit `e2f062815b7392f7f45d637e310b3ee9ae28f025` proves right-half-plane and nonconjugate roots, singular or tiny pivots, unresolved nested grids, transient-tail violations, and no registered candidate remain typed, clear streaming state, and cannot fall back to an unvalidated correction. Exact public commit `fba6036a9aae0d1a7186669eb254d9739eb9d762` makes worker, cancellation, admission, identity, geometry, projection, and resource refusals typed and proves context failure cannot partially paint or interrupt science. Exact public `9f1e67f289034a8854df55f3e7df025b5cf29f67` makes site schema/revision/identity ambiguity, queue/connection/command failure, stale edit, missing artifact, multiple impact statements, and unavailable science explicit; it selects no fallback site or value. Exact public ADR-0060 commits `62cf272118a8c3dad2bbfe1fd1d9c62c4453194b` and `3e65aa891965d6eb26eb3033bf130fb9af0b02c6` make every branch offer/result, durable admission, cancellation, overload, shutdown, recovery, chain, and capture cross-check outcome explicit; no unknown branch success is inferred. Exact public ADR-0061 commit `30af8710fa08e7cb523d0846705308548f3dd1f0` makes acquisition branch loss, stopped intake, raw-only retention, missing raw, cancellation, recovery-required state, receipt mismatch, accounting mismatch, and final/cross-check failure typed; no failed or canceled record reaches `Captured`, resume, metadata, or science. Exact public ADR-0062/0063 commit `4258be51cb0426d22fb22a2db90eb1a173b472c1` makes every reservation, plan, inventory, activity, ordering, cancellation, storage-withholding, orphan, shutdown, and cross-check failure typed; it revokes a tentative unreturned commit if the post-completion inventory fails and never fabricates branch loss. Exact public ADR-0064 commit `86faddf241a7de0bb6a97b35c4dec5b046989b00` derives provider contact from a validated execution mode, rejects evidence/activation/context disagreement before write, preserves every version-1 claim, keeps complete exposure false, recovers without guessed branch success, and makes every version/schema/chain/capture mismatch typed. Exact public ADR-0064 commit `f2753aa64cd3d0f745fc630b2dbd38905a927505`, merged through PR #121 at `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`, tree `efec2d1cbb658d664167d13e42da9810130b7e09` makes every received-frame classification and terminal disposition explicit, refuses invalid duplicate/conflict relations and commits crossing a loss, accounts pre-admission stops, preserves durable admission/final facts across read-back uncertainty, invalidates continuity before returning affected commits, and types every exposure/tee/raw final mismatch. This invariant must be re-proven per future component. |
| SC-RS-10 | Untrusted parser fuzz boundaries | partial | Sixteen shared targets run 43,785 deterministic cases over 199 reviewed files/74,861 bytes, corpus-set SHA-256 `a763037fb4cf41e6ae133cf948de721b64827c7c9771e553720766285e181728`. Exact-current owned Windows AddressSanitizer campaigns or unchanged campaign lineage cover each current implementation identity. PR #144 keeps the larger StationXML/source/package maxima dormant and `not_run_no_inherited_verdict`. PR #145 establishes the canonical 16-target scope and runner parity. Exact public PR #146, tree `fac48ca77152087dcc45ae5fdc8c74a88c69147c`, closes L1 by binding five selected audit callers to shared 2-MiB/8-MiB inventory/HTTP profiles, adding six exact selected-byte maximum-plus-one cases, and passing fresh 100,000-unit Windows AddressSanitizer campaigns for both changed targets plus the 1,756-test aggregate. No exact inventory row-count or global parser verdict is claimed. Mechanical inventory and L1 pass, but commissioning is `not_ready` and independent review is `not_run`: named triage/reviewer identities, independence attestation, scope acceptance, review execution/disposition, observed remote/longer campaigns, production transport/authentication, and every future parser remain open under SEC-001. |
| SC-QG-01 | Rust formatting/check/Clippy/nextest/doctest/Rustdoc/deny | implemented | Clean commit `e21b2091a9026fb707cb82173a791fbc82942345` and its isolated 131-file public archive both pass `cargo xtask ci`. Later clean ADR-0013 implementation commit `897ac518fe345b3320d876f6897fe5b6604deca4` passes with 138/138 nextest tests. Exact clean ADR-0014 implementation commit `6540e43684063d1c96c32ba5c6de45ca2c7bf2c2` passes with 141/141 tests and every gate. Exact clean hardened ADR-0018 implementation commit `f4aaf857e2234b8b6c624aaff6f4f085f99986b5` passes with 154/154 tests and every gate; exact clean registration integration commit `eb5943a7ee0356d4f1849716874b3c23904f1038` and exact clean result commit `5cc9e09447cbcd663704361ad618301dbf92dc61` each pass with 156/156 tests and every configured local gate. Exact clean ADR-0019 identity implementation commit `25cb5b82f545ed983e394196326da5a6442e979d` passes every local gate with 172/172 nextest tests. Exact clean identity registration integration commit `022e8cb3be4aef671ce78cfd1bb9b40e7a280117` and exact clean consumed-result commit `f0f1dd0c3e3cfab5a482ef0f5503496d0659c87a` each pass every local gate with 174/174 nextest tests, zero skipped, and one doctest. Exact clean ADR-0020 parser commit `0c08b1c1884a524df2721bcaf3238195452ec6a2` passes every configured gate with 180/180 tests. Exact clean ADR-0021 implementation commit `23fdbc63dc607ee4e048fefccf09ff7eaa75c4cd` passes every configured gate with 187/187 tests. Exact clean ADR-0022 implementation commit `6974633c81f896ae1e14255981cd01837ead382f` passes every configured gate with 204/204 tests, zero skipped, and one doctest. Exact clean ADR-0023 implementation commit `c6340df67e0e92ac969430edba3e0c570e901e1f` passes every configured gate with 219/219 tests, zero skipped, and one doctest; exact clean registration-integration commit `435be8805db7c785b1d633917827feb0830ed267` and exact clean consumed-result commit `1a4a89b8c7faf9c11e4ea690674c8a1f94caa708` each pass every configured gate with 220/220 tests, zero skipped, and one doctest. ADR-0012 removed test dependence on excluded internal records without weakening production checks. Exact clean component timing/basis commit `3a4397f971b20e14efd96875cf9d9c30b68f2f1a` passes every configured local gate with 856/856 nextest tests, zero skipped, one compile-fail doctest, the 22-case official-libmseed verifier, both dependency-policy graphs, and 23,417 fuzz-smoke executions. Exact clean epoch-bound digital-chain commit `177f2cf98d1c6bb7306ea1a70376ff3161dee4a8` passes every configured local gate with 863/863 nextest tests, zero skipped, the same 22-case verifier, both policy graphs, and 23,417 fuzz-smoke executions. Exact clean bounded full-response correction commit `e2f062815b7392f7f45d637e310b3ee9ae28f025` passes every configured local gate with 873/873 nextest tests, zero skipped, the same 22-case verifier, both policy graphs, and 23,417 fuzz-smoke executions. Exact clean GIS-1 source-provenance head `333db17aa96675fe943691bf3534ebd11090bb64` passes one uninterrupted local `cargo xtask ci` with 1,302/1,302 nextest tests, zero skipped, the 22-case verifier, both policy graphs, and 27,021 fuzz-smoke cases. Exact final GIS-1 package/provenance tree `64cefca47e1d2a608abb147d5942e30ea8855819` passes one uninterrupted local gate with 1,311/1,311 nextest tests, zero skipped, exact bundled-context verification, the same differential/policy/lint chain, and 28,107 fuzz-smoke cases. Exact GIS-1 loader/renderer implementation `fba6036a9aae0d1a7186669eb254d9739eb9d762` and final accessibility head `0d09817d52f5b4753528f129ef3f146cbe40d0cb` pass one uninterrupted local gate with 1,330/1,330 nextest tests, zero skipped, exact context-on/off and existing scientific goldens, the same differential/policy/lint chain, and 28,107 fuzz-smoke cases. Hosted cross-platform evidence remains tracked separately by SC-QG-04. |
| SC-QG-02 | Documentation check command | superseded | ADR-0003 removed the agent-authored Python document validator; internal records are excluded from public export and reviewed directly. |
| SC-QG-03 | Maintained Python locked/linted/typed/tested | implemented | ADR-0058 and public PR #114 at merged main `6d7b6404478cc95a0e41aee73d89431ba90282c6`, tree `df605c3bc1386fe70c2b2f550e0779d239eaee5c`, pin CPython 3.14.7, uv 0.11.17 in hosted CI, and the exact all-extras `uv.lock`. `cargo xtask python` and `cargo xtask ci` perform a locked offline sync, Ruff format/lint, strict mypy, and an explicit zero-skip 251-test self-contained suite. The separate caller-supplied exact-XSD run passes all 252 tests with zero skips. Inventory schema 2 validates 35 unique PyPI registry packages and fails closed on unsupported registries, missing sdists, and invalid hashes. The hosted Linux job is pinned and source-controlled but run `32959834289` executed zero steps because of account billing; no hosted evidence is claimed. No Python generator or package enters the production runtime. |
| SC-QG-04 | Supported-OS CI and diagnosable JUnit/coverage artifacts | implemented | Exact commit `1a0412ac9930370b5d812b1a86755f161435710b` passed hosted run `31762918019`: Linux, Windows, macOS, coverage, dependency policy, repository/Rust lint, and five sanitizer jobs. Earlier exact-head run `32980937732` for PR #118 created all 13 jobs, including the pinned Python quality job, but every job had runner ID 0 and zero steps because GitHub reported failed account payments or an Actions spending limit. It is not code-test evidence, and exact tree `aa2c01b58928ab541275a972af6e1def7dae8522` has insufficient current hosted cross-platform evidence until that external account state is repaired and the workflow reruns. Latest Package-E run `33172747794` for PR #126, exact commit `77d71299e60d4f1f97f3c1f468c54a6739a6ff38`, and exact tree `613136986a79590d55ce81ea91088c193b4bcfab` likewise created 13 runner-ID-0 jobs with empty runner names and zero steps under the same billing/spending-limit annotation; it adds no hosted evidence. Package-D run `33170642009`, Package-C run `33165826659`, Package-B run `33161576552`, Package-A run `33153583336`, and other exact-head runs retained in prior reports had the same zero-step result. |
| SC-QG-05 | Versioned gate inventory, metric freeze, protected access, and result contracts | implemented | ADR-0006, 73-row strict inventory, deterministic validator, and registration/result/access JSON Schemas exist; zero gates are frozen or executed and future instance validation remains required. |

### Current-lineage supplement — phase-preserving resampling

Public commit `38aa05b157ed3aba6c61e3644aa9cf70d0b0a570` adds the
implementation, while validation commit
`d8fa9c8804fea0728016de34ebb9475e71ed796b` adds the final orientation-grid
fault proof, without changing any row state:

- **SC-RA-07, SC-RA-08:** resampling preserves semantic window index,
  station-local input/output phase, timing precision/quantum, timing-basis
  identity, and declared grid semantics. State follows upstream continuity and
  consecutive semantic indices; no cross-station sample grid or physical-clock
  accuracy is claimed.
- **SC-WN-01, SC-WN-02:** version-2 zero-lookahead integer resampling selects
  semantic sample indices on the admitted phase, retains the unchanged
  16-target-sample signal delay, and reaches canonical orientation on exact
  GSC/PASC phase-valued windows. No finalized counterpart or causal natural-
  record result exists.
- **SC-RS-01, SC-RS-09:** migrated summaries expose fixed-size phase/window/
  precision and observed-versus-nominal coherence-span evidence. Wrong spans,
  upstream unavailability, skipped/repeated windows, unsupported ratios, and
  capacity faults remain typed and cannot relabel samples, silently continue
  state, or fall back.
- **SC-QG-01:** exact clean head
  `d8fa9c8804fea0728016de34ebb9475e71ed796b` passes every configured local
  gate with 876/876 nextest tests, zero skipped, the 22-case official-libmseed
  verifier, both dependency-policy graphs, and 23,417 fuzz-smoke executions.
  Hosted current-head evidence remains separate under SC-QG-04.

### Current-lineage supplement — causal archive availability

Public implementation commit `a6ca449f30fcde636e640973aa93d9c4ab3b8ebd`
and exact validation/hardening head
`6aece2df7fb7d18bfc162f05f785b5862ae98483` add the following evidence
without changing any row state:

- **SC-RA-07, SC-CR-04:** historical archive plans accept only the fixed
  evidence/arrival contract, sort complete-record end plus immutable identity,
  map exact UTC end offsets to a fresh monotonic clock, and produce identical
  schedules and outputs under registered permutations. This is class-4
  historical scientific replay, never captured- or modeled-latency evidence.
- **SC-WN-01, SC-WN-02:** a fresh product-owned detector-input pipeline receives
  no complete record before its end, retains the unchanged 250 ms deadline, and
  flushes once at EOF. The exact private result is negative for broad readiness:
  GSC produced zero available frames and PASC 22, so no natural-record or Gate A
  promotion follows.
- **SC-RS-01, SC-RS-09:** fixed-size schedule, global-output, and per-instrument
  scientific hashes plus limits, pre-flush/flush counts, typed unavailability,
  late records, hard failures, poison state, and pipeline statistics are
  retained. Wrong evidence/arrival clocks, duplicates, over-limit input/span/
  output, deadline-edge, incomplete-tail, and future-prefix faults are tested.
- **SC-QG-01:** exact clean head
  `6aece2df7fb7d18bfc162f05f785b5862ae98483` passes every configured local
  gate with 882/882 nextest tests, zero skipped, the 22-case official-libmseed
  verifier, both dependency-policy graphs, and 23,417 fuzz-smoke executions.
  Hosted current-head evidence remains separate under SC-QG-04.

## External blockers versus unimplemented software

Most rows are unimplemented, not externally blocked. The project can continue
through Iteration 0 documentation, local security, deterministic replay design,
and synthetic tooling without provider data. External blockers currently are:

| Blocker | Prevents | Resume input |
|---|---|---|
| Provider/network-specific redistribution review beyond the selected open EPOS-France profile | Public reusable waveform corpora for every supported network | Written terms, permission, attribution/provenance review, or a demonstrably compatible public-data policy for each network. |
| Authorship/employer clearance and qualified release legal review | Public source distribution | GPL-3.0-only is selected and current Git identities are inventoried; a reviewer must still confirm authority, complete notices/SBOM, and approve the exact export. |
| Public operator entity, funding, support, and liability allocation | R2-R5 activation | Named accountable organization and approved responsibilities. |
| Signing keys/deployment accounts | External signed pilot/service activation | Operator-controlled credentials and key-management plan. |
| Reference and physical target hardware/facilities | Measured CPU/RSS/throughput budgets and real device/audio/sleep/GPU/protective-action qualification | Select reference hardware after provider workload evidence; for R5, add representative hardware and site-specific commissioning. |
| Prospective exposure, independent review, and safety approval | Operational qualification | Elapsed evidence, reviewers, and governance approval; cannot be simulated into existence. |

### Current-lineage supplement — coverage-watermark scientific replay

Public implementation commits `81c951d5d554437964dd2872de7b4461027ae41f`
and `df1e196f74a52ccb93ddd2c2353c666f0b41f7c8`, at exact clean head
`85139ea1cf0f68d8c978d7fcc1c2ea529d59d69a`, implement ADR-0041 under
EXP-0005 and add the following evidence **without changing any row state**.
No private slice has been run through it; every property below is synthetic
engineering evidence under planning document 13.

- **SC-RA-07:** the coverage-decided path carries no deadline at all rather
  than an unenforced one. The pending and emitted deadline became optional, so
  a coverage-decided window reports `null` where a deadline-finalized window
  reports the instant its bounded wait expired; `Some(t)` and `t` serialize
  identically, so every ADR-0040 output is byte-for-byte unchanged. Each
  decision separately retains its decision watermark, release availability, and
  `release_availability - window_end` recordization wait.
- **SC-RA-08:** an explicit bounded expected-stream registry declares FDSN
  identity, component role, metadata snapshot and epoch, rate, phase, and
  timing basis before execution. Runtime arrival order and channel suffix
  cannot create or remove a dependency; a record disagreeing with its
  declaration raises a typed barrier rather than adopting the record's basis;
  an observation naming an undeclared stream gains no frontier and is counted.
- **SC-WN-01:** both release rules feed one shared
  health/correction/resampling/orientation/coherence implementation — the same
  `DetectorInputPipeline`, not a parallel chain. Where both rules decide the
  same interval from the same records, the canonical samples, basis, validity,
  unit, timing grid, and residual instrument delay are equal and only the
  window identity differs. The 250 ms deadline is neither raised nor declared
  passed, and the negative ADR-0040 result stands unchanged.
- **SC-RS-01:** per-stream `observed_through` and
  `contiguous_coverage_through` frontiers, proven-gap, barrier and late-record
  counts, per-group decision watermark and limiting stream, per-group decided/
  coverage-ready/unavailable counts, maximum recordization wait, maximum
  component availability spread, and a packetization-independent station-local
  scientific hash are all retained value-free.
- **SC-RS-09:** typed refusal covers frontier regression, empty coverage spans,
  a release before the watermark that decided it, deciding one window twice,
  mixing the two release rules in one pipeline, a group whose declared streams
  disagree about the grid, and exceeding the decision bound. None truncates
  silently.
- **SC-QG-01:** exact clean head
  `85139ea1cf0f68d8c978d7fcc1c2ea529d59d69a` passes every configured local gate
  with 1,162/1,162 nextest tests, zero skipped, both dependency-policy graphs,
  and 23,417 fuzz-smoke executions. Hosted CI has still not executed; the claim
  limits of ADR-0045 apply unchanged.

### Current-lineage supplement — correctness prerequisites and the detector seam

Public head `21b89319`, commits `36977c9`, `7965091`, `189b5bb`, `e4e1373`,
`3c28330`, `912eb41`, `a86d621`, `3f283a6`, and `21b8931`. These implement
packages 0A and 0B, the detector-frame adapter, distinct P/S routing, complete
adapter lineage, detection/pick envelopes, and verified-session backend
publication. Only SC-SP-01's narrative changes; **no row changes state**.

- **SC-RA-05, SC-WN-01 (package 0A):** a component slice is now a reference to
  an immutable record rather than a copy of one. ADR-0034 always described it
  that way; the implementation held the record by value, so a record covering
  eight one-second windows existed eight times including its decoded and
  physical sample buffers, and channel grouping and representative selection
  copied it again. Configured caps bounded the total, so nothing failed. The
  parallel per-window record vector is gone, and retained unique records, slice
  references, samples and estimated sample bytes are now reported — the gap
  between the first two is the amplification, and reporting it is what
  distinguishes "bounded" from "small". Eight tests check the property by
  pointer identity rather than by measuring memory.
- **SC-RA-08:** `AssembledComponentWindow::records()` promised every
  contributing record and returned one representative per channel, so a channel
  reached through two records reported one. It now returns every unique
  contributor once, ordered by canonical source then capture record id;
  `representative_records()` answers the other question under its own name.
  The three downstream stages that iterate it build a rollback snapshot keyed
  by provider/endpoint/canonical-source, and every contributor to a channel
  shares that key, so the behaviour is unchanged rather than merely tested.
- **SC-RS-09, SC-WN-01 (package 0B):** partial samples no longer train hidden
  history. A channel supplying sixty of a window's hundred samples has no
  discontinuity any existing rule can see, and its samples reached every
  stateful stage regardless, leaving filter memory advanced across a hole it
  never saw. A station-local barrier now fires on missing *coverage* — not on
  unusability, because a window whose geometry is oblique has all its samples
  and its history is intact — after the incomplete window's stages have run and
  before the next window's do, so the diagnostic frame survives and the state
  does not. Health, correction and resampling take a set of canonical sources;
  coherence keys by group. Orientation is deliberately excluded because it is
  stateless. The composed test was written first and two of its five cases
  failed on the existing code.
- **SC-SP-01:** `eew-station` is where `eew-core` and `eew-detect` meet; neither
  crate gains a dependency on the other. The P path owns first-arrival and
  polarity semantics, the S path is reached only when the P path declines a
  later arrival for the registered reason, and a full-plane property proves no
  arrival can satisfy both paths. Clipping/saturation, stage identities,
  adapter compute time, packetization invariance, and station isolation cross
  the seam. Detection and pick records become protocol envelopes with stable
  identity and lineage, and a verified synthetic session schedules them into
  the backend ledger at their evidence instants. Thresholds remain unselected;
  nothing here is a real-data comparison, selection, event, or warning claim.
- **SC-QG-01:** exact clean head `21b89319` passes every configured local gate
  with 1,217 tests, all fourteen stages, on one Windows environment. GitHub
  Actions run `32512874784` contains zero steps in every job, so hosted results
  remain unobserved under ADR-0045.

### Current-lineage supplement — schema-2 historical coverage product path

Public commit `5f51e80580b43e854b653a27ae7ac3c12a6ae1ab`, published as
stacked PR #61, closes the descriptor/backend prerequisite for frozen EXP-0005
and adds the following evidence **without changing any row state**. No private
Stage-1 slice or protected outcome was inspected. The evidence is registered
synthetic/component engineering evidence, not detector suitability, latency,
warning-time, or operational qualification.

- **SC-AD-13, SC-RA-08:** historical-session schema 2 explicitly binds every
  declared stream's full FDSN identity, component group and role, exact
  StationXML snapshot and epoch hashes, integer sample rate and phase, timing
  basis, and required/optional status. Schema 1 remains readable for immutable
  raw playback but cannot authorize science. Missing, invalid, or
  metadata-geometry-inconsistent registries preserve raw playback and publish an
  explicit no-science reason; no suffix or arrival-order dependency is inferred.
- **SC-WN-01, SC-RS-09:** normalized records on the exact declared epoch drive
  the existing ADR-0041 coverage-watermark runner and the one shared downstream
  `DetectorInputPipeline`. Exact epoch disagreement becomes a typed
  `metadata_epoch_changed` barrier; optional streams remain hash-bound raw
  material and neither drive the watermark nor count as unregistered science.
  Required-role completeness, duplicate identity/role, group mismatch,
  declaration permutation, optional-stream, role/metadata geometry, EOF, and
  no-prefix-on-bound failures are covered without silent fallback or truncation.
- **SC-RS-01:** the backend publishes value-free availability/refusal and
  normalization counts, required/optional counts, windows decided/ready/
  unavailable, unregistered and ignored-optional records, typed barrier reason
  counts, maximum recordization wait and component spread, and domain-separated
  descriptor registry, core registry, configuration, and schedule hashes.
  Metadata refusal labels are path-redacted.
- **SC-SP-01, SC-RA-07:** observations retain their sample-derived effective
  time, while product creation and replay scheduling use the later record/
  watermark processing availability. End-to-end tests prove no detection is
  visible before the complete record that created it, `created_utc` may be later
  than `effective_utc`, products retain lineage, and every published summary
  denies warning, live-latency, and operational qualification.
- **SC-QG-01:** exact public head
  `5f51e80580b43e854b653a27ae7ac3c12a6ae1ab` completed one uninterrupted
  local `cargo xtask ci` run on `x86_64-pc-windows-msvc` with Rust 1.97.0:
  1,228/1,228 nextest tests, zero skipped, formatting, workspace/fuzz checks,
  strict Clippy, doctests, rustdoc, the 22-case EarthScope libmseed verifier,
  both dependency-policy graphs, 23,417 deterministic offline fuzz-smoke cases,
  and repository lints. Hosted and independent evidence remains absent under
  ADR-0045.

### Current-lineage supplement — EXP-0005 invalid attempts and version-2 successor

Public commit `9efeed1ab640112e382328aee6d02cfe7911691e`, published in
stacked PR #62, and
`evidence/reports/2026-08-22-coverage-watermark-stage-1-attempts.{md,json}`
add the following evidence **without changing any row state**:

- public `7981750` failed atomically before private result serialization on a
  value-free empty-location label mismatch;
- public `c99f2e9` produced four bounded value-free files, but they are retained
  as invalid harness because first-record phase inference contradicted the
  explicit expected-grid boundary and global EOF changed the shorter station's
  combined denominator;
- the invalid candidate counts are not a C1 or sample-floor verdict, and no
  Stage 2, ObsPy, waveform value, protected slice, or detector threshold was
  inspected;
- public `9efeed1` advances the runner and result identities, requires an
  explicit station-local phase, closes EOF at each group's own last registered
  availability, counts partial EOF frames without exposing them as science, and
  adds isolated/combined partial-window station-isolation proofs;
- the successor phase/configuration and unchanged EXP-0005 criteria are frozen
  in the attempt ledger before successor execution;
- exact public `9efeed1` passed one uninterrupted local `cargo xtask ci` run on
  Windows/Rust 1.97.0: 1,231/1,231 nextest tests, zero skipped, formatting,
  workspace/fuzz checks, strict Clippy, doctests, rustdoc, the 22-case EarthScope
  verifier, both dependency-policy graphs, 23,417 deterministic fuzz-smoke
  cases, and repository lints.

This remains class-4 eligibility work plus class-5/6 engineering evidence. It
does not satisfy SC-QG-01's hosted/independent evidence, C1, any detector/picker
scientific target, latency, warning time, or operational qualification.

### Current-lineage supplement — EXP-0005 valid Stage 1 and C1 disposition

`evidence/reports/2026-08-22-coverage-watermark-stage-1.{md,json}` adds the
following evidence **without changing any completion-row state**:

- all four frozen version-2 slices completed once at public `9efeed1`, used the
  predeclared phase and registered schemas, stayed within the output bound, and
  passed the value-free privacy scan;
- all runs report zero hard failure, poison, unregistered record, unexpected
  stream, overload rejection, pending state, or warning capability;
- combined station-order schedule, decision, and deterministic hashes match,
  while each station's isolated/combined complete summary, replay-group summary,
  and scientific-output hash are exactly equal;
- GSC retains 83,700 candidate-valid 50 Hz samples and passes the frozen Stage-1
  floor; PASC retains 14,300 and is insufficient evidence against 30,000;
- the paired Stage-2 authorization condition is false, so no ObsPy/evalresp,
  response comparison, detector comparison, threshold tuning, or protected
  outcome was inspected; and
- the ADR-0041 staging/shared-downstream engineering invariants pass, while C1
  remains `insufficient evidence` and cannot authorize real-data detector or
  picker selection.

The raw value-free result files remain outside Git. This is class-4 historical
eligibility evidence plus class-5/6 engineering evidence, not captured or
modeled latency and not hosted or independent reproduction.

### Current-lineage supplement — GIS-0 camera/display-transform foundation

Public commit `1b50480f55871a508932927d8b6aa65933c4c26b`, published as
stacked PR #65, adds the first bounded GIS-0 slice **without changing any
completion-row state**:

- a pure `eew-viz::camera` boundary owns validated regional bounds,
  `MapCameraState`, forward/inverse display transforms, one logical ground
  scale, viewport/DPI, follow mode, and ordered client-local interactions;
- the console retains camera state independently of backend/product state,
  refits it only for a changed fitted target/viewport/DPI, and exposes profile,
  center, scale, DPI, no-basemap state, presentation-only authority, and typed
  refusal through AccessKit;
- one camera aligns overlapping product grids and owns scale-bar geometry;
  antimeridian, high-latitude, unsupported-CRS, invalid-viewport, and invalid-DPI
  inputs fail as typed states;
- no product, schema, journal, capture, provider, scientific, security, map-
  package, cache, network, tile-decoder, CRS-database, geocoder, or dependency
  boundary changed;
- every committed no-basemap golden image remains unchanged, and the exact head
  passes one uninterrupted local `cargo xtask ci`: 1,267/1,267 tests, zero
  skipped, strict Clippy, doctests, rustdoc, the 22-case EarthScope libmseed
  verifier, both dependency-policy graphs, 23,417 deterministic offline fuzz-
  smoke cases, and repository lints;
- a Windows physical replay-end/maximize check retained camera center, refitted
  from 0.4472 to 0.3902 km/logical pixel, kept the scientific map legible, and
  exposed the complete camera/no-basemap/presentation-only text in the
  accessibility tree.

This is class-6 component/conformance evidence plus class-7 physical visual and
accessibility inspection. It is not scientific, latency, warning-time, hosted,
cross-platform, independent-review, or operational evidence. At that milestone,
GIS-0 contour/field/mark/label/scene module separation and all GIS-1 context
work were still incomplete.

### Current-lineage supplement — GIS-0 scalar-field/arrival-contour modules

Public commit `b5f0983d962544462225f055e18aecf52ae64bd4`, published as
stacked PR #66, adds the next bounded GIS-0 slice **without changing any
completion-row state**:

- `eew-viz::fields` owns scalar-field options, age thresholds, honesty
  constants, and ground-motion grid painting, including unpainted,
  unsupported, extrapolated, aging, and stale states;
- `eew-viz::contours` owns arrival fronts, uncertainty bands, phase styles,
  marching-squares extraction/interpolation, and deterministic segment
  chaining;
- the console scene, legend, and golden harness consume those focused modules
  directly, while `eew-viz::map` re-exports every former field/contour symbol as
  a source-compatible facade;
- no product, schema, journal, capture, provider, scientific, security,
  context-source, map-package, cache, network, tile-decoder, CRS-database,
  geocoder, or dependency boundary changed;
- all committed no-basemap golden images remain byte-unchanged; focused tests
  pass 167 `eew-viz` unit tests, 82 console tests, and 6 golden-frame tests;
- exact head `b5f0983d962544462225f055e18aecf52ae64bd4` passes one
  uninterrupted local `cargo xtask ci`: 1,267/1,267 tests, zero skipped, strict
  Clippy, doctests, rustdoc, the 22-case EarthScope libmseed verifier, both
  dependency-policy graphs, 23,417 deterministic offline fuzz-smoke cases, and
  repository lints;
- a Windows replay-end T+40 physical inspection retained the scalar field, P/S
  fronts and uncertainty, rupture, stations, graticule, scale bar, and complete
  no-basemap camera text in the accessibility tree;
- hosted run `32595812007` started zero of twelve jobs because GitHub reported
  failed account payments or an Actions spending limit. It contributes no test
  evidence and leaves current-head hosted/cross-platform evidence insufficient.

This is class-6 component/conformance evidence plus class-7 physical visual and
accessibility inspection. It is not scientific, latency, warning-time, hosted,
cross-platform, independent-review, or operational evidence. At that milestone,
GIS-0 rupture/station/pin mark, label, graticule, and scale-chrome separation
remained incomplete, as did all GIS-1 context work.

### Current-lineage supplement — GIS-0 mark and map-chrome modules

Public commit `758f67b644dba16c1db9eb9bfd4f98a47391e222`, published as
stacked PR #67, completes the GIS-0 production-responsibility split **without
changing any completion-row state**:

- `eew-viz::marks` owns rupture patches, station observation/health geometry,
  and pinned-cell brackets;
- `eew-viz::chrome` owns graticules, fitted-frame corner ticks, scale bars, and
  the one graticule-line list used by scene geometry and console labels;
- console scene construction and window-layer label placement consume `marks`
  and `chrome` directly; the legend and golden harness consume the same owning
  modules;
- `eew-viz::map` retains every former public symbol as a source-compatible
  facade and keeps its facade-level regression tests, but owns no rendering
  behavior;
- no product, schema, journal, capture, provider, scientific, security,
  context-source, map-package, cache, network, tile-decoder, CRS-database,
  geocoder, or dependency boundary changed;
- all six committed no-basemap golden images remain byte-exact; focused tests
  pass 167 `eew-viz` unit tests and 82 console tests;
- exact head `758f67b644dba16c1db9eb9bfd4f98a47391e222` passes one
  uninterrupted local `cargo xtask ci`: 1,267/1,267 tests, zero skipped, strict
  Clippy, doctests, rustdoc, the 22-case EarthScope libmseed verifier, both
  dependency-policy graphs, 23,417 deterministic offline fuzz-smoke cases, and
  repository lints;
- a Windows replay-end T+40 physical inspection retained the scalar field,
  qualification hatches, rupture, P/S contours and uncertainty, station rings
  and notch geometry, graticule labels, pin, scale bar, and complete no-basemap
  camera text in the accessibility tree;
- hosted run `32596925297` started zero of twelve jobs because GitHub reported
  failed account payments or an Actions spending limit. It contributes no test
  evidence and leaves current-head hosted/cross-platform evidence insufficient.

This is class-6 component/conformance evidence plus class-7 physical visual and
accessibility inspection. It is not scientific, latency, warning-time, hosted,
cross-platform, independent-review, or operational evidence. GIS-0 module
ownership is complete; every GIS-1 context-source, admission, package,
attribution, cache, and rendering deliverable remains incomplete.

### Current-lineage supplement — GIS-1 source/style manifest admission

Public commit `e5736594be555b5052ac4de219559289ee3f59b9`, published as
stacked PR #68, completes the first bounded GIS-1 slice **without changing any
completion-row state**:

- pure `eew-map-context` owns versioned, deny-unknown-field source/style/package
  manifests and an admission receipt bound to the exact manifest bytes;
- one caller-selected local format/style pair must carry exact source/build/
  package hashes, UTC lineage, EPSG:4326 bounds and axis/datum declarations,
  complete layer order, attribution, citations, limitations, and explicit
  redistribution/cache permission;
- hard and caller-selected ceilings bind manifest/package/decoded/storage bytes,
  features, points, label candidates, layers, attributes, citations, and
  limitations; bundled schema 1 admits no network request, endpoint,
  compression, tile matrix, path traversal, or unknown future profile;
- actual package bytes must match exact length before SHA-256 and are exposed to
  a future decoder only through a verified wrapper; this boundary performs no
  file/network I/O or geographic decoding;
- the 1,995-byte project-authored synthetic conformance vector is fixed at
  SHA-256 `98e12f0107f25c56efc03027bab8ff0f9a39d8c483c6a8979aab0f5d25d245d2`;
  19 unit tests and one conformance test pass;
- the registered context-manifest fuzz target adds nine reviewed seeds and 2,087
  deterministic cases; the complete class-5 smoke set is now seven targets,
  104 files, and 25,504 cases;
- exact head `e5736594be555b5052ac4de219559289ee3f59b9` passes one
  uninterrupted local `cargo xtask ci`: 1,287/1,287 tests, zero skipped, strict
  Clippy, doctests, rustdoc, the 22-case EarthScope libmseed verifier, both
  dependency-policy graphs, and repository lints;
- hosted run `32598772254` started zero of twelve jobs because GitHub reported
  failed account payments or an Actions spending limit. It contributes no test
  evidence and leaves current-head hosted/cross-platform evidence insufficient.

At that manifest-admission cursor, no external GIS data, runtime I/O, renderer,
cache, scientific product, protocol, UI behavior, or new third-party dependency
entered the slice. This is class-5
registered synthetic/fault-input evidence plus class-6 component/conformance
evidence, not source-data validation, rendered-context, scientific, latency,
warning-time, hosted, cross-platform, independent-review, or operational
evidence. At that cursor, manifest admission was complete while authoritative
Natural Earth source pinning, the derived package/profile, decoding, attribution
display, cache, labels, rendering, fallbacks, and physical review remained
incomplete.

### Current-lineage supplement — GIS-1 Natural Earth source provenance

Public implementation commit `bf5f9c55cf3cba809349e8f1a17a6e9ac92b6afd`,
with final exact stacked PR #69 head
`333db17aa96675fe943691bf3534ebd11090bb64`, completes the next bounded GIS-1
slice **without changing any completion-row state**:

- Natural Earth Vector `v5.1.2` is pinned at immutable commit
  `f1890d9f152c896d250a77557a5751a93d494776`; the exact inventory JSON has
  SHA-256 `85fbf5ab8e96ddb2f49c9acce1dad8d35b7c9b1a59a52709ae22ce8042b67cf0`;
- upstream terms plus five 1:110m GeoJSON inputs total 825,432 bytes and are
  fixed by byte count, raw-byte SHA-256, Git-blob SHA-1, immutable URL, role,
  theme version, allowed geometry, output layer, and retained attributes;
- the length-framed, ID-sorted six-artifact snapshot has SHA-256
  `5df79026a0156aa7fbef76eeaa920eb9f04d509d3b2b417499e5dc6de0d4e2ee`;
  fresh retrievals from every immutable URL matched the inventory;
- public-domain terms, voluntary citation, political-boundary classes, source-
  page/theme-version discrepancy, coordinate encoding, generator/format/style
  identity, layer order, and limitations are explicit and inventory-hash bound;
- pure source admission and byte verification are deny-unknown-field,
  resource-bounded, exact-identity, and no-I/O; the separate offline CLI performs
  no download/fallback, bounds opened-file reads, rejects path escape/non-files,
  and requires exact per-file and framed-snapshot hashes;
- exact head `333db17aa96675fe943691bf3534ebd11090bb64` passes one
  uninterrupted local `cargo xtask ci`: 1,302/1,302 tests, zero skipped, strict
  Clippy, doctests, Rustdoc, the 22-case EarthScope libmseed verifier, both
  dependency-policy graphs, 27,021 fuzz-smoke cases, and repository lints;
- the eighth fuzz target adds 11 reviewed synthetic seeds and 1,517 cases. It
  has no sanitizer campaign yet;
- hosted run `32602083396` started zero steps in all twelve jobs because GitHub
  reported failed account payments or an Actions spending limit. It contributes
  no hosted/cross-platform evidence.

At that source-provenance cursor, no Natural Earth source payload or derived
geographic package was tracked. This is class-5 registered synthetic/fault-input
plus class-6 component,
conformance, source-identity, and terms-review evidence, not rendered-context,
scientific, latency, warning-time, hosted, cross-platform, independent-review,
or operational evidence. Full lineage is recorded in
`evidence/reports/2026-08-22-natural-earth-source-provenance.md`. At that cursor,
source pinning was complete while package generation/admission, decoding,
attribution display, cache, labels, rendering, fallbacks, and physical review
remained incomplete.

### Current-lineage supplement — GIS-1 deterministic context package

Public implementation commit `07f92e696b547306aa4ece1c1d9045c31406429e`
and exact final tested tree `64cefca47e1d2a608abb147d5942e30ea8855819`
complete the generator/decoder milestone **without changing any completion-row
state**:

- exact recipe/style/manifest/package SHA-256 identities are
  `82ae8a25b5dcbbbbda5bb6b73e16378fc1c81ec68e9a7bc83fcbe0931862c6c5`,
  `d4abec7a09b4772b4eac7b683b19efe296415eed3e4c6c06b0230b606f28baab`,
  `726bbfd54c0d94b637ed8050ad4db024a9b8ac901dc5ddf679290190949d7ba2`,
  and `245164375c795425ec7e439a6377e85f44bba9a7e8deca3b7b6f422fbb2c6bc7`;
- two independent in-memory builds match exactly; the generator performs no
  download/fallback and refuses source, semantics, geometry, count, or output-
  existence drift;
- the 417,285-byte package decodes to 859 features, 14,087 coordinate tuples,
  and 243 label candidates under exact byte/work/storage bounds and zero network
  budget; all six administrative disagreement classes and retained place
  attributes remain inspectable;
- size/hash verification precedes strict bounded decoding; rehashed semantic-
  corruption tests still refuse schema, identity, count, index, coordinate,
  geometry, ring, attribute, and resource faults;
- the ninth fuzz-smoke lane adds ten reviewed directives and 1,086 cases; the
  complete finite gate is 125 files and 28,107 cases. The package lane has no
  sanitizer evidence yet;
- exact final commit `9a552bc1858e2b05c755bfb1377817f5dabc7b2d`
  passes one uninterrupted local `cargo xtask ci` with 1,311/1,311 tests and
  every configured gate. Hosted runs `32604826740` and `32605352758` executed
  zero steps because of the recorded GitHub billing/spending-limit failure;
- the public notice, generated/source provenance records, and publication
  policy deliberately admit only the exact derived public-domain context
  boundary. Upstream GeoJSON remains absent.

This is class-5/6 engineering evidence, not rendering, cartographic accuracy,
official-boundary, scientific, warning-time, supported-platform, independent-
review, or operational evidence. No renderer/cache/UI/protocol/scientific path
changed; the no-basemap fallback is byte-untouched. Full evidence is recorded in
`evidence/reports/2026-08-22-natural-earth-package.{md,json}`. Generation and
decoding are complete; client loading, attribution display, deterministic
labels/rendering, context-off behavior, goldens, and physical review remain.

### Current-lineage supplement — GIS-1 bounded offline context renderer

Public implementation commit `fba6036a9aae0d1a7186669eb254d9739eb9d762`,
finalized by accessibility follow-up
`0d09817d52f5b4753528f129ef3f146cbe40d0cb`, exact final tree
`24f563206d379fde7b8914d56dd83d944cfb49a2`, and merged by PRs #72/#73
through public main `ef00f5e32e5c03a20e7fc997371937cf826d2dd6`, completes
the bounded client loader/renderer milestone **without changing any completion-
row state**:

- one named background worker admits and decodes only the exact compiled-in
  manifest/style/package, publishes through a capacity-one result channel, and
  retains one decoded entry; cancellation checkpoints make late work
  unreachable, with no runtime file or network I/O;
- pure `eew-viz::context` returns a complete bounded scene/label layout or typed
  error, supports only the exact package/style profile, and owns no product or
  scientific mutation path;
- ocean, land, lakes, coastlines, and class-preserving solid/dashed/dotted/dash-
  dot administrative boundaries render below bounded deterministic labels and
  every scientific layer using muted tokens distinct from scientific/status
  hues;
- labels sort by source rank/minimum zoom/index and yield to one another plus
  station, rupture, hypocentre, and pin rectangles; one projected cache entry is
  keyed by exact package, transform, frame, avoidance, and limits;
- source/version/package/attribution, display-only/no-network authority, and
  loading/off/unavailable states are visible and accessible; context refusal
  leaves the separately built scientific scene and byte-exact no-basemap
  fallback usable; every retained place name is listed in deterministic order
  as a context placement beneath science;
- exact context-on/off geometry and label-layout references pass, with 528 on-
  frame commands, 12 visible parts, and four retained labels; all six existing
  scientific goldens remain byte-exact;
- one uninterrupted local `cargo xtask ci` passes 1,330/1,330 tests, zero
  skipped, the complete differential/dependency/documentation/lint chain, and
  28,107 fuzz-smoke cases;
- a representative release replay-end/context-on run at 1280×800 passes the
  one-host component budgets: p50 4.52 ms, p95 5.49 ms, max 6.18 ms frame CPU,
  420 ms cold start, and 357,376,000-byte peak console working set;
- one 1440×900 Windows pass confirms context below science, backed attribution,
  non-colour legend/accessibility text, explicit zero-label placement state,
  and context-off science continuity. The bundled extent showed zero labels, so
  real-window label glyph review remains insufficient evidence;
- hosted runs `32608392939`/`32609422360` each executed zero steps in all 12
  jobs under the recorded GitHub billing/spending refusal and contribute no
  hosted evidence;
- the fresh 528-record provenance observation records the exact renderer
  profile and limitations; no new third-party dependency, provider, protocol,
  product, user-location, credential, signing, CRS, tile, geocoder, or
  scientific boundary entered the slice.

This is class-5/6 engineering plus class-7 one-machine visual evidence, not
cartographic-accuracy, official-boundary, scientific, warning-time, live-
latency, supported-platform, independent-review, or operational evidence. Full
evidence is in
`evidence/reports/2026-08-22-offline-context-renderer.{md,json}`. At that
cursor, GIS-1 client interaction, physical label acceptance, monitored-site/
privacy work, and any detailed-package evaluation remained incomplete.

### Current-lineage supplement — GIS-1 interaction and console integration

Public implementation commits `1950d24`, `75ba66a`, `84282bd`, `d339ea6`, and
`01b39d9`, merged through PR #78 as public main `980f430`, close the bounded
GIS-1 interaction/acceptance package **without changing any completion-row
state**:

- declared keyboard actions, pointer drag/wheel/double-click input, and visible
  north/zoom/fit controls reach the same bounded presentation-only camera;
  manual pan/zoom suspends follow and fit restores all-products follow;
- cache invalidation replaces the one projected context entry, while tests
  prove ordering, bounds, resize, map-control input exclusion, and unchanged
  products/backend/journal state;
- a real Windows console exercises zoom, fit, follow, complete right-column
  collapse/restore, context-on/off, fixed-domain scale direction, and the exact
  admitted western-North-America label harness with five visible place names;
- `GroundMotionGrid` cells remain live rectangular scene primitives matching
  their published topology. Exact shared half-open edges prevent double-alpha
  seams; a hex display is deferred to an explicit versioned hex product rather
  than cosmetic resampling;
- the cool-to-hot fixed-domain palette, 80% field alpha, subdued 14/13 px
  qualification hatches, below-field graticule, 40 px app bar, grouped status
  cards, compact product/scale key, functional map furniture, and 36 px restore
  rail were physically reviewed;
- nine committed binary PPM frames are exact-SHA-256 verified. The context-on
  reference is FNV-1a64 `bd42117a0d79396a`, PPM SHA-256
  `fbd5a879ba82cad1b63c29afeb4b6e565e66cebe5f074c3015b4f39dea4f8323`,
  while its separately bound label-layout hash remains unchanged;
- one uninterrupted exact-tree local `cargo xtask ci` passes 1,358/1,358 tests,
  strict Clippy, doctests, Rustdoc, both dependency-policy graphs, the 22-case
  EarthScope libmseed verifier, 28,107 deterministic fuzz-smoke cases, and all
  repository lints on Windows/Rust 1.97.0;
- hosted run `32687124980` executed zero steps in all 12 jobs because of the
  recorded GitHub billing/spending refusal. It contributes no hosted,
  cross-platform, sanitizer, coverage, or independent evidence.

This is class-6 component/conformance evidence plus class-7 one-machine visual
and accessibility inspection. It closes GIS-1 interaction and physical label-
glyph acceptance, not monitored sites/privacy, general CRS/spatial indexing,
detailed context, cartographic accuracy, scientific validation, supported-
platform review, independent review, or operational qualification. Full
evidence is in
`evidence/reports/2026-08-23-gis1-interaction-and-ui-integration.{md,json}`.

### Current-lineage supplement — GIS-2 backend and privacy foundation

Exact public implementation `2355f13e809477014d35cdb3b17bbade0cf7cce1`,
merged by PR #79 as main `e654c6371c81330b903b1de18a6525e35647b5de`,
adds without changing any row state:

- canonical local protocol and product-envelope version 2 with create/replace/
  delete/select site commands, while retaining and executing frozen strict
  version-1 schemas, vectors, and readers;
- a 32-site shipped/1,024-site protocol-bounded backend registry with opaque
  allocated IDs, optimistic revisions, manual/map-click-only current admission,
  explicit uncertainty/source/time/privacy/persistence fields, session-only and
  atomic local-file state, and daemon restart/reconnect projection;
- distinct monitored-site-state and value-free site-impact-unavailable products;
  no source, arrival, shaking, intensity, decision, or numeric site value is
  invented;
- deletion that removes persisted configuration, rotates the stream epoch, and
  rebuilds a snapshot/journal without the deleted coordinate-bearing products;
- diagnostic-bundle version 2 with only aggregate site/policy counts and a
  retained additive version-1 reader; exact site IDs, labels, coordinates,
  uncertainty, provider/profile identities, and the file path are omitted by
  construction and tested with recognizable synthetic secrets;
- one uninterrupted exact-tree `cargo xtask ci` with 1,377/1,377 tests, strict
  Clippy, doctests, Rustdoc, both dependency-policy graphs, the 22-case
  EarthScope libmseed verifier, 28,107 deterministic fuzz-smoke cases, and all
  repository lints on Windows/Rust 1.97.0;
- hosted run `32691564900` executed zero steps in all 12 jobs under the recorded
  billing/spending refusal and contributes no hosted evidence.

This is class-5 synthetic/fault-injection plus class-6 component/conformance
evidence. At that cursor the console had not yet exposed transient draft/save,
marks, inspector, edit/delete/select, or accessible/physical interaction, and
available site impact remained absent. Full evidence is in
`evidence/reports/2026-08-24-gis2-site-registry-and-protocol.{md,json}`.

### Current-lineage supplement — GIS-2 console and map interaction

Exact public implementation `9f1e67f289034a8854df55f3e7df025b5cf29f67`
(PR #80) plus physical-review correction
`3991eddb55512e42e3574c475ebdd170b1880359` (PR #81), merged as final
public main `8c46fea1c95d6540f322a2a8c820ca77078c2921` with exact tree
`5fee99f1c021f759812e316ba637a43344697cd1`, completes the current
value-free GIS-2 client package **without changing any completion-row state**:

- exact schema/revision/product-identity validation projects monitored-site and
  unavailable-impact products; duplicate backend site identities and multiple
  impact statements are withheld rather than silently selected;
- a client-local manual/map-click draft remains unsaved until explicit create
  or replace, with explicit session/local-file persistence, bounded validated
  command-result retention, current-snapshot stale/private-state cleanup, and
  incoherent-backend mutation refusal;
- map capture is one-shot and in-content only; ordinary inspection does not
  save. Edit carries the opened revision, delete is two-step and revision-bound,
  and map/list selection resolves the backend opaque site ID;
- live native-scene cased diamonds, selected centre dot, and inactive X provide
  non-colour site geometry and deterministic hit testing without scientific
  hue/value. The published rectangular scientific grid is unchanged; cosmetic
  hex resampling remains prohibited;
- default/unselected AccessKit text reports aggregate site count and omits exact
  coordinates. Explicit selection exposes the exact local state with a report-
  exclusion warning and the typed unavailable/no-numeric-value impact;
- an initial Windows local-daemon pass found that fixed-decimal focus/blur could
  quantize and relabel a map pick. The follow-up restores sub-display-unit round
  trips, preserves higher-precision `map_click` provenance, and adds a regression;
- one uninterrupted final `cargo xtask ci` passes 1,392/1,392 nextest cases,
  one doctest, strict Clippy, Rustdoc, both dependency-policy graphs, the
  22-case EarthScope libmseed verifier, 28,107 deterministic fuzz-smoke cases,
  and all repository lints on Windows/Rust 1.97.0;
- hosted runs `32695609163` and `32697423844` executed zero steps in all 12 jobs
  under the recorded billing/spending refusal and contribute no hosted evidence.

This is class-5 synthetic/fault-injection and class-6 component/conformance
evidence plus class-7 one-machine visual/interaction inspection. Available site
impact, general CRS/spatial indexing, GIS-3 detailed context, hosted platforms,
privacy/security certification, independent review, and operational
qualification remain absent. Full evidence is in
`evidence/reports/2026-08-24-gis2-site-console.{md,json}`.

### Current-lineage supplement — GIS-3 pre-timing package inventory

Exact public implementation `8fc563e3adf58fe8500ce8a0f7e9b368a7dfe75a`,
merged by PR #82 as main `6996b23404db03e1ed71885ecae41b89e86cd917`,
completes the registered EXP-0006 pre-timing package stage **without changing
any completion-row state**:

- the standalone production-workspace-excluded Rust spike admits the exact
  current package, generates the frozen 340-tile/32,640-feature synthetic
  fixture, independently builds baseline, PMTiles/MVT, and GeoPackage outputs
  twice, refuses byte drift, and commits exact hashes/provenance before timing;
- every artifact is below 64 MiB and retains exact source inventory, style,
  license, and attribution. Both candidates retain exact feature identities/
  properties and all 256 synthetic query receipts;
- GeoPackage retains 14,087/14,087 real and 108,800/108,800 synthetic tuples.
  The exact PMTiles/MVT stack retains the synthetic 108,800 within the frozen
  half-unit tolerance but only 13,920/14,087 real tuples, so it fails the
  semantic invariant and is stopped before timing under the registered rule;
- PMTiles uses an owned bounded no-network/no-mmap path and narrow range/gzip/
  directory/MVT preflight. GeoPackage uses a read-only hardened SQLite profile,
  exact DDL/catalogues, pre-upstream GPB/WKB scanning, and complete R-tree
  audit; the required fresh-subprocess fault/resource suite was pending at that
  package-inventory cursor;
- release tests pass 10/10 with strict all-feature Clippy, deterministic double
  build, and locked production metadata/root lock unchanged. Hosted run
  `32703590714` executed zero steps in all 12 jobs under the recorded billing/
  spending condition and contributes no hosted evidence.

This is class-5/6 package and registered-synthetic evidence plus class-7 source
inspection, not product-reachable detailed context. At that intermediate cursor
it neither adopted a format nor changed SC-UI-05: GeoPackage safety/resource/
timing/packaging/license gates and the separate rights-cleared detailed-corpus
need remained absent. Full evidence is in
`evidence/reports/2026-08-24-gis3-package-inventory.{md,json}`.

### Current-lineage supplement — GIS-3 GeoPackage fault/resource gate

Exact public implementation `cfde1f2c3b6768154ff114b28bc3ba8b765b8ae9`,
merged by PR #83 as main `3d0ee48f6769a3055eeee6803649063a0eb8a9a2`
with exact tree `e32df72fe752f84e8cfa99b302d7674982fe4984`, completes
the registered standalone GeoPackage malformed-input/resource stage **without
changing any completion-row state**:

- all 89 independently regenerated fresh-subprocess cases pass with zero
  timeout, failure, unexpected write, or SQLite sidecar under a one-child
  Windows Job Object, 268,435,456-byte hard committed-memory cap, 2,000 ms wall
  limit, and 1 ms resident sampling;
- maximum wall time is 500,729 microseconds, maximum sampled working set is
  74,637,312 bytes, and maximum committed memory is 69,537,792 bytes. Three
  dangerous WKB count mutations remain bounded;
- all 11 registered cancellation checkpoints return typed cancellation, all
  five SQLite policy probes are blocked, and lock/busy, path traversal, and an
  actually performed replacement end in the registered bounded outcomes;
- 37 coverage requirements pass. Application-cache/scientific-scene invariance
  is honestly insufficient evidence because the standalone spike owns neither;
  tile-matrix handling is not applicable to this vector-feature/R-tree role;
- the isolated harness adds exactly 16 locked packages whose declared licenses
  are recorded; advisory, ban, license, and source policy gates pass for that
  GeoPackage-only graph. The feature is absent from default candidate and
  production graphs, the root lock remains unchanged, and all 11 default
  package outputs rebuild byte-identically;
- the exact tree passes 10/10 default and 14/14 all-feature standalone release
  tests, strict Clippy, the minimal fault-harness check, and one uninterrupted
  `cargo xtask ci` with 1,392/1,392 nextest and 28,107 fuzz-smoke cases. Hosted
  run `32709285456` executes zero steps in all 12 jobs and adds no evidence.

This is class-5/6 registered fault/component evidence plus class-7 inspection
on one Windows host. At that intermediate cursor it neither made the format
product-reachable nor changed SC-UI-05. Exact Windows candidate packaging/
license/PE/compiler receipts, performance, application integration, detailed-
corpus need, independent review, and adoption remained absent. Full evidence is in
`evidence/reports/2026-08-24-gis3-geopackage-fault-resource.{md,json}`.

### Current-lineage supplement — GIS-3 terminal GeoPackage result

Exact public evaluator `11b8703c3ffa199499ac3603f558bdb628e898bc`, merged
by PR #84 as main `2d295a3201d48f206b414294f80450f8f867d061`, plus
runtime correction `df0f1242a9d73bc33b6b9f13234a7b8a2358e46c`, merged
by PR #85 as `7a53b0ff58642d3023b030789576a65c1f8919bf`, executes
the remaining registered EXP-0006 gates. Public PR #86 retains the exact
39,502,093-byte machine result at main
`71c32dd6adfc04fe5580738e3f1632c17e81a6a9`; PR #87 preserves its hash while
integrating the generated artifact with repository lint. The terminal result
**does not change any completion-row state**:

- the exact isolated GeoPackage release graph has 128 packages and passes
  advisory, ban, license, source, PE/import, static SQLite/compiler, and package-
  byte gates. The production workspace graph and lock remain unchanged;
- all 519 fresh child processes pass containment and retain 61,440 exact query
  observations. Candidate cold-first-viewport maximum is 240,970 microseconds
  against 250,000; maximum working-set increase is 12,021,760 bytes against
  134,217,728; query semantics and one-entry-cache receipts are exact;
- candidate-wide steady-query P95 is **31,627 microseconds against 4,000** and
  maximum is **167,996 against 8,000**. Both exceed the frozen 10% continuation
  bounds, so the exact GeoPackage-0.9.1/rusqlite-0.40.2/bundled-SQLite-3.53.2
  stack is killed for this role and is not optimized or application-integrated;
- the exact PMTiles stack remains killed by its earlier semantic failure.
  EXP-0006 is complete with no selected format; the detailed-corpus need remains
  insufficient evidence and adoption remains prohibited;
- final public tree `239e516b8a3c26b6d8500d0888c133092b6f37ec` passes one
  complete local `cargo xtask ci` with 1,392/1,392 nextest and 28,107 fuzz-smoke
  cases. Hosted PR #84-#87 runs each execute zero steps in 12 jobs and add no
  evidence.

This is class-6 one-host component/performance evidence plus class-7 packaging
inspection, not detailed context, application-frame evidence, cartographic
need, science, or independent review. SC-UI-05 remains partial because the
admitted low-detail quantized-JSON package remains the only context and the
later scientific/decision chain is absent. Full evidence is in
`evidence/reports/2026-08-24-gis3-geopackage-packaging-timing.{md,json}`.

### Current-lineage supplement — H1 map legibility and control density

Exact public implementation `24a6b39573f9b3076173fc21ae513b161f05adf6`,
tree `ce4cf799c71756a34e8e38c82bb63eff0b60c5be`, merged by PR #88 as
main `32f39ebec1e0cd6579e523dea3a684fbc169072a`, closes the bounded
follow-up **without changing any completion-row state**:

- the reachable demonstration surface remains a typed 30×30 regular EPSG:4326
  `GroundMotionGrid` containing synthetic, uncalibrated PGA. The console still
  does not decode or render `IntensityGrid`, and no authoritative ground-motion
  producer is inferred;
- every reportable cell remains a live rectangular `FilledRect`. At a minimum
  12-logical-pixel cell dimension, coalesced one-pixel horizontal/vertical
  runs expose the product's actual topology; smaller cells withdraw the layer,
  missing cells remain unpainted, and cosmetic hex resampling stays prohibited;
- the field uses the unchanged fixed logarithmic domain with a redistributed
  monotonic ramp and 90% alpha. Admitted context fills paint below it;
  coastline, boundary linework, and labels paint above it but below all higher-
  priority scientific and selection marks;
- the 34 px app bar and default-collapsed 76 px labelled Layers/Legend/Sites/
  Inspector rail return space to the map while retaining exact keyboard and
  accessibility names;
- the first one-closed-path-per-cell implementation was rejected at 8.0147 ms
  maximum frame CPU. The exact coalesced tree passes the one-host release gate
  over 240 frames after 60 warm-up frames: p50 4.6741 ms, p95 5.5081 ms,
  maximum 6.6334 ms, and 356.1045 ms cold start;
- eight intentionally changed and one unchanged binary PPM frames remain exact-
  hash inventoried. Focused tests pass 191 `eew-viz`, 122 console, and seven
  golden cases; one uninterrupted local `cargo xtask ci` passes 1,397/1,397
  nextest and 28,107 fuzz-smoke cases on Windows/Rust 1.97.0;
- a native 1440×900 T+0/T+40 pass confirms field separation, regular-cell
  boundaries, context/science priority, slim chrome, collapse/restore, and
  exact AccessKit names. The admitted 1:110m package still offers little inland
  detail at the bundled extent;
- PR run `32724738935` and main run `32724909588` each execute zero steps in all
  12 jobs under the recorded billing/spending refusal and add no hosted evidence.

This is class-5/6 engineering plus class-7 one-machine visual evidence, not an
intensity product, calibrated model, cartographic-accuracy, scientific,
supported-platform, independent-review, or operational result. SC-UI-05 and
SC-UI-06 remain partial because detailed context, long-session/product-rate
coverage, the later scientific/decision chain, supported-platform execution,
assistive-technology review, and representative-user review remain absent.
Full evidence is in
`evidence/reports/2026-08-24-h1-map-legibility-control-density.{md,json}`.

### Current-lineage supplement — EXP-0007 registration and availability stop

EXP-0007 froze the next Southern California development lineage before access,
then stopped at its exact availability gate **without changing any completion-
row state or opening new waveform outcomes**:

- exact acquire-only request
  `EXP-0007-event-rich-gate-a-corpus-request.json`, SHA-256
  `291481bc04b1050a13100b5065c3731f9fa6794688f216185be54d21d2ffc187`,
  fixes GSC strong motion and PASC broadband on 2017-010/011/234/262;
- the existing bounded public builder deterministically verifies two stations,
  four days, eight station-days, 24 waveform objects, two StationXML objects,
  one annual catalog, 27 objects, and 11 listing requests;
- exact execution registration SHA-256
  `654721565b4d4f56a60f6303baff2ce8961f52c05361f0ff483ff4875028a033`
  freezes five 15-minute intervals and catalog-only M4.12 GSC, nearby M3.61
  PASC, and M3.65 GSC context before any 2017-234/262 waveform body is
  requested;
- EXP-0005 stays complete and immutable. The paired 30,000-sample floor,
  edge/reference conventions, response/value thresholds, exact station-
  isolation runs, morphology/instrument/continuity classes, and no-detector/
  no-latency/no-warning claim limits remain unchanged;
- after registration merge `564516a`, all 11 exact listing requests return HTTP
  200 XML over TLS 1.3 with zero redirect, retry, proxy, plaintext fallback, or
  object-payload request. Twenty-one planned objects resolve; all six GSC
  `HN[ZNE]` objects on 2017-234/262 are absent. Ninety-six unplanned
  observations are counted but not substituted;
- the manifest is deterministically valid but retains six unresolved objects
  and `transfer_ready: false`. Acquisition stops; receipt binding, eligibility,
  Stage 1, Stage 2, and every waveform/scientific outcome remain unobserved.

This is frozen development configuration plus direct listing-metadata
availability evidence, not Gate A waveform evidence, protected evidence, a
detector comparison, or a scientific result. Full criteria and results are in
`evidence/experiments/EXP-0007-event-rich-gate-a-successor.md` and its paired
JSON registrations plus
`evidence/reports/2026-08-24-exp0007-availability.{md,json}`.

### Current-lineage supplement — EXP-0008 receipt- and runner-bound execution

EXP-0008 freezes a separate early-epoch replacement, then completes exact
availability, acquisition, re-verification, and structural admission **without
changing a completion-row state or opening a scientific outcome**:

- exact request
  `EXP-0008-early-epoch-event-rich-gate-a-corpus-request.json`, SHA-256
  `32bb77231bdf3b685ab527d4671d48af178e77a96a2def03f42d273eaf878606`,
  retains GSC `HN[ZNE]` strong motion and PASC location-00 `HH[ZNE]`
  broadband on 2017-010/011/041/046/073;
- the existing bounded builder verifies 2 stations, 5 days, 10 station-days,
  30 waveform objects, 2 StationXML objects, 1 annual catalog, 33 total
  objects, 13 listing requests, and 46 pre-retry remote operations under the
  unchanged 1,000-operation and 40-GiB caps;
- exact execution-registration SHA-256
  `9767634ef9660b262ee9bf4283e02a795750afd7127f9e6ef3d205b6d05dfcb6`
  freezes five 15-minute intervals, the unchanged paired 30,000-sample floor
  and numerical criteria, required review classes, rights, stop rules, and
  claim limits;
- event days were selected offline from the already acquired catalog after
  2017-011 by requiring quality A, magnitude at least 3.3, both stations within
  150 km, highest magnitude per day, then the earliest three distinct days.
  The exact catalog contexts are M3.44 on 2017-041, M3.39 on 2017-046, and
  M3.61 on 2017-073;
- selection used only admitted catalog/StationXML and the published EXP-0007
  availability result. No selected-day sample value, continuity result,
  corrected/reference result, detector output, or scientific result was
  accessed before registration;
- all 13 exact listings return HTTP 200 XML over TLS 1.3 and resolve 33/33
  planned objects. The 138 unplanned observations are counted but never
  substituted, and the exact set is transfer-ready at 325,935,849 bytes;
- acquisition retrieves and hash-verifies all 33 objects with zero failure,
  then the receipt-bound resume path rehashes all 33 with zero HTTP requests.
  All payloads stay private and redistribution remains unauthorized;
- 30 waveform inventories admit 597,130/597,130 records and describe
  259,054,072 samples; all GSC/PASC records join uniquely to exact StationXML,
  and the catalog admission reproduces the three frozen event identities. Raw
  continuity counts are structural only, not candidate-valid or morphology
  evidence; and
- receipt-bound registration SHA-256
  `d69b3125b1edba179777bd8965f7b999922aff57024bf696fcc53390d6e03125`
  freezes all corpus/object identities before Stage 1. Eighty-two reconciliation
  assertions, 33 payload rehashes, and all 60 focused manifest tests pass; and
- public PR #89 implements the separately registered event-rich runner and
  four-result evaluator at implementation commit `5237c5a`, merged public main
  `0cf77d2`, and exact tree `03a03eb7c78e0385fc23481e1813a5106987bd8b`.
  The exact tree passes the 1,397-test complete local gate, 22 libmseed cases,
  28,107 deterministic fuzz-smoke cases, Rustdoc, dependency policy, and
  repository lints. GitHub Actions run `32743782740` executed zero steps after
  billing refused all 12 jobs, so it observed no code result;
- path-free run-configuration SHA-256
  `6edd782110e7a11f3ea6b54f84838f897eb4cd6ce3f91bf61399824d886687cd`
  binds 30 waveform and two StationXML inputs, five intervals, six streams,
  phases, roles, four run orders, the unchanged paired floor/edge rule, and all
  claim limits to the receipt. The annual catalog remains registration evidence
  and is deliberately not a scientific-runner input; and
- runner/command/package binding SHA-256
  `754c8ca5d04a30ab4d74c9b0ad166ab26720eb62b2bb4abd052a6b9774de77ab`
  freezes the exact public commits/tree, source and Cargo hashes, toolchain,
  four Stage-1 commands, evaluator command, atomic/no-clobber paths, and the
  no-partial-output-inspection rule before execution;
- the first bound four-command batch failed closed with zero result files. No
  partial result was opened and the evaluator did not run. Machine-report
  SHA-256 `23cf2cec23772dfcbd2c974bc0e6d9cad7eed4ac1fcabe8e49c5a49016740e5f`
  retains the typed scratch-capture identity conflict across registered days.
  It is invalid harness evidence, not a corpus or scientific result; and
- public PR #90 uses the existing verified-archive normalization seam and adds
  a two-interval four-run regression without changing configuration or science.
  Corrected implementation `5859aa7`, merged public main `39bda6e`, exact tree
  `95e67e117fc5508923867bc943dda80d5d0d7a33`, and additive binding SHA-256
  `ec27cc702540027c02a6f9bb394a16f880ef550b48eea209072354ed83746a52`
  pass the complete local gate; and
- the second bound four-command batch also failed closed with zero result files.
  No partial result was opened and the evaluator did not run. Machine-report
  SHA-256 `111d5600d0841e7fe1481159c1e83798087f76aab56c722c582e7cdc4156d568`
  retains the typed mismatch: only interval-observed phase changed while every
  static registration field remained stable. Public PR #91 separates those
  concepts and equality-binds each observed phase. Implementation `454d454`,
  merged public main `b66c4a9`, exact tree
  `80bce08af9ece2656d0432c2034cad293b5bec39`, source SHA-256
  `24655bea9b2c24978b0892fb5e74a8d2339f58d2c2c968d97386f710a0d24f85`,
  and additive binding SHA-256
  `ca42154a7d0ea9d30f1ec690e133589e36c42bdae71616c139b153bd52412bba`
  pass the complete local gate; and
- the third bound four-command batch emitted zero result files because its
  PowerShell setup used unsupported `New-Item -LiteralPath`, leaving the atomic
  output parent absent. All four commands returned OS `NotFound`; no partial
  result was opened and the evaluator did not run. Machine-report SHA-256
  `21f78e86eb025e2f0d6e7b32917ec66dc34ca825f741f3fcb327c99290f8d352`
  and a controlled value-free reproduction retain the typed orchestration
  failure. Public code, configuration, commands, science, and binding remain
  unchanged; and
- the persistent-directory successor executes all four commands in frozen order
  and emits bounded atomic results. GSC retains 75,950 candidate-valid samples;
  PASC retains 39,650. Evaluation SHA-256
  `406018ef0047edfb724434592aede274ab25f7e43649c85c7c51ec0d1fbdb5cb`
  proves both exact stations meet the 30,000-sample floor and every registered
  isolated/combined/order invariant passes. Machine-report SHA-256
  `028d7362e86567c3ad72c667448309380c3f934ce0058871724ee7e3253475f3`
  records Stage-1 pass and Stage-2 authorization. Stage 2 and physical review
  remain unrun, so C1 remains insufficient evidence; and
- public PR #92 implements the hash-bound private production exporter and the
  frozen offline ObsPy/SciPy comparison. Merged public main `3036e83`, exact
  tree `297dfb4baa6f3815e46a0fb42e2424b861ead354`, the complete local 1,400-test
  Rust gate, and the 164-test pinned Python gate pass. Criteria SHA-256
  `3bf06360566b723ab6a5c6c57451b25338c02c68b4c7887cdac7ad7708908a59`
  and a path-free commit/tree/source/package/command binding are frozen before
  any private Stage-2 export. This is implementation and registered synthetic/
  fault-injection evidence, not the still-unrun scientific comparison; and
- the first bound Stage-2 exporter attempt fails closed with zero artifacts
  because interval-specific output phase was compared inside a stream-static
  design. No evaluator, value, or plot was opened. Public PR #93 corrects that
  harness split, advances the unreleased interfaces to version 2, and passes the
  same 1,400-test/28,107-fuzz/164-Python gates plus a two-interval one-nanosecond
  phase regression. Its replacement binding merges before a second attempt;
  that attempt also fails closed with zero artifacts because timing changes
  between frames within an interval. No evaluator, value, plot, or partial
  output was opened. Public PR #94 records exact timing on each channel frame,
  selects the causal reference only at exact production timestamps, advances
  the unreleased interfaces to version 3, and passes the same 1,400-test/
  28,107-fuzz gates plus 166 Python tests. Its replacement binding merges before
  a third attempt. The exporter writes one sealed 149,659,640-byte artifact,
  but the evaluator fails before an aggregate result because Rust emits a
  32-byte tuple hash where Python requires canonical hexadecimal. No value,
  plot, or partial output is opened. Public PR #95 recursively enforces the
  cross-language hash contract, advances the unreleased interfaces to version
  4, and passes the same aggregate gates plus 167 Python tests. Its replacement
  binding merges before a fourth attempt. The exporter writes another sealed
  artifact, but the evaluator fails before an aggregate result because Rust
  integer `UtcTimestamp` serialization meets hand-authored Python text. No
  value, plot, or partial output is opened. Public PR #96 recursively enforces
  bounded integer Unix-nanosecond production timestamps, advances the
  unreleased interfaces to version 5, and passes the same aggregate gates plus
  168 Python tests. Its replacement binding merges before a fifth attempt. The
  exporter writes a third sealed artifact, but the evaluator fails before an
  aggregate result because boundary-intersecting records produced one frame
  outside the detector-window scope frozen in Stage 1. No value, plot, or
  partial output is opened. Public PR #97 filters serialization to complete
  detector windows inside the registered interval, equality-checks per-group
  frame counts against Stage 1, advances the unreleased interfaces to version
  6, and passes the same aggregate gates plus 168 Python tests and a boundary-
  overlap regression. Its replacement binding merges before a sixth attempt.
  The exporter writes a fourth sealed artifact, but the evaluator fails before
  an aggregate because a StationXML lookup still requires the integer interval
  observation time as text. No value, plot, or partial output is opened. Public
  PR #98 constructs ObsPy time through the exact nanosecond parameter, advances
  the unreleased interfaces to version 7, and passes the same aggregate gates
  plus 169 Python tests and an exact-epoch direction regression. Its binding
  merges before the seventh exporter/evaluator completes. All six response-grid
  comparisons pass, but both stations have zero exact natural-record timestamp
  joins under the frozen no-shift/no-interpolation convention. No required
  physical-review artifact can be emitted. The preregistered natural-record,
  review, and C1 verdicts are `insufficient_evidence`; EXP-0008 is complete.
  Criteria, corpus, packages, processing, timestamps, thresholds, review
  slices, and claim limits remain unchanged.

This is frozen development configuration plus class-6 transport, integrity,
and structural-admission evidence and a class-4 historical scientific replay
result. It is not a Gate A pass, protected comparison, detector selection, or
warning result. Full criteria/results are in
`evidence/experiments/EXP-0008-early-epoch-event-rich-gate-a-successor.md` and
its paired JSON registrations plus
`evidence/reports/2026-08-24-exp0008-availability-acquisition.{md,json}` and
`evidence/reports/2026-08-24-exp0008-stage-1-invalid-multi-interval-attempts.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-1-invalid-phase-stability-attempts.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-1-invalid-output-parent-attempts.{md,json}`
and `evidence/reports/2026-08-24-exp0008-event-rich-stage-1-authorization.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-2-invalid-static-phase-attempt.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-2-invalid-interval-phase-attempt.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-2-invalid-hash-contract-attempt.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-2-invalid-timestamp-contract-attempt.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-2-invalid-interval-scope-attempt.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-2-invalid-observation-time-attempt.{md,json}`
and `evidence/reports/2026-08-24-exp0008-stage-2-evaluation.{md,json}`.

### Current-lineage supplement — EXP-0009 semantic reference correction

ADR-0047 and EXP-0009 freeze a new development-only reference lineage
**without changing any completion-row state**:

- EXP-0008 remains complete at `insufficient_evidence`; none of its sealed
  exports is reusable or reinterpretable. Its Stage-1 pass and zero exact-join
  result remain predecessor evidence;
- machine registration
  `EXP-0009-metadata-derived-semantic-reference-registration.json`, SHA-256
  `34bea8e8bb074b8976b7a5fab36095ed7dd2f489c108db1b77ea29cb12670f2b`,
  reuses only the exact verified 33-object development receipt and authorizes no
  listing, download, substitution, expansion, or protected access;
- production waveform admission, coverage staging, response correction,
  station-local integer resampling, orientation, sample floor, edge rule,
  response and natural numerical limits, review classes, evidence class, and
  claim limits are unchanged;
- the sole changed scientific convention pairs exact FDSN/window/output-sample
  identity with native semantic index `2*j`, retains both encoded timestamps
  and the signed ADR-0036 precision residual, and requires a unique monotonic
  mapping for every candidate target;
- alignment is built and hash-bound before amplitudes are available. Waveform-
  fitted lags, correlation-selected alignment, interpolation, fractional grid
  shifting, timestamp relabeling, hidden residuals, and outcome-selected
  exclusions are prohibited; and
- public PR #99 is merged at
  `92eccf351b014752cdf861c30bc362092b0d4789`, tree
  `548ed1516efa7f5e58a45ce5661160e470c335c4`, after the registered synthetic/
  fault matrix, focused gates, and complete local gate pass. The exact internal
  execution binding is frozen at SHA-256
  `da45e31dceaa68e7d175f15d5c132d972b92ccaebd3819232579155289bce867`;
- after that binding merged, the first exporter emitted one sealed artifact and
  the evaluator failed before metrics or output because semantic targets for a
  GSC stream were filtered through a stale PASC candidate set. No private value
  or partial output was inspected and no scientific outcome exists;
- the bounded audit also found that target extraction admitted invalid warm-up
  values instead of the frozen valid suffix. Public PR #100 corrects both
  target-set defects and passes 24 focused tests, all 193 Python tests, and the
  complete 1,400-test local gate without changing any scientific convention;
  and
- the invalid attempt is retained in
  `evidence/reports/2026-08-24-exp0009-invalid-semantic-target-set-attempt.{md,json}`.
  The replacement binding, SHA-256
  `2152585c2b80f867449365adfbb62e12352001028ded6cd7dab15238e5c4cb24`,
  forbids old-artifact reuse and must merge before an entirely new corrected
  no-clobber private exporter/evaluator attempt; and
- that binding merged before a complete value-free preflight. The subsequent
  PowerShell capture wrapper promoted Cargo's normal progress stderr to a
  terminating error before an exporter-binary start was observed. Its new
  parent remains empty and is retired. This changes no row state, binding, argv,
  or scientific boundary;
- a different-parent exporter then emits one new sealed artifact, but the
  evaluator rejects a disagreement between the header-only plan and decoded
  reference topology before metrics, aggregate output, or diagnostics. No
  private value or partial output is inspected and no scientific outcome
  exists; and
- public PR #101 removes ObsPy's value-dependent cleanup merge, retains and
  deterministically orders immutable trace segments, and reports overlapping
  ownership as explicitly ambiguous. It passes 25 focused tests, all 194 Python
  tests, and the complete 1,400-test local gate without changing any row or
  scientific criterion. Its exact additive binding, SHA-256
  `98a9826d2ebb965913537d12aadab80c3aca14cb3583c8f688b3c8031c75f302`,
  merges before another entirely fresh no-clobber attempt; and
- the fresh exporter/evaluator completes once each. All six response grids pass,
  but all 346,800 semantic targets carry -93,000 ns residual against the frozen
  2,001 ns allowance. Zero natural comparisons and no required physical-review
  class are available. EXP-0009 and C1 therefore close at preregistered
  `insufficient_evidence`, with no same-lineage retry or completion-row change.

The completed attempt is class-4 historical scientific replay, not a C1 pass,
detector selection, latency result, warning claim, or operational qualification.

### Registered successor supplement — EXP-0010 raw-record sample reference

ADR-0048 and EXP-0010 add a new pre-implementation reference registration
**without changing any completion-row state**:

- a project-authored two-record miniSEED fixture reproduces a +93,000 ns record
  boundary, while ObsPy 1.5.0 returns one 12-sample trace anchored to record A
  in both header-only and full-decode modes;
- the successor key is exact interval, FDSN, raw-record SHA-256, and source
  sample index, all finalized from record headers before amplitudes;
- independently decoded record timing must reproduce the exported ADR-0036
  owner observation and residual exactly; a coalesced trace start cannot define
  a later record's sample identity;
- response/filter/resampling state remains continuous across admitted transport
  records, and the production chain, corpus, floors, edges, limits, and review
  classes remain unchanged; and
- registration SHA-256
  `696d15cdc04d4210573bfd783e6eff3d6c61153b2c77694b15de837ccef4b260`
  requires the actual Rust exporter and Python evaluator to pass the complete
  public two-station/multi-interval cross-language fixture before any private
  access, implementation binding, or scientific attempt;
- ADR-0049 and correction 1, SHA-256
  `e034cd936c1022fb1f466578e8733c9af9cc28cd3e686f0fad30a5c97d8c82d7`,
  restore only the registration's claimed-unchanged response grids from
  `20001/5001` to the frozen `16385/4097` before any private access;
- public PR #102 passes the registered multi-station/multi-interval fixture,
  all focused/locked Python gates, and the complete local Rust gate. Its exact
  source/package/command binding, SHA-256
  `50cd954ec12c3ceef8375863ffd0427e323fbbbfef9eb6820db07e902de3a9ba`,
  merges before one fresh no-clobber attempt; and
- the exporter/evaluator complete once each offline. All 346,800 targets map
  exactly once across 6,479 records and 42 uninterrupted segments; header/full
  topology agrees; 6,449 transport boundaries cause zero signal resets; and
  all six response grids pass. Both station floors pass with zero missing
  mappings and best lag zero, but every natural channel, canonical axis, and
  station output misses the frozen normalized-RMSE and zero-lag-Pearson limits.
  PASC HHE/east also misses the RMS-ratio band. EXP-0010 and C1 close at
  registered `fail`, with no same-lineage retry or completion-row change.

The completed attempt is class-4 historical scientific replay. It is not a
detector selection, latency result, warning claim, or operational
qualification. Full evidence is in
`evidence/reports/2026-08-25-exp0010-stage-2-evaluation.{md,json}`.

### Registered successor supplement — EXP-0011 bounded combined target

ADR-0050's public audit, ADR-0051, ADR-0052, and EXP-0011 define the current
bounded combined-target lineage **without changing any completion-row state**:

- public PR #103 binds all registered bounded-full root families, response/FIR,
  state/reset, validity, resampling, and oblique orientation to project-authored
  independent fixtures;
- every passband control passes, while the existing permanent
  0.25/0.4/22/25 Hz reference taper makes every low-transition family fail and
  every no-extra-prefilter control passes;
- the audit identifies a value-independent target mismatch but does not prove
  physical authority or causally attribute any private EXP-0010 value;
- ADR-0051 selects an independently evaluated finalized combined transfer:
  ObsPy evalresp inverse times a separately designed fourth-order 0.5–20 Hz
  target and fixed declared delay, with no water level, prefilter, zero-mean,
  time taper, production coefficient, or production value; and
- EXP-0011 registration SHA-256
  `08a086b47fd3700e5dfaf676796dc645a66349bde08b9b0413b412655e47f338`
  preserves the exact corpus, production DSP, raw-record/sample identity,
  response grids, natural limits, edges, reviews, resource cap, and claims. It
  requires a merged public implementation and separately merged exact binding
  before any wholly fresh private attempt;
- the first exact attempt retained one sealed nonreusable production export but
  refused before any metric or output because the registered default fast
  length could be odd while ObsPy evalresp always included Nyquist;
- ADR-0052 correction 1, SHA-256
  `999154881a155fde430fa93be71df0952857c5c495c1acd66cd295e436306e17`,
  changes only the FFT-grid selection to the first even default SciPy fast
  length at or above twice the native segment, retains the original
  registration and thresholds, and prohibits reuse of the invalid artifact;
- public PR #105 merges that correction at
  `7d8eb48bad28e07d78ce0e8579a846bd6a3e76f3`, tree
  `51dc419a1995cfaf376dc8f59a808d1c2c1c0b6d`, after 1,402 Rust and 232
  locked Python tests plus the complete local aggregate gate; and
- additive execution binding 2, SHA-256
  `215b3ac3185c2772a5984fb10e2caa0969ebed4ee40dc5077956c59ef39bfdcc`,
  pins the corrected lineage and merges internally at
  `8eeedcbadfbc3125d876f09edefbb669c1ddd98a` before one entirely new
  no-clobber attempt;
- that attempt freshly generates the deterministic production export without
  reusing the first artifact, then again refuses before any metric or output
  because ObsPy `linspace` and NumPy `rfftfreq` can represent the same even-grid
  rational frequencies with different floating values; and
- ADR-0053 correction 2, SHA-256
  `2adc3deb7770f9cd0e820527933d292474acfb138fd582eb8935f08400e5c09e`,
  requires one exact NumPy RFFT array supplied directly to ObsPy's
  frequency-specific API and the independent target, with no tolerance,
  interpolation, relabeling, threshold change, or private-length use;
- public PR #106 merges that correction at
  `e860e9eaaf28c3cb4beae242614fb2a5fe13e6e2`, tree
  `f3c88c7fe5a5683908db6235a2167ecc6ad5c817`, after 1,402 Rust and 241
  locked Python tests plus the complete local aggregate gate; and
- additive execution binding 3, SHA-256
  `bf3f26b17b9b19962f5c8e9920ca4ce6516816d88feab7e626443e481e7ce5ea`,
  pins all three registration inputs, both invalid attempts, the public v1–v3
  fixtures, exact sources/locks/commands, and nonreuse boundaries. It merges at
  `8e70d099073b98f28c23145b32e71420c9022b27`, tree
  `b933232c14fef1a7bf19caf1b6687a0051bf99c5`, before another fresh attempt;
  and
- the sole post-binding attempt passes the complete preflight, invokes a fresh
  offline exporter and evaluator once each without partial inspection or prior-
  artifact reuse, maps all 346,800 targets, retains identical header/full
  topology and zero state resets across 6,449 transport boundaries, runs the
  target processor once for each of 42 segments, and passes all six response
  grids. Every one of the 14 registered natural channel/axis/station slices
  still fails normalized RMSE and zero-lag Pearson; PASC HHE/east also fails RMS
  ratio. EXP-0011, DSP Gate A, and C1 close at registered
  `fail_stage_two_numerical_threshold`, with no same-lineage retry and no row-
  state change. Full class-4 evidence is in
  `evidence/reports/2026-08-25-exp0011-stage-2-evaluation.{md,json}`.

The audit is class-5 synthetic/fault-injection evidence and passes only its
diagnostic prerequisite. EXP-0010 and EXP-0011 are distinct terminal failures;
C1 remains failed. No detector selection, latency, warning, or operational
claim is authorized.

## Current conclusion

The repository has product-reachable acquisition, exact capture, replay,
normalization, causal DSP, station/provider health, a native historical console,
and synthetic engineering paths for candidate detection, P/S picking, protocol
envelopes, backend publication, Products/Stations inspection, exact waveform
alignment, a client-local regional camera/display transform, and focused
field/contour/mark/map-chrome rendering modules, plus bounded local GIS-context
source, package-generation, manifest, style-verification, decoding, client-
loading, cache, label-layout, below-science rendering, and current value-free
monitored-site backend/client boundaries. It is not software-complete.
The detector baseline is unselected; GIS-2 is complete for the current explicit
unavailable-impact boundary. GIS-3 is complete with retained negative PMTiles
and GeoPackage results and no selected/adopted detailed format, so detailed-
context and available-site-impact work remain incomplete; and there is no
association, location, magnitude, ground-motion/intensity producer, scientific
alert policy, public distribution system, or protective automation.

The bounded H1 map-legibility/control-density follow-up is complete. EXP-0007
is complete with a negative exact-key availability result and no acquisition;
EXP-0008 is receipt-bound after exact availability/acquisition. Its first bound
Stage-1 batch and the post-PR-#90 second batch are retained as invalid harness
evidence with zero result files. The post-binding third batch is retained as an
invalid absent-output-parent attempt with zero result files; the unchanged
PR-#91 binding then passes a persistent-directory four-run batch and evaluator.
Stage 2 is authorized and publicly implemented. Its first bound exporter
attempt is retained as an invalid zero-artifact harness result. The
replacement-bound version-2 attempt is also retained as an invalid zero-
artifact result after interval-scoped timing proved too coarse. The version-3
frame-timing correction is replacement-bound; its exporter emits one sealed
artifact, but the evaluator fails before an aggregate result on the cross-
language hash shape. The version-4 hexadecimal correction is replacement-bound;
its exporter emits another sealed artifact, but the evaluator fails before an
aggregate on the timestamp shape. The version-5 Unix-nanosecond contract is
replacement-bound before a third sealed export, but the evaluator rejects a
boundary-overlap frame outside the frozen Stage-1 denominator. The version-6
registered-interval-scope correction is synthetically validated and publicly
merged and replacement-bound before a fourth sealed export, but the evaluator
rejects a remaining text consumer of the integer interval observation time.
The version-7 exact ObsPy nanosecond correction is synthetically validated and
publicly merged and replacement-bound before the seventh exporter/evaluator
completes. All six response-grid comparisons pass, but both stations have zero
exact natural-record timestamp joins and every required physical-review class
is unavailable. EXP-0008 and C1 close at preregistered
`insufficient_evidence`. ADR-0047 and EXP-0009 freeze a distinct, value-
independent semantic-sample reference convention. Its first exact-bound attempt
is retained as invalid target-set harness evidence with one sealed, nonreusable
production artifact and no aggregate result. Public PR #100 corrects station
isolation and valid-suffix selection; its local gates pass and its exact
replacement binding is frozen before corrected private reaccess. Its first
post-binding wrapper is separately retained as a pre-exporter orchestration
failure with an empty parent. A different-parent exporter then emits a second
sealed artifact, but the evaluator rejects value-dependent overlap topology
before metrics or output. Public PR #101 preserves immutable reference topology,
passes every local gate, and is exactly rebound before another fresh parent. The
exporter/evaluator completes, but all 346,800 targets are outside the frozen
precision allowance. All natural and physical-review slices are unavailable;
EXP-0009 and C1 close at `insufficient_evidence` with no same-lineage retry.
Public PR #102 then implements the distinct ADR-0048/EXP-0010 raw-record/sample
reference after ADR-0049's pre-access correction and passes its synthetic entry
gate. An exact binding merges before the sole fresh offline attempt. Every one
of 346,800 targets maps, topology agrees, transport boundaries do not reset
signal state, and all response grids pass, but all 14 registered natural
channel/axis/station slices miss the frozen NRMSE and Pearson criteria. EXP-0010
and C1 therefore close at `fail_stage_two_numerical_threshold`; physical review
remains incomplete and cannot change that terminal failure. Public PR #103 then
completes ADR-0050's public-only audit and isolates the permanent finalized-
reference spectral taper as a value-independent target mismatch. ADR-0051 and
EXP-0011 register a bounded combined-target oracle; PR #104 implements it. Its
first bound attempt refuses before metrics on a public-reproducible odd-grid
contradiction, and the resulting artifact remains sealed and nonreusable.
ADR-0052 and public PR #105 correct only that grid selection. Additive binding 2
merges before a wholly fresh corrected attempt, whose evaluator exposes the
public-reproducible `linspace`/`rfftfreq` rounding contradiction before metrics.
ADR-0053 and correction 2 select a single exact shared frequency array. Public
PR #106 implements it and additive binding 3 merges before the sole final
attempt. That fresh execution maps all targets, preserves topology, invokes the
new reference once for each segment, and passes every response grid, but all 14
natural comparison slices still fail the frozen NRMSE and Pearson limits.
EXP-0011 and C1 close at `fail_stage_two_numerical_threshold`; no same-lineage
retry or reinterpretation is authorized.

The critical path is no longer additional synthetic health categories, further
cosmetic renderer work, revision of either closed lineage, or partial EXP-0007
acquisition. It is:

1. retain EXP-0008, EXP-0009, EXP-0010, and EXP-0011 without same-lineage retries,
   threshold changes, result reinterpretation, or old-artifact reuse;
2. retain the completed ADR-0050 audit, registration, both corrections, all
   three exact bindings, and the terminal EXP-0011 report;
3. run continuous detector/picker evaluation and baseline selection only after
   a future C1-passing stream class exists; and
4. continue bounded dependency-permitted engineering without inventing the
   missing scientific evidence. SC-RA-07's first typed station-product timing
   slice plus SC-RA-08's active-snapshot/pin, immutable-persistence, bounded
   retrieval-composition, and disabled-by-default daemon-ownership slices are
   complete. The network-free StationXML 1.2 XSD conformance slice also passes
   with a caller-supplied hash-pinned reference and zero invalid semantic
   admissions. ADR-0057's authoritative protocol-3 state-message writer-
   admission slice is now implemented and locally verified while cross-process
   delivery and device presentation remain explicitly unavailable. The next
   clock/protocol evidence remains ready for independent review. ADR-0058
   registers the next dependency-permitted standing quality slice: automate the
   locked Python reference gate locally and in hosted CI, retain the caller-
   supplied XSD boundary separately, and inventory the uv lock graph.

Synthetic, component, and provider-seam evidence cannot satisfy scientific or
warning gates. The machine-readable completion command must remain nonzero until
all required rows are implemented and reachable from product binaries.

### Current-lineage supplement — typed station-product timing

ADR-0054's bounded SC-RA-07 engineering slice is implemented by exact public
commit `d709c264d928fcdc5d1498ca705c78512c19f12d`, merged through PR #107 at
`5a4b5e87a11093859c5006d605511e3fd2e79fbf`, tree
`e05106d2c181716bcdc81560c79b46d4bc3880a6`, without changing row state. The
schema-3 detection and pick readers/writers now require contiguous
process-monotonic observation, preprocessing, handoff, adapter-compute, and
total intervals plus separate UTC boundaries while strict schema-1/2 readers
remain available. Product creation moves to completed station/refinement work,
legacy scalars must agree exactly, and preflight rejects a behind-frame clock
before state advances. The versioned client-local transit record retains replay
generation and host validation UTC but says backend publication and one-way
delivery are unavailable; its validator cannot treat either replay time or the
client `Instant` as delivery evidence. The complete local gate passes 1,416
Rust tests, 241 locked Python tests, and 28,107 deterministic fuzz-smoke cases.
GitHub Actions run 32922335453 executed zero steps because of the account
billing/spending-limit refusal. No detector, threshold, scientific result,
latency claim, completion count, or warning capability changes. Instrumented
publication, monitored cross-process clocks, external delivery, and device
render/audio boundaries remain later work.

### Current-lineage supplement — active StationXML snapshot selection

ADR-0055's first bounded SC-RA-08/SC-AD-02 slice is implemented by exact public
commit `363c33632ad5f9e30d471ca42c29ca981f3ec0e9`, merged through PR #108 at
`94f946331bea00352e331a7d0f5b0f0b68813921`, tree
`3b55dc6e7fc41bfa1f06867b076cb766e7fdde10`, without changing row state. One
process-local registry owns a bounded set of admitted immutable StationXML
contents and one active forward-only version. Candidate provenance UTC must
equal the adapter reading and is bound separately to retrieval-monotonic and
activation boundaries. Wrong-profile, missing-source, over-limit, mismatched-
clock, out-of-order, and stale-at-activation candidates record typed failure
without replacing active content. Identical bytes confirm freshness without a
new version; changed bytes and explicit rollback advance the version. A record
pin retains one exact snapshot across later activation, equality at the stale
cutoff refuses a new pin, and the public test normalizes a verified capture only
through that pin with no cross-version fallback.

The complete local gate passes 1,426 Rust tests, 241 locked Python tests, and
28,107 deterministic fuzz-smoke cases. GitHub Actions run 32925918386 executed
zero steps because of the account billing/spending-limit refusal. No provider
was contacted and no provider data, detector, threshold, coefficient,
scientific result, latency claim, completion count, or warning capability
changed. Immutable snapshot/transition storage, provider retrieval, live daemon
integration, XSD evidence, and operational metadata qualification remain later
work.

### Current-lineage supplement — immutable StationXML evidence storage

ADR-0055's second bounded SC-RA-08/SC-AD-02 slice is implemented by exact public
commit `4893f3a98031f40926f34575564d902d1f249786`, merged through PR #109 at
`646e2c853892c35a3ff9463b42a955011621134f`, tree
`b05f7470267b617409d9a990e528c5740ceb241c`, without changing either `partial`
row state. Exact StationXML bytes are named by raw SHA-256 and paired with one
strict canonical first-admission manifest. Snapshot and manifest writes are
create-only and read back; later identical-content retrieval provenance belongs
to a confirmation transition rather than a manifest rewrite. Canonical
transition records are named by a domain-separated registry-session hash and
zero-padded ordinal, bind their exact predecessor record hash, and preserve the
validated live transition payload.

Strict readers bound every file, re-admit stored StationXML, reject unknown
fields and noncanonical JSON, and preserve explicit schema dispatch. Directory
verification rejects temporary, unknown, orphan, oversized, or over-count
entries; successful transitions referencing absent snapshots; missing or later
predecessors; immutable conflicts; registry-session disagreement; and ordinal,
record-hash, active-version, or active-content discontinuity. Transition-chain
verification keeps one streaming state per session instead of retaining every
decoded record. Focused fault tests cover exact duplicate writes, raw and
manifest tampering, path traversal, interrupted stores, count boundaries,
missing predecessors, absent snapshots, cross-record state faults, and a
tampered prior hash.

The complete local gate passes 1,437 Rust tests, 241 locked Python tests, and
28,107 deterministic offline fuzz-smoke cases. GitHub Actions run 32929737732
completed 12 zero-step jobs with the account payment/spending-limit refusal, so
no hosted repository code executed. The engineering verdict is `pass` at
evidence classes 5 and 6. No provider was contacted; provider retrieval/refresh,
XSD evidence, live daemon integration, restart freshness, operational metadata
qualification, and all scientific/warning claims remain absent.

### Current-lineage supplement — bounded StationXML retrieval composition

ADR-0055's third bounded SC-RA-08/SC-AD-02 slice is implemented by exact public
commit `18e1a47328f67fb67942c4d0b6b2061614e6df00`, merged through PR #110 at
`c5a0905c945e3195409e404286172e549241d503`, tree
`f8f971c41fa145083ae42e3671a8615e6508bb0f`, without changing either `partial`
row state or the 20 implemented / 26 partial / 50 not-implemented counts. An
explicit immutable profile binds provider, endpoint, source URL,
required-source/registry identity, exact DNS host and origin-form target, user
agent, parser and resource ceilings, caller-selected refresh interval, and
timeout budgets. Each due attempt builds fresh absolute deadlines in the
transport monotonic domain and reuses the accepted one-shot direct HTTPS
validator/executor contract.

The response boundary requires HTTP/1.1 status 200, FDSN StationXML
`application/xml` with at most one UTF-8 charset parameter, identity content
coding, exact bounded length/framing, and no redirect, authentication challenge,
cookie, upgrade, retry, proxy, plaintext fallback, or connection reuse. It
revalidates complete transport evidence before strict StationXML admission.
ETags are hashed only as opaque header evidence and never treated as content
identity. Transport, HTTP, media, document-bound, parser/admission,
snapshot-storage, and registry outcomes are typed.

The controller clones registry state, persists and reads back exact candidate
content, appends one canonical schema-2 record containing fixed-size redacted
attempt evidence and its exact transition, and only then replaces visible state.
Transition-storage failure leaves the previous registry visible. Later identical
content reuses the immutable first-admission manifest while its new provenance
remains in the confirmation transition. Strict readers preserve schema-1
compatibility, verify mixed schema-2 retrieval/schema-1 rollback chains, and
require every registry-processed candidate snapshot to remain present even when
registry selection rejected it. All twelve focused integration tests use an
injected local transport and clock; no provider was contacted.

The final merged tree passes 1,449 Rust tests, 241 locked Python tests, 22
libmseed differential cases, and 28,107 deterministic offline fuzz-smoke cases
with corpus-set SHA-256
`f10e057cbb4168c03799cf2ec42f87c776fda250949a7c82dff5597d5754b4a8`, plus
strict docs, dependency policy, bundled-context verification, and repository
lints. The final aggregate uses one Cargo build job after Windows Defender
refused a generated parallel-rustdoc JavaScript file; test cases, Nextest
scheduling, and thresholds are unchanged. GitHub Actions run 32936426761 created 12 jobs,
all with zero steps, no logs, and the account payment/spending-limit refusal, so
no hosted code executed. The engineering verdict is `pass` at evidence classes
5 and 6. Provider authorization and live retrieval evidence, XSD conformance,
daemon ownership/pinning, restart freshness, operational metadata qualification,
and every scientific, latency, and warning claim remain absent.

### Current-lineage supplement — fail-closed `eewd` StationXML ownership

ADR-0055's fourth bounded SC-RA-08/SC-AD-02 slice is implemented by exact public
commit `38b9bd4835941125f959ab02db638f8afd135b37`, merged through PR #111 at
`688ce0ab1695440a36d71cf7299d4d24c8850842`, tree
`5299df88c9b52b1dd5fa56fc8e4d49e2c100b3f6`, without changing either `partial`
row state or the 20 implemented / 26 partial / 50 not-implemented counts. The
optional configuration field defaults to disabled for legacy readers, rejects
provider-backed enablement before runtime, and is exposed through versioned
configuration and doctor diagnostics. Production constructs only the disabled
owner; no retrieval profile, endpoint, polling interval, or executor is
selected.

The injected fixture seam gives `eewd` process ownership of one exact retrieval
controller and an independently bounded single-consumer normalization queue.
For each completed raw capture, the daemon obtains a pin synchronously only
after the durable receipt exists and before queue admission. The worker reopens
and verifies exactly that manifest, requires complete receipt equality, and
normalizes only through the queued immutable pin. It rejects any capture/pin or
normalization-lineage mismatch. Metadata unavailability, exact staleness, clock
or registry failure, queue saturation, and worker closure are typed metadata
outcomes; none can undo or suppress the already durable raw capture. Fixed-size
state retains only counters and the last value-free dispatch/processing
summary, never payload or StationXML bytes.

Only a transport declaring the injected-local-fixture kind can reach execution;
a network-labelled transport is refused before its `execute` method. Shutdown
drains every accepted job. Explicit rollback persists a new forward version and
changes only future pins. Restart intentionally begins without an active
snapshot even when the immutable store already exists, so process-monotonic
freshness is never reconstructed. Eight deterministic tests cover independent
queue bounds, disabled production capture continuity, pinning across a changed
activation, refresh failure and exact stale cutoff, saturation with all raw
captures retained, forward-only rollback, restart-unavailable state, and the
pre-execution network lock.

The final merged tree passes 1,458 Rust tests, 241 locked Python tests, 22
libmseed differential cases, and 28,107 deterministic offline fuzz-smoke cases,
plus strict formatting, lint, typing, docs, dependency policy, bundled-context
verification, and repository checks. GitHub Actions run 32941653107 created 12
jobs; every job has no steps, no runner, and the account billing/spending-limit
annotation, so no hosted repository code executed. The engineering verdict is
`pass` at evidence classes 5 and 6. No provider was contacted and no external
data was captured. Provider authorization and live retrieval evidence,
downstream scientific product integration, operational metadata qualification,
and every scientific, latency, warning, and completion claim remain absent.

### Current-lineage supplement — StationXML 1.2 XSD conformance

ADR-0056's bounded SC-RA-08/SC-AD-02 slice is implemented by exact public
commit `b5acef794b0645a9eb2e9650c31230d735aa4360`, merged through PR #112 at
`c06f1c84d4cec2dda29329e2ca57681342220ef6`, tree
`584ab9c76ddb1000c7631312347ebcdd56656785`, without changing either `partial`
row state or the 20 implemented / 26 partial / 50 not-implemented counts. The
caller supplies the exact 86,162-byte official StationXML 1.2 XSD, which is
accepted only at SHA-256
`5d5ce5e6fd26510f87a15bce194894bfaacd3e38a8d04ee26123e8a07da56096`.
No XSD bytes are committed because an affirmative redistribution grant was not
observed. Locked lxml/libxml2 is an offline research reference only and cannot
enter or serve as a fallback for the Rust production runtime.

Thirteen bounded project-authored cases cross-check the exact XSD verdict
against production semantic admission: 2 are XSD-valid/admitted, 2 are XSD-
valid/project-rejected, 9 are XSD-invalid/rejected, and zero are XSD-invalid/
admitted. The initial cross-check exposed root `Source`/`Created` ordering and
undeclared-root-child divergences; production preflight now rejects both, and
the parser identity advances to `stationxml-rs/0.2.4+eew-preflight/2`. The
network-free reader bounds and verifies schema, manifest, fixture, and output
bytes and disables network, DTD, entity, recovery, and huge-tree behavior.

The exact tree passes 1,460 Rust tests, 252 locked Python tests, 22 libmseed
differential cases, and 28,107 deterministic offline fuzz-smoke cases, with
zero skips. GitHub Actions run 32947248324 created 12 zero-step, runnerless jobs
under the account billing/spending-limit refusal, so it adds no hosted evidence.
The canonical evidence is
`evidence/reports/2026-08-26-stationxml-xsd-conformance.{md,json}`. No provider
was contacted and no provider payload, calibration, latency, scientific,
warning, or operational claim follows.

### Current-lineage supplement — authoritative backend publication boundary

ADR-0057's bounded SC-RA-07 slice is implemented by exact public commit
`6030720f5af8ce14743282c5399a8ecb2470d65a`, merged through PR #113 at
`d27e065b760911cadd4cee7e3783741c2714d117`, tree
`aa3bd1ef95812357c614387d32f6d933c0d48fc6`, without changing the `partial`
row state or the 20 implemented / 26 partial / 50 not-implemented counts. Local
protocol 3 requires `eew.local-client.backend-publication/1` on every current
snapshot and delta at `local_state_message_writer_admission`. Strict protocol-
1/2 schemas, readers, vectors, and reducers remain executable and refuse the
new field. Runtime publication evidence never enters product envelopes, the
product store, or the semantic journal.

The IO-free backend creates an unstamped draft. Session preflight precedes one
injected backend UTC/process-monotonic reading; a failed or backward clock
writes no state-frame bytes. The session stamps, fully validates, and enters the
bounded writer. A writer timeout can follow admission and is not delivery;
already committed state remains recoverable through a fresh publication-
stamped reconnect snapshot. Framed integration proves actual bundled detection
and phase-pick products traverse the boundary.

The current UTC clock is explicitly `host_unqualified`, with no measured
offset, uncertainty, or synchronization source. The console retains replay
generation, backend publication, and client validation as separate boundaries
and reports one-way delivery as unavailable under an unmonitored clock
relation. External signed publication, delivery, UI-frame presentation, audio,
and protective action remain unavailable.

The exact merged tree passes 1,468 Rust tests, 252 locked Python tests, 22
libmseed differential cases, and 28,107 deterministic offline fuzz-smoke cases,
with zero skips. GitHub Actions run 32955526490 created 12 jobs, all with zero
steps, runner ID 0, and the account billing/spending-limit annotation; no hosted
repository code executed. The canonical evidence is
`evidence/reports/2026-08-26-backend-publication-boundary.{md,json}`. The
engineering verdict is `pass` at evidence classes 5 and 6, but no measured
latency, warning time, scientific result, public-candidate qualification, or
operational claim follows.

### Current-lineage supplement — locked Python reference quality gate

ADR-0058's SC-QG-03 invariant is implemented by exact public commit
`e2156a0a55a510ef0e48a4828314b59a825908b8`, merged through PR #114 at
`6d7b6404478cc95a0e41aee73d89431ba90282c6`, tree
`df605c3bc1386fe70c2b2f550e0779d239eaee5c`. The row moves from `partial` to
`implemented`; completion counts become 21 implemented, 25 partial, and 50 not
implemented. CPython 3.14.7, uv 0.11.17 in hosted CI, both setup actions, and
the exact all-extras package graph are pinned. `cargo xtask python` and the
aggregate perform a locked offline sync, Ruff format/lint, strict mypy, and an
explicit 251-test self-contained selection with zero skips. The separate exact
caller-supplied-XSD run passes all 252 tests with zero skips.

Provenance inventory schema 2 validates 567 records: 504 locked Cargo
packages, 35 locked Python packages, 22 curated records, and six internal
references. Each Python record binds the exact PyPI sdist URL, size, and
SHA-256; package license expression and redistribution remain unknown pending
separate review. Tests reject unsupported registries, missing sdists, and
invalid hashes. This inventory is not a release SBOM, legal opinion, notice
bundle, or reproducible-build attestation.

The exact merged tree passes 1,470 Rust tests, 251 self-contained locked Python
tests, 22 libmseed differential cases, and 28,107 deterministic offline
fuzz-smoke executions, with zero skips; the one external-XSD test is explicitly
deselected from only the automated selection. GitHub Actions run 32959834289
created all 13 jobs, including `python-quality-linux`, but every job had runner
ID 0 and zero steps under the account billing/spending-limit refusal. It adds no
hosted evidence. The canonical evidence is
`evidence/reports/2026-08-26-python-quality-gate.{md,json}` plus the immutable
schema-2 provenance report. Python remains non-authoritative and outside the
production runtime; no scientific, latency, warning, or operational claim
follows.

### Current-lineage supplement — ADR-0064 Package A schema and topology

ADR-0064 Package A is implemented by exact public commit
`dbee69d810a167f03fe73a4f92c69009327e407e`, merged through PR #122 at
`52cb216210e9bed991983251e78ef9ac4437d525`, exact tree
`d6eaaf515e0beea2940a1dde4ea2dc4fcacb56b4`, without changing the 21
implemented / 25 partial / 50 not-implemented counts. The 64-KiB strict
configuration reader preserves schema-1/2 provider-disabled compatibility and
requires schema 3 to select the complete bounded `reserved_multi_inflight`
contract. Equal branch queues, finite in-flight/admission/shutdown/exposure
bounds, separate raw and ledger-parent roots, fixed ledger-child identities,
execution/evidence mode, and structural registered-live activation identity are
bound together. Parser acceptance is neither provider-rights validation nor
contact authority; `provider_execution_ready` remains false.

The topology boundary creates or verifies only an empty raw root and two fixed
empty ledger children. Canonical path plus filesystem-handle checks reject root
equality/containment, aliases, repository overlap, symlink/junction/reparse
ancestry, unstable replacement, read-only roots, partial children, unexpected
or nonregular entries, and nonempty inspect/recover state. No existing object is
deleted, rewritten, moved, truncated, promoted, or selected by lexical recency.
The daemon and CLI stop before transport construction; dry-run and doctor may
only prepare or reverify the empty shape. Raw format 1 and every released reader
remain unchanged.

The exact local gate passes 1,590 Rust tests, 251 selected locked Python tests,
22 libmseed differential cases, and 34,696 deterministic offline fuzz-smoke
cases over 152 reviewed corpus files. The new seven-seed configuration target
contributes 1,793 cases through the production byte reader. Hosted run
`33153583336` created 13 runner-ID-0 jobs with zero steps under the account
billing/spending-limit refusal, so it adds no hosted, sanitizer, coverage, or
cross-platform evidence. On the authoritative Windows host, creation of the
reparse fixture was refused by OS privilege error 1314; that runtime object
case and Unix-only cases remain unobserved here.

The canonical evidence is
`evidence/reports/2026-08-28-adr0064-package-a-topology.{md,json}` plus its
fresh schema-2 provenance inventory. The engineering verdict is `pass` at
evidence classes 5 and 6. SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`;
G08-G10 remain no-go; no provider was contacted; and no complete-exposure,
latency, throughput, scientific, warning, or operational claim follows. Package
B's one injected application/session/sequence/resume owner is recorded below.

### Current-lineage supplement — ADR-0064 Package B acquisition owner

ADR-0064 Package B is implemented by exact public commit
`175b259c3f8788efccf2538298c142cf93dffc5b`, merged through PR #123 at
`800c44d02216abcc298e98f107f501fc45ceeaf3`, exact tree
`aba7a60fe12f3e280fef83a3b495d8797e0d7789`, without changing the 21
implemented / 25 partial / 50 not-implemented counts. One injected owner holds
the transport/session, exposure writer, claim-aware reservation tee,
speculative and durable sequence state, durable resume state, bounded pending,
wire-identity, and session-identity state, continuity generation, downstream
commit boundary, and shutdown state. Network-labelled and registered-live
execution are rejected before ledger construction; no provider was contacted.

Every complete injected frame is serially received and terminally refused or
admitted before another can become unaccounted. Only ordered
`acquisition_committed` resolution advances durable sequence, resume, captured
counters, or downstream commit publication. A transport failure is durable
before pending work drains; reconnect is considered only after that drain and
uses only the last durable cursor. Branch loss cannot advance resume or
reconnect. Committed discontinuity, reset, and legacy wrap invalidate before
publication. Duplicate, conflict, reordered overlap, capacity, bound, and
event-write failure remain explicit.

The exact local gate passes 1,607 Rust tests, 251 selected locked Python tests,
22 libmseed differential cases, and 34,696 deterministic offline fuzz-smoke
cases over 152 reviewed corpus files. Hosted run `33161576552` targeted the
exact source commit but created 13 runner-ID-0 jobs with zero steps under the
account billing/spending-limit refusal; it adds no hosted, sanitizer, coverage,
or cross-platform evidence.

The canonical evidence is
`evidence/reports/2026-08-28-adr0064-package-b-acquisition-owner.{md,json}`.
The engineering verdict is `pass` at evidence classes 5 and 6. SC-CR-09,
SC-RS-03, and SC-RS-10 remain `partial`; G08-G10 remain no-go; and no complete-
exposure, latency, throughput, scientific, warning, or operational claim
follows. Package C's acknowledged downstream continuity-generation barrier is
recorded below.

### Current-lineage supplement — ADR-0064 Package C continuity acknowledgement

ADR-0064 Package C is implemented by exact public commit
`c70b1bb34337477f51f9f6b9ae611ce1432e9ea0`, merged through PR #124 at
`fbe699e60cbd7b72f3c5af8721cf1b5036e595d4`, exact tree
`732026e1ef357c3ec232cbf59b467695581fe92f`, without changing the 21
implemented / 25 partial / 50 not-implemented counts. One bounded
`AcquisitionContinuityHub` registers a nonempty, unique set of no more than eight
stable consumer kinds. The existing `eewd` StationXML owner is the only active
consumer; waveform, station, detector, event, ground-motion, policy, and alert
remain inert contract slots.

Versioned commit and invalidation commands carry exact generation, capture,
exposure/resume, cause, durable-record/cursor, and clock facts. Every consumer
must echo an exact acknowledgement under a finite deadline equal to capture
admission. Mismatch, consumer error, or timeout poisons the hub and stops
acquisition before later-generation visibility. The StationXML FIFO barrier
makes queued or active old-generation work explicitly unavailable, clears stale
current-result state, rejects subsequent old-generation commits, and preserves
immutable raw and metadata objects. Acquisition-exposure capture-admission JSON
remains schema `/1`; its runtime continuity field is explicitly non-serializing
and regression tested.

The exact local gate passes 1,614 Rust tests, 251 selected locked Python tests,
22 libmseed differential cases, and 34,696 deterministic offline fuzz-smoke
cases over 152 reviewed corpus files. Hosted run `33165826659` targeted the
exact source commit but created 13 runner-ID-0 jobs with empty runner names and
zero steps under the account billing/spending-limit refusal; it adds no hosted,
sanitizer, coverage, or cross-platform evidence.

The canonical evidence is
`evidence/reports/2026-08-28-adr0064-package-c-continuity.{md,json}`. The
engineering verdict is `pass` at evidence classes 5 and 6. SC-CR-09, SC-RS-03,
and SC-RS-10 remain `partial`; G08-G10 remain no-go; and no complete-exposure,
latency, throughput, scientific, warning, or operational claim follows.

Package D is implemented by exact public commit
`352ba7b89b4a3ce58770c3ad6be15391e76a0528`, merged through PR #125 at
`95054e933fae627ce1607bc17eb2cd7611c26252`, exact tree
`efcd8b6035af329a121d88664e12b07efeea7a72`. The canonical evidence is
`evidence/reports/2026-08-28-adr0064-package-d-application-finalization.{md,json}`.
The bounded engineering verdict is `pass` at evidence classes 5 and 6; all
provider, recovery-mutation, complete-exposure, science, warning, latency,
throughput, and operational claims remain false. SC-CR-09, SC-RS-03, and
SC-RS-10 remain `partial`, G08-G10 remain no-go, and completion counts remain
21/25/50. Package E prerequisite disposition is recorded below; RT0 still
requires separate provider-contact authority.

### Current-lineage supplement — ADR-0064 Package E activation disposition

Package E is dispositioned by exact public commit
`77d71299e60d4f1f97f3c1f468c54a6739a6ff38`, merged through PR #126 at
`e787defb7b7af702895d2090e2d7be33eb1c8978`, exact tree
`613136986a79590d55ce81ea91088c193b4bcfab`. The canonical evidence is
`evidence/reports/2026-08-28-adr0064-package-e-activation-disposition.{md,json}`.
This is an evidence-class-6 audit of existing records, not an activation or
provider campaign.

ADR-0026 supplies an accepted development-region/provider path, and Packages
A-D supply bounded injected software evidence. They do not supply a frozen
run-specific provider-rights artifact, a released immutable activation instance,
retention/deletion/tombstone rules, a qualified reference host/clock/capacity
profile, host abrupt-exit/recovery and long-duration drills, named secret/
incident/operations owners, exact stop/revocation approval, or independent
security and operations review. Structural activation fields create no legal or
operational authority. Every G01-G11 hard activation gate therefore remains
`no_go`.

The exact public tree passes one full local aggregate with 1,626 Rust tests,
251 selected Python tests, 22 libmseed differential cases, and 34,696
deterministic fuzz-smoke cases. Hosted run `33172747794` created 13 runner-ID-0
jobs with empty runner names and zero steps under the account billing/spending-
limit refusal, so it adds no hosted execution evidence. No provider was
contacted, RT0 was not started, and no complete-exposure, latency, throughput,
scientific, warning, public-candidate, or operational claim changed.

SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; completion counts remain
21 implemented / 25 partial / 50 not implemented. Package E is complete only
as a no-go disposition. The campaign stops at the absent explicit external
provider-contact/start authority; a future RT0 attempt requires a separate
prompt and still requires every other hard gate to pass.

### Current-lineage supplement — RT0 authority and EPOS-France rights refresh

On 2026-08-28 the user supplied the previously absent provider-contact and
conditional RT0-start authority. The class-6 canonical refresh is
`evidence/reports/2026-08-28-rt0-epos-france-rights-refresh.{md,json}`. It
retrieved five official EPOS-France pages, the exact CC BY 4.0 legal code, and
the FR network DataCite record over HTTPS, hashed every response body in memory,
and discarded the bodies. The observations retain open-data/attribution,
restricted-network exclusion, fair-use, direct SeedLink, DOI, and provisional
exact-feed facts. No SeedLink DNS/TCP session, INFO command, data command, or
waveform payload request occurred.

The refresh makes user authority `present` and passes only the bounded provider-
source freshness sub-check. Overall G01 remains no-go until accountable review
freezes exact local retention/access/deletion/backup/derived-statistics/
redistribution/attribution/recheck policy. G02/G03 remain no-go until the
provisional `FR_ABJF:00HH?.D`, `FR_AGO:00HH?.D`, and `FR_ARGR:00HH?.D` set is
confirmed by a separately registered no-retention preflight and linked to the
activation registration. G04-G10 remain no-go. G11 remains no-go because named
reviewers, the accepted activation ADR, and independent security/operations
review are absent.

This evidence changed no matrix row state or count. SC-CR-09 remained `partial`;
at that point the next public dependency was the strict
`eew.raw-capture.activation/1` reader and validator with provider execution still
disabled.

### Current-lineage supplement — strict RT0 activation reader

The reader dependency is implemented by exact public source commit
`3eb7bbbb1fa49b164b3eb990717f55bb0d126ff4`, merged through PR #127 at
`fb63e366c34b43a92431f468700cd6230b184dde`, tree
`f366e117fd0fb0c13968500745cfd00696b1fecc`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-28-rt0-activation-reader.{md,json}`. The byte reader
requires canonical `eew.raw-capture.activation/1`, returns an exact SHA-256-bound
validated wrapper, rejects unknown/over-limit input, and cross-binds rights,
feed, software, host, clock, formats, limits, retention, operations, metrics,
logging, reviewers, all G01-G11 decisions, and conservative claims. It neither
proves referenced facts nor enables provider execution.

The exact local aggregate passes 1,641 Rust tests, 251 selected Python tests, 22
differential cases, and 35,794 deterministic fuzz-smoke cases over 158 files.
The new activation target contributes 1,098 cases and is registered for a
100,000-run hosted AddressSanitizer campaign. GitHub run `33186024171` created 14
jobs but executed zero steps under account billing/spending-limit refusal, so no
hosted sanitizer or cross-platform evidence exists.

The reader subcomponent passes, but no immutable provider-specific activation or
result instance exists and applications do not consume it. G10 and every other
hard gate remain `no_go`; SC-CR-09 and SC-RS-10 remain `partial`; counts remain
21/25/50. No provider was contacted and no payload, complete-exposure, format-2,
recovery, latency, throughput, science, warning, public-candidate, or operational
claim changed. The next dependency is the exact local policy freeze followed by
bounded compressed format 2.

### Current-lineage supplement — ADR-0065 RT0 local policy freeze

ADR-0065 and `evidence/reports/2026-08-28-rt0-local-policy-freeze.{md,json}`
freeze three machine-readable activation inputs without provider contact. The
rights/retention policy selects the exact EPOS-France attribution, one permanent-
`FR` connection, a five-minute-or-shorter/4,096-record/64-MiB-original ceiling,
one ACL-restricted hot-local tier, 24-hour expiry plus four-hour manual deletion
grace, no backup/sync/upload, and no raw redistribution. The observability
contract fixes units, histogram buckets, clock/data-age limits, and ordinary-log
redaction. The incident/revocation procedure fixes eight stop triggers, no retry
or activation reuse, role requirements, and create-new deletion intent/final
tombstone ordering.

The machine artifacts parse, their sorted/unique fields and histogram bounds
validate, and capacity/event arithmetic is exact. This is class-6 policy evidence,
not implementation or named-person approval. No format-2, result, logging,
revocation, deletion, host, clock, recovery, or provider path is created.

The local-policy subcheck passes, but G01, G07, G10, G11, and aggregate
activation remain `no_go`; SC-CR-09 remains `partial`; counts remain 21/25/50.
No provider request or qualification/performance/scientific/warning claim is
authorized. ADR-0066 and bounded compressed format 2 are next.

### Current-lineage supplement — ADR-0066 bounded compressed format 2

ADR-0066 is implemented by exact public source commit
`f490d4cd2006725d133bd7f1fdae55a7fae283ed`, merged through PR #128 at
`656b6da4d19742e08c2746171fbc5f0fc81fda05`, tree
`00a440c9ffe0e28de3f851de92797a8a8716dec3`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-28-capture-format-v2.{md,json}`. The closed-chunk
component preserves exact ordered opaque payloads plus causal clock, transport,
parser, continuity, and exposure observations in bounded zlib-compressed chunks
and content-addressed manifests. It enforces strict canonicality, hash/length/
ordinal/offset bindings, conservative claims, no-clobber/read-back, checked
ADR-0065 run arithmetic, and unchanged format-1 readers.

The exact local aggregate passes 1,655 Rust tests, 251 selected Python tests, 22
libmseed differential cases, and 37,059 deterministic fuzz-smoke cases over 165
files. The format-2 target contributes 1,265 cases over seven project-authored
seeds. Hosted run `33193801415` created 15 jobs, including the format-2
AddressSanitizer target, but every job executed zero steps under the account
billing/spending-limit refusal. It supplies no hosted, sanitizer, coverage,
cross-platform, or independent execution evidence.

The format-2 closed-chunk subcheck passes at evidence classes 5 and 6. There is
no incremental registered-live owner, application/provider selection, activation
instance, reference-host campaign, owned sanitizer campaign, or independent
review. G04, G06, and every G01-G11 activation gate remain `no_go`; SC-CR-09 and
SC-RS-10 remain `partial`; counts remain 21/25/50. No provider contact, complete-
exposure, recovery, latency, throughput, availability, scientific, warning,
public-candidate, or operational claim follows. Registered-live ownership and
result/revocation/deletion/tombstone enforcement are next.

### Current-lineage supplement — ADR-0067 RT0 control artifacts

ADR-0067 is implemented by exact public source commit
`e02805cc039669b672f8fdd0df95b3d2cda37ccc`, merged through PR #129 at
`09ad527a63bfbd1bf93844dc81f69b075db49392`, exact tree
`b5352e6690cb9feabd0a855d3ede5be0a5a68846`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-28-rt0-control-artifacts.{md,json}`. Nine strict
schemas bind one activation to exact control, fixed metrics, result revision,
single-use revocation, deletion registration/intent/tombstone, reader, and
receipt semantics. Opaque runtime handles must match registered storage digests;
the immutable writer owns only output and retention handles.

The exact local aggregate passes 1,662 Rust tests, 251 selected Python tests, 22
libmseed differential cases, and 38,362 deterministic fuzz-smoke cases over 174
files. The RT0 target contributes 1,303 cases over nine project-authored seeds.
Hosted run `33203579153` created 16 jobs, including the RT0-control sanitizer
target, but every job executed zero steps under the account billing/spending-
limit refusal. It supplies no hosted, sanitizer, coverage, cross-platform, or
independent execution evidence.

The control-artifact subchecks pass at evidence classes 5 and 6. There is no
deletion executor, incremental registered-live owner, application/provider
selection, activation instance, reference-host campaign, owned sanitizer
campaign, named accountable approval, or independent review. G04, G07, G10,
G11, and every other G01-G11 activation gate remain `no_go`; SC-CR-09,
SC-RS-03, and SC-RS-10 remain `partial`; counts remain 21/25/50. No provider
contact, complete-exposure, deletion/recovery, latency, throughput, availability,
scientific, warning, public-candidate, or operational claim follows. The
individually addressed activation-bound deletion executor is next.

### Current-lineage supplement — ADR-0068 RT0 deletion executor

This supplement supersedes the deletion-executor-absent/current-next wording in
the cumulative SC-CR-09 and SC-RS-03 row narratives above; their row states do
not change.

ADR-0068 is implemented by exact public source commit
`cbce9d6a5f0ff057613df8b4bebb00168a4b3a1d`, merged through PR #130 at
`7ae078ef2763b76315e050e127e3f702d1047fea`, exact tree
`496d4d0847b92f766fff05ef1eacfd44c42b58bb`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-28-rt0-deletion-executor.{md,json}`.

The component adds a separate deletion trait that exposes bounded inventory,
one opaque destructive-root identity, exact verification, and one exact-object
removal operation, but no raw writer, directory, path pattern, recursive flag,
timer, or automatic cleanup. The executor consumes the prepared authority,
revalidates the exact durable result/revocation/deletion/intent chain and
receipt, preflights all evidence and raw inventory, stops after the first
missing/failure, checks post-mutation inventory, and returns only after the
schema-1 tombstone is created without clobber and read back. It claims neither
Windows hard-link detection nor administrator-resistant race freedom,
filesystem crash durability, recovery qualification, or secure erasure.

Nine additional Windows-host tests cover exact storage deletion and the success,
preflight, ordered-failure, false-success, post-mutation inconsistency, retry-
chain, tombstone-durability, time, and incident paths. One Unix-only link-
topology test is registered but did not execute on the authoritative Windows
host. The exact local aggregate passes 1,671 Rust tests, 251 selected Python
tests, 22 libmseed differential cases, and 38,362 deterministic fuzz-smoke cases
over 174 files. Hosted run `33210446852` created 16 jobs but every job executed
zero steps.

The local deletion-executor subcheck passes at evidence classes 5 and 6.
SC-CR-09 and SC-RS-03 remain `partial`; SC-RS-10 is unchanged and remains
`partial`; counts remain 21 implemented, 25 partial, and 50 not implemented.
G07 remains `no_go` without named ownership, reference-host ACL/capacity/
filesystem evidence, application emission, and expiry/destructive drills. G09
remains `no_go` without real abrupt-process-exit and recovery evidence. G04,
G10, G11, every other G01-G11 gate, and aggregate activation remain `no_go`.
No provider contact, complete exposure, reference-host deletion/recovery,
latency, throughput, availability, scientific, warning, public-candidate, or
operational claim follows. Incremental registered-live format-2 ownership is
next while provider construction remains unreachable.

### Current-lineage supplement — ADR-0069 durable incremental format-2 owner

This supplement supersedes the incremental-owner-absent/current-next wording in
the cumulative SC-CR-09, SC-RS-03, and SC-RS-10 narratives above; their row
states do not change.

ADR-0069 is implemented by exact public source commit
`5fa107fb43324d1c8aecee9d813e0e409198493d`, merged through PR #131 at
`9811118cf322246913e9f67bd84a6fb23881c4d9`, exact tree
`fe43ba43528cea5971da80be6a9b7c684f682986`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-28-rt0-format2-live-owner.{md,json}`.

The component uses the exact released format-2 frame codec in one target-bound
append-only provisional object. It returns a provisional receipt only after
append, flush/sync, stable identity checks, and exact-range read-back. Before
returning ordered acquisition commits it verifies and finalizes released
chunk/manifest bytes, removes and observes absence of only the exact staging
object, and creates and reads back one chained no-clobber owner commit. Exact
raw/staging/inventory identity binding, raw/ledger separation, bounded
name/kind/length inventory comparison, and same-size substitution detection are
enforced. Final-raw or owner-commit failure preserves diagnosable state,
poisons the owner, and requires read-only recovery classification; inspection
never mutates, repairs, resumes, truncates, promotes, deletes, or finalizes.

Fifteen additional Rust cases cover the owner, core RT0 binding seam, and shared
fuzz-harness success paths. The exact local aggregate passes 1,686 Rust tests,
251 selected Python tests, 22 libmseed differential cases, and 38,975
deterministic fuzz-smoke cases over 177 reviewed files. The shared `capture_v2`
target now has 10 reviewed files and 1,878 cases. Hosted run `33219029894`
created 16 jobs but every job executed zero steps, so no sanitizer, hosted,
cross-platform, coverage, or independent execution evidence follows.

The ADR-0069 incremental-owner subcheck passes at evidence classes 5 and 6.
SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; counts remain 21
implemented, 25 partial, and 50 not implemented. G04 remains `no_go` without
owned sanitizer and independent security review. G06/G07/G09 remain `no_go`
without exact reference-host capacity/filesystem/ACL/clock, destructive,
abrupt-exit, recovery, and long-duration evidence. G08/G10 remain `no_go`
without application/provider composition and one immutable all-pass activation.
G11, every other G01-G11 gate, and aggregate activation remain `no_go`. No
provider contact, complete exposure, reference-host durability/recovery,
latency, throughput, availability, scientific, warning, public-candidate, or
operational claim follows. Reference-host qualification is next while provider
construction remains unreachable.

### Current-lineage supplement — ADR-0070 reference-host readiness foundation

This supplement supersedes the reference-host-schema/preparation-absent and
current-next wording in the cumulative SC-CR-09, SC-RS-03, and SC-RS-10
narratives above; their row states do not change.

ADR-0070 is implemented by exact public source commit
`7b275d86d66a2e429dc2f3b37b8dcd99f497cdf7`, merged through PR #132 at
`daa79d20f8dd802082160f3db09d24b2fb1f168b`, exact tree
`b5ad6b0402849c2df79741ba7055c6d294c41b59`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-29-rt0-reference-host-foundation.{md,json}`.

Three strict canonical, 64-KiB-bounded schemas describe a path-free host
profile, clock profile, and repeated point observation. The host profile binds
OS/architecture/filesystem/mount/device/runtime/resource facts, checked
capacity, safety capabilities, and exact identity/ACL facts for distinct raw,
ledger, output, and retention roots. The clock profile binds exact sources,
ordered offset/uncertainty/holdover/interval thresholds, and fail-closed monitor-
loss/sleep rules. Observations bind both profile hashes and exact re-observed
facts without publishing paths, machine/user names, ACL text, or free-form
platform errors.

A deterministic assessment requires at least two contiguous observations and
retains typed reasons for probe failure, host/storage/ACL drift, unsafe
filesystem/ACL, insufficient capacity, clock monitor/source/offset/uncertainty/
holdover failure, sequence/time regression, interval gap, cross-domain
discontinuity, and sleep/resume. Only an empty reason set creates the ready-only
token. RT0 pre-contact authority now requires that token and exact profile,
activation, runtime, control, four-root, threshold, time-order, and freshness
binding while remaining provider-contact false.

Twelve additional Rust cases cover the new readers, ready/no-go assessment,
fault categories, and control-chain integration. The exact local aggregate
passes 1,698 Rust tests, 251 selected Python tests, 22 libmseed differential
cases, and 39,748 deterministic fuzz-smoke cases over 180 reviewed files. The
shared `rt0_control` target now has 12 reviewed files and 2,076 cases. Hosted
run `33281373395` created 16 jobs but every job executed zero steps, so no
sanitizer, hosted, cross-platform, coverage, or independent execution evidence
follows.

The ADR-0070 schema/assessment/binding subcheck passes at evidence classes 5 and
6. No actual platform probe, frozen host/clock profile, protected observation
campaign, or reference-host qualification exists. SC-CR-09, SC-RS-03, and
SC-RS-10 remain `partial`; counts remain 21 implemented, 25 partial, and 50 not
implemented. G05 remains `no_go` without an actual clock monitor and long-run
evidence. G06/G07/G09 remain `no_go` without exact reference-host filesystem/
ACL/capacity/durability, destructive, abrupt-exit, and recovery evidence. G04
remains `no_go` without owned sanitizer and independent security review.
G08/G10 remain `no_go` without application/provider composition and one
immutable all-pass activation. G11, every other G01-G11 gate, and aggregate
activation remain `no_go`. No provider contact, INFO or waveform command,
complete exposure, host qualification, durability/recovery, latency, throughput,
availability, scientific, warning, public-candidate, or operational claim
follows. A narrow protected negative-first Windows host probe is next while
provider construction remains unreachable.

### Current-lineage supplement — ADR-0071 Windows negative-first host probe

This supplement supersedes the platform-probe-absent and current-next wording
in the cumulative SC-CR-09, SC-RS-03, and SC-RS-10 narratives above; their row
states do not change.

ADR-0071 is implemented by exact public source commit
`dde322a98d1ea9bce3223da722e281fd2ec470d6`, merged through PR #133 at
`ec335f2d479d4007ed1064e714f5dc5ca0271418`, exact tree
`ecfc044f7b21f867ff622a8a60b99b287b10ef6b`. Canonical evidence is
`evidence/reports/2026-08-29-rt0-windows-reference-host-probe.{md,json}`.

The Windows-only collector requires an exact clean source tree; four absolute,
identity-distinct, non-nested, non-repository roots; a new protected artifact
outside every repository and disjoint from the roots; and a new internal
redacted result. Two observations exercise exact create-new/write/file-sync/
read-back/removal, no-clobber, link-count, directory-flush, volume/capacity,
ACL, runtime, and local-clock facts through a deadline/output-bounded sidecar.
Paths, SIDs, ACL text/rules, and raw clock output remain only in the protected
artifact; the canonical result binds its hash/length plus exact source,
executable, script, profiles, observations, assessment, and conservative claim
limits.

The new 512-KiB-bounded `eew.rt0-reference-host-probe-result/1` core reader
denies unknown/noncanonical/overbound input, revalidates every nested artifact
and hash, requires exact run-bound identities and two contiguous observations,
rederives the assessment and ready-only boundary result, and rejects any
provider-contact or actual-host-qualification claim. The shared `rt0_control`
target now has 13 reviewed files and 2,347 deterministic cases.

The retained actual-host result is `complete_no_go` for `probe_failure`,
`unsafe_filesystem`, `unsafe_acl`, and `clock_monitor_unavailable`. It confirms
adequate point capacity, fixed local NTFS, four distinct non-repository roots,
required create/write/sync/read/remove access, no-clobber, single-link probe
files, and stable two-point identities. It does not establish directory crash
durability, non-sync/backup/indexing policy, least-privilege/authorized-reader
ACL state, or clock offset/uncertainty/last-success monitoring. No ready token
was prepared, no provider was contacted, and no host was qualified.

One exact merged-tree `cargo xtask ci` aggregate passes 1,708 Rust tests, 251
selected Python tests, 22 libmseed differential cases, and 40,019 deterministic
fuzz-smoke cases over 181 reviewed files. Hosted run `33284769441` created 16
jobs but every job executed zero steps under account-payment/spending-limit
refusal, so no hosted, sanitizer, coverage, cross-platform, or independent
execution evidence follows.

The bounded collector/result-reader implementation subcheck passes at evidence
classes 5 and 6 plus one direct protected point-observation sequence. Candidate-
host qualification is `no_go`. SC-CR-09, SC-RS-03, and SC-RS-10 remain
`partial`; counts remain 21 implemented, 25 partial, and 50 not implemented.
G05 remains `no_go` because usable clock facts and long-run evidence are absent.
G06/G07/G09 remain `no_go` because the observed filesystem/ACL blockers and
durability/destructive/abrupt-exit/recovery/long-run gaps remain. G04 remains
`no_go` without owned sanitizer and independent security review. G08/G10 remain
`no_go` without application/provider composition and one immutable all-pass
activation. G11, every other G01-G11 gate, and aggregate activation remain
`no_go`. No INFO or waveform command, complete exposure, latency, throughput,
availability, science, warning, public-candidate, or operational claim follows.

### Current-lineage supplement — ADR-0072 Windows host verification contract

This supplement supersedes the remediation-contract-absent/current-next wording
above; no completion-matrix row state changes.

ADR-0072 is implemented by exact public source commit
`5e52125f4b02aeba2e9bb2611fd255b8fa941ea0`, merged through PR #134 at
`df550de0308908e8374a65009eb357a1af387749`, exact tree
`ae0ca6bb37461e76e06cfb1c9bf4e6c2f1fb25fd`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-29-rt0-windows-host-verification-contract.{md,json}`.

Three strict canonical readers bound registration and observation artifacts to
128 KiB each and the two-observation result to 512 KiB. They bind the exact
ADR-0071 no-go source/result/protected-evidence lineage and canonical reason
set; unchanged clock sources and thresholds; target source/tree/verifier; six
protected remediation/rollback/sync/backup/ACL/clock-policy hashes; one exact
external change record; and exactly two unique protected observations.
Incomplete inventory cannot assert sync or backup exclusion. Least privilege
requires protected inheritance, required access, the exact authorized-reader
set, and no unexpected reader or writer. Unavailable or unsynchronized clocks
cannot carry numeric timing facts. Deterministic assessment can produce only
`ready_for_reprobe` or no-go. Host mutation, new network/provider contact, a
prepared-host boundary, actual-host qualification, and stronger claims are
structurally false; the component grants no remediation or probe authority.

The Windows directory-flush point check now requests the write-capable directory
handle required by `FlushFileBuffers`. A disposable native diagnostic and the
real four-root Windows collector unit smoke pass with that access. This is a
point API correction, not crash/power-loss durability evidence, and it neither
rewrites ADR-0071 nor removes its complete-no-go disposition.

One exact committed-tree `cargo xtask ci` aggregate passes 1,714 Rust tests,
251 selected Python tests, 22 libmseed differential cases, and 40,832
deterministic fuzz-smoke cases over 184 reviewed files. The shared `rt0_control`
target has 16 reviewed files and 3,160 cases. Hosted run `33288168301` created
16 jobs with runner ID 0 and zero executed steps under the account-payment/
spending-limit refusal, so no hosted, sanitizer, coverage, cross-platform, or
independent execution evidence follows.

The contract/directory-point-correction subcheck passes at evidence classes 5
and 6. No real policy bundle, remediation/rollback/change record, platform
verifier, verification registration/result, fresh probe, host qualification,
or provider contact exists. SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`;
counts remain 21 implemented, 25 partial, and 50 not implemented. G05/G06/G07/
G09/G10 and every other G01-G11 gate remain `no_go`; aggregate activation
remains `no_go`. No complete exposure, durability/recovery, latency, throughput,
availability, science, warning, public-candidate, or operational claim follows.
The next dependency is the narrow read-only Windows policy/platform verifier,
which must preserve no-go for every missing fact. Only a later separately
authorized rollback-bound remediation and fresh exact-source probe may precede
abrupt-exit/recovery and long-duration qualification drills.

### Current-lineage supplement — ADR-0073 read-only Windows host verifier

This supplement supersedes the platform-verifier-absent/current-next wording
above; no completion-matrix row state changes.

ADR-0073 is implemented by exact public source commit
`5333523c514335ebf03ed172ae15759bb5f33e25`, merged through PR #135 at
`5280f92e9617ea1dd03ecf27a686ff5c9afa648a`, exact tree
`a4ad2a2dfd64cd9e098582773eedb2c5d3819023`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-30-rt0-windows-host-verifier.{md,json}`.

The Windows-only command requires a clean committed tree and binds exact source,
tree, executable, script, ADR-0071 baseline, and ADR-0072 registration. Its
canonical 1-MiB protected input embeds separately hashable remediation,
rollback, sync, backup, ACL, and structured-clock policies; one exact external
change record; and two pre-existing clock samples. It refuses unknown or
noncanonical input, hash/threshold drift, incomplete inventories asserting
exclusion, failed-change success, automatic mutation, new network/provider
contact, repository/private-path overlap, and output replacement.

Native `StorageProviderSyncRootManager` enumeration supplies registered Cloud
Files roots without provider construction/contact. Protected inputs supply the
complete declared non-Cloud and owned-backup inventories. A fixed 20-second,
1-MiB-bounded local script reads indexing and exact ACL facts and performs the
write-capable directory-flush point check. It applies no ACL, attribute, sync,
backup, service, or clock change and initiates no time query. Two pre-existing
structured clock samples are age/binding checked. Sensitive paths, SIDs, ACL
rules, inventories, plans, records, and samples remain in create-new/read-back
private evidence bounded to 4 MiB outside every repository; only the strict
path-free ADR-0072 result is written internally and revalidated.

Five focused tests cover exact canonical/nested binding, synthetic all-pass
ready-for-reprobe-only behavior, failed/missing-fact typed no-go, deterministic
private fuzz parsing, and real Windows four-disposable-root plus Cloud Files
collection. The separate verifier smoke target has three reviewed files, 11
bytes, 133 cases, and SHA-256
`91486d41c24d8aaa13929046b4702a298defe35a5659a2fd6964d072006d5070`.
One exact committed-tree aggregate passes 1,719 Rust tests, 251 selected Python
tests, 22 libmseed differential cases, and 40,965 deterministic fuzz-smoke cases
over 187 files. Hosted run `33292269907` created 16 runner-ID-0 jobs with zero
steps and supplies no hosted, sanitizer, coverage, cross-platform, or
independent evidence.

The read-only verifier component and protected format subchecks pass at evidence
classes 5 and 6. No real protected policy, registration, change record,
remediation, verification result, fresh probe, host qualification, or provider
contact exists. SC-CR-09, SC-RS-03, and SC-RS-10 remain `partial`; counts remain
21 implemented, 25 partial, and 50 not implemented. G05/G06/G07/G09/G10 and
every other G01-G11 gate remain `no_go`; aggregate activation remains `no_go`.
No complete exposure, durability/recovery, latency, throughput, availability,
science, warning, public-candidate, or operational claim follows.

The next host-specific dependency is accountable protected policy authorship
and separately authorized rollback-bound remediation. Only an exact external
change record may precede verifier execution and a fresh exact-source probe.
Repository push/merge authority does not authorize host mutation. Other
unblocked software-completion and standing-lane work may continue without
substituting for this missing host evidence.

### Current-lineage supplement — owned RT0 Windows sanitizer campaigns

This supplement supersedes only prior statements that the current
raw-activation, format-2, and RT0-control targets had no owned sanitizer
evidence. It changes no completion-matrix row state.

Exact public source commit
`8aae8ec17079e20a4b8684d55ddbb980e196dd1a`, merged through PR #136 at
`6e824b2294a525520236a92de26d6b3c0215cf86`, exact tree
`7c4967969d919bb3788df2440e335681c3638e7d`, adds a clean-tree Windows
PowerShell sanitizer runner and fixes the hosted `raw_capture_activation`
matrix's previously absent `max_len`. Canonical class-5/6 evidence is
`evidence/reports/2026-08-30-rt0-owned-windows-sanitizer.{md,json}`.

On x64 Windows, pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2, MSVC
toolset 14.51.36231, and ASan runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`
ran 100,000 units per exact reviewed-corpus target. `raw_capture_activation`
used `max_len=262656` and observed 469 MiB peak RSS; `capture_v2` used
`max_len=524288` and observed 349 MiB; `rt0_control` used `max_len=262146`
and observed 209 MiB. All 300,000 units completed with zero crash, timeout, or
sanitizer finding. Generated copied corpora were removed, tracked corpora were
unchanged, and the wrapper exited 0 on the clean exact source.

One authoritative uninterrupted `cargo xtask ci` command on the same source
passes 1,719 Rust tests, 251 selected Python tests, 22 libmseed differential
cases, and 40,965 deterministic non-sanitized smoke cases over 187 reviewed
files. Hosted run `33294872611` created 16 jobs but every job had zero steps
under the account-payment/spending-limit refusal; it supplies no hosted,
coverage, cross-platform, or independent evidence.

The exact three-target owned Windows sanitizer subcheck passes at evidence
class 5. SC-RS-10 remains `partial`: the separate
`rt0_windows_host_verifier`, configuration, acquisition-exposure,
capture-run-ledger, StationXML, context-manifest, context-source-inventory, and
context-package targets still lack sanitizer campaigns. Observed remote and
longer campaigns, named triage ownership, the production transport-
authentication disposition, future parser coverage, and independent security
review also remain absent. G04 and aggregate G01-G11 activation remain
`no_go`; SEC-001 remains open. SC-CR-09 and SC-RS-03 remain `partial`, and
completion counts remain 21 implemented, 25 partial, and 50 not implemented.
No provider contact, host mutation, complete exposure, durability/recovery,
latency, throughput, availability, science, warning, public-candidate, or
operational claim follows.

### Current-lineage supplement — ADR-0074 RT0 ordinary logging

This supplement supersedes only prior statements that no bounded RT0 ordinary-
log emission component exists. It changes no completion-matrix row state.

Exact public source commits
`9cdc52cc0e20ef2b62f67d909d0f815e63f4d820` and
`d3635af8732f74844e3f4f76c87fb2cb817b47e7`, merged through PR #137 at
`8a2b03b02a1f1763fa5af49c424215107142138d`, exact tree
`38345e07eef98b5238c2ae0a25577252cf4fe14b`, implement ADR-0074's typed
activation/control-bound ordinary-log emitter and preopened-file `eewd`
adapter. Canonical class-5/6 evidence is
`evidence/reports/2026-08-30-rt0-ordinary-logging.{md,json}`.

The component revalidates the exact activation/control pair, derives run IDs
from numeric ordinals, and permits only subsets of ADR-0065's nine fields. Its
closed schema/clock/failure/stop enums admit no caller text. Fifteen measure
kinds are activation-bound. The canonical reader and emitter enforce 1,024
bytes per event, 4 MiB per run including newlines, at most the activation
record ceiling plus start/terminal and never more than 4,098 events, with a
reserved terminal slot and byte budget. Invalid sequence and limit failures
require exact terminal reasons; a sink attempt consumes its ordinal before I/O
and cannot be retried.

The application adapter accepts only an already-open empty regular file,
retains no path, exposes no network/upload/tracing/provider interface, checks
control/run/ordinal sequence, writes canonical JSON-lines, flushes, and poisons
itself on any mismatch, capacity, write, or flush failure. Its validated
registration fixes structured local-only redaction, no automatic upload, and a
retention ceiling no greater than 86,400 seconds. The registration is not proof
of local non-sync storage, ACLs, exclusive ownership, expiry, or deletion, and
the adapter is not called by `eewd` main.

Twelve focused tests pass. One exact committed-tree aggregate passes 1,731 Rust
tests, 251 selected Python tests, 22 libmseed differential cases, and 41,132
deterministic non-sanitized smoke cases over 188 reviewed files. The shared
`rt0_control` target now has 17 files, 419 bytes, 3,327 cases, and corpus SHA-
256 `53930b5673d8c11f0fcf022be1b7543b48ec552fc8669c9b86264f515e158526`.
Hosted run `33298074985` created 16 zero-step jobs under the account-payment/
spending-limit refusal and supplies no hosted evidence.

The ordinary-log construction/emission and preopened-file adapter subchecks
pass at evidence classes 5 and 6. SC-RS-01, SC-RS-03, and SC-RS-10 remain
`partial`: no actual application log/run, durable export, host-retention proof,
or exact-current-source sanitizer result for the new reader exists. The prior
PR #136 `rt0_control` campaign predates that reader and is not inherited. G04,
G07, G08, G10, G11, every other G01-G11 gate, and aggregate activation remain
`no_go`; SEC-001 remains open. Completion counts remain 21 implemented, 25
partial, and 50 not implemented. No provider contact, host mutation, complete
exposure, durability/recovery, latency, throughput, availability, science,
warning, public-candidate, or operational claim follows.

### Current-lineage supplement — ADR-0074 exact-current Windows sanitizer

This supplement supersedes only the preceding ADR-0074 statement that the new
ordinary-log reader lacked an exact-current-source owned sanitizer result. It
changes no completion-matrix row state.

Public main `8a2b03b02a1f1763fa5af49c424215107142138d`, exact tree
`38345e07eef98b5238c2ae0a25577252cf4fe14b`, completed the clean-tree Windows
`rt0_control` campaign with all 17 reviewed seeds and the production ordinary-
log reader present. Canonical class-5/6 evidence is
`evidence/reports/2026-08-30-rt0-ordinary-log-windows-sanitizer.{md,json}`.

Pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2, and ASan runtime SHA-
256 `7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`
ran 100,000 units at `max_len=262146`. The campaign exited 0 with zero crash,
timeout, sanitizer finding, or artifact; it observed 1,709 new units, 20,000
executions/s, and 235 MiB peak RSS. The wrapper removed its copied corpus,
tracked corpora were unchanged, and the public worktree remained clean.

The exact-current `rt0_control` owned-Windows-sanitizer subcheck passes at
evidence class 5. SC-RS-10 remains `partial`: the separate
`rt0_windows_host_verifier`, configuration, acquisition-exposure, capture-run-
ledger, StationXML, context-manifest, context-source-inventory, and context-
package targets still lack owned campaigns. Remote/longer observation, named
triage, production transport disposition, future parsers, and independent
security review also remain absent. G04 and aggregate activation remain
`no_go`; SEC-001 remains open. Completion counts remain 21 implemented, 25
partial, and 50 not implemented. No provider contact, host mutation, complete
exposure, durability/recovery, latency, throughput, availability, science,
warning, public-candidate, or operational claim follows.

### Current-lineage supplement — shared Windows-verifier sanitizer boundary

This supplement supersedes only prior current-lineage statements that the
separate `rt0_windows_host_verifier` target had finite smoke but no owned
sanitizer campaign. It changes no completion-matrix row state.

Exact public source commit
`3de22ab63805bccbda4d5f42e897968a216039f4`, merged through PR #138 at
`0f1c906934ab275467dac809075cf0a631ee0cf2`, exact tree
`b1eb3244405fe785e2c3e09e1acd02a3cf0c67ed`, converts `xtask` into a shared
library/CLI boundary. The CLI, deterministic smoke, and cargo-fuzz binaries call
the same narrow Windows-verifier private-input and RT0-control wrappers; no
verifier, host-mutation, provider, or contact authority changed. Canonical
class-5/6 evidence is
`evidence/reports/2026-08-30-rt0-windows-host-verifier-sanitizer.{md,json}`.

The verifier target binds `max_len=1048577`, the strict 1-MiB ceiling plus one
refusal byte. On pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2, and
ASan runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
its three seeds completed 100,000 owned Windows units with zero crash, timeout,
sanitizer finding, or artifact; observed values were 1,130 new units, 10,000
executions/s, and 435 MiB peak RSS. The 17-seed RT0-control exact-source
regression completed another 100,000 units with zero finding, 1,571 new units,
20,000 executions/s, and 213 MiB peak RSS. Both helpers removed copied corpora,
left tracked corpora unchanged, and restored a clean worktree.

One uninterrupted `cargo xtask ci` passed 1,731 Rust tests, 251 selected locked
Python tests, 22 libmseed differential cases, and 41,132 deterministic smoke
cases over 188 reviewed files. Hosted run `33300448873` created 17 jobs with
empty step lists under the account-payment/spending-limit refusal and supplies
no hosted, sanitizer, coverage, cross-platform, or independent evidence.

The exact verifier and RT0 regression owned-sanitizer subchecks pass at
evidence class 5. SC-RS-10 remains `partial`: configuration, acquisition-
exposure, capture-run-ledger, StationXML, context-manifest, context-source-
inventory, and context-package targets still lack owned campaigns. Remote/
longer observation, named triage, production transport disposition, future
parsers, and independent security review remain absent. G04 and aggregate
activation remain `no_go`; SEC-001 remains open. Completion counts remain 21
implemented, 25 partial, and 50 not implemented. The next bounded target is
`configuration`, preserving its reviewed corpus and exact maximum-plus-one
refusal. No provider contact, host mutation, complete exposure, durability/
recovery, latency, throughput, availability, science, warning, public-
candidate, or operational claim follows.

### Current-lineage supplement — configuration-parser Windows sanitizer

This supplement supersedes only prior current-lineage statements that the
`configuration` target had deterministic smoke but no owned sanitizer campaign.
It changes no completion-matrix row state.

Exact public source commit
`6740cae81049a015025b18838086a671d0aa383d`, merged through PR #139 at
`f6825643450dbcd7eb41d0e4a2e672f9ecbd2b04`, exact tree
`17995376cff77d16da5e584762793246f6b9ea44`, registers the existing target in
the hosted sanitizer matrix, clean-tree Windows runner, and README command/
boundary list. The cargo-fuzz target calls
`ValidatedConfig::from_toml_bytes` directly at `max_len=65537`, the strict
64-KiB ceiling plus one refusal byte. Parser semantics, provider readiness,
application wiring, and the seven reviewed seeds are unchanged. Canonical
class-5/6 evidence is
`evidence/reports/2026-08-30-configuration-windows-sanitizer.{md,json}`.

On pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2, and ASan runtime
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
the 7-file/3,432-byte corpus completed 100,000 owned Windows units with zero
crash, timeout, sanitizer finding, or failure artifact file; observed values
were 3,209 new units, 5,882 executions/s, zero-second slowest unit, and 482 MiB
peak RSS. The helper removed its copied corpus and campaign parent, left tracked
corpora unchanged, and restored a clean worktree.

One complete `cargo xtask ci` rerun passed 1,731 Rust tests, 251 selected locked
Python tests, 22 libmseed differential cases, 41,132 deterministic smoke cases,
and all quality/dependency/repository gates. The first sandboxed aggregate is
excluded because an external advisory-database lock was read-only; the same
command on the same commit then exited 0. Hosted run `33302666539` created 18
runner-ID-0 jobs with empty step lists and supplies no hosted, sanitizer,
coverage, cross-platform, or independent evidence.

The exact configuration owned-sanitizer subcheck passes at evidence class 5.
SC-RS-10 remains `partial`: acquisition-exposure, capture-run-ledger,
StationXML, context-manifest, context-source-inventory, and context-package
targets still lack owned campaigns. Remote/longer observation, named triage,
production transport disposition, future parsers, and independent security
review remain absent. G04 and aggregate activation remain `no_go`; SEC-001
remains open. Completion counts remain 21 implemented, 25 partial, and 50 not
implemented. The next bounded target is `acquisition_exposure`, preserving its
reviewed corpus and registered input policy. No provider contact, host mutation,
complete exposure, durability/recovery, latency, throughput, availability,
science, warning, public-candidate, or operational claim follows.

### Current-lineage supplement — capture-ledger Windows sanitizers

This supplement supersedes only prior current-lineage statements that the
`acquisition_exposure` and `capture_run_ledger` targets had deterministic smoke
but no owned sanitizer campaign. It changes no completion-matrix row state.

Exact public source commit
`06ea5f7de128d65f1f397c9ddfcee71680f85a2f`, merged through PR #140 at
`e61ef20e22ea5fb22254ecc4dea23030d4b8f8c3`, exact tree
`d31671d177721790448e05e83cda213a777e0a93`, registers both existing targets in
the hosted sanitizer matrix, clean-tree Windows runner, and README command/
boundary list. They call `verify_acquisition_exposure_object_bytes` and
`verify_capture_run_ledger_object_bytes_versioned` directly. The registered
`max_len=66048` contains the 64-KiB production object ceiling plus 512 bytes of
bounded filename/newline/directive framing; compact repeat seeds reach an exact
65,537-byte object and the maximum-plus-one production refusal. Parser semantics
and the reviewed corpora are unchanged. Canonical class-5/6 evidence is
`evidence/reports/2026-08-30-capture-ledger-windows-sanitizers.{md,json}`.

On pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2, and ASan runtime
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
the eight-file/3,070-byte acquisition-exposure corpus completed 100,000 owned
Windows units with zero crash, timeout, sanitizer finding, or failure artifact;
observed values were 1,871 new units, 20,000 executions/s, and 259 MiB peak
RSS. The 12-file/7,150-byte versioned capture-run-ledger corpus also completed
100,000 units with zero finding; observed values were 1,805 new units, 16,666
executions/s, and 316 MiB peak RSS. Both helpers removed copied corpora and
empty campaign parents, left tracked corpora unchanged, and restored a clean
worktree.

One complete `cargo xtask ci` execution passed 1,731 Rust tests, 251 selected
locked Python tests, 22 libmseed differential cases, 41,132 deterministic smoke
cases, and all quality/dependency/repository gates. Hosted run `33304147538`
created 20 runner-ID-0 jobs with empty step lists and supplies no hosted,
sanitizer, coverage, cross-platform, or independent evidence.

The exact acquisition-exposure and capture-run-ledger owned-sanitizer subchecks
pass at evidence class 5. SC-RS-10 remains `partial`: StationXML first needs a
production-maximum harness boundary and owned campaign, and context-manifest,
context-source-inventory, and context-package still lack owned campaigns.
Remote/longer observation, named triage, production transport disposition,
future parsers, and independent security review remain absent. G04 and
aggregate activation remain `no_go`; SEC-001 remains open. Completion counts
remain 21 implemented, 25 partial, and 50 not implemented. No provider contact,
host mutation, complete exposure, durability/recovery, latency, throughput,
availability, science, warning, public-candidate, or operational claim follows.

### Current-lineage supplement — StationXML Windows sanitizer

This supplement supersedes only prior current-lineage statements that the
`stationxml` target lacked an honest active-production-bound owned sanitizer
campaign. It changes no completion-matrix row state.

Exact public source commit
`d933360e72688e25313d4a37ff28bd6008eec6f8`, merged through PR #141 at
`4f7456656bccf956087930f41ed7df06f42b7679`, exact tree
`c685e86ca979f21329074a011464105c62f4a037`, registers the existing StationXML
target in the hosted sanitizer matrix, clean-tree Windows runner, and README
command/boundary list. It calls `admit_stationxml` with
`StationXmlLimits::default()` at `max_len=16777217`, the active 16-MiB
production document ceiling plus one refusal byte. One 30-byte exact-only
compact repeat seed reaches that boundary through fallible allocation;
malformed and non-boundary directives allocate nothing. Parser, limit, XSD,
metadata, application, and provider semantics are unchanged. The separately
configurable 64-MiB compiled hard maximum is outside this verdict. Canonical
class-5/6 evidence is
`evidence/reports/2026-08-30-stationxml-windows-sanitizer.{md,json}`.

On pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2, and ASan runtime
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
the seven-file/1,942-byte corpus completed 100,000 owned Windows units with zero
crash, timeout, sanitizer finding, or failure artifact file; observed values
were 2,039 new units, 11,111 executions/s, zero-second slowest unit, and 408 MiB
peak RSS. The helper removed its copied corpus and campaign parent, left tracked
corpora unchanged, and restored a clean worktree.

One complete `cargo xtask ci` execution passed 1,734 Rust tests, 251 selected
locked Python tests, 22 libmseed differential cases, 41,387 deterministic smoke
cases over 189 files, and all quality/dependency/repository gates. Hosted run
`33305772387` created 21 runner-ID-0 jobs with empty step lists and supplies no
hosted, sanitizer, coverage, cross-platform, or independent evidence.

The exact current default-production StationXML owned-sanitizer subcheck passes
at evidence class 5. SC-RS-10 remains `partial`: `context_manifest`,
`context_source_inventory`, and `context_package` still lack owned campaigns,
and the StationXML configurable 64-MiB hard-maximum disposition remains open.
Remote/longer observation, named triage, production transport disposition,
future parsers, and independent security review remain absent. G04 and
aggregate activation remain `no_go`; SEC-001 remains open. Completion counts
remain 21 implemented, 25 partial, and 50 not implemented. No provider contact,
host mutation, complete exposure, durability/recovery, latency, throughput,
availability, science, warning, public-candidate, or operational claim follows.

### Current-lineage supplement — context-parser Windows sanitizers

This supplement supersedes only prior current-lineage statements that
`context_manifest`, `context_source_inventory`, and `context_package` lacked
owned Windows sanitizer campaigns. It changes no completion-matrix row state.

Exact public source commit
`238c85551a4b45a6310c714ea513f5b26060260a`, merged through PR #142 at
`86a7a07f29831365bc1763b175ccd2f5dcdae00c`, exact tree
`2d0007ff9c9ad1970a5ccbb3cc05da428243f34f`, registers the three targets in
the hosted sanitizer matrix, clean-tree Windows runner, and README command/
boundary list. The harnesses call the production manifest and source-inventory
admission functions plus manifest admission, exact package verification, and
quantized semantic decoding. A shared exact-only, fallible repeat decoder and
three compact seeds bind the current 64-KiB manifest, pinned 16-KiB inventory,
and bundled 2-MiB package policies at maximum plus one. Parser, policy, source-
asset, network, application, map-style, and UI semantics are unchanged.
Canonical class-5/6 evidence is
`evidence/reports/2026-08-30-context-parser-windows-sanitizers.{md,json}`.

On pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2, and ASan runtime
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
each target completed 100,000 owned Windows units with zero crash, timeout,
sanitizer finding, or failure artifact file. Manifest observed 1,788 new units,
11,111 executions/s, and 367 MiB peak RSS; source inventory observed 1,910,
1,408/s, and 494 MiB; package observed 1,015, 6/s, and 464 MiB while retaining
the exact 417,285-byte bundled-package semantic path. The helpers removed copied
corpora and campaign parents, left tracked corpora unchanged, and restored a
clean worktree.

One authoritative `cargo xtask ci` execution passed 1,743 Rust tests, 251
selected locked Python tests, 22 libmseed differential cases, 42,192
deterministic smoke cases over 192 files, and all quality/dependency/repository
gates. An earlier sandboxed aggregate is excluded because its external Cargo
advisory-database lock was read-only; the same exact command and source then
exited 0. Hosted run `33319917652` created 24 runner-ID-0 jobs with empty step
lists and supplies no hosted, sanitizer, coverage, cross-platform, or
independent evidence.

The three exact current-policy owned-sanitizer subchecks pass at evidence class
5. The source-inventory 128-KiB and quantized-package 16-MiB compiled maxima
were not run and inherit no verdict; StationXML's configurable 64-MiB
disposition remains open. SC-RS-10 remains `partial`: exact-current audit of
older parser campaigns, remote/longer observation, named triage, production
transport disposition, future parsers, and independent security review remain
absent. G04 and aggregate activation remain `no_go`; SEC-001 remains open.
Completion counts remain 21 implemented, 25 partial, and 50 not implemented.
No provider contact, host mutation, cartographic claim, complete exposure,
durability/recovery, latency, throughput, availability, science, warning,
public-candidate, or operational claim follows.

### Current-lineage supplement — format-1 capture-reader Windows sanitizers

This supplement supersedes only prior current-lineage statements that the
format-1 capture-envelope and capture-manifest readers lacked exact-current
owned Windows sanitizer campaigns. It changes no completion-matrix row state.

Exact public source commit
`cd1eee03712da3a05159189290c142c43cd58f0d`, merged through PR #143 at
`fe629a2542dab096802f93d2bd4adf0f1f1a11ae`, exact tree
`10b0b2852bfd9576cf21eca3df8a2890920dea9f`, registers both targets in the
clean-tree Windows runner and hardens the hosted envelope boundary. Both
production reader files changed after their 2026-08-12 campaigns, so those
results were not inherited. The envelope now uses `max_len=16842775`: its
22-byte prefix, 64-KiB header maximum, 16-MiB payload maximum, and one refusal
byte. One 36-byte exact-only seed fallibly expands to the exact payload-
maximum-plus-one refusal. The manifest retains `max_len=262144` and its compact
65,537-byte manifest-object refusal. Parser and capture-format semantics are
unchanged. Canonical class-5/6 evidence is
`evidence/reports/2026-08-30-capture-reader-windows-sanitizers.{md,json}`.

On pinned nightly `nightly-2026-08-11`, cargo-fuzz 0.13.2, and ASan runtime
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`,
the nine-file/1,851-byte envelope corpus completed 100,000 owned Windows units
with zero crash, timeout, sanitizer finding, or failure artifact; observed
values were 889 new units, 50,000 executions/s, zero-second slowest unit, and
346 MiB peak RSS. The eight-file/5,771-byte manifest corpus completed another
100,000 units with zero finding; observed values were 760 new units, 50,000/s,
zero-second slowest unit, and 191 MiB peak RSS. Both helpers removed copied
corpora and campaign parents, left tracked corpora unchanged, and restored a
clean worktree.

One authoritative `cargo xtask ci` execution passed 1,745 Rust tests, 251
selected locked Python tests, 22 libmseed differential cases, 42,463
deterministic smoke cases over 193 files, and all quality/dependency/repository
gates. Hosted run `33322050983` created 24 runner-ID-0 jobs with empty step
lists and supplies no hosted, sanitizer, coverage, cross-platform, or
independent evidence.

The artifact audit confirms exact current production parser/wrapper identities
for the three frozen `provider_audit`, `inventory_text`, and `http_response`
campaign lineages; the other 11 targets had immediately preceding exact-current
campaigns. The two new capture campaigns therefore pass the all-16 current-
implementation campaign-identity subcheck at evidence classes 5/6. This is not
a new sanitizer run for those three frozen targets. The StationXML 64-MiB,
source-inventory 128-KiB, and quantized-package 16-MiB dispositions, remote/
longer observation, named triage, production transport disposition, future
parsers, and independent security review remain absent. SC-RS-10 remains
`partial`; G04 and aggregate activation remain `no_go`; SEC-001 remains open.
Completion counts remain 21 implemented, 25 partial, and 50 not implemented.
No provider contact, host mutation, complete exposure, durability/recovery,
latency, throughput, availability, science, warning, public-candidate, or
operational claim follows.

### Current-lineage supplement — parser-security review commissioning inventory

Exact public source `82bd755ee66cd2ed39eb0fefb4acb603de327111`, merged
through PR #146 at `f942189e9be09d9b294f6ad92eead0d264e762d1`, tree
`fac48ca77152087dcc45ae5fdc8c74a88c69147c`, retains the strict 16-target
`cargo xtask check`/`ci` review scope and closes the two selected-caller byte-
ceiling gaps. Five audit callers now share explicit standard/large profiles;
six compact seeds reach the selected inventory response and HTTP header/field/
body maximum-plus-one boundaries. Both changed targets passed fresh exact-
source 100,000-unit Windows AddressSanitizer campaigns.

The exact aggregate passed 1,756 Rust tests, 251 selected Python tests, 22
differential cases, 43,785 deterministic cases, and all remaining gates.
Canonical evidence is
`evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.{md,json}`.
Mechanical inventory and L1 pass. Exact inventory row-count and global parser
verdicts are not claimed. Human triage/reviewer roles are unassigned and
independent review is `not_run`. SC-RS-10 remains `partial`, G04/aggregate
activation remain `no_go`, SEC-001 remains open, and completion counts remain
21/25/50.

### Current-lineage supplement — EXP-0014 exact-profile preflight

Public PRs #159–#161 implement and locally gate the registered header-only
profile preflight, value-free planner, one-decode admitted-integer production
directory, independent exact-StationXML/SciPy evaluator, diagnostics, and
review-aid identities. Final public main is
`97b09c30ebde972d751a861bbfdafd6f0d7f48f2`, tree
`05182d8b14560d2e006f8b397512bf972b950727`; one exact-tree `cargo xtask ci`
passes 1,761 Rust tests, 288 selected Python tests, 23 official-libmseed cases,
43,785 deterministic fuzz cases, and every configured quality gate. The two
hosted 24-job runs executed zero steps and provide no hosted code evidence.

The exact additive execution binding, SHA-256
`c7f37c08134f3897f914619c454894f9d7206fa36e01d2fa8984efd36ded399c`,
merged before private access. One fresh offline preflight then reverified the
unchanged receipt and ten selected waveform objects and inspected 197,683
record headers. Zero records matched either exact preregistered 512-byte
profile; every record reported `unqualified_profile_fields`. The registered
stop rule closes EXP-0014, DSP Gate A, and C1 at `insufficient_evidence` before
planner, sample decode, StationXML parse, production, evaluator, natural metric,
plot, or human review. The complete private artifact is 15,727 bytes and no
private payload, path, record hash, or reconstructive derivative enters Git.
Canonical evidence is
`evidence/reports/2026-08-31-exp0014-qualified-admitted-sample-evaluation.{md,json}`.

This changes no completion-row state. SC-WN-01, SC-WN-02, and SC-RS-01 remain
`partial`; SC-RS-09 remains `implemented`; C1 remains unsatisfied. EXP-0014 is
terminal and may not add, substitute, or relax a profile. A new ADR and
distinct preregistered header-only observed-profile inventory must precede any
further private access, followed by public authored-byte/project/libmseed/
locked-ObsPy qualification before a new C1 registration. Completion counts
remain 21 implemented, 25 partial, and 50 not implemented. No detector,
latency, warning, public-candidate, or operational claim follows.

ADR-0078 and EXP-0015 registration SHA-256
`252b9ac23859ca6694da774d8aea14b94502375ac66eb63f28617de928262bed`
now freeze that distinct prerequisite. It must census all 197,683 records with
the existing strict header inspector, zero sample-decoder/StationXML/catalog
access, exact deterministic profile aggregates, one atomic output, and fixed
caps. Public implementation and a separate exact binding must merge before its
sole private invocation. Even a complete inventory changes no row state and
cannot pass Gate A or C1 or qualify a profile.

### Current-lineage supplement — EXP-0015 observed header inventory

Public PRs #162 and #163 implement and harden the registered value-free census.
Every record failure, including failures beyond retention/output caps, enters a
domain-separated hash; duplicate/non-increasing starts fail closed; the public
gate covers header mutations, omission, duplication, reordering, hash
collisions, repeat encoding, forbidden read paths, caps, atomic failure, and
no-clobber behavior. PRs #164 and #165 correct two pre-existing Unix compile
guards. Final public main is
`4123672f26d96595d101adfe49da4b9981ff3b3d`, tree
`da46eda76dcd3efdfc4766ac2f594b454dc8faab`. One exact-tree local
`cargo xtask ci` passes 1,761 Rust tests, 288 selected Python tests, 23 official-
libmseed cases, 43,785 deterministic fuzz cases over 199 files, and all
configured repository gates.

The original execution binding merged through internal PR #158. Its one
invocation is invalid and spent because an unsupported PowerShell directory-
creation parameter left the requested parent absent; the binary refused the
fresh-parent precondition before opening selected objects or entering inventory
logic. The retained invalid-attempt record and additive replacement binding,
SHA-256
`82318f524612ee32185de3e74c6109784980da6a7f4b352379235867de12e805`,
merged through internal PR #159 before any replacement access.

The one authorized replacement invocation then reverified all ten objects and
inspected all 197,683 headers with network disabled. Exactly 65,787 GSC and
131,896 PASC records were assigned once to six signatures. There were zero
failures, omissions, duplicate assignments, sample-decoder invocations,
StationXML reads, or catalog reads. The 57,134-byte atomic artifact SHA-256 is
`92fde1196be9aad27e7a13cd10a45c026b082647360a90a12df895ddb6354c52`.
Canonical evidence is
`evidence/reports/2026-09-01-exp0015-observed-miniseed-header-profile-inventory.{md,json}`.

EXP-0015 passes and is terminal for the profile-discovery prerequisite only.
It does not qualify a profile or evaluate Gate A/C1. This changes no completion-
matrix row: SC-WN-01, SC-WN-02, and SC-RS-01 remain `partial`; SC-RS-09 remains
`implemented`; completion counts remain 21 implemented, 25 partial, and 50 not
implemented. Before a distinct C1 registration, all six signatures require
project-authored bytes and exact project-decoder, official-libmseed, and locked-
ObsPy qualification without further private access. No detector, latency,
warning, public-candidate, or operational claim follows.

ADR-0079, SHA-256
`7bab7102ff8021f745e48c607562fa2fadf6b063c838d69484279244be82b0d9`,
and EXP-0016 registration SHA-256
`4df1a28be6ee29e978d214488bb2d06a961fb75dc552de5ce21343b48c8ab5e0`
now freeze the public-only qualification successor before implementation.
Blockette 1001 reserved value 70 remains an exact opaque legacy-compatibility
octet with no conformance or semantic claim. All six signatures must pass exact
project/libmseed 3.5.4/ObsPy 1.5.0 sample/time relations plus the observed
secondary domain and mutation suite; none may be dropped. This registration
changes no row state or completion count and authorizes no private access. Its
required public fixture and terminal class-5 result are recorded below.

### Current-lineage supplement — EXP-0016 public raw-profile qualification

Public PR #166 adds the immutable 30-case v2 miniSEED corpus while preserving
all 23 v1 cases and results. Seven project-authored 512-byte big-endian Steim-2
records reproduce all six registered EXP-0015 normalized signatures and cover
the frozen sample-count, timing-quality, frame-count, correction, reserved-
octet, flag, framing, and packetization boundaries. Reserved value 70 remains
an exact opaque legacy-compatibility octet with no semantic or FDSN-conformance
claim.

The project header inspector, production decoder, official libmseed 3.5.4, and
locked ObsPy 1.5.0 pass every required exact signature, sample, source, rate,
and timestamp relation. All 13 registered mutation classes pass; fresh
libmseed and ObsPy snapshots and the qualification recompute byte-identically.
The final public merge is
`5fa67baa50722556def8cb7d8d2dda2d04eb9119`, tree
`d0df4b775de148658107ea0e1f688b3e71cd0fdb`. Exact-tree local
`cargo xtask ci` passes 1,763 Rust tests, 293 selected Python tests, one
registered deselection, 23 v1 and 30 v2 libmseed cases, 43,785 deterministic
fuzz cases over 199 files, and every configured repository gate.

The 12,463-byte qualification artifact SHA-256 is
`09c566191a9a4ba1c43f86031c217f5214b6112d4de14691ca2d3acb14a29609`.
Canonical evidence is
`../evidence/reports/2026-09-01-exp0016-observed-miniseed-profile-public-qualification.{md,json}`;
the JSON SHA-256 is
`4c007eb03d3d90676f1ff802bcb7a1f65123be979363bba1ac629537ad8f4b53`.

EXP-0016 passes and is terminal for exact public raw-profile qualification
only. It does not evaluate DSP Gate A/C1, natural waveform suitability,
calibration, detector performance, latency, warning capability, or operational
qualification. No private or provider data was opened. This changes no
completion-matrix row: SC-WN-01, SC-WN-02, and SC-RS-01 remain `partial`;
SC-RS-09 remains `implemented`; counts remain 21 implemented, 25 partial, and
50 not implemented. Before any new private amplitude access, a distinct
natural C1 successor with fresh candidate, execution, and artifact identities
must be preregistered and merged.

### Current-lineage supplement — EXP-0017 natural C1 registration

EXP-0017 machine registration SHA-256
`036c623dfbfcec54c08e061abf0d91327c70fc260f468216b8f01a356ec8bed2`
freezes the distinct natural successor before implementation or private access.
It replaces only EXP-0014's two inapplicable pre-inventory raw profiles with
all six exact EXP-0015-observed and EXP-0016-publicly-qualified signatures.
The immutable receipt, two typed streams, five days, scalar convention, causal
0.5–20 Hz passband, state/reset rules, numerical limits, review criteria,
resource caps, nonreuse rules, and claim limits remain unchanged.

The registration also assigns fresh EXP-0017 profile-preflight, value-free
plan, production, admitted-integer, candidate-value, independent-reference,
evaluation, diagnostic, and review identities. Predecessor private artifacts
are forbidden inputs. Public implementation, an exact-tree complete local gate,
public merge, and a separate additive execution binding must complete before
the one bounded private attempt. An unknown, ambiguous, out-of-domain, or
unqualified record stops before sample decode as `insufficient_evidence`.

Public PR #167 now implements and merges the fresh header-only preflight and
compact value-free planner on public main
`55c3d45006c684bb9e855e8cb19bb5b47909903d`, tree
`e339de9f1fea4882f8b683ce56c8d3a52f64ea7a`. The preflight retains every
immutable record through global and per-object domain-separated commitments and
counts. The compact plan retains exact configured-interval record rows plus
segment/profile summaries and candidate totals without emitting the full
197,683-row expansion. This keeps preflight plus plan below the frozen 16 MiB
cap. Exact-tree local
`cargo xtask ci` passes 1,763 Rust tests, 296 selected locked Python tests, one
registered deselection, both miniSEED corpora, 43,785 deterministic fuzz cases,
and every configured repository gate. No private access occurred.

Public PR #168 completes that family. Its candidate
`62b3a723c296f7f5757b3dd73bf9327ed736bc77` merged on public main as
`909dce13093ef82366a4336e5036e8e8470d77f8`, tree
`b136f5a29b53b1385a4cfd6213c851df1d4b7d9c`. Production rewalks every
immutable record header before its sole permitted full decode, requires the
decoded topology to match the compact commitments, and writes separate
admitted-integer and candidate-value sidecars atomically. The independent
evaluator opens admitted integers first, reconstructs compact record topology,
parses StationXML, and freezes scalar and causal-filter reference values before
opening candidate values; it never decodes private miniSEED. All identities are
fresh and predecessor fields fail closed.

Exact-tree local `cargo xtask ci` passes 1,763 Rust tests, 299 selected locked
Python tests, one registered deselection, 23 v1 and 30 v2 libmseed cases,
43,785 deterministic fuzz cases over 199 files, and every configured repository
gate. Hosted run 33475491871 marked 24 jobs failed with zero executed steps and
is account-infrastructure refusal rather than repository test evidence.

The exact additive binding is
`../evidence/experiments/EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding.json`.
Its 26,249-byte SHA-256 is
`fa666196183c0a4f4e58e3568aa94ccd14ce71147e723177ca125c88e3c68bf3`.
It freezes the final public tree, 26 source/package artifacts, runtime, four
one-shot commands, fresh outside-Git parent transitions, 16 MiB preflight/plan
and 128 MiB total caps, at most one production raw decode, zero evaluator raw
decodes, and strict predecessor nonreuse. It must merge before receipt
reverification or any private access.

Binding 1 merged through internal PR #165. Attempt 1 reverified all 33 receipt
objects, qualified all 197,683 headers, committed 2,134 interval-relevant rows
and 815,715 candidate-valid samples in its compact plan, and completed one
atomic 76,618,941-byte production export. The evaluator then validated admitted
lineage, froze its independent StationXML/scalar/filter reference, and opened
the manifest-bound candidate sidecar. It stopped at `EXP-0017 candidate
artifact summary hash disagrees` before metrics, a numerical verdict,
diagnostics, result output, or human review. It decoded no private miniSEED.

Attempt 1 is invalid engineering evidence, not a C1 pass, fail, or insufficient-
evidence verdict. All four invocations are spent, and its parent, artifacts,
in-memory state, and outcome are forbidden inputs. Canonical machine evidence
is
`../evidence/reports/2026-09-01-exp0017-attempt-1-serialized-summary-contract-failure.json`,
SHA-256
`94bd15be90d2e2715a102cea22172afc7dbe8a30a4e40329405882d1bb742441`.

Public-only diagnosis reproduced the failed assumption: Python JSON
reserialization does not always spell finite scientific-notation `float64`
values byte-identically to Rust `serde_json`. PR #169 verifies the Rust
flattened-core hash from exact manifest-hash-bound serialized bytes and adds a
public exponent-spelling mutation. It changes no profile, sample, scientific
input, topology, scalar, filter, metric, threshold, review, cap, schema,
identity, or claim. Candidate `664732e49b2a18bbfe91cf57d30becd16980ddc2`
merged as `04cfd2f523a6e741bd6ffa98218056a5a21979ce`, tree
`b009e00da67b922658b3df0fec762d9e91750b2b`. Exact-tree local
`cargo xtask ci` passes 1,763 Rust tests, 300 selected locked Python tests, one
registered deselection, both miniSEED corpora, 43,785 fuzz cases, and every
configured gate. Hosted run 33479019750 executed zero steps.

Additive binding 2 is
`../evidence/experiments/EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-2.json`,
SHA-256
`953ed7c233771f89cd24ea967eedadebce5214ca7fbd059b78a7d675ebb5d026`.
It inherits and revalidates 24 unchanged binding-1 locks, replaces exactly the
two repaired source/test hashes, freezes one new invocation of each command,
and requires a wholly new parent with zero attempt-1 reuse. It merged through
internal PR #166 before attempt 2.

Attempt 2 again reverified all 33 receipt objects, qualified all 197,683
headers, committed the same 2,134 value-free record rows and 815,715 candidate-
valid samples, and completed one atomic 76,618,941-byte production export. Its
evaluator passed the repaired serialized-summary boundary, froze its independent
StationXML/scalar/filter reference, and opened candidate values. It then stopped
at `EXP-0017 comparison failed: production passband basis changed` before any
metric, numerical verdict, diagnostic, result output, or review. It decoded no
private miniSEED.

Attempt 2 is invalid engineering evidence, not a C1 pass, fail, or insufficient-
evidence verdict. All four invocations are spent, and both prior parents,
artifacts, in-memory states, and outcomes are forbidden inputs. Canonical
machine evidence is
`../evidence/reports/2026-09-01-exp0017-attempt-2-epoch-response-selection-contract-failure.json`,
SHA-256
`2410bd8df02bdb6a20f015e45589162c51f0f4c2e73f0b770ff9bd94d2456cf8`.

Public-only diagnosis isolated the failed assumption: after enumerating an
exact StationXML channel epoch, the independent builder discarded that
channel's attached response and made a global FDSN/time lookup. At a touching
epoch boundary ObsPy can return the prior response, unlike production's exact
start-inclusive/end-exclusive epoch semantics. PR #170 validates the response
attached to the selected channel and adds a public adjacent-epoch regression
that forbids global lookup. No profile, epoch semantics, sample, scientific
input, topology, scalar convention, filter, metric, threshold, review, cap,
schema, identity, or claim changes. Candidate
`2cc2eaba3c2642ef3521a0d94febc76d8322bd08` merged as
`f7b15913a674905d06f6706557ba930fc0d7672a`, tree
`3fa3f1bb0cd048bc9478801c9ac4ad46cc7a3413`. Exact-tree local
`cargo xtask ci` passes 1,763 Rust tests, 301 selected locked Python tests, one
registered deselection, both miniSEED corpora, 43,785 fuzz cases, and every
configured gate.

Additive binding 3 is
`../evidence/experiments/EXP-0017-observed-profile-qualified-admitted-sample-typed-reference-execution-binding-3.json`,
SHA-256
`0968e868be47a87e2724b68cabdcfcf05cac2a2b032feeaf5989ccd416c45ccc`.
It revalidates 24 unchanged effective binding-2 locks, replaces exactly the
epoch-selector and adjacent-epoch-test hashes, freezes one new invocation of
each command, and requires a wholly new parent with zero attempt-1/2 reuse. It
merged through internal PR #167 before attempt 3.

Attempt 3 reverified all 33 receipt objects and passed its 197,683-record
preflight, compact plan, and atomic 76,618,941-byte production export. The
evaluator validated both serialized sidecars, froze its exact StationXML/
scalar/filter reference before candidate access, passed the repaired epoch
basis boundary, and reached both stream metrics plus an in-memory numerical
verdict. Neither metric values nor that verdict were emitted or observed.

Required diagnostic generation then exceeded the 57,574,723 bytes remaining
under the immutable 134,217,728-byte total artifact cap. The atomic writer
removed its temporary directory, and no diagnostic, aggregate result, or human
review exists. Only top-level absence metadata was inspected after the stop.
The cap enforcement worked as registered; enlarging the cap or changing review
selection/encoding after this private outcome is not an authorized repair.

The registered cap-violation rule kills attempt 3. Missing complete metric and
review evidence closes EXP-0017, DSP Gate A, and C1 at terminal
`insufficient_evidence`; a sufficient numerical failure cannot be inferred from
an unobserved in-memory result. Canonical evidence is
`../evidence/reports/2026-09-01-exp0017-observed-profile-qualified-admitted-sample-evaluation.{md,json}`;
JSON SHA-256 is
`cfc4435fda389a7814ab5d9fe53f6027e3de2f1936ac506abd5cf07b71d02b64`.
Same-lineage retry, cap or diagnostic relaxation, detector selection, and any
EXP-0017 private-parent/artifact/metric/state/outcome reuse are prohibited.

The complete public implementation, two invalid attempts, two repairs, and
terminal insufficient-evidence attempt still do not qualify C1 and change no
row state:
SC-WN-01, SC-WN-02, and SC-RS-01 remain `partial`; SC-RS-09 remains
`implemented`; counts remain 21 implemented, 25 partial, and 50 not
implemented. The next bounded action is to reconcile the canonical scientific
plan and preregister a genuinely distinct C1 strategy before new private access;
detector selection remains blocked.

### Current-lineage supplement — EXP-0018 qualified count-domain registration

ADR-0080, SHA-256
`b2b9c60d9b2b553369bc54ea38c7f6f9aea057727e4cffe42aeb2d5a8f91b754`,
supersedes ADR-0076 only for future first-detector development. It selects the
filtered-raw-count rollback candidate with the provenance and reset gaps closed:
exact admitted integers become `float64` digital counts, the existing causal
native 0.5–20 Hz passband is applied without sensitivity division, and exact
unit/sensitivity/response/epoch/gain/profile/source lineage remains mandatory
and state-breaking. Both GSC HNZ and PASC HHZ remain required. The output makes
no physical-amplitude or cross-instrument equivalence claim.

EXP-0018 machine registration SHA-256 is
`ba15e7a1306cdc84acd135bdfa719c0b33eb527b2c0d1ad2086f75eb0f3df664`.
It freezes all six EXP-0016-qualified profiles, the unchanged development
receipt, exact count-domain production and independent SciPy reference, strict
per-stream metrics, source/time/metadata/reset topology, product reachability
through a narrow Rust frame and station adapter to recursive STA/LTA with
`ThresholdBasis::Unselected`, and complete public/failure invariants.

Review-criteria SHA-256 is
`4e19722cc35819528d8bbb3b75d6a1514eda0a7bf19ed261d79c4c42012258a9`.
It retains every reset occurrence in machine topology while bounding physical
review to at most 32 candidate-name-blinded indexed 960-by-720 PNGs, 1 MiB each
and 32 MiB total. Preflight/plan, production, diagnostics, and result maxima sum
to 126,877,696 bytes beneath the unchanged 134,217,728-byte total cap and leave
7,340,032 bytes unallocated. A public high-entropy worst-case artifact gate and
an actual blinded human review are required; automated review cannot satisfy
the human gate.

Registration itself authorizes no private access. The exact internal package
must merge before public implementation. Product-reachable public source,
cross-language fixtures, offline exporter/evaluator, bounded review writer,
focused gates, complete local `cargo xtask ci`, public merge, and a separate
exact internal execution binding must all complete before one fresh private
sequence. Every EXP-0012–0017 private derived artifact and outcome is forbidden.

ADR and registration alone change no completion row. SC-WN-01, SC-WN-02,
SC-SP-01, and SC-RS-01 remain `partial`; SC-RS-09 remains `implemented`; counts
remain 21 implemented, 25 partial, and 50 not implemented. The next bounded
action is the public product-reachable EXP-0018 implementation without private
access or framework churn. Detector tuning and selection remain blocked until
an exact C1 pass.
