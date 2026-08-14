# Configured SeedLink-to-immutable-capture seam

- Report date: 2026-08-14
- Live observation: 2026-08-14T06:44:41.913381300Z
- Evidence class: 6 — component tests and analytical reasoning, augmented by
  one bounded live engineering observation
- Candidate lineage:
  `d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8`
- Decisions: ADR-0026 and ADR-0027
- Completion rows affected:
  - SC-AD-01, `partial` to `implemented`
  - SC-CR-01, `partial` to `implemented`
- Terminal status: Checkpoint — continuation required

## Claim

The configured production path now connects a SeedLink provider to the
immutable raw-capture store through both `eewctl` and `eewd`. Exact
transport-frame bytes and receipt/session/source/sequence provenance are
finalized and read back before miniSEED decoding is trusted. The same persisted
record can be independently verified without displaying raw waveform bytes.

This is an engineering seam result, not a provider-performance or warning
result. It does not establish general latency, continuity, capacity,
availability, metadata correctness, scientific accuracy, public-corpus rights,
or operational qualification.

## Candidate and workload identity

The evaluated Rust lineage is exact commit
`d59479b00ed7cb3ed97a72bcc61f9ae4aa4744b8`, built with the pinned Rust
1.97.0 `x86_64-pc-windows-msvc` toolchain on Windows. CPU model, RAM size,
storage model, and power state were not recorded because no resource or
performance threshold was evaluated.

The live workload was deliberately bounded to one frame:

- provider identity: `epos-france`;
- configured endpoint identity:
  `seedlink3+plaintext://rtserve.resif.fr:18000`;
- physical peer: `129.88.201.40:18000`;
- observed server protocol: SeedLink 3.1;
- observed organization:
  `Epos-France Ring Server | https://seismology.epos-france.fr | sismo-help@resif.fr`;
- configured subscription: `SEEDLINK:FR_ABJF:00HH?.D`;
- capture queue capacity: 1;
- frame limit: 1;
- reconnect-attempt limit: 1;
- raw capture maximum payload: 2,097,152 bytes.

The temporary operator configuration required
`live_raw_retention_permitted = true` and a non-empty retention basis. It was
deleted after the proof. No credential was used. The one raw capture remains
outside both Git repositories at
`C:\Users\Guardian\AppData\Local\Temp\eew-seam-proof-20260814-001`.

## Commands and gates

The live path and independent read-back used:

```text
cargo run -p eewctl -- --config target/live-proof.toml --json provider capture --frames 1
cargo run -p eewctl -- --config target/live-proof.toml --json provider verify
```

The temporary configuration was removed after verification. The final exact
code tree passed:

```text
cargo fmt --all -- --check
cargo clippy --workspace --all-targets --all-features -- -D warnings
cargo nextest run --workspace --all-features
cargo xtask ci
```

The complete repository gate passed 309/309 nextest cases with zero failed and
zero skipped, one compile-fail doctest, warning-denied check/lint/docs, both
dependency-policy graphs, 23,417 deterministic fuzz-smoke cases over 95
synthetic corpus files, spelling, action lint, and canonical TOML formatting.
Existing non-failing cargo-deny duplicate and unmatched-exception warnings
remain unchanged.

## Primary results

| Invariant | Class | Verdict | Evidence |
|---|---|---|---|
| Configured SeedLink input reaches both product binaries | E | pass | Shared production acquisition runtime is called by `eewctl` and `eewd`; disabled/dry-run paths remain no-connect |
| Retention is fail-closed | E | pass | Enabled live provider configuration requires an explicit permission boolean and non-empty printable basis |
| Exact bytes precede scientific trust | E | pass | One 520-byte frame was finalized and read back before miniSEED admission |
| Receipt and transport provenance is complete for the current profile | E | pass | Provider, logical endpoint, physical peer, session, configured source, sequence, UTC receipt, and monotonic receipt are retained |
| Reconnect/resume and sequence behavior is explicit | E | pass | Deterministic tests cover reconnect duplicate suppression, next-sequence capture, gaps, overlaps, zero reset, and v3 wrap |
| Backpressure and storage failure are fail-closed | E | pass | Queue saturation rejects explicitly; injected read-back failure prevents acknowledgement |
| Independent finalized-capture verification | E | pass | `eewctl provider verify` reconstructed the record and matched envelope, payload, chunk, and manifest hashes |
| General provider latency/continuity | R/S | insufficient evidence | One frame is not a latency distribution or continuity campaign |
| Operational/public-candidate qualification | C | not run | No frozen warning candidate, prospective exposure, or independent safety review exists |

