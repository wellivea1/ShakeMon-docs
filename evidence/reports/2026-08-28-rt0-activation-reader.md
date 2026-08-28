# RT0 activation-registration reader

## Identity and scope

- Date: 2026-08-28
- Evidence classes: 5 for registered synthetic/fault inputs and 6 for component
  tests, deterministic corpus execution, and exact-source review
- Public base: `e787defb7b7af702895d2090e2d7be33eb1c8978`
- Public source commit: `3eb7bbbb1fa49b164b3eb990717f55bb0d126ff4`
- Public PR: #127, merged at
  `fb63e366c34b43a92431f468700cd6230b184dde`
- Exact source and merge tree:
  `f366e117fd0fb0c13968500745cfd00696b1fecc`
- Internal evidence base: `0ef7c65f87e1199d83bc60d3ceb146f072e6b742`,
  tree `f801573970848d22e7a4337983a91a2b0167bd42`
- Governing records: ADR-0064, the raw-capture feasibility plan, the Package-E
  disposition, and the 2026-08-28 EPOS-France rights refresh

This unit implements the strict public
`eew.raw-capture.activation/1` byte reader and validator. It creates no
provider-specific activation instance, adds no activation file to configuration,
changes no application or transport ownership, and leaves every provider
execution path disabled. No SeedLink endpoint was contacted and no waveform
payload was requested, received, retained, decoded, or redistributed.

## Implemented contract

The reader admits at most 256 KiB and rejects empty, oversized, malformed,
unknown-field, unknown-schema, or noncanonical JSON. Successful validation
returns an unforgeable public wrapper containing the parsed record and the exact
canonical SHA-256. The wrapper has private fields; callers cannot construct it
from an unchecked record.

The registration binds and cross-checks:

- one registration ID, release stage, RT0 readiness level, freeze time,
  accountable owner, activation ADR, authority record, and six role-specific
  reviews, including distinct independent security and operations reviewers;
- exact rights evidence, official-source URL/retrieval/hash/size records without
  retained response bodies, license/DOI/attribution, open-only and restricted-
  data prohibitions, contact/preflight/waveform/retention decisions,
  redistribution, one-connection fair use, and a future recheck deadline;
- provider, endpoint, protocol/security, permanent network, byte-sorted station
  and selector sets, station-selector pairing, maximum sources/record bytes,
  metadata source, preflight evidence, and no failover substitution;
- source commit/tree, both lockfile hashes, build/config/binary provenance,
  command, toolchain, and parser/conformance evidence;
- host, filesystem/storage identities, runtime/CPU/RAM/available space,
  recovery/long-run evidence, UTC/monotonic sources, ordered clock thresholds,
  monitor/holdover limits, and fail-closed monitor/sleep-resume rules;
- successor capture/chunk/manifest/compression/checksum/reader identities,
  existing ledger/exposure/diagnostic identities, a shared tombstone identity,
  compatibility evidence, and refusal of format 1 or uncompressed RT0;
- finite duration, record, original/finalized/temporary/file/payload, queue,
  wait, shutdown, exposure, reconnect/retry, staging, warning, stop, reserve,
  and available-space bounds with checked storage arithmetic;
- bounded hot-local retention, expiry/deletion, access identity and sorted
  authorized readers, backup/encryption consistency, deletion evidence,
  tombstone identity, and prohibitions on automatic deletion, unsupported
  secure-erasure claims, and unregistered sync/upload;
- start/stop/incident owners tied to the accountable registration, operations,
  and security roles; identity-distinct report output; exact metrics and logging
  contract hashes; mandatory redaction; and all eight stop rules; and
- exactly one ordered pass decision plus evidence and decision hash for every
  G01 through G11 gate, while fixing experimental true and every provider,
  exposure, science, warning, latency, availability, qualification,
  distribution, and automation claim false.

The parser validates the shape and internal consistency of these assertions. It
does not prove the referenced evidence is true, establish provider rights,
approve an owner or reviewer, confirm a feed, qualify format 2, or authorize
execution. A later execution boundary must separately compare the validated
registration ID/hash and every supported format/config/build identity.

## Exact artifacts

