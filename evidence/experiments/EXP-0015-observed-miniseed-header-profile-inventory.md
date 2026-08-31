# EXP-0015 — Observed miniSEED header-profile inventory

- Status: registered after terminal EXP-0014 and before public implementation
  or further private access
- Owner: project maintainer
- Date registered: 2026-08-31
- Related iteration/gates/risks: Iteration 3, scientific lane S4f, DSP Gate A,
  C1 profile-discovery prerequisite, ADR-0077, ADR-0078, EXP-0014, R3, R15,
  R19, SC-AD-01, SC-WN-01, SC-WN-02, SC-RS-01, SC-RS-09
- Evidence class: future registered historical-corpus identity/header census
  without sample decode, amplitude interpretation, or latency claim
- Frozen machine registration:
  `EXP-0015-observed-miniseed-header-profile-inventory-registration.json`,
  SHA-256
  `252b9ac23859ca6694da774d8aea14b94502375ac66eb63f28617de928262bed`,
  14,826 bytes

## Hypothesis

One bounded strict-header census can assign every one of the 197,683 records
in the unchanged ten-object, two-stream, five-interval development scope
exactly once to a complete deterministic normalized miniSEED profile signature
without invoking the sample decoder, parsing StationXML or catalogs, or
interpreting a payload word as an amplitude.

This is a falsifiable engineering observation. A malformed, truncated,
ambiguous, uninspectable, omitted, duplicated, resource-exceeding, or
unaccounted record makes the inventory `insufficient_evidence` or invalid
under the frozen rules. A passing inventory does not qualify any profile and
cannot pass DSP Gate A or C1.

## Causal information budget

The command may access only:

- the exact immutable acquisition receipt and run configuration;
- the same ten selected waveform objects already named by that configuration;
- complete-record framing and content hashes;
- source, time, rate, sample-count, encoding, byte-order, framing, blockette,
  flag, publication, and quality fields returned by the existing strict
  `inspect_miniseed_profile` header preflight.

The full record bytes may be hashed, but sample payload words may not be
decoded or interpreted. The sample decoder invocation count, StationXML read
count, and catalog read count must each be exactly zero. No predecessor private
plan, preflight artifact, production artifact, result, diagnostic, plot,
review aid, amplitude value, residual, metric, or outcome is an input.

## Baselines

- Simple baseline: the terminal EXP-0014 aggregate says all 197,683 records
  failed its two exact predicates but identifies no alternate profile.
- Current production baseline: the existing strict no-amplitude inspector,
  identity `eew-ingest/strict-miniseed-profile-inspection/1`, on public main
  `97b09c30ebde972d751a861bbfdafd6f0d7f48f2`.

The inventory must account for every record; it cannot choose a convenient
representative or infer a profile from object size or provider convention.

## Data and splits

- Corpus/version: exact EXP-0008 immutable development receipt, SHA-256
  `8322683c85aacc2711308d1e5b23e0e3cfa9ab43148f0264b0276bbdede89185`.
- Development split: GSC HNZ (`M/S**2`) and PASC HHZ (`M/S`) for all five
  frozen intervals, ten waveform objects, and exactly 197,683 records.
- Protected holdout: none; protected access is prohibited.
- Leakage checks: no new listing, download, substitution, expansion,
  narrowing, stream/day/object exclusion, or predecessor private artifact.
- Reference limitations: header metadata is not waveform amplitude, physical
  truth, calibration evidence, or decoder conformance.

## Metrics and slices

### Primary

- records inspected: exactly 197,683;
- records assigned exactly once: exactly 197,683;
- unaccounted, duplicate, or silently skipped records: zero;
- sample decoder, StationXML, and catalog accesses: zero each;
- normalized signatures: complete, deterministically ordered, and no more
  than 4,096;
- output: one complete atomic JSON artifact no larger than 16 MiB.

### Secondary

