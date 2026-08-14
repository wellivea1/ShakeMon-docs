# France SeedLink `INFO STREAMS` compatibility preflight v1

## Status and purpose

This Iteration 0 registration authorized at most one metadata-only,
no-retention compatibility attempt implementing ADR-0023. That authority was
executed once on 2026-08-13 and is permanently consumed. The exact
[machine registration](2026-08-13-france-seedlink-streams-info-registration-v1.json)
binds the accepted decision/source review, clean implementation commit
`c6340df67e0e92ac969430edba3e0c570e901e1f`, clean evidence commit
`b5ec900fa9ce40ab3a00b2d9bd253c2babd07758`, the consumed predecessor
identity result, all three strict parser-evidence records, one UTC validity
window, and one create-only target path.

Exact registration-integration commit
`435be8805db7c785b1d633917827feb0830ed267` passed from a clean worktree
with 220/220 tests before execution, and the create-only target was verified
absent. The registered command then ran once. It failed with
`missing_final_frame` after exactly 512 complete frames and no final marker.
Any attempted execution, including this finalized failure, permanently
consumes the authority and cannot be retried.

This protocol does not select France, qualify Epos-France, accept inventory,
establish stream completeness or public access, authorize raw capture, or
support latency, continuity, scientific, warning, or operational claims. No
earthquake detector exists and no warning capability is claimed.

## Exact endpoint and serial exchange

- source identity: `fr_realtime_seedlink_streams_info_compatibility`
- endpoint: `rtserve.resif.fr:18000`
- transport: plaintext TCP; the server is unauthenticated
- resolver: one query, at most 64 de-duplicated addresses, first address only
- connection: one; connected peer must equal the selected address in memory
- command 1: exactly `HELLO\r`, six bytes, SHA-256
  `696bec79555cd7b260d44057b7a36f23a22f4601a497e0f878b19eef707f6a7f`
- identity gate: exactly the prior 171-byte greeting, SHA-256
  `db7090c1c60e527183c7fa06ef21954596b61c46b7a56a7157c8232d5ad7bf53`
- command 2: only after that gate, exactly `INFO STREAMS\r`, thirteen bytes,
  SHA-256
  `7e869b32caa827ec98c350508b11b4faf7028822959af4b2c38ecb7788ca4e4f`
- response ceiling: 512 exact 520-byte frames, 266,240 wire bytes, and
  233,472 extracted XML bytes
- completion: drop the connection immediately after the exact final frame
- deadlines: ten monotonic seconds per operation and thirty monotonic seconds
  for the complete exchange

Retry, alternate address, fallback, proxy, credentials, capability or protocol
negotiation, selector, data, fetch, time-window, heartbeat, close, provider-data
packet, and waveform operations are forbidden. Any mismatch, timeout, closure,
parse failure, output failure, or uncertain state stops the action.

## Parser and retention boundary

The response must pass the exact ADR-0020 520-byte outer-frame reader, ADR-0021
RingServer `v2020.075` 56/456 inner-record extractor, and ADR-0022 strict
`STREAMS` XML state machine. These are producer-specific compatibility
validators, not generic miniSEED or station-inventory acceptance.

Provider greeting text, INFO frames, miniSEED records, XML, source identifiers,
producer timestamps, sequences, resolved addresses, partial provider error
content, credentials, and waveform bytes remain memory-only and are discarded.
Durable success may contain only hashes, byte/frame counts, explicitly
unqualified element counts, local UTC and monotonic phases, bounded booleans,
registered lineage, and all-false qualification. Failure evidence must be
typed, bounded, and provider-content-free.

The executor reserves `target/france-seedlink-streams-info-v1` before DNS. It
writes `attempt.json.partial` with create-new semantics, synchronizes the file,
renames it within the same directory, and performs strict read-back. An
existing, partial, additional, corrupt, unsupported, or inconsistent output is
never reused. Ordinary local same-directory rename does not make network
filesystem, power-loss, directory-entry durability, or Windows open-handle
semantics identical; portable directory `fsync` is absent.

