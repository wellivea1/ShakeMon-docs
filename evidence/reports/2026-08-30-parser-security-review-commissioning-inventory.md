# Parser-security review commissioning inventory — 2026-08-30

## Verdict

The mechanically validated review inventory passes at evidence classes 5 and
6. Exact public PR #145 binds all 16 registered parser targets to their fuzz
entry points, review source paths, campaign limits, production-limit sources,
reviewed corpus identities, and pinned hosted/Windows execution policy. The
fuzz manifest, hosted matrix, and clean-tree Windows runner now contain the same
16 targets and limits.

Commissioning is **not ready**. No triage owner or independent reviewer has
been named, no reviewer has attested independence or accepted this scope, no
review has run, and no findings or verdict exist. This report is the inventory
needed to commission that work; it is not the work itself.

Global SEC-001 remains open, SC-RS-10 remains `partial`, G04 and aggregate
activation remain `no_go`, and software-completion counts remain 21
implemented, 25 partial, and 50 not implemented.

## Exact public source

| Item | Identity |
|---|---|
| Repository | `wellivea1/seismic-code` |
| Base | `a1036ffbfb8495cfea3f90d4828fff941e5237a9` |
| Reviewed source | `222ff08fc50b9b0e2db9670e032b2bdcbd6e72a6` |
| PR | #145 |
| Merge | `0d5c360a988decade6fe3f155c53e7d4c4ce43ab` |
| Exact tree | `065e604f4d83b9ab6a7323879b2c8c7edabfe81b` |

The canonical public scope is
`config/parser-security-review-scope-v1.json`: 18,771 bytes, SHA-256
`d64b1fd060efad95ebaaafd81c80f67d2a2eb111bab8bdcb93263f2a3ddb0658`.
The Rust verifier is 33,589 bytes, SHA-256
`23a5d1649ced4e0d4b7efd9eb58ac34cc0c8b6cc1d117479f03f00afa0d9b652`.
It denies unknown fields, noncanonical JSON, unsafe or missing paths, corpus
drift, target/limit drift among the fuzz manifest and both runners, weakened
human-role requirements, and dormant-limit inheritance.

PR #145 changes no listed fuzz target, harness, or parser-boundary source. It
adds the scope/verifier and places the previously manual `provider_audit`,
`inventory_text`, and `http_response` targets in the clean-tree Windows runner.
PR #143's exact artifact-identity audit and the immediately preceding campaigns
therefore remain the current implementation identities. No PR #145 sanitizer
campaign ran and none is claimed.

## Corpus and campaign inventory

The canonical deterministic corpus is schema `eew.fuzz-smoke/15`: 16 targets,
193 files, 74,706 encoded bytes, and 42,463 deterministic cases, corpus-set
SHA-256
`41705308484d113586a6c6470bd258579a32e5447c8d109a47a2097e65d97854`.
It is finite, non-sanitized class-5 evidence, not a substitute for the recorded
AddressSanitizer campaigns.

Every target has one recorded 100,000-unit owned Windows AddressSanitizer
campaign identity with no crash, timeout, sanitizer finding, or failure
artifact. That statement is bounded to each recorded campaign and does not
prove defect absence.

| Target | `max_len` | Boundary characterization | Campaign record |
|---|---:|---|---|
| `configuration` | 65,537 | exact selected configuration maximum + 1 | `2026-08-30-configuration-windows-sanitizer.json` |
| `provider_audit` | 524,292 | exact largest registered SeedLink 3 wire maximum + 1; other bounded subparsers | `2026-08-13-ringserver-streams-xml-implementation.json` |
| `inventory_text` | 262,144 | bounded harness below some selected repository-caller response ceilings | `2026-08-13-fdsn-station-text-compatibility-implementation.json` |
| `http_response` | 262,144 | bounded harness with fixed test limits, not every selected caller ceiling | `2026-08-13-https-transport-implementation.md` |
| `capture_envelope` | 16,842,775 | exact header/payload maximum + 1 refusals | `2026-08-30-capture-reader-windows-sanitizers.json` |
| `capture_manifest` | 262,144 | bounded harness; exact manifest maximum + 1 compact refusal | same format-1 record |
| `capture_v2` | 524,288 | multi-reader harness with compact declared-limit cases; no global-maximum verdict | `2026-08-30-rt0-owned-windows-sanitizer.json` |
| `capture_run_ledger` | 66,048 | filename harness; exact object maximum + 1 refusal | `2026-08-30-capture-ledger-windows-sanitizers.json` |
| `acquisition_exposure` | 66,048 | filename harness; exact object maximum + 1 refusal | same capture-ledger record |
| `raw_capture_activation` | 262,656 | bounded harness; exact object maximum + 1 refusal | `2026-08-30-rt0-owned-windows-sanitizer.json` |
| `rt0_control` | 262,146 | multi-schema compact cases; no single global-maximum verdict | `2026-08-30-rt0-windows-host-verifier-sanitizer.json` |
| `rt0_windows_host_verifier` | 1,048,577 | exact private-input maximum + 1 refusal | same Windows-verifier record |
| `context_manifest` | 65,537 | exact selected and compiled hard maximum + 1 | `2026-08-30-context-parser-windows-sanitizers.json` |
| `context_package` | 2,097,153 | exact selected policy + 1; 16-MiB compiled maximum dormant | same context record |
| `context_source_inventory` | 16,385 | exact pinned policy + 1; 128-KiB compiled maximum dormant | same context record |
| `stationxml` | 16,777,217 | exact selected default + 1; 64-MiB compiled maximum dormant | `2026-08-30-stationxml-windows-sanitizer.json` |

