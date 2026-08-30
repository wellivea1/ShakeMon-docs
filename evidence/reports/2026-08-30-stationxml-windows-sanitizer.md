# StationXML Windows sanitizer report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04; SC-RS-10
- Evidence classes: 5 for the bounded generated-input AddressSanitizer campaign
  and 6 for registration, cleanup, local-gate, and repository observations
- Public reviewed source commit:
  `d933360e72688e25313d4a37ff28bd6008eec6f8`
- Public PR: #141, merged at
  `4f7456656bccf956087930f41ed7df06f42b7679`
- Exact source and merge tree:
  `c685e86ca979f21329074a011464105c62f4a037`
- Machine report: `2026-08-30-stationxml-windows-sanitizer.json`
- Machine-report SHA-256:
  `fd7f92d2aacc58a08c89877715742b3e927424d6ccac6ba18000bd0a1799a0ea`

This report covers one owned local x64 Windows AddressSanitizer campaign for
the StationXML production admission target using
`StationXmlLimits::default()`. It does not change parser or limit semantics,
enable metadata retrieval, prove defect absence, replace XSD reference evidence,
cover the separately configurable 64-MiB compiled hard maximum, replace remote
or longer campaigns or independent review, or close G04 or SEC-001.

## Production boundary and registration

The existing target calls `eew_ingest::admit_stationxml` with the same default
limits used by current application paths. Production preflight rejects a
document over 16 MiB before UTF-8/XML parsing and reviewed dependency decoding;
within that limit it retains the existing independent element, depth, count,
attribute, text, timestamp, namespace, schema-version, decoded-count,
scientific-object, epoch, and provenance checks. The cargo-fuzz target and
deterministic smoke wrapper share this exact harness. No alternate parser,
limit, XSD engine, or fallback was introduced.

Public PR #141:

- raises the hosted StationXML sanitizer `max_len` from the prior 524,292-byte
  development bound to 16,777,217 bytes;
- adds StationXML to the clean-tree Windows sanitizer runner and its default
  target set at that same bound;
- adds one 30-byte reviewed `stationxml-repeat:20:16777217` seed;
- makes the directive decode only the exact default maximum-plus-one count,
  with fallible allocation and no large allocation for malformed, below-bound,
  above-bound, or extra-field directives; and
- documents both the covered 16-MiB default production ceiling and the excluded
  64-MiB configurable library hard maximum.

Direct libFuzzer inputs can also reach the registered 16-MiB-plus-one bound.
The compact seed guarantees exact overbound refusal coverage without committing
a 16-MiB corpus object. Three focused tests bind the current default limit,
exact decoded length, typed production `DocumentTooLarge` result, arbitrary
input preconditions, and exact-only directive contract.

The seven-file reviewed corpus is 1,942 encoded bytes and contributes 1,753
deterministic cases. Its SHA-256 is
`0e036f2fe00e9678b32f96d737fb8fc3e59e4687d51cc451e119e0f72988c978`.
No provider byte, XSD byte, application configuration, metadata content,
network path, or production limit changed.

## Toolchain and exact local campaign

