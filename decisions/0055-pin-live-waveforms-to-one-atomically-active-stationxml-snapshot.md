# ADR-0055 — Pin live waveforms to one atomically active StationXML snapshot

- Status: accepted
- Date: 2026-08-25
- Decision owners: current implementation lineage; maintainer review remains a
  public-candidate prerequisite
- Related iteration/gates/risks: Iterations 2 and 3; DP-1, DP-2, DP-13;
  `SC-RA-08`, `SC-AD-02`, `SC-WN-01`, `SC-RS-01`, `SC-RS-09`, `SEC-001`
- Supersedes: none; narrows ADR-0027's live snapshot-management boundary and
  preserves ADR-0036's no-silent-processing-basis-transition rule

## Context

The public tree at `5a4b5e87a11093859c5006d605511e3fd2e79fbf`
already has two individually sound but disconnected boundaries:

1. `eew-ingest` admits one exact bounded StationXML document, retains its raw
   bytes, content hash, retrieval provenance, document identity, and a
   non-overlapping exact channel-epoch catalog.
2. `eew-core` normalizes a verified capture against a caller-supplied slice of
   admitted snapshots, retains the selected snapshot and epoch, and rejects
   missing, crossing, or ambiguous epochs.

That slice API is deliberately conservative for explicit historical inputs: it
scans every supplied snapshot as one union. Two snapshots containing the same
source and time therefore produce an ambiguity even if one was retrieved after
the other. It has no concept of an active version, candidate, confirmation,
staleness, activation boundary, or rollback.

The live `eewd` path currently captures and verifies exact SeedLink frames,
strictly admits miniSEED, and reports data age. It does not retrieve, own, or
select StationXML and does not call the normalization path. Selecting "the
newest" snapshot inside normalization would therefore create an unregistered
scientific and failure-state decision at exactly the boundary where metadata
can change scale, response, orientation, coordinates, and stream eligibility.

ADR-0036 already makes a snapshot transition a visible DSP reset. It does not
say which snapshot a live record owns when a refresh races queued work, whether
an identical refresh should reset state, how long a failed refresh can leave
metadata usable, or whether rollback may silently substitute an older epoch.

This audit used current source, tests, accepted ADR-0026/0027/0036, and the
current planning and completion records. It did not contact a provider, resolve
an endpoint, retrieve metadata, inspect private data, or make a latency or
scientific-performance observation. The evidence is class 5 registered
synthetic/fault injection plus class 6 code inspection and reasoning.

## Decision drivers

- Scientific effect: every normalized sample must retain the one exact
  metadata content version selected before processing, with no newest/nearest/
  older-snapshot fallback.
- Critical-path latency: selecting the active version must be a bounded
  in-memory operation; refresh retrieval and parsing remain outside the record
  critical section.
- Reliability/failure containment: a malformed, incomplete, stale, late, or
  failed candidate cannot partially replace usable metadata or block raw
  capture.
- Determinism/replay: activation, pinning, confirmation, failure, staleness,
  and rollback transitions must be ordered by an injected monotonic clock and
  retain exact hashes and ordinals.
- Licensing/data/patent/FTO: provider metadata remains provider content under
  its separate terms; no provider bytes enter Git and this decision authorizes
  no request.
- Security/privacy: retrieval remains an explicit authenticated endpoint with
  no ambient credentials, redirect, proxy, or plaintext fallback; diagnostics
  retain bounded identities and hashes rather than document bodies.
- Operational cost and staffing: one process-owned state machine extends the
  modular monolith; no broker, sidecar, cache service, or new dependency enters
  the path.
- Migration/compatibility: historical multi-snapshot readers remain explicit;
  new live state and transition records are versioned and immutable snapshots
  are never rewritten.

## Options considered

### Option A — Union every known snapshot and resolve by waveform event time

This preserves the current slice API but cannot distinguish superseded from
active content. A routine refresh makes identical epoch coverage ambiguous, and
removing older snapshots to avoid ambiguity would erase rollback and replay
evidence. Reordering the slice would not help because order is not authority.

### Option B — Choose the latest retrieval or StationXML `Created` timestamp