- Reader source SHA-256:
  `8d38c525a8d9aaeafff92810a1fc5e2901893817363f2030eaf86b2b7d950535`
- Reviewed valid corpus seed SHA-256:
  `10e26ce0ee2e466beda562887629c6e3b1f187d654b6ee194feae82bb936051e`
- Public workflow SHA-256:
  `e14e561fbd8125b732145fb82d08d880142f0f6d37972fcd9b41c6ac294a548e`
- Root `Cargo.lock` SHA-256:
  `b4c349d8d857c572ed3fec215c7d8f7541c2174c8e5426897865283719f41a8f`
- Fuzz `Cargo.lock` SHA-256:
  `169e891ccc77aa101977dbd950aedbbf3726f94e50f9f22934159f675875b7bd`

Neither lockfile changed in the public diff. The public change contains 15 files,
2,190 insertions, and 3 deletions. The six-file activation corpus contains no
provider response or waveform bytes; the valid case is a project-authored
synthetic registration with placeholder evidence hashes.

## Exact local validation

One final complete `cargo xtask ci` command exited 0 on
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,641/1,641 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python cases passed, with the one registered
  caller-supplied-XSD boundary explicitly deselected;
- 22/22 EarthScope libmseed differential cases completed with 12 equivalent
  accepts, 3 common rejects, 6 project-stricter rejects, and 1 contained
  reference-crash/project-reject case;
- 35,794 deterministic fuzz-smoke executions ran over 158 reviewed corpus
  files and 73,891 bytes, corpus-set SHA-256
  `b13fd9cfe2d054874fd76999063b2d486113514f94570a3b685e2b80a1b82de2`;
- the activation target contributed 1,098 executions over 6 files and 12,299
  bytes, corpus SHA-256
  `34226bd224ae703df4b1016cf1fdedf5e8aeee15697d53896b8cfe95cd7af988`;
  and
- formatting, workspace/fuzz check and warnings-denied Clippy, doctests,
  warnings-denied rustdoc, both dependency policies, bundled-context
  verification, Ruff, mypy, spelling, workflow, and TOML gates passed.

The deterministic fuzz aggregate used no network access, raw provider data, or
external capture data. It is finite class-5/6 evidence and not a substitute for
the scheduled pinned AddressSanitizer campaign or independent execution.

## Hosted observation

GitHub Actions run `33186024171` targeted exact source commit
`3eb7bbbb1fa49b164b3eb990717f55bb0d126ff4` and created 14 jobs, including the
new 100,000-run `raw_capture_activation` AddressSanitizer target. Every job
completed with zero steps in one to three seconds. GitHub annotated the jobs
that they were not started because recent account payments failed or the
spending limit must be increased. No log exists because no step ran.

The hosted run supplies no Linux, macOS, second-Windows, sanitizer, coverage,
or independent test evidence. Its red status is an account-level refusal, not a
code-test result, under ADR-0045. The local gate does not replace that missing
evidence.

## Gate and claim impact

The public activation-reader dependency of G10 is implemented and locally
gated. Overall G10 remains `no_go`: no immutable provider-specific activation
instance or result instance exists, and execution does not consume the reader.
G04 gains a deterministic fuzz target and a scheduled sanitizer job, but remains
`no_go` because the hosted sanitizer executed zero steps and the required owned
campaign and independent security review are absent. G01-G03 and G05-G09 are
unchanged. G11 remains `no_go` because no accepted activation ADR or named and
independent approvals for an exact instance exist. Because every gate is hard,
the aggregate activation verdict remains `no_go`.

No completion-matrix row changes state: counts remain 21 implemented, 25
partial, and 50 not implemented. This unit establishes no provider permission,
complete exposure, format-2 qualification, recovery, latency, throughput,
availability, science, warning, public-candidate, or operational claim.

The next bounded action is to freeze the exact local rights, retention,
deletion/tombstone, access, backup/encryption, metrics, logging, incident, and
revocation contracts, then implement and qualify the bounded compressed format-2
writer/readers. The separately registered no-retention INFO preflight remains a
later non-payload action. No waveform request may occur until one immutable
activation instance genuinely passes every G01-G11 gate.
