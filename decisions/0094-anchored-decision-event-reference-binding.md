# ADR-0094 — Anchored decision event-reference binding

- Status: accepted for experimental engineering implementation
- Date: 2026-10-09
- Owners: project implementation under the active maintainer campaign
- Related: [ADR-0088](0088-independent-local-decision-lifecycle.md),
  [ADR-0092](0092-offline-decision-reference-content-verification.md),
  [ADR-0093](0093-bounded-immutable-decision-continuation.md), planning/15 S5,
  SC-AP-04/SC-RA-12
- Supersedes: none; existing artifact and lifecycle readers remain

## Concrete gap and alternatives

The byte audit deliberately leaves logical event references unresolved. Current
owner caches omit pruned events and decisions, so they cannot prove historical
reference existence. Registered event ledgers already have versioned emitted
revisions, exact anchored replay, immutable producer/clock provenance and
bounded continuation. Policy/evaluation and target artifact schemas are absent.

Checking only current caches loses earlier revisions. Trusting caller-supplied
artifact headers without a retained event chain permits invented bindings.
Creating a generic policy/target artifact framework before its scientific
contracts exist substitutes declarations for the missing products. Select an
explicit read-only cross-ledger event check using the existing event formats.
This advances the event identity/schema part of SC-AP-04; it does not complete
that criterion or manufacture policy/scientific content.

## Decision and supported scope

1. Caller supplies independently retained registration/head anchors for stopped
   decision and event roots and both complete oldest-to-newest predecessor chains.
   One declared event authority is supported. Foreign authorities remain typed
   unresolved references rather than being inferred or discarded.
2. Registered readers verify every registration, acknowledgement, commit/replay
   and seal. Event snapshots now retain all predecessor locks, like decision
   snapshots. The check rereads raw commits against their verified hashes under
   those locks, materializing at most one bounded event batch at a time.
3. Inventory every submitted decision basis and emitted revision basis across
   all retained journals, including pruned history and verified tails. Repeated
   checkpoint copies are excluded. A basis can cite at most one revision per
   event identity; a decision update may cite a later revision. Unique references
   and submitted/emitted occurrence counts are bookkeeping, not exposure metrics.
4. Resolve exact authority/sequence/revision identities from emitted event
   records. Report original event journal generation/commit, producer hashes,
   revision schema, recorded state/change, clock epoch and raw SHA-256 of the
   released Rust record serialization. This is project-owned JSON, not JCS,
   authentication, a signature or scientific-source qualification.
5. Classify each reference as matched, missing revision or outside the supplied
   event authority. Duplicate emitted identities, changed commits, invalid
   anchors and missing/reordered/corrupt predecessors refuse the whole check.
6. A matched emission is separately marked relative to its journal's verified
   acknowledgement prefix. Later successor acknowledgement does not retroactively
   acknowledge an older tail. Both chains expose retained unacknowledged tails.
   Matching neither adopts nor acknowledges a tail and evaluates no current clock.
7. Decision and event evidence classes remain visible, including differences;
   no stronger class or scientific validity is inferred from identity matching.
   Recorded cancelled/expired and earlier revisions can bind; their presence
   does not qualify current policy applicability or lease validity.
8. Default inventory cap is 4,096 unique event references, supported 1–16,384.
   The cooperative binding deadline defaults to 60 seconds, supported 1–300,000
   milliseconds, and starts after both histories' bounded replay. Filesystem
   calls have no hard cancellation guarantee. Complete JSON output defaults to
   16 MiB, supported 4 KiB–64 MiB, checked before any output. Existing per-journal
   storage/replay and eight-journal chain limits remain unchanged.
9. Report schema is `eew.local-decision.event-reference-binding/1`, profile
   `registered-event-lifecycle-revisions/1`; CLI wrapper is
   `eewctl.decision-event-reference-binding/1`. `decision verify-events` exits
   nonzero for any unresolved reference. A complete individual-result report
   distinguishes those failures; inventory/root/anchor/cap/deadline errors refuse
   output. Empty event-reference inventories explicitly report no recorded event
   references, supporting direct motion without asserting a source association.
10. This tool verifies recorded event identity/schema only. Policy/evaluation,
    target identity/geometry, event scientific evidence bytes, custody/signatures,
    scientific association/source validity, separate outcome metrics and current
    leases remain unverified. All warning/protective-action flags remain false.

## Compatibility, validation and remaining work

No persisted registration, commit, revision, checkpoint, acknowledgement or
client-view encoding changes. Original inspectors and raw artifact byte reports
remain. Event startup/recovery semantics are unchanged; retained-history queries
operate outside scientific forwarding and create or rewrite no files.

Authored component/fault and CLI checks cover pruned histories, exact record
hash/provenance, genuine decision updates between event revisions, mixed class
metadata, missing/foreign identities, both continuations and earlier producers,
old tail prefixes, held predecessor locks, corrupt/changed bytes, bad anchors,
reference/deadline/output limits, direct-motion empty references and unchanged
source/owner state. The invalid initial fixture was corrected to respect the
existing one-revision-per-event basis invariant; production criteria remain.
STATUS and retained validation records own final candidate/check outcomes.

Policy/target artifact contracts need their actual producers before general
semantic checks can be supplied. Scientific products, custody and separate
outcome metrics remain open. This is component/synthetic/fault evidence, with
no natural-input change, protected selection, new acquisition, operational
activation, external delivery or qualification. Windows directory/power-loss
and hostile-filesystem or independent-review qualification remain open.