The machine report binds exact byte lengths and SHA-256 values for every cited
campaign artifact. The three dormant larger-limit dispositions remain
`not_run_no_inherited_verdict` under public PR #144. A review of the current
scope cannot upgrade those dispositions.

The inventory surfaces two relationships that must not be hidden:

- `inventory_text` has selected audit caller response ceilings above its
  262,144-byte campaign input bound;
- `http_response` is fuzzed through fixed test `ResponseLimits`, not every
  larger selected audit caller policy.

Those targets have useful bounded parser campaigns, but no exact-largest-caller
sanitizer verdict. Before any review or later activation inherits a limit
claim, register those caller relationships and either run matching campaigns
or explicitly retain them as unclaimed/non-production audit boundaries.

## Human assignments required for commissioning

### Triage owner — unassigned

The named owner must acknowledge responsibility to:

- receive and severity-classify findings;
- preserve, minimize, and hash crash/hang/sanitizer artifacts;
- assign fix and deterministic-regression ownership;
- escalate incident and release blocks; and
- maintain response timing and the longer-campaign schedule.

No name, accountable identity, or acknowledgement timestamp exists. None was
invented for this record.

### Independent reviewer — unassigned

The named reviewer must attest independence, accept the exact commit/tree and
scope, and return target-by-target findings including negative results, limit
and resource-exhaustion analysis, dependency/unsafe/platform analysis,
reproduction and disposition review, and a signed or hash-bound final verdict.

No name, accountable identity, independence attestation, scope acceptance, or
review output exists. The only valid current review verdict is `not_run`.

## Review output contract

Each finding must include a stable ID, severity, affected target/source, input
or reproduction hash, impact, observed result, recommended disposition, triage
response, regression evidence, and residual risk. The final reviewer verdict
uses `pass`, `fail`, or `insufficient evidence`; negative results remain in the
record. Even a passing review cannot silently close remote/longer campaigns,
transport authentication, future parser coverage, or operational activation.

## Exact local validation

One authoritative `cargo xtask ci` run on source commit `222ff08...`, tree
`065e604...`, exited zero:

- 1,751/1,751 Rust nextest cases, zero skipped;
- 251/251 selected locked Python cases, one external-XSD marker deselected;
- 22 libmseed differential cases: 12 equivalent accept, 3 both reject, 6
  project stricter, and 1 reference crash/project reject;
- 42,463 deterministic parser cases over the exact 193-file corpus;
- format, workspace/fuzz checks, warning-denied Clippy, doctests, 7m13s
  warning-denied Rustdoc, root/fuzz dependency policy, bundled context, Ruff,
  strict mypy, spelling, actionlint, and Taplo all passed.

The first same-source aggregate attempt passed every reached gate, including
1,751 tests and a 7m16s Rustdoc build, then failed only because the sandbox
exposed Cargo's external advisory-database lock read-only. The identical command
on the unchanged clean commit with ordinary access exited zero.

Hosted run `33327330877` created 24 jobs, all with runner ID 0 and empty step
lists. Representative job `99299688355` records the GitHub account payment or
spending-limit refusal. It supplies no hosted test, sanitizer, coverage,
cross-platform, or independent evidence.

## Gate and claim boundary

| Item | Verdict |
|---|---|
| Mechanical review inventory | `pass` |
| Commissioning readiness | `not_ready` |
| Independent review | `not_run` |
| SC-RS-10 | `partial` |
| G04 | `no_go` |
| SEC-001 | `open` |
| Aggregate activation | `no_go` |

No provider was contacted, no host policy was mutated, and no exposure,
durability, latency, throughput, availability, scientific, warning,
public-candidate, operational, or defect-absence claim follows.

## Next bounded action

Register and resolve the `inventory_text` and `http_response` selected-caller
ceiling relationships before any independent review can inherit a limit
verdict. Naming the triage owner and independent reviewer, obtaining the
independence attestation, and executing the review remain separate required
human inputs.