This appears convenient but makes host UTC or a provider-authored document time
an unqualified version authority. It can retroactively change queued records,
lets a partial newer document silently displace a complete one, and encourages
fallback to an older snapshot when the preferred document lacks an epoch.

### Option C — Stage candidates and atomically pin one active content version

One admitted candidate is validated off-path. A successful changed candidate
creates a new monotonic activation version; an identical content hash confirms
freshness without changing the active content version. Each accepted record
pins the active version once before normalization. Failed refreshes leave the
active version unchanged until an explicit stale deadline, and rollback is an
audited forward transition to an exact retained hash.

### Option D — Stop capture during every metadata refresh

This is simple but conflates raw evidence availability with semantic metadata
availability. A slow or failed metadata service would destroy waveform exposure
and prevent later replay even though exact capture can safely continue with a
visible normalization-unavailable state.

## Decision

Select Option C with the following rules.

### Identity, ownership, and bounds

1. One live metadata registry belongs to one exact metadata provider/endpoint/
   source-profile identity. It owns a caller-bounded number of immutable
   admitted snapshots. Content identity is the StationXML raw SHA-256, not a
   path, retrieval order, ETag, document `Created`, or URL alone.
2. The registry has at most one active content version. Each activation has a
   strictly increasing nonzero `u64` version, activation UTC boundary,
   activation process-monotonic instant, cause, exact content hash, and exact
   retrieval provenance. Version exhaustion fails without mutation.
3. Refresh scheduling, confirmation age, and stale cutoff use one injected
   process-monotonic domain. UTC boundaries are retained separately and never
   subtracted from monotonic values. A restart cannot reconstruct the prior
   monotonic relation and therefore begins metadata-unavailable until a fresh
   candidate or confirmation is admitted.
4. Refresh interval, stale-after duration, retained-version capacity, maximum
   configured sources, and maximum candidate document bytes are explicit
   validated configuration. This ADR selects no provider-wide polling default
   and makes no provider service-level claim.

### Candidate admission and activation

5. Retrieval and StationXML parsing occur before the registry mutation. A
   candidate is eligible only when its provider, endpoint, and source URL match
   the exact configured profile and its admitted catalog contains every exact
   configured canonical source. The incoming record still must be covered by
   exactly one complete epoch in the selected snapshot; catalog presence does
   not waive that record-level check.
6. Candidate validation is all-or-nothing. A retrieval, transport, media-type,
   size, parser, identity, required-source, clock, capacity, or arithmetic
   failure records a bounded failure transition and leaves active content and
   all pins unchanged.
7. A candidate whose raw SHA-256 equals the active content is a successful
   confirmation. It advances the refresh-attempt ordinal and last-successful-
   confirmation clock, but not the content version and not DSP state. The new
   retrieval provenance is retained in the confirmation transition; it does
   not rewrite the immutable snapshot originally pinned by existing records.
8. A different eligible content hash activates atomically as one new content
   version. No record may observe a half-updated catalog or provenance object.
   A changed raw snapshot conservatively remains a processing-basis transition
   even if the configured channel epochs happen to compare equal.

### Record pinning and staleness

9. After exact capture verification and before a record enters normalization,
   the live path requests one metadata pin. The pin contains the active version,
   exact snapshot handle/hash, confirmation observation, and stale deadline.
   That record always normalizes against only that snapshot, including if a
   refresh activates while the record waits in a bounded queue.
10. Normalization for a live pin calls a single-snapshot API. It never searches
    another retained, newer, or older snapshot when the pinned snapshot lacks,
    crosses, or mismatches an epoch. Historical sessions may retain their
    explicit multi-snapshot registry and exact ambiguity behavior.
11. Before the configured stale deadline, a failed refresh makes metadata
    health degraded but does not change record selection. At and after the
    exact deadline, no new pin is issued. Raw transport capture continues and
    emits a typed metadata-stale/normalization-unavailable outcome; no physical,
    detector-input, or later scientific product may be created from stale
    metadata.
12. Clock regression, missing active content, or a pin requested before the
    recorded activation boundary likewise fails closed without mutating state.

### Rollback, restart, and observability

13. Rollback is never automatic. It requires the expected current version, the
    exact retained target hash, a bounded nonempty operator reason, and a
    non-stale target confirmation. A successful rollback creates a new higher
    activation version with cause `explicit_rollback`; it never decrements a
    version or makes old confirmation evidence fresh.
