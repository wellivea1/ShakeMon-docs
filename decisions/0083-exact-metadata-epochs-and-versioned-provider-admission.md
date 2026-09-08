# ADR-0083 — Exact metadata epochs and versioned provider admission

- Status: accepted for experimental implementation
- Date: 2026-09-08
- Decision owners: maintainer-directed completion campaign, Codex implementation
- Related iteration/gates/risks: acquisition milestone 2; metadata identity,
  epoch containment, compatibility and untrusted XML
- Supersedes: none; released admission identities and readers remain available

## Context

The saved development FR.ABJF.00.HHZ response from EPOS-France declares ASCII,
uses full timestamps without timezone suffixes, and declares an epoch ending
2500-12-31T23:59:59. The existing preflight/2 profile rejects these conventions.
The exact end is 16756761599000000000 UTC nanoseconds, exceeding i64. Omitting
or clamping it would alter the provider's declared interval. Extending the common
sample/receipt clock type would broaden unrelated scientific admission boundaries.

## Decision drivers and options

- Keep native epoch order, parent containment and overlap checks exact, with no
  floating-point timestamp conversion or inferred absent bound.
- Keep original XML and immutable content identities; bind interpretation to an
  explicit parser profile and preserve existing readers and legacy hashes.
- Confine compatibility to bounded XML input. Do not weaken entity, size, count,
  geometry, sample-time or calibration checks.
- Considered dropping/clamping future ends: simple, but silently changes meaning.
  Considered widening every UTC timestamp: invasive and broadens sample clocks.
  Selected a separate exact metadata type and opt-in provider admission profile.

## Decision

`MetadataEpochTimestamp` stores i128 nanoseconds over 1900-01-01 through
9999-12-31T23:59:59.999999999. Values fitting i64 retain legacy JSON integers;
wider values use canonical decimal strings, validated on read. Sample/receipt
`UtcTimestamp` bounds remain unchanged. A declared end remains a declared end.

`stationxml-rs/0.2.4+eew-preflight/3` accepts an ASCII or US-ASCII declaration
only when every original byte is ASCII. It accepts timezone-free full timestamps
under StationXML's UTC convention and records their count. The underlying locked
decoder already interprets those timestamps as UTC; no body rewrite is needed.
This profile rejects leap-second folding and fractional precision beyond nine
digits. Document creation time retains its existing modern-UTC bound.

Schema-4 development refresh explicitly selects this profile. Offline normalize
and assemble expose `--stationxml-admission provider-v3`, defaulting to legacy-v2.
The selected parser version binds refresh profile identity, epoch and retained
response identities. Wider epoch summaries use new normalization, assembly and
digital-chain assessment schema versions. Small legacy JSON values remain exact.

Snapshot readers dispatch only known, recorded parser identities. Existing
content admitted under another profile cannot silently reuse or relabel its
immutable manifest; use a separate capture/catalog for a new interpretation.
Preflight/2 continues to use its old bounds, hashes and output schemas.

## Consequences and limits

The provider's metadata can be inspected and bound to waveform counts without
changing its dates. Consumers of new schemas must accept the documented integer
or decimal-string form. Additional provider conventions may still be unsupported.
An accepted snapshot does not establish inventory accuracy, valid physical
calibration, trusted receipt time, continuous exposure or scientific qualification.
The observed response-unit-chain mismatch keeps physical values unavailable.

## Validation and rollback

Focused tests cover exact far-future and fractional dates, parent containment,
overlap and half-open boundaries, ASCII byte enforcement, invalid encodings,
excess precision, leap seconds, old defaults, and immutable catalog reopening
under both parser generations. Existing arbitrary-input checks exercise both
profiles. The compact natural reference and integrated gate are recorded in
[STATUS](../STATUS.md); old frozen reports are unchanged.

ObsPy matches the three saved records' metadata dates, rate, units, source and
record timing (1,236 samples), while all three original-sample hashes disagree.
The locked miniSEED decoder applies the initial Steim difference to X0; the first
record's Rust digest matches a -7-count offset from ObsPy. This existing decoder
defect is a separate failed input boundary requiring correction and reference
regression before scientific consumption. Metadata admission is not a sample pass.

Rollback new acquisition to the legacy profile if compatibility defects arise;
retain the versioned reader for any already written provider-v3 snapshots.
Never reinterpret or rewrite immutable evidence to make a rollback appear clean.

## Provenance

- [FDSN dates and times](https://docs.fdsn.org/projects/stationxml/en/v1.2/appendices.html#specifying-dates-and-times):
  UTC convention, with explicit Z recommended. This is not authority to infer
  waveform or receipt clock quality.
- [FDSN StationXML reference](https://docs.fdsn.org/projects/stationxml/en/latest/reference.html):
  active epochs should omit endDate; a provider's actual declared end is still
  preserved rather than corrected by inference.
- [EPOS-France policy](https://seismology.epos-france.fr/data-policy/), reviewed
  2026-09-08: public metadata, CC BY 4.0; Epos-France (1962), RLBP,
  DOI 10.15778/RESIF.FR. No redistribution or protected acquisition is involved.
- Private saved development XML SHA-256:
  dbf227e7ea7642df3c3e6cd6601a17adf4be00f06d60064ce8a8291edd3b5999.
  Locked stationxml-rs 0.2.4's datetime decoder is the implementation reference;
  independent ObsPy 1.5.0 checks use the unchanged original body.
