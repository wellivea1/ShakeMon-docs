# Activation-bound RT0 control artifacts

## Identity and scope

- Date: 2026-08-28
- Evidence classes: 5 for registered synthetic/fault inputs and 6 for component
  tests, deterministic corpus execution, exact-source review, and checked
  lifecycle invariants
- Public base: `656b6da4d19742e08c2746171fbc5f0fc81fda05`
- Public source commit: `e02805cc039669b672f8fdd0df95b3d2cda37ccc`
- Public PR: #129, merged at
  `09ad527a63bfbd1bf93844dc81f69b075db49392`
- Exact source and merge tree:
  `b5352e6690cb9feabd0a855d3ede5be0a5a68846`
- Internal evidence base: `436ccffbfe82e3d067b5a7bc8019dbc695f73521`,
  tree `b117c542b57a4dd978bd2d8cdd14413a7b89c1cb`
- Decision and implementation contract: ADR-0067 and
  `../../implementation/rt0-control-artifacts.md`

This unit implements strict activation-bound control, result, metrics,
revocation, deletion-registration, deletion-intent, tombstone, reader, receipt,
and immutable writer contracts. It does not add a deletion executor,
incremental format-2 owner, registered-live application path, provider-specific
activation, reference-host campaign, or provider transport. No SeedLink
endpoint was contacted and no INFO or waveform command was sent.

## Exact implemented contract

The public identities are:

```text
eew.rt0-control-registration/1
eew.rt0-result/1
eew.rt0-metrics/1
eew.rt0-revocation/1
eew.rt0-deletion-registration/1
eew.rt0-deletion-intent/1
eew.capture-retention-tombstone/1
eew.rt0-control-reader/1
eew.rt0-control-receipt/1
```

Every object is canonical compact JSON, denies unknown fields, is bounded to
256 KiB before deserialization, and returns a validated exact-byte/hash wrapper.
The control registration binds one validated activation, all ADR-0065 policy
references, exact schemas, fixed initial filenames, collision-safe content-
addressed successor/deletion suffixes, output/retention identities, and
conservative claims.

Pre-contact preparation verifies exact source, tree, locks, binary,
configuration, command, toolchain, host/clock profiles, limits, formats,
policies, and storage identities. Each opaque raw/ledger/output/retention handle
must cryptographically match its registered topology-sensitive digest, not only
differ from the other handles. The resulting object fixes
`provider_contacted=false` and has no transport or registered-live constructor.

The exact metrics set requires 27 counters, six integer scalars, eleven fixed-
bucket histograms with explicit checked sample counts, five clock-state counts,
one observed/missing clock summary with optional integer maxima, and conditional
data-age accounting. Percentiles, floating means, and a network-latency label
remain prohibited.

Results form an immediate-prior hash chain. Terminal evidence, contact facts,
inventory, attribution, and revocation identity cannot drift; only an actual
new lifecycle artifact may advance the chain. Revocation is activation-bound,
single-use, and retry-free. Deletion registrations/intents/tombstones are
attempt-ordered and bind exact actors, roots, inventories, previous tombstone,
prior result, and outcomes. Failed/not-attempted objects remain for an exact
successor attempt. Already-missing and deadline-missed states require an
incident. Secure erasure is never claimed.

The immutable writer owns only exact output and retention handles. It uses
create-new/no-clobber plus production-reader read-back before returning a
receipt. It cannot open or mutate raw or ledger roots and implements no removal
operation.

## Exact artifacts

- ADR-0067 SHA-256:
  `eaca2640c21cc57caf8545e940499c15370b6153fcda57e540a1dc3b9bd4ed2e`
- Implementation contract SHA-256:
  `8d9127962a9a2505878dc301149629c57225a3453f60a74d2426cc94eceefe0d`
- Public RT0 control source SHA-256:
  `01bf09a8e35bd241864e2c23b9e41d1e5cb7f58a8dfe3c06f1f944decbc4f342`
- Public RT0 test source SHA-256:
  `594d9c91afa97dcf634bb9e172ff69a30d132c496ef19630ece2fd6452d9b2e7`
- Capture storage source SHA-256:
  `a750e41d662e8f49416fd4e6502e972559c51dfaf89225e1dd6c945b98ddaf20`
- Deterministic fuzz harness SHA-256:
  `30d433b69c0ab31d1f50a1ee7a2ba09d81a51d25fa799ba110a1fb77855a798e`
- Cargo-fuzz target SHA-256:
  `63a19881a482a0f65a4b473f3ea41027d8b4e79400d08aeab5fa4d3dd419674b`
- Public workflow SHA-256:
  `dbe6b63174dde18ca48333ce060fd71cd1214a557b23877b93710e7e82776878`