14. Capacity cannot silently evict the active version or any version with an
    outstanding pin. Candidate activation fails atomically when the configured
    retained-version bound cannot be satisfied. Later persistence may release
    versions only after their exact activation/transition records and immutable
    bytes are durably available.
15. Expose versioned `eew.stationxml.live-snapshot-state/1` and
    `eew.stationxml.live-snapshot-transition/1` summaries containing fixed-size
    identities, hashes, ordinals, UTC/monotonic boundaries, freshness state,
    failure category, configured bounds, and claim limits. Raw StationXML bytes,
    provider response headers, credentials, filesystem paths, and sample values
    are absent.
16. A future retrieval adapter must use the accepted bounded HTTPS and provider
    policy, record every attempt, and respect configured request rate. This ADR
    does not authorize provider contact, choose a polling interval, qualify live
    metadata, or make an ETag an integrity digest.

The first public implementation package may stop at the deterministic registry,
pin, single-snapshot normalization seam, summaries, and injected-clock tests.
It must not present that component boundary as live retrieval or operational
metadata refresh.

## Consequences

### Positive

- a refresh cannot retroactively change or ambiguously re-resolve queued work;
- identical content confirms liveness without gratuitous DSP reset;
- invalid refreshes and stale metadata are visible without sacrificing raw
  capture;
- an exact pinned hash explains every normalization and downstream reset;
- rollback preserves forward-only history rather than hiding a failed version;
- live and historical snapshot-selection semantics are no longer conflated.

### Negative

- changed snapshot bytes cause a conservative reset even when configured epoch
  content is semantically unchanged;
- fresh confirmation state is separate from immutable content provenance and
  must be carried through diagnostics;
- a process restart requires fresh confirmation before live normalization;
- bounded retained versions can temporarily refuse activation while old pins
  remain outstanding.

### Unknown/residual risk

- provider publication cadence and acceptable polling rate are not yet measured
  or registered;
- no live provider response establishes that required sources are returned in
  one bounded StationXML document;
- a raw-byte change may be semantically irrelevant, while an upstream service
  might serve incorrect but well-formed unchanged bytes;
- persistent snapshot storage, activation-journal crash recovery, and daemon
  product integration remain future packages;
- component evidence cannot qualify metadata correctness, availability,
  latency, station health, or warning behavior.

## Validation and rollback

- Registered gate: SC-RA-08 first live-snapshot-selection engineering slice,
  evidence classes 5 and 6.
- Success criterion: focused tests prove initial activation, identical-content
  confirmation without version/reset, changed-content atomic activation,
  pin-before-refresh stability, exact stale cutoff, failed-candidate retention,
  backwards-clock/capacity/version-overflow atomicity, no fallback on missing or
  crossing epochs, explicit rollback checks, restart-unavailable behavior,
  bounded summaries, and the complete local repository gate.
- Failure/rollback trigger: any record observes a different snapshot after
  pinning; a failed candidate mutates active state; stale metadata produces a
  normalized/scientific record; rollback or eviction occurs implicitly; UTC is
  used as an in-process duration; document bytes or paths leak into summaries;
  or a registered gate fails. Disable the live metadata registry and retain raw
  capture plus the existing explicit historical readers.
- Compatibility plan: keep the current historical slice API and released raw/
  metadata/normalization readers. New live state/transition schemas dispatch by
  explicit version. Never rewrite admitted snapshot bytes or prior activation
  records in place.

## Provenance

- ADR-0026, metropolitan-France/provider boundary and explicit stale-metadata
  rollback trigger;
- ADR-0027, bounded StationXML admission, immutable bytes/hashes, exact epoch
  joins, and preserved readers;
- ADR-0036, processing-basis transition and reset behavior;
- `crates/eew-ingest/src/stationxml.rs` at public tree
  `e05106d2c181716bcdc81560c79b46d4bc3880a6`;
- `crates/eew-core/src/normalization.rs`, `acquisition.rs`, and `config.rs` at
  the same public tree;
- planning documents 01, 02, 03, 05, 10, and 15 as routed by the planning map;
- FDSN StationXML 1.2 normative reference already retained by ADR-0027.
