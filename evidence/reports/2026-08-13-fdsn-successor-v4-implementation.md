# FDSN-compatible successor implementation evidence

- Date: 2026-08-13
- Iteration: 0
- Release stage: `r0_offline_research`
- Decision: [ADR-0014](../../decisions/0014-fdsn-compatible-inventory-comparison-successor.md)
- Registration:
  [`eew.region-inventory-comparison-registration/4`](../../audits/2026-08-13-two-region-inventory-comparison-registration-v4.json)
- Implementation commit:
  `6540e43684063d1c96c32ba5c6de45ca2c7bf2c2`
- Evidence class: official-standard-derived synthetic fixture,
  synthetic/fault-injection, and component-only
- Machine record:
  [`2026-08-13-fdsn-successor-v4-implementation.json`](2026-08-13-fdsn-successor-v4-implementation.json)
- Verdict: pass for the bounded local implementation and fixture; no provider,
  region, capture, scientific, or operational gate was run

## Claim and access boundary

This checkpoint implements ADR-0014 without contacting a provider or an
official documentation source. All eight response fixtures are project-authored
synthetic station-text inputs derived from the public FDSN grammar. The work
used no credential, requested no waveform, retained no provider-derived byte,
and introduced no dependency or lockfile change.

The result does not establish provider interoperability, real inventory,
availability, latency, access or retention rights, region viability, scientific
performance, or operational qualification. The comparison verdict remains
`insufficient_evidence`. No earthquake detector exists and no warning
capability is claimed.

## Implemented boundary

One explicit immutable lineage description now supplies the version-specific
registration, schema, protocol, request, fixture, source-review, dependency,
and output contracts to the shared successor executor. This preserves the
consumed version-3 command and result reader without copying or mutating its
transport/parser engine. Version 4 adds:

- eight exact suffix-free FDSN query URLs and canonical request hashes in the
  registered serial order;
- a distinct result schema, protocol, execution mode, immutable output path,
  and strict registration dispatch;
- exact project-authored fixtures covering date-only, whole-second, and one-
  through-six-digit fractional UTC forms, both accepted headers, bounded
  comments, exact source identity, unknown units, and inclusive intervals;
- a strict version-4 result reader that rederives ordering, totals, hashes,
  summaries, failure scope, retention, and all-false qualification fields;
- historical regression checks proving version 3 still retains its explicit-
  `Z` request values and cannot consume a version-4 observation;
- an implementation-evidence precondition that rehashes the shared source,
  all eight fixtures, and the exact fixture result before any live resolver is
  constructed; and
- the existing create-new, file-sync, exact byte read-back, no-retry,
  no-proxy, bounded-response, candidate-isolation, global-stop, and raw-body
  no-retention controls.

The shared execution context is a bounded concrete struct, not a plugin or
dependency-injection framework. The first working-tree aggregate identified
that the initial refactor passed eight arguments through two private functions,
which violated warning-denied Clippy's argument-count policy. The context
struct replaced those argument lists; no lint allowance was added.

## Canonical synthetic result

Machine result:
[`2026-08-13-two-region-inventory-comparison-split-fixture-v4.json`](2026-08-13-two-region-inventory-comparison-split-fixture-v4.json)

- Bytes: 32,055
- SHA-256:
  `67738e31b86399573e71565314d53e86567555e74addcb533d9a4ce8628f7ebf`
- Schema: `eew.region-inventory-comparison-observation/4`
- Protocol: `eew.region-inventory-comparison-protocol/4`
- Execution mode: `synthetic_fdsn_compatible_split_fixture`
- Worktree clean before output: true
- Requests: 8/8 in registered order
- Synthetic response bytes: 4,493
- Candidates: 2 complete
- Rows: 24 total; 12 per candidate
- Station identifiers: 3 per candidate
- Three-component groups: 2 synthetic GeoNet-labelled groups and 1 synthetic
  GEOFON-labelled group
- Missing registered families: none
- Failures: 0
- Executor verdict: `pass`
- Comparison verdict: `insufficient_evidence`
- Network access/provider bytes: false/false
- Qualification fields: all false

