# Parser-limit disposition registry report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04; SC-RS-10; SEC-001
- Evidence classes: 5 for mutation/failure-mode component tests and 6 for
  exact source, constant, registry, gate, and repository observations
- Public reviewed source commit:
  `70dff201942555b3c9e2a3d3494697b282dfccdc`
- Public PR: #144, merged at
  `a1036ffbfb8495cfea3f90d4828fff941e5237a9`
- Exact source and merge tree:
  `80e7a211da16d092a07e2aee0d1fa3243179186c`
- Machine report: `2026-08-30-parser-limit-dispositions.json`
- Machine-report SHA-256:
  `15e30e2cd64ce5f15d7a780e1919cf384b116f2d007e9c7778e74dabc0b64a42`

This report records the explicit current-repository-policy and no-inheritance
disposition for the three larger compiled parser limits left open after the
current-policy sanitizer campaigns. It closes the disposition subcheck only.
No larger-limit campaign ran, no larger limit was selected, and no sanitizer,
parser-defect-absence, independent-review, provider, transport, host,
scientific, warning, or operational claim follows.

## Registered dispositions

Public PR #144 adds the strict canonical
`config/parser-limit-dispositions-v1.json` registry, SHA-256
`2c4d85110d20a645783a9054de8e8b37519c12abe870d57f743759a31478ab02`,
4,720 bytes. Its three entries bind the actual repository-policy constant, the
shared sanitizer-harness `max_len`, and the separately compiled hard maximum:

| Boundary | Current selected path | Active maximum | Campaign `max_len` | Compiled maximum | Larger-limit verdict |
|---|---|---:|---:|---:|---|
| StationXML document | application default | 16,777,216 | 16,777,217 | 67,108,864 | not run; no inherited verdict |
| context source inventory | pinned offline build | 16,384 | 16,385 | 131,072 | not run; no inherited verdict |
| quantized context package | bundled offline verification | 2,097,152 | 2,097,153 | 16,777,216 | not run; no inherited verdict |

The console runtime accepts only the exact 417,285-byte compiled package, below
the registered 2-MiB offline-verifier and sanitizer policy. The generic context
manifest layer also compiles broader container limits, but the quantized decoder
itself refuses above 16 MiB; this disposition therefore names the format-
specific hard maximum reached by the registered target.

Every entry fixes both
`compiled_hard_maximum_selected_by_current_repository_path` and
`active_policy_verdict_applies_to_compiled_hard_maximum` to false. The
larger-limit campaign verdict is exactly `not_run_no_inherited_verdict`, and the
disposition is `dormant_not_selected_by_current_repository_path`.

Selecting one of those dormant maxima first requires:

1. registering the policy change before protected-outcome inspection;
2. updating the shared harness, hosted matrix, clean-tree Windows runner, and
   boundary documentation;
3. running an exact-source owned sanitizer campaign and complete local gate;
   and
4. recording non-inheritance and a named independent security review.

## Enforced invariant

`cargo xtask parser-limit-dispositions` bounds and strictly parses the registry,
denies unknown fields, refuses duplicate boundary/target IDs, requires the
canonical pretty-JSON-plus-LF bytes, and compares the complete object with a
representation derived from production/repository, harness, and library
constants. It additionally requires:

- every active maximum to be nonzero and strictly below its compiled maximum;
- every campaign length to equal the active maximum plus one;
- the StationXML default and the StationXML harness policy to agree;
- the pinned source policy and source harness policy to agree;
- the bundled verifier and package harness policies to agree;
- the selected source-inventory and package assets to fit their active limits;
  and
- every no-selection/no-inheritance flag and selection requirement to retain its
  exact registered value.

The command emits the canonical registry only after verification. Both
`cargo xtask check` and `cargo xtask ci` execute the same invariant. The
StationXML crate now publicly names
`HARD_MAX_STATIONXML_DOCUMENT_BYTES` so evidence tooling does not duplicate or
infer the 64-MiB ceiling. Parser semantics and all selected/hard limit values
remain unchanged.

