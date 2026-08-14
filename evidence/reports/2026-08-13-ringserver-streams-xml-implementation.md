# RingServer STREAMS XML implementation

- Date: 2026-08-13
- Iteration: 0
- Evidence class: component-only synthetic, property, fault-injection,
  deterministic fuzz-smoke, and local AddressSanitizer evidence
- Decision:
  [ADR-0022](../../decisions/0022-ringserver-v2020-075-streams-xml-profile.md)
- Decision checkpoint: `9943ce253da800227d24bfb1c3251e372a1e96fe`
- Exact implementation checkpoint:
  `6974633c81f896ae1e14255981cd01837ead382f`
- Machine record:
  [`2026-08-13-ringserver-streams-xml-implementation.json`](2026-08-13-ringserver-streams-xml-implementation.json),
  18,608 bytes, SHA-256
  `8542d13f082bc3bac528af3198f79a288a5c582dfe918ab502602cf5cef0dc3f`
- Dependency inventory:
  [`2026-08-13-ringserver-streams-xml-provenance.json`](2026-08-13-ringserver-streams-xml-provenance.json),
  425,984 bytes, SHA-256
  `e7bd48b9f82841082dd73cda0c821c3befb44e075c48ebc4d5d6d0a1edc97306`
- Verdict: pass for the strict offline producer-specific XML component only

## Scope and access boundary

The provider-audit tooling now implements ADR-0022's exact EarthScope
RingServer `v2020.075` `INFO STREAMS` XML profile. The whole-response entry
point composes the previously evidenced SeedLink 3 outer-frame and RingServer
miniSEED 2 inner-record readers before parsing the recovered XML. A direct
slice entry point exists only for deterministic tests and fuzzing.

This milestone made no provider request, opened no provider socket, sent no
INFO command, received no provider byte, used no credential, retained no
waveform or inventory, and added no network reader. It changed only offline
`xtask` tooling, the matching fuzz package, synthetic corpus, and lockfiles.
No production crate, capture path, acquisition path, scientific algorithm, or
alerting behavior changed.

The result is typed producer buffer metadata, not authoritative station
inventory. It establishes no coordinates, units, response, sample rate,
metadata epoch, timing quality, channel suitability, latency, continuity,
access right, provider qualification, or region selection.

## Implemented profile

The synchronous slice reader accepts at most 233,472 XML bytes. It requires one
exact XML 1.0 declaration and one `seedlink` root with the tagged producer's
exact software value, bounded organization, and a dedicated producer UTC
whole-second `started` value. It retains at most 1,024 stations and 2,200
streams, even though tests prove the minimum exact structural forms fitting in
the byte bound cannot reach those registered caps.

Stations and streams use the exact producer attribute sets and order. Station
tuples must ascend strictly by `(network, name)`; stream tuples within each
station must ascend strictly by `(location, seedname)`. Duplicates fail
explicitly. Identity components remain separate decoded values, preserve case
and content exactly, and are never trimmed, joined, folded, or substituted.
Ring sequences must be canonical positive uppercase hexadecimal text of six
through sixteen characters; both the exact text and numeric value are retained.
Producer dates are Gregorian whole seconds in a dedicated UTC type, and stream
begin must not follow end. The type offers no monotonic-clock operation.

The parser rejects DTDs, custom entities, namespaces, text and formatting
whitespace, CDATA, comments, extra processing instructions, unknown elements,
unknown/duplicate/missing/reordered attributes, invalid nesting, nonempty
streams, malformed UTF-8, byte-order marks, invalid identity/time/sequence,
and trailing content. Only XML 1.0 predefined and numeric attribute references
may be normalized. Checked counters and fallible reservations bound
project-owned retention; the implementation builds no DOM or retained XML
tree.

## Dependency and compatibility decisions

The workspace and fuzz manifests pin `quick-xml` exactly at 0.41.0 with
default features disabled and no enabled feature. It is used only in `xtask`
and the sanitizer harness. The exact crate is MIT licensed, has package SHA-256
`e660451e55124f798a69a5af3f49ccfbefbd41910eefd25caf2393e1f3473ec1`,
forbids unsafe code at its crate root, and adds no transitive package because
`memchr` was already locked. Root and fuzz dependency policy pass.

The dependency update necessarily makes the current manifests differ from the
consumed version-4 inventory-comparison registration. ADR-0011 forbids
rewriting that historical registration or freezing later repository
dependencies. Its regression test therefore continues to assert every frozen
version-4 hash and now also asserts that the current dependency contract does
not match the consumed baseline. Production registration, result, strict
reader, one-use state, and live behavior remain unchanged; no retry is
authorized.

The fresh provenance inventory contains 197 records for 175 locked Cargo
packages. It is an inventory observation, not legal approval, a release SBOM,
or a complete third-party notice bundle.

## Tests and failures covered