Provider and network labels exercise registered identity handling only; they
are not observations of GeoNet, GEOFON, NZ, or CX.

## Tests and failure coverage

The focused successor suite passes 13/13 and the exact clean implementation
commit passes the 141-test workspace aggregate. Coverage includes:

- strict version-3/version-4 registration, schema, protocol, request, source,
  dependency, fixture, and output isolation;
- deterministic eight-request success, canonical aggregation, and equivalent
  repeated fixture results;
- candidate-local HTTP/parser/deadline failures, accepted partial-row
  retention, independent second-candidate continuation, and zero retries;
- registered global-stop conditions and total-deadline behavior;
- strict FDSN time/header/comment/identity/length parsing through the shared
  production entry point;
- implementation-evidence unknown-field, exact-file, hash, length, ordering,
  qualification, and required-gate enforcement;
- result unknown-field rejection, rederived totals/summaries/failure scope,
  create-new refusal, durable byte equality, and strict read-back; and
- generated-CA TLS, bounded HTTP framing, deterministic time, storage,
  configuration, bounded-channel, and graceful-shutdown regressions elsewhere
  in the workspace.

Stable fuzz smoke remains 14,181 deterministic cases over 59 reviewed files and
12,343 encoded bytes, with corpus-set SHA-256
`8f8ed8ba2b12be726b5e6deaf8a7cc9272e974cc20ea78c7956766b01929e50c`.
No new untrusted parser was introduced; version 4 uses the exact shared parser
covered by ADR-0013's 100,000-run local AddressSanitizer campaign.

## Quality gates actually run

| Command | Outcome | Observed detail |
|---|---|---|
| `cargo test -p xtask provider_audit::inventory_compare::live::successor::tests` | pass | 13/13 passed. |
| `cargo xtask provider-audit compare-inventory-fixture --registration internal/audits/2026-08-13-two-region-inventory-comparison-registration-v4.json --output internal/evidence/reports/2026-08-13-two-region-inventory-comparison-split-fixture-v4.json` | pass | Eight requests, two complete candidates, strict durable read-back. |
| `cargo xtask ci` | pass | Exact clean implementation commit passed formatting, all-target checks, warning-denied Clippy, 141 nextest tests, doctests, warning-denied Rustdoc, root/fuzz dependency policy, stable fuzz smoke, spelling, explicit workflow lint, and TOML validation. |
| Hosted Linux/macOS/Windows CI | not run/observed | Workflow remains committed and locally linted; this checkout has no configured remote. |
| Fresh ten-source review | not run in this checkpoint | It is deliberately downstream of committed implementation evidence. |
| Version-4 provider comparison | not run in this checkpoint | Live eligibility remains fail-closed until every precondition passes. |

The pre-checkpoint working-tree aggregate that found the argument-count lint is
recorded as failed and corrected; it is not represented as a passing gate. The
subsequent exact clean implementation commit passed the aggregate.

## Platform limits and residual risks

- File `sync_all` and create-new semantics expose the host/filesystem guarantee;
  identical directory-entry or power-loss durability is not claimed across all
  filesystems.
- DNS, trust roots, TLS policy, service behavior, and timing remain specific to
  a future observation host and were not exercised here.
- Hosted cross-platform and Linux sanitizer execution remain unobserved.
- Synthetic inputs and one local sanitizer campaign do not prove provider
  interoperability or vulnerability absence.
- Provider terms, CX rights, waveform retention/redistribution, region
  selection, public release review, and all scientific/operational gates remain
  separate and unresolved.

## Next bounded action

Commit this exact implementation evidence and canonical fixture result, then
pass `cargo xtask ci` from the clean evidence checkpoint. Confirm that the live
command fails before resolver construction while the registered fresh
ten-source review is absent. Only then retrieve and manually review those ten
official documents into the strict, time-limited source-review record. Do not
contact a provider metadata endpoint during the source-review milestone, do not
request waveform data, do not select a region, and do not begin scientific
processing.