Four focused tests cover the committed canonical registry, the active-plus-one
and active-below-hard relationships, selected-asset fit, and refusal after
mutating either the hard-limit selection flag or verdict-inheritance flag.
Root/fuzz rustfmt, warning-denied `xtask`/ingest and fuzz Clippy, the fuzz-package
build, the StationXML invalid-limit regression, `git diff --check`, and the
canonical CLI output also passed.

## Authoritative local gate

One uninterrupted authoritative `cargo xtask ci` execution exited 0 on exact
source commit `70dff20` and tree `80e7a211`:

- 1,749/1,749 Rust Nextest cases passed with zero skipped;
- 251/251 selected locked offline Python cases passed, with the one explicit
  caller-supplied-XSD marker deselected;
- 22/22 EarthScope libmseed differential cases completed: 12 equivalent
  accepts, three both-rejects, six project-stricter results, and one reference
  crash/project reject;
- 42,463 deterministic non-sanitized cases ran over 193 files and 74,706 bytes,
  corpus-set SHA-256
  `41705308484d113586a6c6470bd258579a32e5447c8d109a47a2097e65d97854`;
  and
- format, workspace/fuzz checks, all-feature and fuzz Clippy, doctests,
  rustdoc, root/fuzz dependency policies, the new disposition invariant,
  bundled Natural Earth verification, Ruff, strict mypy, typos, actionlint,
  Taplo, and repository lints passed.

An earlier same-source aggregate is excluded: the sandbox exposed
`C:\Users\Guardian\.cargo\advisory-dbs\db.lock` as read-only, and the run
stopped when `cargo deny check` could not acquire that external lock. It was not
a repository test failure. The authoritative rerun changed only that external
lock access and completed the entire command.

The software-completion command remains intentionally nonzero: 21 implemented,
25 partial, 50 not implemented, zero externally blocked, one superseded, and
zero stale rows.

## Hosted observation

GitHub Actions run `33324622163` targeted exact reviewed head `70dff20` and
created 24 jobs. All 24 had runner ID 0 and empty `steps` arrays. Representative
coverage job `99292459046` states that the job was not started because recent
account payments failed or the spending limit needed to be increased.

This is an account-level runner refusal, not a code-test result. It supplies no
hosted Linux, macOS, second-Windows, sanitizer, coverage, cross-platform, or
independent execution evidence; the complete local gate does not replace those
absent dimensions.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| three larger compiled-limit dispositions | `pass` | canonical source invariant and class-5/6 tests only |
| three larger-limit sanitizer campaigns | not run; no inherited verdict | no larger policy selected |
| all 16 current registered target identities | prior exact-lineage `pass` retained | no new campaign in this phase |
| SC-RS-10 parser fuzzing | `partial` | review, ownership, transport, and broader campaigns remain |
| G04 untrusted-input security | `no_go` | global SEC-001 requirements remain incomplete |
| global SEC-001 | open | named independent review and production transport remain absent |
| aggregate G01-G11 activation | `no_go` | no authority, provider, host, or run evidence changed |

The completed disposition removes the three ambiguous larger-limit items from
the open list. Observed remote/longer campaigns, a named parser triage owner,
the exact inventory and execution of a named independent parser-security
review, production transport/authentication disposition, and coverage of every
future parser remain open.

No target endpoint, target DNS lookup, socket, provider payload, credential,
ACL/sync/backup/clock change, system-PATH change, or execution-policy change
occurred. No complete-exposure, durability/recovery, latency, throughput,
availability, scientific, warning, public-candidate, or operational claim
follows.

## Next bounded action

Assemble and mechanically validate the exact target, active/hard limit, corpus,
campaign lineage, triage responsibility, and source-review inventory required
to commission a named independent parser-security review. Preparation is not a
review or gate pass; SC-RS-10 remains `partial` and SEC-001 remains open until
the remaining evidence and ownership requirements are actually satisfied.
