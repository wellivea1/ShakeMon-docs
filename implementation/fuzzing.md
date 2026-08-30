# Parser fuzzing and SEC-001

Tracking item: **SEC-001 - continuous fuzzing before untrusted transport or
capture input**.

## Implemented parser boundaries

### Provider-audit parser

`xtask/src/provider_audit/parser.rs` is the single pure byte-parser source used
by the opt-in audit client, its unit tests, the deterministic smoke runner, and
the cargo-fuzz target. It covers:

- exact 17-byte SeedLink v4 headers;
- payload and station-identifier length bounds before allocation;
- station UTF-8 and declared-length checks;
- bounded INFO JSON plus success/error subformat consistency;
- bounded CRLF response lines and UTF-8 conversion; and
- strict SeedLink 3 INFO outer frames, opaque 512-byte records, sequence
  termination, and 512-frame/266,240-wire-byte bounds;
- exact RingServer `v2020.075` miniSEED 2 INFO records and bounded fragment
  concatenation; and
- the exact producer-specific `STREAMS` XML event/schema boundary, including
  identity ordering, typed UTC whole seconds, and bounded station/stream
  retention.

The audit parser does not decode waveform samples. Its corpus under
`fuzz/corpus/provider_audit/` is synthetic, committed as exact bytes, and
contains valid and malformed header, line, identity, and INFO cases. Failure
artifacts are ignored from ordinary source until reviewed, minimized, and added
as named deterministic regressions.

The cross-platform stable command is:

```text
cargo xtask fuzz smoke
```

It validates regular corpus entries, hashes names and bytes deterministically,
and exercises each seed plus boundary truncations, bit flips, and suffixes. It
runs in `cargo xtask ci` and makes no network connection. This finite mutation
set is a regression/smoke gate, not coverage-guided sanitizer evidence.

The pinned sanitizer command is:

```text
cargo +nightly-2026-08-11 fuzz run provider_audit -- -runs=100000 -max_len=524292 -timeout=5 -rss_limit_mb=1024
```

GitHub Actions runs that command on Linux with cargo-fuzz 0.13.2 and uploads
artifacts on failure. Local Windows execution additionally requires the matching
MSVC AddressSanitizer runtime directory on `PATH`; a missing runtime fails before
the target executes and is not a parser result.

The exact local evidence is preserved in
[`2026-08-12-provider-audit-parser-fuzz.md`](../evidence/reports/2026-08-12-provider-audit-parser-fuzz.md)
and its adjacent machine-readable report. At implementation commit
`bf57c259f5317326a9833505686cf833ed094ee6`, the stable smoke gate passed 3,026
deterministic cases from 14 reviewed synthetic seeds. The pinned Windows
AddressSanitizer campaign completed 100,000 executions with no crash, hang, or
failure artifact. This closes only the audit-parser sub-scope.

ADR-0020's legacy INFO extension is recorded separately in
[`2026-08-13-seedlink3-info-framing-implementation.md`](../evidence/reports/2026-08-13-seedlink3-info-framing-implementation.md)
and its adjacent machine report. Exact implementation commit
`0c08b1c1884a524df2721bcaf3238195452ec6a2` expands the reviewed provider-audit
corpus to 23 files / 6,120 encoded bytes and 5,393 deterministic cases, with
SHA-256
`2c7aabd0cda32f4fa2a17a25d7a747f5cccfa4ccbc083c33e0ab17548c956502`.
The pinned Windows AddressSanitizer campaign completed 100,000 executions in
seven reported seconds with final coverage 1,426, 2,930 features, 378 MiB peak
reported RSS, and no crash, hang, timeout, or failure artifact. This closes
only the strict legacy outer-framing extension.

ADR-0021's exact producer inner-record extraction is recorded in
[`2026-08-13-ringserver-miniseed2-info-implementation.md`](../evidence/reports/2026-08-13-ringserver-miniseed2-info-implementation.md)
and its adjacent machine report. Exact implementation commit
`23fdbc63dc607ee4e048fefccf09ff7eaa75c4cd` expands the provider corpus to 30
files / 14,475 bytes / 7,290 cases. Its pinned Windows AddressSanitizer campaign
completed 100,000 executions with final coverage 1,526, 3,002 features, 369 MiB
reported peak RSS, and no failure artifact.

