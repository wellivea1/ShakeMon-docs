# Deterministic capture replay and canonical input ledger

- Report date: 2026-08-14
- Exact public code:
  `b18db73d0391b492fa0ef9048537a0a721ee7ec8`
- Evidence class: 5/6 — registered synthetic fault tests, component tests, and
  analytical review
- Retained live-input classification: `component_only`; replay did not upgrade
  the input evidence
- Decision: ADR-0028
- Completion rows changed:
  - SC-AD-13, `not_implemented` to `partial`
  - SC-CR-03, `not_implemented` to `implemented`
  - SC-CR-04, `partial` to `implemented`
- Terminal status: Checkpoint — continuation required

## Outcome

The released immutable-capture reader is now connected to a deterministic
replay engine reachable through `eewctl replay run`. The engine preserves
original receipt UTC and monotonic clocks, computes separate checked virtual
time, and supports original-time, integer-accelerated, and explicit-step
pacing. It emits compact canonical input-ledger JSON containing capture and
manifest hashes, provenance, decisions, timing, actions, and fault references,
but no raw payload bytes.

`eewctl replay verify` requires the capture directory, reopens and verifies
every immutable manifest/envelope/payload, regenerates the complete replay
without wall-time sleeping, and requires exact canonical ledger bytes. This is
stronger than checking a self-consistent ledger hash alone.

Fault-plan schema `eew.replay.fault-plan/1` implements bounded registered
delay, reorder, duplication, loss, byte corruption, separate UTC/monotonic
clock offsets, stream outage, byte-range replacement, and concurrent synthetic
identity injection. Faulted payloads exist only in memory. Concurrent synthetic
records clone the verified immutable template rather than a preceding mutated
output. Duplicate/drop ambiguity, absent targets, invalid ranges, oversized
documents, reverse virtual time, incomplete execution, and corrupt capture
input fail explicitly.

This is an input-replay result. It is not a scientific decision ledger,
earthquake analysis, latency benchmark, warning result, or operational
qualification.

## Deterministic evidence

The focused replay suite passed 13/13 tests. It proves:

- a stable UTC-plus-identity total order independent of filesystem/write order;
- exact repeated canonical bytes and SHA-256 for original-time, accelerated,
  and step modes;
- checked integer acceleration without floating-point drift;
- one explicit decision per step and no final ledger after interruption;
- reverse virtual-clock rejection;
- record-count, captured-span, fault-plan, duplicate-copy, and total-decision
  bounds;
- all registered fault classes in one deterministic run, including two
  explicit drops;
- fault ID/kind/parameter-hash provenance and strict target/effect validation;
- raw-byte absence from ledger JSON;
- exact immutable-capture equality after in-memory fault execution;
- no-clobber atomic ledger persistence; and
- capture-regenerating verification for both fault-free and faulted ledgers.

The full exact tree passed:

```text
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo nextest run --workspace --all-features
cargo xtask ci
```

The workspace run passed 322/322 tests with zero skipped. The aggregate gate
also passed one compile-fail doctest, warning-denied check/lint/docs, root and
fuzz dependency policy, 23,417 deterministic fuzz-smoke cases over 95
synthetic corpus files, spelling, Actions lint, and TOML formatting. Existing
non-failing dependency duplicate and unmatched-exception warnings are
unchanged. Hosted CI was not observed for this commit.

## Product CLI proofs

### Registered synthetic fault proof

One committed synthetic fixture capture was replayed twice with a registered
byte-corruption plus one-copy duplication plan, then regenerated from the
capture by the independent verifier:

- input record ID:
  `a70cad52ec544bb1f1b3a3a9eec264f9b852bd965c37046c6e313dfcaa84227f`;
- input records: 1;
- decisions/deliveries/drops: 2 / 2 / 0;
- fault-plan SHA-256:
  `2fa3b9d01339c46ffe18f7c6ff145f0b5d53f96b80050303ae794d76c2ec8cd6`;
- canonical ledger SHA-256:
  `45d6ab798e265710ea9f11eab04a590ad653f3650e2b24e7458406e5144e30ad`;
- repeated ledger bytes: exact match;
- capture-regenerating verifier: exact match.

Temporary capture/plan/ledger proof files were deleted.

### Retained EPOS-France capture proof

The private one-frame capture recorded by the preceding seam milestone was
replayed twice without faults, then regenerated from the retained immutable
capture:

- input records/decisions/deliveries/drops: 1 / 1 / 1 / 0;
- evidence class: `component_only`;
- replay ID:
  `800e58594e4dcc53f7f96c9aa90f934f2cbe359b44694aa9045656f0fc90dcbf`;
- capture-set SHA-256:
  `33f159c9c7259acdb66a773d82d168bc7582cd0a6727c489ffe22d7c7cc39634`;
- configuration SHA-256:
  `5eab34643b2d6d5d0da410cf7ffc4a95889beb31eca03b097acf42c642237ca5`;
- canonical ledger SHA-256:
  `8c79ff7d5ea36341ce891270511fefda15c36c5fb0e752a24389f021f4de1023`;
- canonical ledger size: 3,105 bytes;
- repeated ledger bytes: exact match;
- capture-regenerating verifier: exact match.

The temporary ledgers were deleted. The original private capture remains
outside both repositories and no provider payload byte appears in this report.
The `component_only` classification is intentionally preserved; exact replay
does not convert one bounded engineering observation into prospective or
scientific evidence.

## Gate verdicts and remaining boundary

| Invariant | Class | Verdict | Evidence |
|---|---|---|---|
| Released capture formats are verified before replay | E | pass | Capture-regenerating verifier reuses the released manifest/envelope reader |
| Canonical order and all three pacing modes are deterministic | E | pass | Exact repeated bytes in the multi-record suite; CLI execution is product-reachable |
| Registered replay faults are bounded, explicit, and deterministic | E | pass | All required variants and failure/conflict paths pass |
| Raw capture remains immutable and separate | E | pass | Faults are memory-only; post-run capture equality and no-clobber path separation pass |
| Ledger can be regenerated from raw evidence | E | pass | Fault-free, faulted, synthetic CLI, and retained private-capture proofs match exact bytes |
| Historical archive adapter | E | insufficient evidence | Archive-derived miniSEED needs explicit source/arrival/evidence provenance |
| Canonical scientific decisions | E/R | not implemented | No detector or other scientific component exists |
| Scientific/public-candidate qualification | R/C | not run | No scientific outputs, prospective exposure, or independent safety review exist |

SC-CR-05 remains `not_implemented`: version 1 is a canonical input-decision
ledger, not the later scientific decision ledger. SC-AD-13 remains
`partial` until the archive-derived miniSEED adapter exists. The next
dependency is the official-libmseed differential corpus required before
decoded samples enter normalization.