- Root `Cargo.lock` SHA-256:
  `5676ed29bbd5f521aa355b8e85799e16bf58ba66725211f7952054d975c4cdb9`
- Fuzz `Cargo.lock` SHA-256:
  `adca5ae8e1b129fc27819819bfe73d6e2054caec8c9ee40d713035ff5a848045`
- Public README SHA-256:
  `7711fc64a82c8b4849ff0c1c002774b6ac3eed128c7188b05afd9e8092308a26`

The complete deterministic chain has these canonical hashes:

```text
control               6e3a60e81c29b860fe027195ac6063d8965af1c12bccbbc4e1f51c0398258721
initial result        ff2bf3fff50de3d73d3b0fdba9987eed6e1bc353d26d001491836ddd13b18f61
revocation            ce9606bbcfec822cd416cc7b8c92862b22f3174ecd2d93e4517fb401f2252b1c
deletion registration 795be45d25a8564445583fd4209e928501aa8d60e999687db7d8fb114ef7df72
deletion intent       88dd482a652dcf9ca7f37ee1fc6f543539f13d7d7be6b19d419b096676e5568e
tombstone             70892acf30f741a2e1251c4656a9da08317e245a79e36a9ca1e575436b89c4d5
successor result      4f02ae631f4a3cb2aee1031ac2bab66e9569e41f1cc2465abb574be7dd7a461b
```

GitHub reports 20 changed files, 5,498 additions, and 12 deletions. The nine
RT0 corpus files total 146 bytes and are project-authored structural seeds; they
contain no provider response or waveform payload.

## Exact local validation

One final complete `cargo xtask ci` command exited 0 on
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,662/1,662 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python cases passed, with one registered
  caller-supplied-XSD boundary explicitly deselected;
- 22/22 EarthScope libmseed differential cases completed with 12 equivalent
  accepts, 3 common rejects, 6 project-stricter rejects, and 1 contained
  reference-crash/project-reject case;
- 38,362 deterministic fuzz-smoke executions ran over 174 reviewed corpus
  files and 74,187 bytes, corpus-set SHA-256
  `764202610c882ffe09e3d4d17147fc624768b07dac8eb3bb9393634446401c1f`;
- the RT0 target contributed 1,303 executions over 9 files and 146 bytes, corpus
  SHA-256
  `423842beace7feb1ec5d3338fd9229852ba185aff8d3853ae9ac992156f3cb4b`;
  and
- format, workspace/fuzz checks, warnings-denied Clippy, doctests, warnings-
  denied rustdoc, both dependency policies, bundled-context verification, Ruff,
  mypy, spelling, workflow, and TOML gates passed.

Focused cases cover canonical/golden round trips, unknown/oversized/
noncanonical input, activation/control/runtime/root drift, filename aliases and
namespace collisions, metric completeness and overflow, contact/claim/inventory
tamper, immediate-prior lifecycle chains, revocation reuse, partial deletion,
successor-attempt scope, incident/deadline rules, deterministic repeatability,
and immutable no-clobber/read-back storage behavior.

The fuzz smoke is finite, deterministic, non-sanitized class-5/6 evidence. No
local `cargo-fuzz` or nightly sanitizer campaign ran; none is claimed.

## Hosted observation

GitHub Actions run `33203579153` targeted exact source commit
`e02805cc039669b672f8fdd0df95b3d2cda37ccc` and created 16 jobs, including the
new `fuzz-sanitizer-linux (rt0_control)` job. Every job completed in two to four
seconds with zero steps and no step log under the existing account billing/
spending-limit refusal.

The hosted run supplies no Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. Its failure conclusion is an account-level
runner refusal, not a code-test result, under ADR-0045. The local gate does not
replace that missing evidence.

## Gate and claim impact

The exact ADR-0067 control-artifact subchecks pass at evidence classes 5 and 6.
Overall G07 remains `no_go` because no deletion executor, reference-host ACL/
capacity fact, named incident owner, or destructive/recovery drill exists. G10
remains `no_go` because no immutable provider-specific activation, live owner,
or run result exists. G04 remains `no_go` because the target did not execute
under a sanitizer and independent security review is absent. G11 remains
`no_go` because named accountable and independent approvals are absent. Every
other hard gate is unchanged; aggregate activation remains `no_go`.

No completion-matrix row changes state: counts remain 21 implemented, 25
partial, and 50 not implemented. This unit establishes no provider permission or
qualification, complete exposure, live format-2 qualification, deletion or
recovery qualification, latency, throughput, availability, science, warning,
public-candidate, or operational claim.

The next bounded action is to implement an activation-bound deletion executor
that can address only individually registered objects and produces exact local
fault/recovery evidence, while keeping provider construction unreachable. The
separately registered no-retention INFO preflight remains later. A waveform
request is prohibited until one immutable activation genuinely passes every
G01-G11 gate.