ADR-0022's strict producer-specific XML boundary is recorded in
[`2026-08-13-ringserver-streams-xml-implementation.md`](../evidence/reports/2026-08-13-ringserver-streams-xml-implementation.md)
and its adjacent machine report. Exact implementation commit
`6974633c81f896ae1e14255981cd01837ead382f` expands the provider corpus to 44
files / 19,856 bytes / 10,764 cases. Its pinned Windows AddressSanitizer
campaign completed 100,000 executions with final coverage 2,594, 5,424
features, 435 MiB reported peak RSS, and no crash, hang, timeout, or failure
artifact. The XML component remains offline and producer-specific; hosted Linux
observation, long-running campaigns, live provider compatibility, and every
future parser remain open.

### FDSN channel-text inventory parser

`xtask/src/provider_audit/inventory_compare/parser.rs` is the shared byte parser
used by the exact inventory-comparison executor, unit/property tests, stable
smoke runner, and `inventory_text` cargo-fuzz target. It accepts only the exact
17-column FDSN channel-text header and applies the registered response, line,
row, source-identity, network/channel, numeric, UTC-epoch, overlap, and duplicate
bounds before returning canonically ordered rows. It retains source strings and
unknown unit text exactly and never parses waveform samples. The same boundary
implements version 3's bounded first-line FDSN error normalization: unsafe,
mismatched, non-ASCII, or over-input-bound text retains no provider reason,
including when an unsafe byte occurs after the 160-byte output limit. Rejected
identity values are not copied into diagnostics.

The reviewed corpus under `fuzz/corpus/inventory_text/` contains 15
project-authored metadata-only seeds: valid NZ/CX shapes plus duplicate,
header/column, blank-line, numeric, timestamp, selector, valid bounded error,
later-line, truncation, status-mismatch, and unsafe-error cases. The stable
smoke gate executes 3,657 deterministic cases from 2,376 encoded bytes, with
corpus SHA-256
`ed4853044f0467cc76739552b79a56463efc855cd4583c24a73199f5f0e8cb1c`.
It performs no DNS or network work and contains no provider-derived bytes.

The pinned sanitizer command is:

```text
cargo +nightly-2026-08-11 fuzz run inventory_text -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024
```

The original parser campaign at implementation commit
`2ff77002e4e1d49c8200303cec437cd889e8a399` remains recorded in
[`2026-08-12-two-region-inventory-executor-fixture.md`](../evidence/reports/2026-08-12-two-region-inventory-executor-fixture.md).
The version-3 error-boundary campaign also completed 100,000 Windows x86-64
AddressSanitizer executions in three seconds with final coverage 700, feature
count 1,625, peak reported RSS 157 MiB, and no crash, hang, timeout, or failure
artifact. Its first launch lacked the matching runtime DLL and exited before
parser execution; the passing invocation prepended the installed Visual Studio
18 x64 runtime directory to `PATH` and used a disposable corpus copy. LibFuzzer
reported 377 final inputs/44 KiB while 385 files/45,986 bytes were present in
that directory. The verified disposable corpus and empty artifact directory
were removed; the 15 committed seeds were unchanged.

### Narrow HTTP/1.1 response parser

`xtask/src/provider_audit/http1.rs` is the shared bounded
response parser used by the version-2 HTTPS metadata audit, unit tests, stable
smoke runner, and `http_response` cargo-fuzz target. It accepts HTTP/1.1 only,
caps header bytes and fields before parsing, requires unambiguous body framing,
and supports exact Content-Length, bounded chunked transfer, or connection-close
framing. Duplicate length/encoding fields, length plus transfer encoding,
unsupported transfer codings, chunk trailers, malformed/truncated framing,
over-limit bodies, and stalled reads fail with explicit categories. HTTP policy
such as status, redirect, authentication, cookie, encoding, and media-type
acceptance remains a separate fail-closed validator.

The ten reviewed project-authored seeds under `fuzz/corpus/http_response/` cover
valid length/chunked/close responses plus empty, ambiguous, duplicate,
truncated, oversized, malformed-chunk, and forbidden-header shapes. The stable
gate executes 2,462 deterministic cases from 651 encoded bytes, with corpus
SHA-256
`0f921b019d2676072527846b385292fb09cd1a81c6ba516bdf941992c2840534`.
It opens no resolver or socket and contains no provider-derived bytes.