Seventeen new tests pass: thirteen unit tests and four property tests. They
cover:

- exact empty and station-bearing documents plus deterministic round trips;
- byte-exact outer-frame to inner-record to XML composition;
- strict declarations, elements, attributes, ordering, and producer-derived
  fields;
- exact identity and canonical sequence retention;
- predefined/numeric attribute references;
- generated valid identity/sequence forms and Gregorian calendar boundaries;
- typed UTC ordering with no monotonic-clock mixing;
- duplicate and non-ascending station/stream rejection;
- invalid stream time ordering;
- DTD, entity, namespace, text, comment, processing-instruction, CDATA,
  malformed UTF-8, byte-order-mark, and trailing-content rejection;
- byte, station, stream, reservation, and accounting boundaries;
- reviewed corpus success and failure paths; and
- panic-free fail-closed arbitrary bytes.

Fourteen project-authored synthetic corpus additions bring the provider-audit
corpus to 44 files / 19,856 encoded bytes / 10,764 deterministic cases, with
SHA-256
`a2744aedff3a16c6bcd80dabf67c470990aea78b06ebf3108fe5b277b376e9ab`.
All five targets total 89 files / 31,624 bytes / 21,919 cases, with corpus-set
SHA-256
`0dea72da3c18e3a3f5fbf794a5a61d3484cd0aeb544547fdd4ad69334e75a435`.
The full nextest run passes 204/204 tests with zero skipped, and the existing
monotonic/UTC compile-fail doctest passes. No test uses a wall-clock sleep or
external service.

## Sanitizer and coverage evidence

The exact implementation commit ran through the shared parser entry points
under pinned `nightly-2026-08-11`, cargo-fuzz 0.13.2, libFuzzer, and Windows
x86-64 AddressSanitizer:

```text
cargo +nightly-2026-08-11 fuzz run provider_audit target/fuzz-campaign-ringserver-streams-6974633 -- -runs=100000 -max_len=524292 -timeout=5 -rss_limit_mb=1024 -print_final_stats=1
```

It completed 100,000 executions in eight reported seconds using seed
`4221026036`, final coverage 2,594, 5,424 features, 12,500 executions/second,
2,330 new units, zero-second slowest unit, and 435 MiB reported peak RSS. It
produced no crash, hang, timeout, or failure artifact. The disposable corpus
ended at 1,059 files / 273,595 bytes and was deleted with the empty artifact
directory after exact-path verification. The reviewed 44-file corpus remained
unchanged.

Coverage ran all 204 tests successfully. Workspace line coverage was 69.28%;
the new XML parser reported 90.60% lines, 88.41% functions, and 89.53% regions.
The ignored 660,995-byte LCOV diagnostic had SHA-256
`b793dfb2bcfe0925cf011a75b8fcc9d8c3631d6eaf28486f9492535bbb454a03`
and was deleted after hashing. Coverage and one finite sanitizer campaign do
not prove vulnerability absence or scientific correctness.

## Quality gates

The exact clean implementation commit passed `cargo xtask ci`, including:

- root and fuzz formatting checks;
- workspace and fuzz-package all-target checks;
- warning-denied workspace and fuzz-package Clippy;
- 204/204 nextest tests, zero skipped, and one doctest;
- warning-denied Rustdoc;
- root and fuzz dependency advisories, bans, licenses, and source policy;
- the 21,919-case deterministic fuzz-smoke gate;
- spelling, explicit GitHub Actions lint, and TOML formatting validation.

`cargo deny` retained only the previously configured non-failing duplicate and
unmatched-allowance warnings. Hosted Linux, Windows, and macOS execution for
this exact commit was not observed because this checkout has no configured
remote.

## Platform and evidence limitations

- The parser intentionally rejects XML-equivalent lexical forms and producer
  or schema versions outside the exact reviewed profile.
- The consumed greeting-to-tag match does not authenticate deployed source or
  the plaintext endpoint.
- This is a complete in-memory parser, not a TCP reader or provider client.
- Dependency-internal allocation and Rust allocator exhaustion cannot all be
  converted into typed project errors, though hostile input and retained
  project-owned growth are bounded.
- Local Windows sanitizer execution requires the matching external MSVC
  AddressSanitizer runtime on `PATH`.
- Hosted supported-platform and Linux sanitizer results remain unobserved.

Every qualification field remains false. No region or provider is selected,
provider terms and capture rights remain unresolved, no raw capture is
authorized, no earthquake detector exists, and no warning or operational
capability is claimed. All records remain under the private `internal/`
publication boundary; no public documentation tree or documentation checker
was added.

## Next bounded action

Review the exact no-retention wire, deadline, output, provider-terms, and
one-use safeguards needed to decide whether one metadata-only `INFO STREAMS`
compatibility registration is eligible. Do not execute a provider request,
accept inventory, enable capture, or begin scientific processing without a
separate accepted ADR and committed preflight evidence.