For every signature, report exact record counts by stream/interval plus bounded
sample-count, timing-quality, frame-count, microsecond-correction, and raw-flag
frequency summaries. Bind all record identities and assignments in one
domain-separated row hash and all object summaries in a second hash.

### Required slices

Report both exact streams and all five intervals. Report every signature and
typed failure. A one-stream, one-day, one-object, or profile subset is not a
pass.

## Resource and latency budget

- Hardware/profile: local Windows CPU.
- Network: disabled during execution.
- Output cap: 16,777,216 bytes.
- Signature cap: 4,096.
- Retained failure examples: at most 16; all others counted and hashed.
- Invocation count: one inventory command after public implementation and a
  separate exact internal binding merge.
- Output parent: wholly new, verified empty, no-clobber, outside every Git
  worktree.
- Latency: no captured or modeled EEW latency claim.
- Required fallback: terminal EXP-0014 with C1 `insufficient_evidence`.

## Calibration and uncertainty test

Not applicable. The primary predicates are exact census and identity checks,
not statistical estimates. No amplitude distribution or scientific threshold
is available.

## Failure-mode tests

Public project-authored fixtures must cover:

- multiple structural header signatures across streams, objects, and
  intervals;
- deterministic input-order canonicalization and byte-identical reruns;
- omission, duplication, record reordering, and signature reassignment;
- version, encoding, byte order, framing, offsets, Blockette topology, rate,
  timing correction, quality extension, raw flags, and publication fields;
- sample-count, timing-quality, frame-count, correction, and flag summaries;
- payload-only mutation changing record/row hashes but not normalized header
  signature;
- malformed/truncated records, trailing bytes, record/signature/output caps,
  atomic failure, no-clobber behavior, and partial-output refusal;
- exact zero spies for sample decoder, StationXML, and catalog access; and
- preservation of every EXP-0008–0014 reader and terminal result.

## Promote criteria

EXP-0015 itself is never promoted into production or C1. Its inventory is
complete only when every exact record is assigned once, every aggregate and
hash validates, all caps hold, and forbidden-access counters remain zero.

A completed inventory may authorize only a public-fixture campaign. Every
observed profile needed to cover the full corpus must receive project-authored
bytes plus exact production-decoder, official-libmseed, and locked-ObsPy
qualification before a future distinct C1 registration.

## Continue criteria

Continue only for a specific pre-result implementation, serialization, or
orchestration defect that changes none of the scope, inspected fields, caps,
invocation count, result use, or claims. Any code change requires a public
merge, additive binding, and fresh parent before another invocation.

## Kill criteria

Kill the strategy on sample decoding or amplitude interpretation, StationXML
or catalog access, record/stream/day exclusion, corpus substitution or
expansion, predecessor private-artifact reuse, silent profile merging,
incomplete accounting, unbounded output, partial-output inspection or
overwrite, private/reconstructive Git content, or any detector, threshold,
filter, metric, latency, warning, or operational relabeling.

## Provenance and rights

- Code: current public GPL-3.0-only repository; implementation not yet begun.
- Decision: ADR-0078, SHA-256
  `6a53de7a514f8871023c462fd8f9ae59ac15eda0a43114f600dd68d4dbd4c678`.
- Predecessor evidence: terminal EXP-0014 JSON report SHA-256
  `db478c91480c9117e9f6119c6455016b0a5ea6a599c146dec42d3d0eff419e57`.
- Data: unchanged private development receipt under its existing retained
  terms; no redistribution, provider contact, or new access source.
- External decoders: not used by the inventory; future public authored-byte
  qualification retains each tool's own terms.
- Patent/FTO: no professional conclusion; no production algorithm or
  dependency boundary changes.

## Results

Not run. The registration authorizes no private access until the distinct
public implementation passes and merges and a separate exact execution
binding merges internally.

## Decision

Do not rewrite the scope or aggregate fields after the inventory. Use the
result only to determine which observed header profiles need public authored-
byte qualification. It cannot reopen EXP-0014 or alter a future scientific
threshold, unit, stream, day, sample, segment, or outcome.
