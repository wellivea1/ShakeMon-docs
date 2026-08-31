# Parser-security review commissioning inventory — 2026-08-30

## Verdict

The mechanically validated review inventory and the L1 selected-caller byte-
limit resolution pass at evidence classes 5 and 6. Exact public PR #146 binds
the five selected `inventory_text` and `http_response` audit callers to shared
standard/large profiles, exercises their exact selected byte ceilings, and
retains all 16 registered parser targets in the same canonical review scope.
The fuzz manifest, hosted matrix, and clean-tree Windows runner contain the same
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
| Base | `0d5c360a988decade6fe3f155c53e7d4c4ce43ab` |
| Reviewed source | `82bd755ee66cd2ed39eb0fefb4acb603de327111` |
| PR | #146 |
| Merge | `f942189e9be09d9b294f6ad92eead0d264e762d1` |
| Exact tree | `fac48ca77152087dcc45ae5fdc8c74a88c69147c` |

The canonical public scope is
`config/parser-security-review-scope-v1.json`: 19,200 bytes, SHA-256
`bec404f1bfbd902766dd061752e61cf5599841b1506df78f9a5f951850f796b1`.
The Rust verifier is 37,682 bytes, SHA-256
`a36e3a655a54cc15126af203c1b32ae7d9ad3a97d63e370050032d12d6d3d20d`.
The shared selected-caller limits are 786 bytes, SHA-256
`0c64f5801a9a59392e5106e84f998a881242d7fa2a03cc2c05826afba882d1e8`.
It denies unknown fields, noncanonical JSON, unsafe or missing paths, corpus
drift, target/limit drift among the fuzz manifest and both runners, weakened
human-role requirements, and dormant-limit inheritance.

PR #146 changes the two affected harnesses, exact boundary seeds, selected audit
caller limit bindings, and canonical scope. The 14 unaffected target identities
retain their previously recorded exact or unchanged lineage. Fresh exact-source
campaigns below replace the current `inventory_text` and `http_response`
identities; no verdict is inherited from their predecessor campaigns.

## L1 selected-caller limit resolution

All selected repository callers are audit tooling, not scientific runtime or
warning production. Live-capable entries remain registration/activation gated.

| Caller | Entry point/profile | Active limits | Status |
|---|---|---|---|
| France documentation audit | `parse_response_bytes` / HTTP standard | 65,536 header bytes; 64 fields; 2,097,152 body bytes | live-capable provider-documentation audit; activation gated |
| France FDSN metadata audit | HTTP standard + `parse_channel_text` inventory standard | HTTP standard; 2,097,152 response bytes; 16,384 line bytes; 15,000 rows | live-capable provider-metadata audit; activation gated |
| Two-region inventory fixture | inventory large | 8,388,608 response bytes; 16,384 line bytes; 50,000 rows | offline synthetic fixture; no provider contact |
| Two-region live-v2 audit | HTTP large + inventory large | 65,536 header bytes; 64 fields; 8,388,608 body/response bytes; 16,384 line bytes; 50,000 rows | registration-gated provider-metadata audit; not runtime science |
| Two-region successor audit | HTTP standard + inventory standard | HTTP/inventory standard | registration-gated provider-metadata audit; not runtime science |

Six exact compact cases exercise maximum plus one for the 2-MiB and 8-MiB
inventory response ceilings, shared 64-KiB HTTP header ceiling, shared 64-field
ceiling, and 2-MiB/8-MiB HTTP body ceilings. Unit tests separately show the
exact maxima pass size admission. Arbitrary inputs exercise both selected
profiles. Inventory row semantics remain bounded, but this package makes no
exact row-count boundary or global parser-security claim.

## Corpus and campaign inventory

The canonical deterministic corpus is schema `eew.fuzz-smoke/15`: 16 targets,
199 files, 74,861 encoded bytes, and 43,785 deterministic cases, corpus-set
SHA-256
`a763037fb4cf41e6ae133cf948de721b64827c7c9771e553720766285e181728`.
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
| `inventory_text` | 262,144 | bounded semantic harness; exact selected 2-MiB/8-MiB response maximum + 1 compact refusals; no exact row-count verdict | current PR #146 campaign in this report |
| `http_response` | 262,144 | exact selected 64-KiB header, 64-field, and 2-MiB/8-MiB body maximum + 1 compact refusals | current PR #146 campaign in this report |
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

The exact-current clean-tree Windows campaigns used Rust nightly 2026-08-11,
`cargo-fuzz 0.13.2`, and the pinned AddressSanitizer runtime SHA-256
`7f901a239979c49b36a3b18ecd1843f551f94b5879585bded41a650c5b71f35f`.
`inventory_text` passed 100,000 units with 21 encoded seeds, 1,135 new units,
zero-second slowest unit, and 215-MiB peak RSS. `http_response` passed 100,000
units with 14 seeds, 526 new units, zero-second slowest unit, and 341-MiB peak
RSS. Neither produced a crash, timeout, sanitizer finding, or failure artifact.
These results close the selected caller-byte-ceiling gap only; they do not prove
defect absence, remote/cross-platform behavior, longer-campaign behavior, or an
independent-review verdict.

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

One authoritative `cargo xtask ci` run on source commit `82bd755...`, tree
`fac48ca...`, exited zero:

- 1,756/1,756 Rust nextest cases, zero skipped;
- 251/251 selected locked Python cases, one external-XSD marker deselected;
- 22 libmseed differential cases: 12 equivalent accept, 3 both reject, 6
  project stricter, and 1 reference crash/project reject;
- 43,785 deterministic parser cases over the exact 199-file corpus;
- format, workspace/fuzz checks, warning-denied Clippy, doctests, 7m05s
  warning-denied Rustdoc, root/fuzz dependency policy, bundled context, Ruff,
  strict mypy, spelling, actionlint, and Taplo all passed.

Hosted run `33353271479` created 24 jobs, all with runner ID 0 and empty step
lists. Representative job `99370527032` records the GitHub account payment or
spending-limit refusal. It supplies no hosted test, sanitizer, coverage,
cross-platform, or independent evidence.

## Gate and claim boundary

| Item | Verdict |
|---|---|
| L1 selected parser caller-limit resolution | `pass` |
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

Commission the exact independent review once a named triage owner and named
independent reviewer supply acknowledgement, independence attestation, and
scope acceptance. Those human inputs remain absent and were not invented.
While they are pending, continue the existing reference-host remediation lane
and a materially new preregistered C1 strategy without provider contact.
