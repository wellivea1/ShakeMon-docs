# Network-free StationXML 1.2 XSD conformance

## Identity

- Date: 2026-08-26
- Gate IDs: SC-AD-02 and SC-RA-08 engineering slices
- Evidence classes: 5, registered project-authored synthetic/fault injection;
  and 6, component tests and analytical reasoning
- Public implementation commit:
  `b5acef794b0645a9eb2e9650c31230d735aa4360`
- Public PR and merged main: PR #112 at
  `c06f1c84d4cec2dda29329e2ca57681342220ef6`, exact tree
  `584ab9c76ddb1000c7631312347ebcdd56656785`
- Governing decision: ADR-0056

## Reference and rights boundary

The caller supplied the exact official FDSN StationXML 1.2 schema offline. Its
identity is tag `v1.2`, commit
`0f948e2a665e183ad2171e0c0efa8daa84e0b0dd`, Git blob
`38778f825dd2b390176e047af9420265885c4d5d`, 86,162 bytes, and SHA-256
`5d5ce5e6fd26510f87a15bce194894bfaacd3e38a8d04ee26123e8a07da56096`.

No license or affirmative redistribution grant was observed for that release.
The public tree therefore contains zero XSD files and retains only exact
provenance, project-authored fixtures, and value-free results. The schema path
is caller-supplied and is not retained in evidence. The reference has no URL,
DNS, HTTP, proxy, catalog, import, or include execution path.

lxml 6.1.2 is locked only in the offline Python extra and reported
libxml2 2.11.9 on the measured Windows wheel. Their observed licenses are
BSD-3-Clause and MIT respectively. Neither is a Rust production dependency or
runtime fallback.

## Registered artifacts and results

The project-authored manifest is
`tests/fixtures/stationxml-xsd-reference/v1/manifest.json`, 7,885 bytes,
SHA-256
`ede551ac0f4df4f5f59cc6a8aef3a4c4d781ae6470ecf52da6d63a167d389282`.
The committed value-free oracle is `reference.json`, 7,500 bytes, SHA-256
`80319cfdbbc6789448378789aeb3b1c191f23d21e54a0d446ce1db5538bf907a`.

All 13 registered cases reproduce their frozen XSD verdict:

| XSD verdict | Production semantic verdict | Cases |
|---|---|---:|
| valid | admitted | 2 |
| valid | rejected by stricter project policy | 2 |
| invalid | rejected | 9 |
| invalid | admitted | 0 |

The two valid/project-rejected cases preserve intentional policy: production
admits only reviewed schema declarations 1.1 and 1.2, and requires explicit-
offset RFC 3339 timestamps. The fixture set is bounded and project-authored; it
is not an exhaustive proof over the complete 86,162-byte XSD.

## Counterexamples and correction

The first Rust cross-check found two genuine grammar/semantic divergences:
production admitted a document whose `Created` element preceded required
`Source`, and a document with an undeclared FDSN-namespace child at the root.
Those failures were retained during development and corrected rather than
reclassified.

The project preflight now enforces required root-child cardinality and the
StationXML root sequence before the reviewed decoder. Its exact parser identity
advances from `stationxml-rs/0.2.4+eew-preflight/1` to
`stationxml-rs/0.2.4+eew-preflight/2`. The final cross-language test requires
every XSD-invalid fixture to remain semantically rejected and verifies the
exact failure category for each registered case.

## Security, bounds, and failure behavior

The exact schema size and hash are checked before fixture access. The lxml
parser disables network access, DTD loading, entity resolution, recovery, and
huge-tree mode. An unresolved external entity cannot load a local sentinel and
produces a controlled no-verdict failure. Manifest and reference bytes, case
count, per-case size, aggregate case bytes, diagnostic count, paths, hashes,
duplicate JSON keys, and the two-level file inventory are bounded and checked.
Symbolic links, nested case entries, missing/extra files, and content mutation
fail closed.

CLI output uses a fully written and fsynced temporary file followed by create-
new hard-link promotion. Existing output is never replaced, a simulated
promotion failure leaves no destination or temporary file, and the final bytes
are read back. Fixture line endings are pinned to LF so the registered hashes
survive Windows checkout policy.

## Local gate

The exact merged tree completed the full local gate on
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- `cargo xtask ci`: pass;
- 1,460/1,460 Rust tests, zero skipped;
- 252/252 locked Python tests, zero skipped, including 11 StationXML-reference
  tests with the exact local schema available;
- 22 EarthScope libmseed differential cases;
- 28,107 deterministic offline fuzz-smoke cases; and
- strict format, check, Clippy, Python lint/type, doctest, rustdoc, dependency,
  bundled-context, spelling, workflow, and TOML gates.

GitHub Actions run `32947248324` created 12 jobs. Every job has zero steps and
runner ID 0; the check annotation is the account billing/spending-limit
refusal. No hosted repository code executed, so the run adds no hosted or
cross-platform evidence.

## Verdict and limitations

The bounded SC-AD-02/SC-RA-08 engineering gate passes at evidence classes 5
and 6. Both completion rows remain `partial`. This result does not establish
provider metadata correctness, inventory completeness, response calibration,
provider authorization, live retrieval, latency, scientific performance,
warning capability, operational qualification, or official-alert equivalence.
No provider was contacted and no provider payload was used.

The next bounded action is to audit and register one authoritative backend
publication timestamp for current station products. It must retain
cross-process delivery and device presentation as unavailable until measured
with disciplined clocks and uncertainty, and it cannot make a latency-
performance claim.
