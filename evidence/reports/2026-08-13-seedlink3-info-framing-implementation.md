# Strict SeedLink 3 INFO outer-framing implementation

- Date: 2026-08-13
- Iteration: 0
- Evidence class: component-only synthetic, fault-injection, deterministic
  fuzz-smoke, and local AddressSanitizer evidence
- Decision: [ADR-0020](../../decisions/0020-strict-seedlink3-info-outer-framing.md)
- Decision checkpoint: `60e8dbe6dc95e68699cd20aa2ffd3c1347f5c022`
- Exact implementation checkpoint:
  `0c08b1c1884a524df2721bcaf3238195452ec6a2`
- Machine record:
  [`2026-08-13-seedlink3-info-framing-implementation.json`](2026-08-13-seedlink3-info-framing-implementation.json),
  10,867 bytes, SHA-256
  `912e1c3ba7713a4383c1cfce619798800cc493a33a94a27b557cf85e481f22f0`
- Verdict: pass for the strict offline outer-framing component only

## Scope and access boundary

The existing provider-audit parser now implements ADR-0020's strict de facto
SeedLink 3 INFO outer-framing profile. This milestone made no provider request,
opened no provider socket, sent no INFO command, received no provider byte, used
no credential, retained no waveform, and added no network reader. It changed
only `xtask` parser/test/fuzz material. Production crates, dependencies, and
lockfiles are unchanged.

The implementation does not decode miniSEED, extract or parse XML, normalize
station metadata, build an inventory, capture transport records, or implement
scientific or alerting behavior. It cannot establish that the observed France
endpoint supports this profile.

## Implemented profile

| Boundary | Accepted value |
|---|---|
| Header | exact eight bytes `SLINFO *` continued or `SLINFO  ` final |
| Record | exactly 512 opaque bytes, returned as a borrowed array reference |
| Frame | exactly 520 wire bytes |
| Sequence | 1-512 frames; exactly one final marker and it must be last |
| Record-byte bound | 262,144 |
| Wire-byte bound | 266,240 |

The parser validates length before array conversion, rejects every filler or
marker alias, and uses checked byte accounting. It does not copy, normalize,
decode, log, or persist the borrowed record bytes. The whole-response validator
rejects an empty or non-integral slice before iteration; the state machine also
supports bounded frame-by-frame use and rejects a 513th frame or any frame after
termination.

This deliberately rejects permissive legacy behavior such as treating any
non-star byte as final. It also rejects non-512 record profiles. Those are
compatibility limits, not claims that other implementations are invalid.

## Tests and failures covered

Six new tests bring the focused parser module to 14 passing tests: four exact
unit tests and two property tests. They cover:

- exact opaque-byte preservation for continued, final, and arbitrary records;
- one-frame and multipart success;
- exact maximum response acceptance and 513th-frame/oversize rejection;
- empty, short, long, and non-integral framing;
- ordinary `SL` data headers, version-4 headers, bad signature, bad filler, and
  unknown marker rejection;
- missing final and trailing-after-final rejection; and
- panic-free, fail-closed arbitrary bounded inputs.

The full nextest run passed 180/180 tests with zero skipped. The existing
compile-fail monotonic/UTC doctest also passed. Tests use no wall-clock sleep or
external service.

Five reviewed project-authored corpus additions cover a valid final frame,
valid multipart response, truncation, bad marker, and missing final. The
provider-audit corpus now has 23 files / 6,120 encoded bytes, exercises 5,393
deterministic cases, and hashes to
`2c7aabd0cda32f4fa2a17a25d7a747f5cccfa4ccbc083c33e0ab17548c956502`.
All five targets total 68 files / 17,888 bytes / 16,548 cases with corpus-set
SHA-256
`50de4d7f68dc9688584f8ccd12489e91cabcf0d87b95ef1483900c82216f4b1d`.

## Sanitizer and coverage evidence

The exact committed parser ran through the shared `provider_audit` cargo-fuzz
target under pinned `nightly-2026-08-11`, cargo-fuzz 0.13.2, and Windows x86-64
AddressSanitizer:

```text
cargo +nightly-2026-08-11 fuzz run provider_audit target/fuzz-campaign-seedlink3-info-0c08b1c -- -runs=100000 -max_len=524292 -timeout=5 -rss_limit_mb=1024
```

It completed 100,000 executions in 7 reported seconds using libFuzzer seed
`4188830409`, final coverage 1,426, 2,930 features, 14,285 executions/second,
and 378 MiB reported peak RSS. It produced no crash, hang, timeout, or failure
artifact. The disposable corpus grew to 838 files / 80,428 bytes and was
deleted with the empty artifact directory after exact-path verification. The
committed 23-file corpus remained unchanged.

Coverage ran 180 tests successfully. The ignored 621,705-byte LCOV diagnostic
has SHA-256
`b80bb4b3c5e0f129d1080fa68fdc13cbd8dd937ea64ac7fbaf9ce7d09506d625`.
Neither coverage nor one finite sanitizer campaign proves vulnerability absence
or scientific correctness.

## Quality gates

The clean exact implementation commit passed `cargo xtask ci`, including:

- root and fuzz formatting checks;
- workspace and fuzz-package all-target checks;
- warning-denied workspace and fuzz-package Clippy;
- 180/180 nextest tests, zero skipped, and one doctest;
- warning-denied Rustdoc;
- root and fuzz dependency advisories, bans, licenses, and source policy;
- the 16,548-case deterministic fuzz-smoke gate;
- spelling, explicit GitHub Actions lint, and TOML formatting validation.

`cargo deny` retained only the previously configured non-failing duplicate and
unmatched-allowance warnings. No new dependency or lockfile change exists.
Hosted Linux/Windows/macOS execution for this exact commit was not observed.

## Platform and evidence limitations

- The fixed 512-byte profile may reject a server compiled for another legacy
  record size.
- This is a complete-slice and explicit state-machine parser, not a TCP reader.
- Outer framing does not prove miniSEED, XML, inventory, or endpoint
  compatibility.
- Local Windows sanitizer execution requires the matching external MSVC ASan
  runtime directory on `PATH`.
- The provider identity remains plaintext and unauthenticated; no later parser
  can repair that transport property.

Every qualification field remains false. No region or provider is selected,
no access or rights are established, no raw capture is authorized, no
earthquake detector exists, and no warning or operational capability is
claimed.

## Next bounded action

Review and implement only the offline miniSEED 2 log-record payload extraction
needed to recover bounded XML bytes from already framed synthetic INFO records.
That work requires its own compatibility decision, strict parser bounds,
property/malformed/fuzz evidence, and clean gate. Do not contact the provider or
draft live INFO authority until that boundary passes separately.
