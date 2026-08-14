# France FDSN station-metadata implementation evidence

## Outcome

Exact implementation commit
`e596d419e137f5d066d3a05938bcc909ee2dfc9f` passes the local ADR-0025
implementation milestone. It adds one narrow `xtask` audit caller, strict
registration/protocol/attempt/observation readers, three project-authored
station-text fixtures plus one synthetic 204 response, deterministic injected
clock and transport seams, create-only persistence, and a fail-closed live
entry. No provider or official page was contacted, no credential was used, and
the compiled registration and evidence-checkpoint constants remain empty.

This is component-only synthetic, fault-injection, existing-parser property,
local sanitizer, and coverage evidence. It does not select France, qualify
Epos-France, accept inventory, establish public access, authorize capture, or
support latency, continuity, scientific, warning, or operational claims. No
earthquake detector exists and no warning capability is claimed.

## Implemented boundary

The caller freezes the four ADR-0025 requests in order: `FR/BH?`, `FR/HH?`,
`FR/HN?`, and `RA/HN?`. Each canonical `GET\n<URL>\n` form is 211 bytes and
each rendered HTTP/1.1 request is 342 bytes; all eight hashes match the ADR and
the independent source review. Requests use the shared direct
Rustls/platform-verifier transport with `Accept: text/plain`,
`Accept-Encoding: identity`, and `Connection: close`, and never send
authorization or cookie headers.

Execution is serial. Each request permits one resolver result set, its first
deduplicated address, one connection, and a connected-peer match. It permits no
retry, alternate address, redirect, proxy, fallback, decompression, cookie
state, credential, or parallel request. Four requests share one 45-second
monotonic candidate/total budget; individual connect and I/O bounds cannot
reset it. Response headers, bodies, lines, rows, and aggregate bytes/rows are
strictly bounded.

Only normalized public FDSN metadata rows, fixed request lineage, hashes,
counts, local UTC/monotonic phases, redacted transport facts, attribution, and
all-false qualification can become durable. Raw HTTP headers/bodies, error
bodies, certificates, addresses, cookie values, credentials, and waveform
bytes cannot. A terminal failure stops the sequence and must use the closed
failure taxonomy.

The implementation reserves both a new attempt directory and new result
partial before exchange. The attempt and promoted observation use create-new
partial files, file sync, same-parent rename, and strict read-back. Corrupt,
unknown-field, unsupported-version, hash-mismatched, incomplete, or reused
artifacts fail closed. Path canonicalization keeps output beneath its allowed
scope.

## Actual synthetic fixture and disabled-live checks

From the clean implementation commit, these commands ran:

```text
cargo xtask provider-audit france-fdsn-station-metadata-v1-fixture --temporary-output target/france-fdsn-clean-one --result-output target/france-fdsn-clean-one.json
cargo xtask provider-audit france-fdsn-station-metadata-v1-fixture --temporary-output target/france-fdsn-clean-two --result-output target/france-fdsn-clean-two.json
```

Both produced the same 14,952-byte observation with SHA-256
`8822eea925653e74713636d1c03f62300e5843e0d2db14b35a30726c7c9d6c79`.
The nested 13,776-byte attempt has SHA-256
`e243298914dbe3e62fc9f060062b6f50d5fd0a335a85645b70f9a604f98d4836`.
It completed four requests: three synthetic HTTP 200 station-text responses
and one synthetic HTTP 204 response. The three fixture bodies total 1,477
bytes and normalize to six rows with aggregate SHA-256
`8252481cecf7c1d04c322f6b5b12fa03508029eaa8a45d1839fe56d29a74be26`.
No raw fixture marker is retained, both temporary directories were removed,
and all qualification fields remain false.

The clean disabled-live command was:

```text
cargo xtask provider-audit france-fdsn-station-metadata-v1 --registration internal/audits/absent-france-fdsn-registration.json --temporary-output target/france-fdsn-clean-live-disabled
```

It returned the expected exit code 1 because no live registration/evidence
binding is compiled. The absent registration was not loaded and no output,
resolver, or socket was constructed.

## Tests and failures

`cargo test -p xtask france_fdsn_metadata --no-fail-fast` passes 12/12 tests.
They cover:

- exact request and fixture hashes, headers, serial order, normalized rows,
  deterministic promotion, and raw-marker exclusion;
