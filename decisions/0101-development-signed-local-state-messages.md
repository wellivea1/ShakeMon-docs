# ADR-0101 — Development signatures on local state messages

- Status: accepted development implementation; no deployment/key promotion
- Date: 2026-10-11
- Scope: M4 local sender/reader; SC-DP-02/03 remain partial

## Decision

The existing daemon signs its original local-client /3 server messages in an
explicit optional development mode. The console pins Ed25519 public keys supplied
out of band. Reuse the existing snapshot/delta reducer, product identities,
revisions, leases and recovery. Add no scientific owner, broker or decision ledger.

Use ring 0.17.14, already locked for TLS, for Ed25519 and secure random challenges.
Do not implement cryptography. A new client challenge binds each connection;
signed message sequences must be contiguous. An exact latest duplicate is ignored
without reapplication or lease/timing renewal. Old, conflicting, missing,
cross-connection, unsigned and unsupported messages refuse in pinned mode.
Bound consecutive duplicates so they cannot monopolize the reader.

Sign original UTF-8 logical-message bytes without JSON reserialization. The
versioned carrier declares a key SHA-256 identifier, challenge, canonical decimal
uint64 sequence, issued/expiry UTC and signature. A fixed domain, explicit binary
length and big-endian integers define the language-neutral signing input.
The reader verifies before reducer adoption. Thirty-second host freshness and
local UTC/monotonic continuity checks are distinct from every scientific replay
clock. Recheck expiry/clock continuity after queueing, before adoption.

No key in a frame establishes trust. Up to eight distinct configured pins permit
an explicit overlap during manual rotation. Removal/revocation requires updating
the client's pins and reconnecting/restarting; automated trust distribution,
rotation governance and operator identities remain open. Private PKCS#8 files are
explicit local inputs and never appear in messages or diagnostic output. The CLI
generates a new file without overwriting an existing key and emits only its public
pin/fingerprint. Preserve the default protected-local /3 writer and its readers.

## Alternatives and limits

OS endpoint permissions already protect local access but do not give message
signatures or independent replay rejection. TLS alone would authenticate a
connection without preserving independently signed messages. A new external
decision format/gateway would duplicate state before a consumer needs it.
The local signed path therefore supplies the first actual sender/reader while
retaining the existing protocol and its reconstruction behavior.

Signatures establish possession of a configured development key and message-byte
integrity. They establish neither scientific validity, provider rights, operator
authorization nor a disciplined clock. The transport remains platform-local;
client commands use existing OS endpoint access controls. No new network endpoint,
external adapter, warning delivery or protective action follows. Public signing,
deployment, independent review, secure custody/rotation, supported platforms,
prospective evidence and applicable C3/device/governance gates remain required.

M3 replay policy history remains volatile. Existing host-clock ledgers retain their
own durability and readers. Complete durable policy/science reconstruction,
external message semantics, post-event outcomes and qualified distribution latency
remain open. The known host-clock/RT0 and hosted billing blockers are unchanged.

## Checks and rollback

Check the RFC primitive vector, exact message/metadata binding, wrong/revoked pins,
nonce replay, sequence gaps/conflicts/duplicates, expiry, clock discontinuities,
bounds and refusal atomicity. Exercise the daemon session, source/direct/policy
snapshot and expiry delta, command ordering, reconnect, console queue admission
and default unsigned compatibility. Production science is unchanged.

At source `3d26a38`, the focused package/consumer run passed 510 tests with nine
opt-in skips; the additional key-loader refusal and natural integrity checks
passed. Fifty-two signed historical drafts retain exact product equality across
1,128 policy points. Independent Python reconstruction of the documented signing
input verifies the Rust signature and rejects three modified inputs. The natural
check measures draft serialization only, without a publication or latency claim.
Full `cargo xtask ci` passed with terminal exit 0: 2,134 Rust tests, 11 default
opt-in skips, one doctest, 406 Python tests and one deselected, plus strict
workspace/fuzz Clippy, Rustdoc, dependency, parser-reference and repository checks
on Windows x86_64 MSVC / Rust 1.97.0. No external or operational gate is promoted.

Remove the explicit signing option/pins together to use the retained legacy local
mode. Do not downgrade automatically after a signing failure. Keep the /1 carrier
reader and documented byte contract.

Primary references: [RFC 8032 section 7.1](https://www.rfc-editor.org/rfc/rfc8032#section-7.1)
and the locked ring signature API/source.
