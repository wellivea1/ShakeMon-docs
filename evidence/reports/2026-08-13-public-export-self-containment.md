# Public source export self-containment evidence

- Date: 2026-08-13
- Iteration: 0
- Evidence class: deterministic build, test, and release-boundary rehearsal
- Decisions: [ADR-0010](../../decisions/0010-gpl-3-only-project-license.md),
  [ADR-0011](../../decisions/0011-consumed-audit-lineage-and-live-preflight.md),
  and [ADR-0012](../../decisions/0012-public-tests-independent-of-internal-records.md)
- Verdict: pass on Windows for the exact reviewed source archive; hosted
  cross-platform CI and qualified public-release approval remain pending

## Bounded result

The exact archive of commit
`e21b2091a9026fb707cb82173a791fbc82942345` is self-contained under the
ADR-0003 publication boundary. Its isolated extraction passes the authoritative
`cargo xtask ci` gate without a Git directory or the excluded internal project
record. This closes the local software defect discovered by rehearsing the GPL
checkpoint export; it does not authorize publication or upgrade any scientific,
provider, operational, or public-candidate claim.

The final archive is 236,861 bytes with SHA-256
`aaaa2289fd8ebcc7f81b9fece3a8b19c8dec9bbe1b17e5453973fee0ce49c524`.
It contains 131 files, only `README.md` as Markdown, and zero `internal/`,
`docs/`, or `AGENTS.md` entries. Its extracted legal files match the repository
checkpoint:

- `LICENSE`: SHA-256
  `3972dc9744f6499f0f9b2dbf76696f2ae7ad8af9b23dde66d6af86c9dfb36986`;
- `NOTICE`: SHA-256
  `81647e30d170cdded780c8f59a43b2383475c2cb0c38c5c0c5b122bf1f4a4c54`.

No provider endpoint, waveform service, station-metadata service, credential,
or protected corpus was used. The deterministic fuzz-smoke result itself
records `network_access: false`, `raw_provider_data: false`, and
`external_capture_data: false`. Dependency/advisory tooling used its normal
Cargo policy data and is not provider evidence.

## Defect and correction lineage

Three immutable commit archives were evaluated rather than rewriting earlier
observations:

1. Commit `0afe94fff25385b7b595f0e0692ea5fa9ad421ac` produced a
   236,531-byte, 131-file archive with SHA-256
   `0a69aa45084ca4a573cd52528bf7592c0e9be3fc8d8977fde4da23fe2386b067`.
   Its publication boundary was correct, but the isolated suite ran 131 tests
   with 11 failures and zero skips because ten version-3 tests and one
   version-2 test read excluded internal registrations/source review. An
   earlier extraction below the source checkout's `target/` failed before tests
   because Cargo discovered the parent workspace; that location artifact is
   not classified as archive evidence.
2. ADR-0012 and commit `f5c3ca1dab63d9be05109a186f7dc49353180654`
   replaced test-time private-file reads with compiled constants and typed
   in-memory, project-authored contracts while leaving production private-path
   validation unchanged. Its 236,845-byte archive has SHA-256
   `58772b8311dfb1186e5ea5602e290ab0354f93281a46dba96ed86c89df81ae5f`.
   All 131 tests and gates through deterministic fuzz smoke passed, then
   no-argument `actionlint` failed because a raw archive has no `.git`
   directory.
3. Commit `e21b2091a9026fb707cb82173a791fbc82942345` made workflow lint
   input explicit as `.github/workflows/ci.yml` in local automation, hosted CI,
   and development guidance. The isolated exact archive then passed the full
   aggregate.

These corrections do not copy private planning, provider review, registrations,
or results into the public source tree. Production live-command preconditions
remain fail-closed and both prior live authorizations remain consumed.

## Commands and gate outcomes

Commands actually used for the final checkpoint included:

```text
git archive --format=zip --output=target/public-export-e21b209.zip e21b2091a9026fb707cb82173a791fbc82942345
Get-FileHash -Algorithm SHA256 target/public-export-e21b209.zip
cargo xtask ci
```

The aggregate was run from the isolated extraction at
`C:\Users\welli\AppData\Local\Temp\eew-public-export-e21b209`, not from the
private working repository. The first sandboxed rerun reached `cargo deny` but
could not take the read-only user advisory-database lock. That is recorded as a
managed-environment failure, not a source failure. The exact authorized rerun
exited zero.

| Gate | Outcome |
|---|---|
| Root and fuzz formatting | pass |
| Workspace and fuzz all-target checks | pass |
| Warning-denied workspace and fuzz Clippy | pass |
| Nextest CI profile | pass; 131/131, zero skipped |
| Doctests | pass; one compile-fail doctest plus empty crate doctest suites |
| Warning-denied Rustdoc | pass |
| Root and fuzz dependency/advisory/license/source policy | pass; configured duplicate-version and unmatched-license warnings remain visible |
| Deterministic fuzz smoke | pass; five targets, 55 files, 13,097 cases |
| Spelling | pass |
| Explicit GitHub Actions workflow lint | pass without `.git` |
| TOML formatting | pass |
| Hosted Linux/macOS/Windows CI | not run/observed |

## Limitations and residual risks

This is a Windows x86-64 local archive rehearsal, not a reproducible-build
attestation or a signed release. It proves that the selected public source files
can execute their configured local gate without the private record tree; it
does not prove public-history review, maintainer/employer authority, complete
third-party notices or SBOM, Corresponding Source packaging, remote
cross-platform behavior, security approval, or qualified release approval.

No dependency was added or upgraded for this correction. The next bounded
action remains the offline FDSN station-text compatibility review. It must not
contact a provider and must record an ADR before any parser semantic change or
successor live registration.