- the disabled-live ordering guard and four injected authenticated requests;
- DNS failure with zero retry, closed redacted evidence, and no continuation;
- redirect, authentication challenge, response cookie, encoding, media-type,
  parser, duplicate-identity, and shared-deadline terminal failures;
- bounded error normalization without a raw second response line;
- corrupt JSON, unknown fields, unsupported schemas, mismatched hashes,
  incomplete partials, output collisions, and one-time promotion; and
- simulated storage failure with nonreusable create-only reservations.

The aggregate suite also exercises the reused FDSN parser's property and
malformed-corpus tests, HTTP framing tests, and generated-CA authenticated TLS
tests. The full clean gate passes 232/232 nextest tests, zero skipped, and one
compile-fail doctest. Ordinary tests use no external service and no wall-clock
sleep.

## Sanitizer and coverage diagnostics

The first local sanitizer launch failed before executing any case because its
artifact-prefix directory did not exist. After creating isolated artifact and
copied-corpus paths, the corrected clean-commit campaign ran this normalized
command (the concrete disposable paths were under `target/` and were deleted):

```text
cargo +nightly-2026-08-11 fuzz run inventory_text <isolated-copied-corpus-under-target> -- -runs=100000 -max_len=32768 -timeout=5 -rss_limit_mb=1024 -artifact_prefix=<isolated-artifacts-under-target>
```

Pinned nightly 1.99.0, cargo-fuzz 0.13.2, libFuzzer, and Windows x86-64
AddressSanitizer completed 100,000 executions in two reported seconds with
seed 1464064748. Final coverage was 732, feature count 1,667, and peak reported
RSS 168 MiB. No crash, hang, timeout, or failure artifact occurred. The copied
19-file / 3,531-byte corpus grew by 400 disposable files and was deleted with
the artifact tree. The committed corpus remained exactly 19 files / 3,531
bytes and the worktree remained clean.

The sanitizer target covers the reused untrusted station-text parser. The new
orchestration, storage, deadline, and HTTPS-policy behavior is covered through
deterministic injected tests, not by pretending socket/file state is arbitrary
parser input.

LLVM coverage ran 232 tests. Workspace line coverage was 70.01%; the new module
covered 69.10% of 2,786 measured lines. Its region coverage was 71.77% and
function coverage 50.64%. The ignored 851,868-byte LCOV file had SHA-256
`21d667c16e9da6a0046a34d7874c93b668f81ebecb0fedd3a7985adc6323aded`.
Finite fuzzing and line coverage do not prove vulnerability absence, provider
compatibility, inventory quality, or scientific correctness.

## Quality and dependency gates

The exact clean implementation commit passes `cargo xtask ci`, including root
and fuzz formatting; workspace/fuzz all-target checks; warning-denied Clippy;
232/232 nextest tests; the doctest; warning-denied Rustdoc; root/fuzz advisory,
ban, license, and source policy; the deterministic 21,919-case fuzz smoke;
spelling; explicit GitHub Actions lint; and TOML formatting.

No dependency or lockfile changed. `cargo deny` retained only the already
configured non-failing duplicate and unmatched-allowance warnings. The first
non-escalated aggregate reached dependency policy and failed only because the
external Cargo advisory database lock was read-only; the permitted rerun and
the independent exact-clean implementation-commit run passed.

## Platform and evidence limitations

- Platform roots, DNS results, remote certificates, provider-side logging, and
  service behavior are outside this local evidence. Only the first address is
  ever attempted.
- Same-directory rename has useful local-filesystem atomicity, but network
  filesystems, power loss, directory-entry durability, and Windows open handles
  do not provide identical guarantees. Portable directory `fsync` is absent.
- Local Windows sanitizer execution needs the matching MSVC ASan runtime on
  `PATH`; hosted Linux sanitizer evidence remains unobserved.
- Hosted Linux, Windows, and macOS CI for this exact commit was not observed.
- The fixtures are synthetic. Their six rows are not provider inventory,
  completeness, access, rights, latency, broadcast membership, or continuity
  evidence.
- Provider retention/redistribution and raw-waveform rights remain unresolved;
  no capture is authorized.

## Next bounded action

After this evidence and the status closure are committed and pass an exact
clean aggregate, draft a separate expiring one-use registration. It must bind
ADR-0025, its source review, the implementation/evidence commits, all four
request hashes, the shared deadline, retention exclusions, and a new
create-only output path. Do not contact the provider until that registration is
committed and its integration gate passes.
