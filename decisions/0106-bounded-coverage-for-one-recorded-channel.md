# ADR-0106 — Bounded coverage release for one recorded channel

Accepted for experimental recorded comparison, 2026-11-17. Owners are the scientific core and recorded-ingress maintainers. Related requirements include SC-AD-12 and SC-SP-01.

## Context

The fixed 250 ms component deadline sometimes closes a window before a later accepted packet contributes its leading samples. Two exposed PASC/GSC cuts accounted for 1,943 such samples at original record-start spacing. Neither vertical reached detector warmup on the event cut. Whole-record end ordering also yielded no eligible physical samples there. [Source-index accounting](../../target/validation/recorded-vertical-source-prefix-accounting-20261117.json) and [clock-order comparison](../../target/validation/recorded-vertical-packet-end-ordering-20261117.json).

The count-domain processor consumes one named vertical. Every source index needed for a one-second interval can be present in a single packet, or in adjacent slices from packets already observed. Waiting longer at every interval imposes additional delay on many windows whose samples are already available.

## Decision

Allow an explicit recorded-series selection for a named count channel to close its earliest pending window immediately when disjoint slices tile every index on one exact native grid. Preserve existing capacity limits and the configured monotonic deadline measured from first observation. A complete later window waits behind a known incomplete head. When a later window's deadline expires, any older blocker closes with its own preceding-expiry reason. The next processing tick services an expired deadline. Actual release clocks and configured deadlines are separate fields. To test service at expiry, provide explicit series clock advances derived from each observed vertical receipt and its configured wait. A replay driven only by packet arrivals can service an expired deadline late.

Each frame in an explicitly configured comparison reports the window identity, first observation, deadline and reason. Source prefixes at closed windows retain their original record and cutoff. The owner checks its bound delivery route before advancing any clock. An approved cold replacement installs a new owner and preserves the closed sample floor. Metadata retirement and recorded loss also preserve closed progress. A window proven complete at one instant can exclude subsequently delivered conflicting evidence. Late and duplicate dispositions remain visible. Reset and health rules from the qualified count processor apply to the admitted samples.

The original Boolean selection keeps its configuration identity and output shape. Full coverage on this path selects a single source, so the result cannot establish completeness of a three-component station. Ordinary native station products and warning authority have their existing inputs.

## Alternatives and consequences

The existing deadline-only rule provides a matched comparator at the same wait. Its 250 ms default and five-second configured ceiling define the two comparison arms. A longer fixed wait can retain a packet prefix and also delay an already complete window. The historical coverage watermark in ADR-0041 uses expected-stream frontiers and has no wall-clock deadline. An indefinitely missing record would make that unsuitable as an idle bound for this consumer.

The comparison uses private permitted development records and authored processing clocks. Selection of an operational waiting policy requires separate latency, continuity and detection evidence. Returning to the Boolean selection restores the original deadline-only behavior.