## Exact live observation

The acquisition session was
`seedlink-18936-1786689878547653000-1`. It received SeedLink station
sequence `4344776` at UTC nanoseconds `1786689881913381300` and
monotonic nanoseconds `3365822700`.

The exact payload was 520 bytes. The finalized identities were:

- record ID:
  `ca5320fc659951615460899a0a186dfe7ce40d641ff427490938678e104605d3`;
- chunk ID:
  `a8228f836112d4eadadf37c718b59388518240bedd174654ccd3d8bfafdaac61`;
- payload SHA-256:
  `c93219ba0befb907697f255b4662d579349eb30761d277cafe2029ac21e73a1b`;
- manifest SHA-256:
  `4de7d04545460be5466bb0ccd1fe9b63f68e288245d740151c6616f48fa8c98c`.

After finalized read-back, strict miniSEED admission identified
`FDSN:FR_ABJF_00_H_H_Z`, timing quality 100, and post-capture data age
3,513,381,300 ns. The bounded run recorded one connection, zero transport
failures, zero reconnects, zero overlaps, zero gaps, and zero resets, then
terminated because the one-frame limit was reached.

The verifier independently reported
`exact_payload_bytes_verified = true` and reproduced the same identities and
hashes. It did not display the waveform payload.

## Latency and statistical interpretation

The 3.5133813-second data-age value is a single record observation computed
after capture from the admitted record time and receipt clock. It is not a
transport-latency decomposition, percentile, confidence interval, provider
SLO, or paired benchmark. No confidence interval is applicable to the
engineering pass/fail invariants, and none is reported for the single live
sample.

No accuracy, warning-time, throughput, memory, disk, recovery-time, or
reliability improvement is claimed. The prior baseline was a synthetic capture
pipeline and an unconnected ingestion crate; the current result closes that
functional seam, but it is not a registered performance comparison.

## Failure, overload, degradation, recovery, and rollback evidence

Deterministic tests cover:

- clean provider disconnect and finite reconnect exhaustion;
- malformed SeedLink header as a typed failure;
- repeated sequence on reconnect, explicitly skipped and reported rather than
  recaptured;
- next sequence after resume, captured exactly once;
- sequence reset to zero, captured with an explicit reset disposition;
- v3 maximum-to-zero rollover;
- bounded queue saturation with explicit backpressure and draining of already
  accepted work;
- finalized-storage read-back failure preventing acknowledgement;
- disabled provider no-connect behavior;
- enabled-provider configuration rejected without explicit raw-retention
  permission and basis.

Resume state is in memory and survives reconnects within one process; it is not
durable across daemon restart. Repeated or reordered overlapping frames are
reported and skipped rather than stored a second time. The current
single-station profile avoids ambiguous SeedLink v3 predecode attribution.

Rollback is to set `provider.enabled = false` or use `eewd --dry-run`.
Those paths validate configuration and never contact the provider. Released
capture readers remain unchanged; no immutable capture was rewritten.

## Provenance, licensing, security, and retention

The operator-enabled profile is grounded in ADR-0026's EPOS-France development
selection and explicit private-retention configuration. This report does not
claim a provider service guarantee, private agreement, or permission to
redistribute the captured waveform. No provider-derived raw bytes are committed
to either repository.

The live endpoint is plaintext SeedLink 3, so transport confidentiality and
server authentication are absent. The physical peer and logical endpoint are
both retained to make that boundary visible. No credential, cookie, signing
key, personal location, or public alert operation was involved.

The temporary configuration file was deleted after the proof. No stable
configuration hash was recorded; the exact operational identities and bounded
settings are enumerated in this report and its machine record. A future
campaign must add versioned configuration identity, capacity and retention
alarms, downtime/excluded-exposure accounting, clock monitoring, incident
response, and scheduled stop evidence.

## Completion effect and next action

SC-AD-01 and SC-CR-01 move from `partial` to `implemented`. The
authoritative completion contract is now 18 implemented, 13 partial, 65 not
implemented, zero externally blocked, one superseded, and zero invalid/stale
rows. Software completion and operational qualification remain false.

SC-AD-12 and SC-CR-09 remain partial. No terrestrial scientific stream,
metadata-epoch join, waveform normalization, detector, decision ledger, alert,
or client follows from this milestone.

The next bounded action is deterministic captured replay: read immutable
manifests/envelopes without rewriting them, order records deterministically,
support original-time, accelerated, and step pacing, and inject registered
delay, reorder, duplicate, loss, corruption, clock, clipping, outage, and
concurrency faults before any scientific processing begins.
