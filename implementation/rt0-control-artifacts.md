# Activation-bound RT0 control artifacts

Status: implemented component. Evidence classes: registered synthetic/fault-
injection and component-only. It is not a provider activation, registered-live
capture owner, deletion executor, filesystem qualification, or operational
claim.

ADR-0067 owns the durable decision. This document records the exact public
implementation at tree `b5352e6690cb9feabd0a855d3ede5be0a5a68846`.

## Identities and canonical boundary

```text
control registration   eew.rt0-control-registration/1
result                 eew.rt0-result/1
metrics                eew.rt0-metrics/1
revocation             eew.rt0-revocation/1
deletion registration  eew.rt0-deletion-registration/1
deletion intent        eew.rt0-deletion-intent/1
retention tombstone    eew.capture-retention-tombstone/1
control reader         eew.rt0-control-reader/1
control receipt        eew.rt0-control-receipt/1
```

Every artifact is canonical compact JSON, rejects unknown fields and
noncanonical byte encodings, and is limited to 256 KiB before deserialization.
SHA-256 is computed over the exact canonical bytes. Successful preparation and
verification return private-field validated wrappers so downstream APIs cannot
substitute a raw struct or caller-asserted hash.

Every bounded string, ID, reference vector, metric array, raw-object inventory,
and deletion outcome is validated. File names are one portable ASCII component,
reject path syntax, trailing spaces/dots, case-insensitive aliases, Windows
reserved stems, and collision with another registered artifact namespace.

## Control registration and pre-contact authority

The control registration is frozen after one validated
`eew.raw-capture.activation/1` object. It binds the activation ID and exact hash,
the ADR-0065 rights/retention, metrics, logging, incident, revocation, and
deletion references, all schema IDs, exact output and retention-root identities,
fixed initial-result/revocation names, content-addressed successor/deletion
suffixes, the object-size bound, and conservative claim flags.

`prepare_rt0_precontact_authority` revalidates all activation/control bindings,
exact source/tree/lock/binary/configuration/command/toolchain facts, host and
clock profiles, formats, limits, policies, and all four storage identities. The
opaque raw, ledger, output, and retention handles must be pairwise distinct and
each handle's topology-sensitive registration digest must equal the exact digest
stored in the activation/control record.

The returned authority fixes `provider_contacted = false`. It exposes no
transport constructor and cannot create a `registered_live` execution context.
It is only a future one-use input to the still-absent live owner.

## Exact metrics and results

The metrics object requires all 27 registered counters, six integer scalar IDs
with exact units, nine duration and two byte histograms with fixed inclusive
buckets, five clock-state counts, one clock-observation summary, and one
conditional data-age histogram. IDs are strictly ordered and unique. Histogram
`sample_count` must equal the checked bucket sum; missing and suppressed counts
remain separate. Clock samples are an exact observed/missing partition, with
optional bounded maximum absolute offset and maximum uncertainty only when an
observation exists. Percentiles and floating-point means remain prohibited, and
data age cannot be labeled network latency.

Result revision 1 has no predecessor. Each successor binds the actual immediate-
prior result and only an actual newly validated revocation or tombstone. Terminal
run evidence, raw inventory, contact accounting, attribution, and revocation
identity cannot change in a lifecycle-only revision. A tombstone-chain head and
the exact remaining-object count can advance only together after a newly
validated deletion attempt.

`completed_bounded` requires recorded provider contact and waveform request; the
component tests construct that state only as synthetic artifact data and do not
perform contact. The raw inventory contains at most 64 strictly sorted format-2
content-addressed chunk/manifest references with kind, name, hash, and bytes—no
payload or local path. Every result remains experimental and fixes complete
exposure, provider qualification, science, warning, latency, throughput,
availability, public distribution, protective automation, and operational
qualification to false.

## Revocation and manual deletion lifecycle

A revocation binds the exact immediate-prior result, activation/control,
effective UTC, actor role and activation-named identity, stable reason, and
optional last durable event/record hashes. It prohibits retry and activation
reuse. Later results may bind but cannot replace it.

Deletion is represented before any executor exists:

1. a deletion registration binds the stopped/finalized result, immutable
   revocation, named operations and data/provenance actors, expiry/deadline,
   early-deletion approval when required, four root identities, attempt ordinal,
   previous-tombstone chain, and exact sorted raw inventory/hash;
2. a create-new intent repeats the exact scope in the retention-evidence root
   and states that no destructive operation has started; and
3. a create-new tombstone records one ordered outcome for every registered
   object and binds the prior result.

After the first `already_missing` or `failed`, every later object in that attempt
must be `not_attempted_after_failure`. `already_missing` and `failed` both require
an incident; only failed and not-attempted objects remain. A deadline miss also
requires incident state. A later attempt must use the exact remaining inventory,
increment the ordinal, bind the previous tombstone, and follow a result revision
that records the same head/count. Secure erasure is always false.

## Immutable writer and mutation boundary

`Rt0ControlArtifactWriter` owns only the registered output and retention storage
handles. Its constructor verifies those exact identities. It writes each result,
revocation, deletion registration, intent, or tombstone create-new/no-clobber,
reads the bytes back, verifies hash and artifact identity, and only then returns
an `eew.rt0-control-receipt/1` receipt.

Initial machine result and revocation use their registered fixed names. Result
revisions and every deletion lifecycle artifact use the canonical artifact hash
plus their registered suffix. Storage errors are reduced to stable categories;
receipts and errors disclose no raw-object name/hash, local path, provider body,
or credential.

The writer has no raw or ledger handle. This unit contains no remove/rename/
truncate/overwrite operation, wildcard, directory deletion, deletion executor,
application selection, configuration selection, live owner, transport, DNS, or
provider path.

## Deterministic evidence

Six focused tests cover the complete chain and golden hashes; noncanonical,
unknown, oversized, drifted, aliased, and wrong-root controls; metric/contact/
claim/inventory tamper; revocation and multi-attempt deletion ordering; repeated
determinism; and immutable writer no-clobber/read-back behavior. The storage
module adds an exact registration-digest matching regression.

The deterministic fuzz boundary dispatches the six public artifact byte readers
plus the successor-result path; result parsing includes the exact embedded
metrics contract. Its nine project-authored seeds contain no provider response
or waveform payload. The hosted workflow registers a 100,000-run AddressSanitizer
target, but the observed hosted run executed no steps and provides no sanitizer
evidence.

Exact validation is recorded in
`../evidence/reports/2026-08-28-rt0-control-artifacts.{md,json}`. Public source
commit `e02805cc039669b672f8fdd0df95b3d2cda37ccc` merged through PR #129 at
`09ad527a63bfbd1bf93844dc81f69b075db49392`; both resolve to the tree above.

## Remaining activation boundary

This component passes only the local ADR-0067 control-artifact subchecks at
evidence classes 5 and 6. G01-G11 and aggregate RT0 activation remain `no_go`.
The next dependency is an individually addressed, activation-bound deletion
executor with local fault/recovery evidence, followed by incremental registered-
live format-2 ownership, reference-host/clock/capacity/recovery/long-run work,
owned sanitizer campaigns, exact activation/reviews, and the separately
registered no-retention preflight. No waveform payload request is permitted
until one immutable activation genuinely passes every hard gate.