The exact committed source used pinned nightly `nightly-2026-08-11`,
cargo-fuzz 0.13.2, x86_64-pc-windows-msvc, and the MSVC ASan runtime with
SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`:

```text
pwsh -NoProfile -File .\tools\run-windows-rt0-sanitizers.ps1 -Target stationxml
```

| Target | Seeds | Encoded bytes | `max_len` | Executed | New units | Avg/s | Slowest | Peak RSS | Result |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---|
| `stationxml` | 7 | 1,942 | 16,777,217 | 100,000 | 2,039 | 11,111 | 0 s | 408 MiB | pass |

The wrapper exited 0 with zero crash, timeout, sanitizer finding, or failure
artifact file. It removed the copied campaign corpus and empty campaign parent,
left tracked corpus files unchanged, and restored a clean worktree. Cargo-
fuzz's normal empty `fuzz/artifacts/stationxml` directory remained with zero
files. The local executable SHA-256 was
`4932ea2359802a67ae077f858ff563acf20bbb9f8ca69d36d4d1b3ec6d3a9a59`;
it is a local build identity, not a release identity.

LibFuzzer's seed was not explicitly fixed, so new-unit, throughput, and memory
values are observations rather than deterministic regression thresholds. The
target has no provider or application network path. Build-tool cache or
registry traffic was not instrumented, so no broader network claim is made.

## Focused and aggregate validation

Focused checks passed:

- `git diff --check` and root/fuzz rustfmt;
- PowerShell syntax parsing and actionlint;
- the offline StationXML fuzz-package check;
- all three new harness tests, including a real 16,777,217-byte decoded input
  reaching the typed production overbound refusal;
- all 41,387 deterministic fuzz-smoke cases;
- the pinned-nightly StationXML sanitizer build; and
- warning-denied Clippy for the `xtask` and StationXML fuzz boundaries.

One authoritative `cargo xtask ci` execution exited 0 on the exact reviewed
source and tree:

- 1,734/1,734 Rust Nextest cases passed with zero skipped;
- 251/251 selected locked offline Python cases passed with one external-XSD
  marker deselected;
- 22/22 EarthScope libmseed differential cases completed: 12 equivalent
  accepts, three both-rejects, six project-stricter results, and one reference
  crash/project reject;
- 41,387 deterministic non-sanitized cases ran over 189 files and 74,572 bytes,
  corpus-set SHA-256
  `a14c863cae4c884b389b708bf9ed1e955916acdae9f714d0e00922e9db1ababc`;
  and
- format, workspace/fuzz checks, all-feature and fuzz Clippy, doctests,
  rustdoc, root/fuzz dependency policies, bundled Natural Earth, Ruff, strict
  mypy, typos, actionlint, Taplo, and repository lints passed.

The software-completion command remains intentionally nonzero: 21 implemented,
25 partial, 50 not implemented, zero externally blocked, one superseded, and
zero stale rows.

## Relationship to XSD evidence and the 64-MiB hard maximum

ADR-0056 and the existing caller-supplied-XSD oracle remain separate. This
campaign executes only the production Rust semantic admission boundary. It
does not redistribute the official XSD, run libxml2, establish XSD validity for
generated inputs, or replace the existing registered cross-language fixtures.

`StationXmlLimitConfig` permits a separately selected compiled hard maximum of
64 MiB, but all current production application call sites use
`StationXmlLimits::default()` and its 16-MiB document ceiling. This campaign
therefore passes only the current default production boundary. It supplies no
verdict for custom 16-MiB-through-64-MiB configurations; their disposition
remains open rather than being silently inherited from this result.

## Hosted observation

GitHub Actions run `33305772387` targeted exact reviewed head `d933360` and
created 21 jobs, including the newly registered StationXML target. Every job
had runner ID 0, an empty `steps` array, and a two-to-three-second lifetime.
StationXML job `99241963394` states that it was not started because recent
account payments failed or the spending limit needed to be increased.

This supplies no hosted Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. It is an account-level runner refusal, not a
code-test result; the local evidence does not replace those absent dimensions.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| current default-production StationXML owned sanitizer | `pass` | 100,000 local units, one host/toolchain |
| configurable StationXML 64-MiB hard maximum | not run | explicitly outside this target policy |
| SC-RS-10 parser fuzzing | `partial` | context targets, broader campaigns, and review remain |
| G04 untrusted-input security | `no_go` | SEC-001 requirements remain incomplete |
| global SEC-001 | open | broader bounds, targets, triage, review, and transport remain |
| aggregate G01-G11 activation | `no_go` | no authority, provider, host, or run evidence changed |

Context-manifest, context-source-inventory, and context-package still lack
owned Windows campaigns. Observed remote and longer campaigns, a named parser
triage owner, production transport-authentication disposition, future parser
coverage, and independent security review remain absent.

No endpoint, target DNS lookup, socket, metadata or waveform request, provider
payload, credential, ACL/sync/backup/clock change, system-PATH change, or
execution-policy change occurred. No metadata correctness/completeness,
complete-exposure, durability/recovery, latency, throughput, availability,
scientific, warning, public-candidate, or operational claim follows.

## Next bounded action

Register and run exact-current owned Windows AddressSanitizer campaigns for
`context_manifest`, `context_source_inventory`, and `context_package` in their
dependency order, preserving their reviewed corpora and production decoders.
Keep the StationXML configurable-hard-maximum disposition explicit rather than
expanding this bounded default-production pass after viewing its result.
