# PR #121 external source review — acquisition-exposure ledger

- Date: 2026-08-28
- Public pull request: #121
- Reviewed candidate commit: `f2753aa64cd3d0f745fc630b2dbd38905a927505`
- Reviewed tree: `efec2d1cbb658d664167d13e42da9810130b7e09`
- Public merge commit: `925e9b926db2e8d0cb850925cb3d5506dc3ed5ca`
- Governing decision: ADR-0064
- Review class: source and contract review; not independent execution evidence

## Disposition

The candidate is acceptable for ADR-0064's second implementation unit and was
merged with the reviewed commit preserved as a parent.

The phase adds:

- strict bounded acquisition-exposure start/event/final/verification objects;
- immutable canonical writes, hash chaining, exact read-back, and finite
  event/object limits;
- a claim-aware execution context that binds mode, evidence class,
  provider-contact state, and activation identity;
- strict version-1 compatibility without claim upgrading;
- an injected-local composition over identity-distinct raw-capture,
  capture-run-ledger-v2, and acquisition-exposure roots;
- durable complete-frame receipt, sequence classification, terminal/admission,
  ordered tee resolution, continuity invalidation, and shutdown evidence;
- exact cross-checks against the claim-aware branch ledger and raw-capture
  receipts;
- non-guessing incomplete-run recovery;
- fuzz and deterministic smoke coverage for the new object reader.

No provider was contacted. No provider payload, credential, absolute local path,
production provider activation, raw-format migration, or scientific-product
wiring entered the change.

## Source-review findings

The implementation satisfies the reviewed unit's load-bearing invariants:

1. Start, event, and final object names and schemas are versioned and bounded.
2. Event ordinals are contiguous and event objects form one SHA-256 chain.
3. An event is acknowledged only after immutable write and exact read-back.
4. Complete received records require sequence classification and exactly one
   terminal or tee-admission path before normal finalization.
5. Tee admissions and ordered resolutions are cross-checked against the exact
   capture-run-ledger-v2 objects and raw capture receipts.
6. Branch loss, storage-integrity withholding, conflicting duplicates, and
   committed sequence discontinuities cause durable stop/barrier behavior in
   the injected composition.
7. Normal finalization requires requested/drained/final shutdown, no unresolved
   frame or admission, exact ledger verification, and exact final accounting.
8. Recovery does not invent a terminal frame, branch result, or authoritative
   newest object.
9. Injected-local construction rejects registered-live execution and retains
   `complete_exposure`, scientific processing, warning capability, throughput
   improvement, and latency improvement as false.
10. Public version-1 readers and behavior remain compatible.

## Validation evidence

The author reported one complete local gate at the exact candidate tree:

```text
1,575 Rust tests
251 selected locked Python tests
22 libmseed differential cases
32,903 deterministic fuzz-smoke cases
```

This reviewer did not rerun Cargo or Python locally. GitHub Actions created jobs
for the candidate but executed zero steps because of the recorded
billing/spending-limit condition. The merge therefore adds no hosted Linux,
macOS, additional-Windows, sanitizer, coverage, or second-environment evidence.

## Scope caveat

This merge does not complete ADR-0064.

The event schema includes connection, reconnect, resume, transport failure, and
continuity records, but this component deliberately does not yet own the
authoritative application transport state machine. The next packages must add:

```text
configuration schema 3 and strict root-parent topology
→ one acquisition/session/sequence/resume owner
→ ordered durable resolution and downstream continuity generation
→ StationXML and future scientific-consumer invalidation
→ application shutdown and recovery ownership
→ retention/reference-host/activation gates
→ separately authorized raw live shadow
```

No transport chronology, resume advancement, metadata invalidation, provider
activation, complete provider exposure, live latency, detector accuracy, event
detection, warning time, or operational claim may be inferred from PR #121.

## Completion effect

The software-completion matrix remains:

```text
21 implemented
25 partial
50 not implemented
software_complete = false
```

The phase advances the raw-acquisition reliability foundation. It does not
advance the scientific C1 gate or activate warning capability.
