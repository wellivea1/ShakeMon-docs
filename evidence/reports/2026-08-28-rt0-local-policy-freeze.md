# RT0 local policy freeze

## Identity and scope

- Date: 2026-08-28
- Evidence class: 6, analytical decision plus deterministic machine-artifact
  validation
- Internal base: `ac551559cb2f85a283f30dc17d4f8c1890de3240`, tree
  `aa5652ffcfbe0b46ffa1624e8afa42eff02bdde7`
- Public software lineage: `fb63e366c34b43a92431f468700cd6230b184dde`,
  tree `f366e117fd0fb0c13968500745cfd00696b1fecc`
- Decision: ADR-0065
- Scope: conservative maximum local rights, retention, capacity, observability,
  incident, revocation, and manual deletion policy for one future all-gates-pass
  EPOS-France RT0

This record freezes activation inputs; it is not an activation instance, named-
person approval, legal certification, provider campaign, or implemented
destructive path. No SeedLink DNS/TCP session, INFO command, data command, or
waveform payload request occurred.

## Exact accepted artifacts

- ADR-0065 SHA-256:
  `aa4a618596e8a19d8fc8f3c9e7c6411dbf755528ffcc9eb4b36636a1b972571e`
- Rights/retention policy SHA-256:
  `38ee2ed14dc74122df29e4f547998112b074a5877e025194de89db7d61e4a6cb`
- Metrics/logging contract SHA-256:
  `c0863cee680a65007a6fc0cfc9171e9ebdd123d44ea4c9eaacda200b4b98b759`
- Incident/revocation/deletion procedure SHA-256:
  `2e0815e8af8dda9204574a27a8d6c7b1dcadcf002fcdabb21f9d850de7d523fe`

The machine objects use schemas
`eew.rt0-rights-retention-policy/1`,
`eew.rt0-metrics-logging-contract/1`, and
`eew.rt0-incident-revocation-procedure/1`. A later activation must bind these
exact hashes and may only select lower run/storage limits.

## Selected conservative policy

The only candidate scope remains direct EPOS-France permanent open network
`FR`, one connection, no credential, no failover, and no selector widening.
Restricted or temporary networks are prohibited. The exact attribution is:

```text
Data source: EPOS-France FR network, DOI 10.15778/RESIF.FR, licensed CC BY 4.0.
```

Raw and provider-response redistribution are prohibited by project policy even
though the source observation records CC BY 4.0. Derived operational results
remain internal pending separate review. Waveform decoding, science, warnings,
public relay, and protective action are prohibited.

The maximum intended activation shape is:

```text
duration / records              5 minutes / 4,096
original / finalized bytes      64 MiB / 96 MiB
temporary / staging bytes       32 MiB / 32 MiB
raw files / per-record payload  64 / 16 MiB
in-flight / each queue          8 / 8
each queue wait / drain         10 ms / 30 seconds
exposure events / object bytes  65,536 / 65,536
reconnects / retries            1 / 0
capacity interval               1 second
operator reserve                64 MiB
stop / warning free bytes       96 MiB / 192 MiB
required available bytes        192 MiB
```

Checked policy arithmetic is exact: warning exceeds stop; stop equals staging
plus reserve; required available equals finalized plus staging plus reserve; and
the exposure-event budget exceeds `5 * records + 8`.

Raw data has one ACL-restricted, non-repository, non-sync `hot_local` tier. The
activation must begin within 15 minutes of freeze, raw expiry is 24 hours after
freeze, and whole-object deletion is due within a four-hour grace. Backup,
cloud sync, indexing, upload, automatic deletion, and secure-erasure claims are
prohibited. Encryption is explicitly `not_required_approved` only for the exact
open-data/no-backup/short-retention/least-privilege scope; no encryption claim is
made.

Deletion is a future separately registered manual operation. It first appends a
create-new intent binding verified object/manifest hashes in an identity-distinct
retention-evidence root, deletes only individually named registered whole
objects without glob or recursive directory deletion, then appends and verifies
a create-new per-object outcome tombstone. Failure stops, preserves remaining
objects, opens an incident, and requires a new deletion registration.

## Metrics, logging, incident, and revocation

The policy fixes non-scientific counters, scalar units, inclusive duration and
byte histogram buckets with overflow, clock-state slices, missing/suppressed
sample accounting, and a conditional data-age metric. Data age is never called
network latency. Empty or sparse evidence cannot invent percentiles.

Ordinary logs are structured, local, retained at most 24 hours, and may contain
only registered IDs, ordinals, bounded counts/sizes, continuity generation,
clock health, and enum categories. Raw bytes/excerpts/hashes, provider bodies,
credentials, paths, peer IP/DNS addresses, restricted metadata, user/machine
names, and free-form provider errors are prohibited. Exact evidence hashes stay
in immutable ledgers and redacted result artifacts.

All eight activation-reader stop rules are mandatory. The ordered procedure
stops new contact, closes intake without reconnect, records the strongest
truthful boundary, reconciles received/admitted work, finalizes or returns
recovery-required evidence, notifies assigned owners, and revokes the exact
activation ID/hash. Automatic retry and same-registration reuse are prohibited.

Role IDs are frozen, but no human identity is fabricated. An exact activation
must still assign named data/provenance, security, engineering, operations,
start, stop, and incident owners plus distinct independent security and
operations reviewers.

## Validation

The three JSON files parsed successfully. A deterministic local policy check
verified:

- registered schema IDs and cross-file policy IDs;
- byte-sorted unique retained-category, role, metric, logging-field, and stop-
  trigger arrays;
- strictly increasing duration and byte histogram boundaries;
- exact storage and exposure-event arithmetic;
- eight mandatory stop triggers;
- exact SHA-256 references from ADR-0065; and
- spelling plus whitespace/diff integrity.

This is weaker than implementation, host, destructive-operation, or prospective
evidence. No Rust gate was required because the unit changes only internal
canonical policy; the subsequent format/result/tombstone implementation must
add executable readers and tests.

## Gate and claim impact

The project-local policy subcheck is complete. G01 remains `no_go` because no
named accountable data/provenance review or legal certification is present. G07
remains `no_go` because deletion/tombstone/revocation/logging enforcement,
reference-host ACL/capacity facts, named incident ownership, and destructive/
recovery drills are absent. G10 remains `no_go` because no activation/result
instance or execution consumer exists. G11 remains `no_go` because no people or
independent reviewers are assigned. All other gates are unchanged; aggregate
activation remains `no_go`.

Completion-matrix counts remain 21 implemented, 25 partial, and 50 not
implemented. This policy establishes no provider qualification, complete
exposure, format-2, recovery, latency, throughput, availability, science,
warning, public-candidate, or operational claim.

The next bounded action is ADR-0066 plus public implementation of the bounded
compressed capture format-2 writer and strict compatibility readers, using these
ceilings and preserving every format-1 object and reader.
