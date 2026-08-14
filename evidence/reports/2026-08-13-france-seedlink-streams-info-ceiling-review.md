# France SeedLink `INFO STREAMS` ceiling review

## Outcome

The consumed 512-frame result is best classified as
`registered_ceiling_insufficient_for_full_streams_response`. Exact
RingServer `v2020.075` source constructs a complete, unpaginated stream-list
XML document and marks only its last record final. Every one of the 512 frames
accepted during the sole registered attempt had the exact continued header, so
the retained prefix is consistent with a response larger than the project
ceiling. It is not evidence of corrupt provider data or an outer-framing
mismatch within that prefix.

The request remains permanently consumed and will not be retried. No provider
endpoint or official page was contacted during this offline review; only the
three exact public EarthScope source repositories were accessed. No discarded
provider content, XML, identity, time, or sequence was reconstructed or
guessed.

ADR-0024 selects an offline review of the provider-documented HTTPS FDSN station
service as the next design step. It does not authorize that service request,
accept an inventory, select France or a provider, permit raw capture, or begin
scientific processing. No earthquake detector exists and no warning capability
is claimed.

## Immutable input result

- Result commit: `1a4a89b8c7faf9c11e4ea690674c8a1f94caa708`
- Closure checkpoint: `47705928662c37409a966bb266fa53f5e468e050`
- Machine result: 8,397 bytes, SHA-256
  `04d0e78337e1ff6bf9c09d20afc9178ba9020aec2fcb37a11429c1aff6d2abd3`
- Greeting: exact 171-byte frozen hash matched
- INFO writes: one exact thirteen-byte `INFO STREAMS\r`
- Complete outer frames: 512
- Wire bytes: 266,240
- Marker on every accepted frame: exact continued marker
- Final marker: absent within the registered ceiling
- Typed failure: `info_read` / `missing_final_frame`
- Retry, fallback, alternate address, data, and waveform operations: zero
- Inner-record and XML parsing: not entered
- Durable provider content: none

The immutable result remains negative component evidence. Its outer-frame
reader validates each frame before incrementing the completed count; malformed
signature, filler, or marker bytes would instead have produced
`invalid_outer_frame`.

## Exact source findings

| Source | Exact revision | Relevant behavior |
|---|---|---|
| EarthScope RingServer | `v2020.075`, `5739caf9...`, tree `6d0478bb...` | Builds one complete XML listing from every stream visible to the reader, emits 456 XML bytes per 512-byte record, and marks only the final record terminating. No send-loop response-size cap exists. |
| EarthScope `libslink` | `v2.7.1`, `75f3eae9...`, tree `6670a71a...` | Sends `INFO STREAMS\r`; classifies INFO as terminating when the last outer-header byte is not `*`. |
| EarthScope `slinktool` | `v4.5.0`, `735eeca2...`, tree `c78cc017...` | Maps `-Q` to `STREAMS`, waits for terminating INFO, accumulates fragments, and enforces a 10 MiB XML sanity limit before parsing. |

RingServer's `GetStreamsStack` applies server-side reader limit, match, and
reject expressions. Otherwise it copies the whole stream index. The SeedLink
`INFO STREAMS` command itself has no pagination or client-supplied filter in
the reviewed implementation. Station/selector negotiation is for subsequent
data flow and is not evidence that an INFO listing can be safely narrowed.

The RingServer manual also describes HTTP `/streams` and `/streamids` resources
with match/level parameters. Those resources are not a selected workaround:
retained provider documentation does not separately authorize them, deployed
configuration is unknown, and exact server source is not provider permission.

## Bound arithmetic

The reviewed producer puts at most 456 XML bytes into each record. The official
client's 10,485,760-byte sanity limit therefore corresponds to:

- `ceil(10,485,760 / 456) = 22,996` frames;
- `22,996 * 520 = 11,957,920` wire bytes; and
- a 40-byte fragment in the final frame when the XML is exactly at the limit.

ADR-0023 allowed 512 frames, 233,472 XML bytes, and 266,240 wire bytes. The
official-client XML policy is about 44.9 times larger. It is still not a safe
provider maximum: the reviewed RingServer builds the complete XML in memory
and has no corresponding 10 MiB response ceiling.

## Disposition

Three initial explanations were considered:

1. **The full listing exceeded the project ceiling:** supported by the exact
   producer loop and consistent with all 512 observed continued frames.
2. **The final-marker rule was wrong:** not supported for the exact reviewed
   producer/client revisions; both agree that termination comes only with the
   final record.
3. **The received prefix used incompatible outer framing:** contradicted for
   the accepted prefix because all 512 frames passed strict signature, filler,
   and marker validation.

The first explanation is source-supported but remains an inference, not proof
of discarded provider content or deployed-binary identity. Accordingly, the
review does not claim a response length, XML validity, station count, stream
count, or inventory completeness.

ADR-0024 rejects a retry and rejects merely raising the SeedLink ceiling to the
client's 10 MiB policy. The next candidate path is a fresh offline review of
`https://seisdata.epos-france.fr/fdsnws/station/1`, which the retained official
page identifies as complete metadata for broadcast real-time streams. A later
registration must scope exact permanent networks and channel families, exclude
restricted temporary campaigns, freeze TLS/query/time/media/body/deadline and
retention behavior, and pass deterministic implementation gates before any
network request.

## Source retention and licensing

The three source trees contained 932 files in 58 directories totaling
35,315,796 bytes including Git metadata. They were used for inspection only,
then deleted from their exact ignored `target/` paths and verified absent. No
source was copied into the project or added as a dependency.

RingServer and `libslink` were reviewed under Apache-2.0. `slinktool` was
reviewed under LGPL-3.0-only. This source inspection adds no linked code and no
runtime dependency. Project licensing remains GPL-3.0-only; provider metadata
and waveform rights remain separate unresolved gates.

## Limitations and next bounded action

The transport was plaintext and unauthenticated, exact source cannot prove the
deployed binary, and provider-side logging is outside repository control.
Hosted Linux/macOS/additional-Windows CI remains unobserved in this checkout.

After committing and clean-gating this review, perform an offline-only FDSN
station-service source and query-contract review. Do not contact the service,
retry either consumed SeedLink authority, accept inventory, enable capture, or
begin scientific processing.

## Provenance

- adjacent machine-readable review
- [`2026-08-13-france-seedlink-streams-info-v1.json`](2026-08-13-france-seedlink-streams-info-v1.json)
- [`2026-08-13-france-seedlink-documentation-clarification-v2.json`](2026-08-13-france-seedlink-documentation-clarification-v2.json)
- [`../../decisions/0024-unpaginated-streams-ceiling-and-fdsn-metadata-successor.md`](../../decisions/0024-unpaginated-streams-ceiling-and-fdsn-metadata-successor.md)