The pinned sanitizer command is:

```text
cargo +nightly-2026-08-11 fuzz run http_response -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024
```

The pinned Windows x86-64 AddressSanitizer campaign completed 100,000 executions
in one second with final coverage 619, feature count 1,366, peak reported RSS
201 MiB, and no crash, hang, timeout, or failure artifact. It used a disposable
copy of the ten seeds; libFuzzer reported a final 311-input/23-KiB internal
corpus while 313 files were present in the temporary directory. That diagnostic
difference is preserved. The 303 generated files and empty artifact directory
were removed with the verified temporary root, and the committed corpus stayed
at ten files. The target is also configured in the pinned Linux CI matrix, whose
remote result remains unobserved.

### Format-1 capture readers

The format-1 envelope target calls the exported production `decode_envelope`
entry point directly. The manifest target separates one arbitrary input into a
manifest file name, manifest bytes, and chunk bytes, then calls the exported
storage-independent `verify_manifest_bytes` production entry point. The
storage-backed `verify_manifest_file` reader resolves missing objects and
delegates to the same parse and integrity checks.

The two reviewed corpora under `fuzz/corpus/capture_envelope/` and
`fuzz/corpus/capture_manifest/` contain only project-authored synthetic bytes.
They cover valid format-1 success paths, malformed and oversized lengths,
unsupported versions, invalid magic/JSON/file names, unknown fields, and exact
integrity verification. The valid seeds preserve the committed 191-byte
synthetic fixture through the production readers. Compact seed directives are
bounded to 256 KiB; the maximum-plus-one manifest case decodes to exactly 65,537
manifest bytes without committing a large seed file.

The stable smoke report is versioned as `eew.fuzz-smoke/4`. It checks exact
membership, regular-file/no-symlink rules, per-target hashes, and deterministic
mutations for all five targets. Previously reported dated campaign rows remain
unchanged; the current aggregate includes the two strict RingServer INFO
extensions and the exact XML boundary:

| Target | Reviewed files | Encoded bytes | Cases | Corpus SHA-256 |
|---|---:|---:|---:|---|
| `provider_audit` | 44 | 19,856 | 10,764 | `a2744aedff3a16c6bcd80dabf67c470990aea78b06ebf3108fe5b277b376e9ab` |
| `inventory_text` | 19 | 3,531 | 4,741 | `9a056ea1571a1f1e0bca71eb639182d6dd35cbd0fadf7b67dc8a1b2ed3f684eb` |
| `http_response` | 10 | 651 | 2,462 | `0f921b019d2676072527846b385292fb09cd1a81c6ba516bdf941992c2840534` |
| `capture_envelope` | 8 | 1,815 | 2,008 | `61da5fb944cd20f559941b099ad21474a7eea4ef0b6399b976abcdd70440d972` |
| `capture_manifest` | 8 | 5,771 | 1,944 | `d344d0ce6960040a0e1d29741258f12a93d6833356d3ccc690c8bc705fe5d115` |

The aggregate is 89 files, 31,624 encoded bytes, 21,919 cases, and corpus-set
SHA-256 `0dea72da3c18e3a3f5fbf794a5a61d3484cd0aeb544547fdd4ad69334e75a435`.

The pinned capture-reader sanitizer commands are:

```text
cargo +nightly-2026-08-11 fuzz run capture_envelope -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024
cargo +nightly-2026-08-11 fuzz run capture_manifest -- -runs=100000 -max_len=262144 -timeout=5 -rss_limit_mb=1024
```

Both exact committed campaigns passed locally under Windows AddressSanitizer:
100,000 executions per target, with no crash, hang, or failure artifact. Exact
results and limits are preserved in
[`2026-08-12-capture-reader-fuzz.md`](../evidence/reports/2026-08-12-capture-reader-fuzz.md)
and its adjacent machine-readable report.

GitHub Actions runs a five-target Linux matrix with the pinned commands and
uploads target-specific failure artifacts. The remote matrix has not been
observed, so this repository does not claim that Linux sanitizer gate passed.

### GIS context admission and package decoder

