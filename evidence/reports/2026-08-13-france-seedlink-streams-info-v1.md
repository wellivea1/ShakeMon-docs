# France SeedLink `INFO STREAMS` compatibility result v1

## Verdict

The one registered ADR-0023 attempt ran exactly once and returned the typed
executor verdict `fail`. The same-session greeting matched the frozen SeedLink
3.1 identity and the exact `INFO STREAMS\r` command was written once, but the
response reached the registered ceiling of 512 complete 520-byte frames
(266,240 wire bytes) without an exact final marker. The executor stopped with
`missing_final_frame` at `info_read`, finalized strict failure evidence, and did
not retry.

This is component-only negative compatibility evidence. It does not accept an
inventory, select a region or provider, establish public access or provider
terms, authorize capture, or support latency, continuity, scientific, warning,
public-candidate, or operational claims. No earthquake detector exists and no
warning capability is claimed.

## Registration and clean execution gate

- Registration:
  `internal/audits/2026-08-13-france-seedlink-streams-info-registration-v1.json`
- Registration bytes: 5,464
- Registration SHA-256:
  `0fc430e01965a582b7ac5bb8317025d83329dfda2885553be563ebbfae7b9626`
- Exact registration-integration commit:
  `435be8805db7c785b1d633917827feb0830ed267`
- UTC execution window: `2026-08-13T15:40:00Z` through
  `2026-08-14T23:59:59Z`
- Exact clean gate: `cargo xtask ci` passed with 220/220 nextest tests,
  zero skipped, one doctest, warning-denied formatting/check/Clippy/Rustdoc,
  both dependency-policy graphs, 21,919 deterministic fuzz-smoke cases,
  spelling, explicit GitHub Actions lint, and TOML formatting
- Exact clean consumed-result commit:
  `1a4a89b8c7faf9c11e4ea690674c8a1f94caa708`; the same complete gate passed
  again with 220/220 tests, zero skipped, and one doctest
- Hosted Linux, macOS, and additional Windows CI remained unobserved

The production loader also ran once with an intentionally unregistered output
path after the clean gate. It revalidated the registration and every bound
decision/source/implementation/parser artifact, then stopped at the exact-path
check before output, resolver, or socket construction. Immediately before the
live command, HEAD and the worktree were exact and clean, the UTC window was
active, the predecessor hash matched, and the create-only target was absent.

## Exact consumed attempt

| Field | Observation |
|---|---:|
| Started UTC | `2026-08-13T15:54:05.08967Z` |
| Completed UTC | `2026-08-13T15:54:07.7376673Z` |
| Monotonic duration | 2,647,975,200 ns |
| DNS queries / resolved addresses | 1 / 1 |
| Address attempts / connections | 1 / 1 |
| Selected address was first / peer matched | true / true |
| HELLO writes / bytes / complete | 1 / 6 / true |
| Greeting lines / bytes / exact match | 2 / 171 / true |
| INFO writes / bytes / complete | 1 / 13 / true |
| INFO frame attempts / completed | 512 / 512 |
| INFO read calls / wire bytes | 572 / 266,240 |
| Exact final frame observed | false |
| Retry / alternate-address attempts | 0 / 0 |
| Fallback / proxy | false / false |
| Compatibility summary | absent |
| Response parser phase | not entered |
| Failure stage / category | `info_read` / `missing_final_frame` |

The command completed zero capability, protocol-negotiation, user-agent,
station, selector, data, fetch, time-window, end, close, heartbeat,
authentication, provider-data-packet, or waveform operations. The connection
was dropped at the registered ceiling. The consumed or uncertain authority is
permanently non-retryable.

## Retention, promotion, and cleanup

The strict temporary attempt was 7,517 bytes with SHA-256
`a1bcb9d85bb606af9126ff0ff3fcc577bc1813d04afd5cb5ba60bb1e9eb47096`.
The live executor had already synchronized, finalized, and strictly read back
that single `attempt.json` before returning failure.

The attempt was then embedded byte-equivalently in the versioned promoted
[machine result](2026-08-13-france-seedlink-streams-info-v1.json). Before
cleanup, its canonical nested form was verified identical to the temporary
file. A create-new partial result was written, parsed, and checked; the exact
temporary file and now-empty directory were removed; and the partial was
renamed within the evidence directory. The final result is 8,397 bytes with
SHA-256
`04d0e78337e1ff6bf9c09d20afc9178ba9020aec2fcb37a11429c1aff6d2abd3`.
The partial and temporary paths were verified absent.

No raw greeting, greeting text, INFO frame, miniSEED record, XML, provider
source identifier, provider timestamp, provider sequence, resolved address,
partial provider error content, credential, or waveform byte was written to
disk or retained in the promoted result. `raw_provider_bytes_deleted` is zero
because provider content was never made durable, not because no provider bytes
were received in bounded memory. Every qualification field is false.

## Interpretation and limitations

The result establishes only that this exact unauthenticated plaintext endpoint
matched the prior greeting in the same session and returned at least the
registered number of complete outer frames after one `INFO STREAMS` command.
Because no final marker appeared within the frozen ceiling, the inner-record and
XML parsers were deliberately not run and no station or stream count exists.
The retained evidence cannot distinguish a valid response larger than the
ceiling from a deployed framing/termination difference or another producer
behavior. It must not be reinterpreted as corrupt provider data, inventory
completeness, or incompatibility of any particular source identifier.

The transport was plaintext and unauthenticated. Provider-side logging is
outside repository control. DNS ordering can vary. Same-directory rename is
subject to the local Windows/filesystem contract; there is no portable
directory `fsync`, no cross-filesystem transaction, and no claim of equivalent
network-filesystem or power-loss durability.

## Next bounded action

Perform an offline-only source and ceiling review of the exact RingServer and
client revisions already registered. Determine whether the missing final marker
is explained by an unbounded full-stream listing, a termination rule, or an
unsupported framing assumption, without reconstructing or guessing discarded
provider content. Record the decision in a new ADR before any successor command
or limit change. Never reuse or retry this registration, and do not authorize
capture or scientific processing from this result.
