# France SeedLink identity v1 implementation evidence

## Verdict

**Pass for the bounded offline implementation checkpoint at
`25cb5b82f545ed983e394196326da5a6442e979d`. Live execution remains disabled.**

This is component-only software evidence. No provider or documentation source
was contacted, no real identity or waveform byte was observed, and no
production crate, dependency, or lockfile changed. The result does not select
France, qualify Epos-France, establish public access or capture rights, support
a latency/continuity claim, or add an earthquake detector or warning
capability.

## Implemented boundary

ADR-0019's version-independent first step now has a narrow `xtask` command and
an internal protocol specification. Live mode is fail-closed behind empty
compiled registration, implementation-checkpoint, and evidence-checkpoint
constants. Its entry returns before constructing an output directory, resolver,
or socket until a later exact registration is integrated.

The transport contract permits only:

1. one DNS resolution for `rtserve.resif.fr:18000`;
2. resolver-order de-duplication and one connection attempt to the first
   address only;
3. an in-memory selected-address/connected-peer equality check without
   retaining either address;
4. exactly the seven bytes `HELLO\r\n`;
5. exactly two printable-ASCII CRLF lines, each at most 1,024 bytes including
   CRLF and at most 2,048 bytes combined; and
6. immediate close by dropping the one stream.

There is no alternate-address attempt, retry, proxy, fallback, authentication,
credential, `SLPROTO`, `USERAGENT`, `INFO`, station/select/data/fetch/time/end,
heartbeat, provider-data packet, or waveform operation. The strict result
records explicit zero counts for every forbidden operation and leaves every
qualification field false.

## Parser, evidence, and storage behavior

The greeting parser recognizes a bounded decimal `major.minor` token after the
exact `SeedLink v` prefix without assuming version 4. It rejects bare LF,
unpaired CR, controls, non-ASCII bytes, empty/missing/extra lines, oversized
input, an unknown prefix, and malformed or more-than-three-digit version
components. Arbitrary bounded version components have a property round-trip
test, and reviewed v3/v4/bare-LF/control seeds enter the existing
`provider_audit` fuzz boundary.

Success retains only two completely validated identity lines, version
components, response byte count, and SHA-256. Failure retains a bounded generic
stage/category/detail and byte/phase counts, never partial response text or an
address. The output directory is reserved before transport. One
`attempt.json.partial` is created without replacement, flushed and synchronized,
renamed within the directory, and strictly read back. Existing, incomplete,
extra-entry, unknown-field, unsupported-version, changed-hash, and simulated
storage-failure cases fail rather than appearing successful or becoming
reusable authority.

This finalization provides ordinary same-filesystem rename atomicity where the
platform/filesystem honors it. Rust does not provide portable directory
`fsync`, network/removable filesystems need not share local durability, and
Windows can deny a rename when a conflicting handle is open. A finalization
failure therefore leaves a visible consumed/incomplete directory.

## Deterministic fixture result

The project-authored in-memory stream, resolver, connector, and manual clock
performed the complete identity path with no network and no wall-clock sleep:

```text
cargo xtask provider-audit france-seedlink-identity-v1-fixture \
  --temporary-output target/france-seedlink-identity-v1-implementation-fixture
```

The strict 4,432-byte `attempt.json` has SHA-256
`ba1dd07a097945d54f33cc9b01db8e1a55efba708eabff59a6b162281bdc173c`.
It records the exact HELLO command, first-address/peer proof, two complete lines,
and a synthetic v3.1 identity. The 78 reconstructed response bytes have SHA-256
`3a593e941689034c8f6aea17cc93084ba1bd918fb4a7bc15c6e5006ab4e0c1c1`.
The repeated-output unit test is byte-identical. The one-file temporary
implementation output was then deleted (4,432 bytes) and verified absent.

## Tests and failure modes

Eight focused parser tests and thirteen identity tests pass. They cover:

- v3/v4 parsing plus property-generated bounded versions;
- exact wire bytes and zero forbidden command behavior;
- resolver de-duplication/order, one call, first-address-only connect, and peer
  mismatch before any write;
- DNS/connect/read timeout categories, total deadline expiry before resolver
  construction, incomplete reads, malformed framing, and bounded lines;
- deterministic strict read-back, create-new refusal, incomplete/unknown/
  unsupported/corrupt evidence, storage failure, dirty worktree, registration
  interval, and disabled live entry; and
- historical provider-audit tests, which remain passing.

The deterministic fuzz-smoke gate now contains 18 provider-audit corpus files
and executes 4,110 provider-audit cases. Across all five targets it executes
15,265 cases over 63 reviewed seeds with set SHA-256
`9f463dd7410d42c77e31f7719e31cfc036c0d8112a2ea19afe2b6b62facdf8e0`.
This is finite local coverage, not a claim of exhaustive parser safety or a
replacement for a later pinned sanitizer campaign.

## Exact clean quality gate

`cargo xtask ci` was run on clean exact commit
`25cb5b82f545ed983e394196326da5a6442e979d` and passed:

- root and fuzz formatting;
- workspace and fuzz all-target checks;
- warning-denied workspace and fuzz Clippy;
- 172/172 nextest tests with zero skipped;
- one doctest;
- warning-denied Rustdoc;
- root and fuzz advisory, ban, license, and source policy checks;
- deterministic fuzz smoke;
- spelling, explicit GitHub Actions lint, and TOML formatting.

`cargo deny` emitted only existing configured non-failing duplicate/unmatched-
allowance warnings; it reported advisories, bans, licenses, and sources `ok` for
both graphs. Hosted Linux, Windows, and macOS jobs for this exact commit were
not run or observed, so no hosted result is claimed.

## Remaining limitations and next bounded action

The planned live transport is plaintext and unauthenticated. DNS order can
vary, and a one-first-address policy intentionally converts that variation into
a recorded failure instead of fallback. Provider terms, explicit public label,
connection limits, station inventory, capture rights, and real endpoint
behavior remain unresolved.

The next bounded action is to freeze a separate expiring one-use registration
that binds this implementation commit and both implementation-evidence files,
compile those exact hashes into the live entry, and rerun the clean integration
gate. Only then may one `HELLO`-only provider attempt be considered. No INFO or
scientific work follows automatically.