Later GIS-1 milestones extend the deterministic smoke boundary without silently
claiming sanitizer coverage. `context_manifest`, `context_source_inventory`,
and `context_package` call the production admission/verification/decoder APIs.
The package target rehashes arbitrary bytes into a bounded synthetic manifest
so the decoder can see untrusted input only through the same exact-byte gate as
production. Compact reviewed directives expand to the exact bundled package or
registered count, index, coordinate, ring, tuple, field, and schema corruptions;
the corpus does not duplicate upstream GeoJSON.

At that GIS-1 checkpoint, fuzz smoke schema 8 reported:

| Target | Reviewed files | Encoded bytes | Cases | Corpus SHA-256 |
|---|---:|---:|---:|---|
| `context_manifest` | 9 | 12,011 | 2,087 | `8f68127f72d68f8e1cc88720602d13065e378033594246e87df6f8508a639f6c` |
| `context_source_inventory` | 11 | 2,276 | 1,517 | `2a6de54bf5e5eab72f3a52a487e70af0adda4e0f0e6f25eb7f22b2646d8d7ea7` |
| `context_package` | 10 | 117 | 1,086 | `c06afc7b7d98c046e76e8a923dd12e76ede4d0b8b331b03237572564e40b5eda` |

Across the nine targets then present, the exact aggregate was 125 files,
47,940 encoded bytes, 28,107 cases, and corpus-set SHA-256
`f10e057cbb4168c03799cf2ec42f87c776fda250949a7c82dff5597d5754b4a8`.
That report marked `external_context_data: true` because the package target
used the bundled Natural Earth-derived artifact. It also marked
`sanitizer_instrumented: false`; none of the three context targets had a
registered sanitizer campaign at that checkpoint. Hosted run `32605352758`
executed zero steps because of the GitHub billing/spending-limit failure and
added no remote evidence.

## Current review-scope registry

Exact public PR #145 adds
`config/parser-security-review-scope-v1.json` and `cargo xtask
parser-security-review-scope`. The invariant binds the current 16 targets to
their fuzz entry points, parser/repository source paths, exact corpus identities,
campaign limits, production-limit sources, and the PR #144 larger-limit
registry. It enforces identical target and limit sets across `fuzz/Cargo.toml`,
the hosted matrix, and the clean-tree Windows runner. The runner now includes
the three older provider-side targets; that registration is not a new campaign.

Current smoke schema 15 reports 193 files, 74,706 bytes, and 42,463 cases with
corpus-set SHA-256
`41705308484d113586a6c6470bd258579a32e5447c8d109a47a2097e65d97854`.
Every target has one bounded 100,000-unit owned Windows AddressSanitizer
campaign identity, either exact-current or preserved by an exact source-hash
audit. The canonical campaign and commissioning inventory is
`../evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.{md,json}`.

The scope distinguishes coverage rather than flattening it. In particular,
`inventory_text` has selected repository-caller response ceilings above the
262,144-byte campaign input bound, while `http_response` fuzzes fixed test
`ResponseLimits` rather than every selected caller ceiling. Those campaigns
retain bounded verdicts only. StationXML/source/package larger compiled maxima
remain dormant and `not_run_no_inherited_verdict`.

## Remaining SEC-001 scope

Global SEC-001 remains open. Before externally supplied capture or a production
adapter is accepted, it still requires:

1. registered resolution of the `inventory_text` and `http_response` selected-
   caller ceiling relationships, without inheriting a broader sanitizer
   verdict;
2. observed pinned Linux sanitizer campaigns and supported-platform parser
   checks;
3. reviewed crash/hang minimization and regression-corpus provenance for any
   future finding;
4. a named triage owner and longer scheduled campaign budget before R1;
5. a named independent reviewer, independence attestation, accepted exact
   scope, review execution, and finding disposition;
6. a provider-specific transport-authentication threat disposition before a
   production live adapter (ADR-0008 covers only the two-request metadata
   audit);
7. an ADR if evidence changes a format, parser dependency, or unsafe-code policy;
8. an equivalent shared production-entry-point boundary for each future
   untrusted parser.

The local reader evidence and mechanical review inventory do not authorize
external capture bytes. The promotion trigger remains the first proposal to
consume capture not produced by the trusted local writer, and every raw-capture
feasibility gate remains independent.