## Evidence and execution gate

The implementation fixture runs without network access and produces canonical
no-retention promoted output. Fifteen focused tests cover partial I/O, exact
ordering and termination, every transport phase failure, deadlines, closure,
parser-layer separation, allocation and frame bounds, storage failure, strict
schema/hash/retention mutation, registration/expiry/dirty-worktree stops, and
provider-content-free failures. Exact clean implementation and evidence commits
each pass `cargo xtask ci` with 219/219 nextest tests, zero skipped, and one
doctest; the shared parser boundary also passes a separate 100,000-run local
AddressSanitizer campaign. Hosted cross-platform evidence remains unobserved.
The registration integration adds one frozen-identity test. Its 16 focused
tests and complete 220-test aggregate pass without network access. Exact clean
commit `435be880...` passed that gate before the sole execution.

Immediately before any execution, all of the following must be true:

1. the registration and every bound artifact match their compiled hashes;
2. the UTC window is active;
3. the exact Git worktree is clean at the registration-integration commit;
4. the create-only target path is absent; and
5. no predecessor or this registration's authority has been retried.

Failure of any precondition stops before resolver or socket construction.

## Consumed result

The exact greeting matched and one exact `INFO STREAMS\r` write completed. The
endpoint then supplied 512 complete 520-byte frames (266,240 wire bytes) without
the registered final marker. The executor stopped at the response ceiling,
entered no inner/XML parser phase, retained no compatibility or inventory
summary, finalized the typed failure, and retried nothing.

The 7,517-byte strict attempt has SHA-256
`a1bcb9d85bb606af9126ff0ff3fcc577bc1813d04afd5cb5ba60bb1e9eb47096`.
It was promoted into the 8,397-byte [machine result](../evidence/reports/2026-08-13-france-seedlink-streams-info-v1.json),
SHA-256
`04d0e78337e1ff6bf9c09d20afc9178ba9020aec2fcb37a11429c1aff6d2abd3`,
and the temporary and partial paths were verified absent. Exact clean result
commit `1a4a89b8c7faf9c11e4ea690674c8a1f94caa708` passes the complete local
220-test gate. The adjacent
[human report](../evidence/reports/2026-08-13-france-seedlink-streams-info-v1.md)
records the exact counts, timing, retention exclusions, interpretation, and
platform limits. Every qualification field remains false.

## Provenance

- [`../decisions/0023-france-seedlink-streams-info-compatibility-preflight.md`](../decisions/0023-france-seedlink-streams-info-compatibility-preflight.md)
- [`../evidence/reports/2026-08-13-france-seedlink-streams-info-source-review.md`](../evidence/reports/2026-08-13-france-seedlink-streams-info-source-review.md)
- [`../evidence/reports/2026-08-13-france-seedlink-streams-info-implementation.md`](../evidence/reports/2026-08-13-france-seedlink-streams-info-implementation.md)
- [`../evidence/reports/2026-08-13-france-seedlink-identity-v1.json`](../evidence/reports/2026-08-13-france-seedlink-identity-v1.json)
- [`../evidence/reports/2026-08-13-seedlink3-info-framing-implementation.json`](../evidence/reports/2026-08-13-seedlink3-info-framing-implementation.json)
- [`../evidence/reports/2026-08-13-ringserver-miniseed2-info-implementation.json`](../evidence/reports/2026-08-13-ringserver-miniseed2-info-implementation.json)
- [`../evidence/reports/2026-08-13-ringserver-streams-xml-implementation.json`](../evidence/reports/2026-08-13-ringserver-streams-xml-implementation.json)
- [`../evidence/reports/2026-08-13-france-seedlink-streams-info-v1.md`](../evidence/reports/2026-08-13-france-seedlink-streams-info-v1.md)
- [`../evidence/reports/2026-08-13-france-seedlink-streams-info-v1.json`](../evidence/reports/2026-08-13-france-seedlink-streams-info-v1.json)
