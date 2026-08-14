# StationXML snapshot and channel-epoch admission milestone

- Report date: 2026-08-14
- Gate observation: 2026-08-14T04:27:04Z
- Evidence class: 6 — component tests and analytical reasoning
- Terminal status: Checkpoint — continuation required
- Decision: ADR-0027
- Completion row affected: SC-AD-02, `not_implemented` to `partial`

## Claim

The repository now has a pure-Rust, bounded admission boundary for exact FDSN
StationXML 1.2 snapshots and non-overlapping channel metadata epochs. It does
not retrieve provider metadata, validate against the complete official XSD,
refresh or persist snapshots, join waveform records to metadata, convert counts
to physical units, or establish provider compatibility or operational
qualification.

No network service, provider payload, provider metadata, credential, external
capture, or retained waveform was used. All inputs are synthetic component and
fault-injection fixtures generated in tests or committed under `fuzz/corpus`.

## Implemented boundary

`eew-ingest` now:

- caps the exact document before decoder use, validates UTF-8/XML 1.0, and
  rejects a byte-order mark, document types, processing instructions, custom
  entities, prefixed elements, and nested namespace redeclarations;
- requires the exact unprefixed `FDSNStationXML` root, FDSN namespace, and
  schema version 1.2, with a bounded standard `xsi` profile;
- bounds document bytes, XML depth, total elements, networks, stations,
  channels, response stages, response values, attributes, attribute values,
  text nodes, comments, and CDATA before authoritative object use;
- rejects timezone-free `Created`, start/end, creation, termination,
  installation, and removal dates before the reviewed decoder can interpret
  them as UTC;
- calls `stationxml-rs` 0.2.4 only after preflight, inside panic containment,
  and cross-checks decoded network, station, channel, response-stage, and
  response-value counts against the independent preflight;
- requires bounded uppercase FDSN network/station/location/channel codes,
  constructs original and canonical FDSN source identities, and validates
  finite coordinate, orientation, depth, and sample-rate ranges;
- requires each channel start epoch, validates start-before-end and parent
  network/station containment, sorts epochs, rejects duplicates/overlaps, and
  resolves them with start-inclusive/end-exclusive semantics;
- validates finite response values, unique contiguous one-based stages, at most
  one transfer function per stage, nonzero decimation factors, and unique
  pole/zero identifiers;
- distinguishes complete response, sensitivity-only, and explicit unsupported
  calibration states, including missing response/sensitivity, unsupported input
  units, non-count output, missing stage units, and broken unit chains;
- retains exact snapshot bytes and SHA-256 plus provider, endpoint, session,
  retrieval time, HTTPS source URL, parser identity, response hash, epoch hash,
  geometry, units, sensitivity summary, and equipment identifiers.

The parser identity is `stationxml-rs/0.2.4+eew-preflight/1`. Response hashes are
stable only within that pinned decoder/provenance version. Exact raw snapshot
bytes remain authoritative.

## Resource profile

Default caller bounds are 16 MiB per document, 4,096 networks, 100,000
stations, 250,000 channels, 1,000,000 response stages, 4,000,000 response
values, 8,000,000 total elements, and depth 128. Independent fixed per-node
bounds cap attributes at 64, attribute values at 4,096 bytes, names at 128
bytes, and text/CDATA/comment nodes at 65,536 bytes. Configuration conversion
rejects zero, incoherent, overflowed, or compiled-hard-maximum-exceeding limits.

These are admission ceilings, not measured capacity or recommended provider
query sizes.

## Registered component evidence

`cargo test -p eew-ingest --all-features` passed 41 tests and zero failed. Of
those, 18 cover StationXML admission, including:

- exact raw snapshot/provenance/hash retention and sensitivity-only support;
- complete response classification and response-stage/value count agreement;
- sequential epoch boundary lookup and overlap rejection;
- DTD/custom-entity, namespace/schema/attribute, and timezone-free date faults;
- missing start dates, parent-epoch escape, invalid geometry/sample rate, and
  out-of-domain UTC range;
- missing response, missing stage units, response unit-chain mismatch,
  non-contiguous stages, duplicate pole/zero identifiers, and non-finite values;
- independent document, count, depth, response-value, attribute, and text
  bounds, plus invalid limit/provenance contracts;
- injected decoder panic containment;
- 512 deterministic proptest cases over arbitrary byte strings from 0 through
  4,095 bytes, with no panic escaping the public admission boundary.

Warning-denied Clippy passed for every `eew-ingest` target and feature.

## Fuzz and complete repository gates

StationXML is a first-class cargo-fuzz target using the production admission
API. Its reviewed corpus has six synthetic seeds: minimal valid, malformed
root, wrong namespace, timezone-free date, DTD, and overlapping epochs. The
stable deterministic harness executed 1,498 StationXML seed/mutation cases.

`cargo xtask ci` passed on the containing tree:

- workspace and fuzz-workspace format, check, and warning-denied Clippy;
- 278/278 nextest cases, zero failed, zero skipped;
- one compile-fail doctest;
- documentation with warnings denied;
- advisories, bans, licenses, and sources for both dependency graphs;
- 23,417 deterministic fuzz-smoke executions over 95 synthetic corpus files,
  including StationXML;
- spelling, GitHub Actions lint, and canonical TOML layout.

Cargo deny emitted only existing/non-fatal duplicate and unencountered-license
warnings; all four policy categories passed. No threshold changed after a
result.

## Gate verdicts

| Gate | Class | Verdict | Scope |
|---|---|---|---|
| Bounded XML preflight | E | pass | Registered synthetic fixtures and faults |
| Explicit-offset time admission | E | pass | Preflight plus supported 1970–2100 domain conversion |
| Decoder panic containment and count agreement | E | pass | Injected panic, count cross-checks, arbitrary bytes |
| Non-overlapping epoch catalog | E | pass | Synthetic sequential, boundary, overlap, and containment cases |
| Response/calibration support classification | E | pass | Supported synthetic model plus explicit degraded cases |
| Complete local repository gate | E | pass | Commands and totals above |
| Complete official StationXML 1.2 XSD conformance | E | insufficient evidence | No independent full-XSD validator/corpus is integrated |
| Live provider retrieval/refresh/storage/join | E | insufficient evidence | Production metadata transport and integration do not exist |
| Provider compatibility/latency/continuity | R/S | insufficient evidence | Not measured by this milestone |
| Scientific and public-candidate gates | R/S/C | not run | No scientific warning candidate exists |

## Completion effect, limitations, and rollback

SC-AD-02 moves to `partial`; authoritative completion status is now 16
implemented, 15 partial, 65 not implemented, zero externally blocked, one
superseded, and zero invalid/stale rows. Software completion and operational
qualification remain false.

This boundary deliberately does not claim complete XSD validation. It enforces
the exact root/schema profile, dependency structural mapping, resource limits,
decoded-count agreement, and project semantic invariants. Unknown or incomplete
calibration never silently becomes complete, but waveform normalization has not
yet been built, so no counts-to-physical-unit claim follows.

If future XSD/differential evidence finds an admitted semantic mismatch, disable
the affected snapshot profile, retain exact snapshot readers and hashes, and
replace the narrow decoder layer under a new parser provenance version. Never
rewrite a released snapshot format or epoch identity in place.

The next bounded action is configured SeedLink 3 plaintext and authenticated
SeedLink 4 transport with negotiation, reconnect/resume, exact
capture-before-forwarding, bounded queues, data-age state, and experimental
CLI/daemon activation. Metadata retrieval/refresh and waveform-epoch joining
remain part of that Phase C vertical slice.
