# Intent-bound RT0 deletion executor

## Identity and scope

- Date: 2026-08-28
- Evidence classes: 5 for registered synthetic/fault inputs and 6 for component
  tests, exact-source review, and checked deletion/recovery invariants
- Public base: `09ad527a63bfbd1bf93844dc81f69b075db49392`
- Public source commit: `cbce9d6a5f0ff057613df8b4bebb00168a4b3a1d`
- Public PR: #130, merged at
  `7ae078ef2763b76315e050e127e3f702d1047fea`
- Exact source and merge tree:
  `496d4d0847b92f766fff05ef1eacfd44c42b58bb`
- Internal evidence base: `2bce331717385a6abc7dfb9c2b232fac20ee3740`,
  tree `adc77bb87eaca257c5b26a4ee8eb18d753afc99b`
- Decision and implementation contract: ADR-0068 and
  `../../implementation/rt0-deletion-executor.md`

This unit implements the local intent-bound exact-object deletion capability
deferred by ADR-0067. It does not add an application constructor, automatic
expiry service, incremental registered-live format-2 owner, provider-specific
activation, reference-host qualification, or provider transport. No SeedLink
endpoint was contacted and no INFO or waveform command was sent.

## Exact implemented contract

`CaptureStorageDeletion` is a separate least-capability trait object. It exposes
bounded inventory, one opaque destructive-root identity, exact-object
verification, and exact-object removal. It does not inherit or expose the raw
`write_immutable` API, accept a directory/path pattern, or offer recursive,
rename, truncate, cleanup, or arbitrary-write behavior.

One request binds a validated immediate name, nonzero exact length, and exact
SHA-256 under a fixed 32-MiB verification ceiling. The filesystem
implementation rejects symlinks/nonregular objects and detectable Unix hard
links, compares stable opened-file/path identity around a bounded exact-byte
read, removes one name, synchronizes the directory where supported, and
observes absence. It does not claim Windows hard-link detection, administrator-
resistant race freedom, filesystem crash durability, or secure erasure.

`eew.rt0-deletion-executor/1` consumes one prepared pre-contact authority and
the exact registered raw-deletion/output/retention handles. It reruns the
ADR-0067 immediate result/revocation/deletion/intent validators, validates the
exact intent receipt and final time, inventories and rereads every required
durable control artifact, refuses a prior current-intent tombstone, and
preflights the bounded raw inventory before any mutation.

Objects are addressed only in canonical intent order. A missing object, storage
failure, or claimed-success object still present stops the attempt and marks all
later objects not attempted. The executor performs a post-mutation raw
inventory; unknown/temporary/drifted/incorrectly retained state requires manual
recovery before a tombstone. It returns only after the released schema-1
tombstone is constructed, created without clobber, and read back. Tombstone
durability failure never becomes clean completion. A successor result is a
separate operation and the executor has no provider, timer, retry, ledger, or
application interface.

## Exact artifacts

- ADR-0068 SHA-256:
  `3c8448eb4266f0c689a815fd7684de889bfe0b762848ca89f13b99ebf1d2430b`
- Implementation contract SHA-256:
  `fce377e34bd673cbba1fa9a4d428c73691b31255c1f64b0a2b57e4c18491b53d`
- Public deletion executor source SHA-256:
  `a512e3e60bfceac0a9cbc38c062c5717e7fcaa5f27ab3d997c28f8de4ea9bc58`
- Public RT0 control source SHA-256:
  `1231246858747a90a9a34fa5171ce0ee125cdb8d95032d21ad9504a00c282acd`
- Public RT0 control tests SHA-256:
  `361cb13a68133290087b746261c8e4bf9a72a17f0b6e50781aef872f1828989b`
- Capture storage source SHA-256:
  `6dff436d7d2a7338e1b5fe1ebb8f0087b97726b0275616e42dc76d20a3d18242`
- Capture error source SHA-256:
  `7bcdec6955a75937b83803c4dbf8a6457a423f142ee419508ce0ff5c0924c7cc`
- Capture public API SHA-256:
  `60c461d0364419d25e6d79d24aaa0706cc53824f97f6f34bd6b1279de33f335d`
- Capture manifest SHA-256:
  `c1db6e043fcf2c8eea8034c6ffa8d894457d80bef793119127103fed3f8b05b2`
- Core public API SHA-256:
  `1c81a0bc5deeb90ec29487871e5d9a4b1e65b416a5a290a0e4d210a06461f10a`
- Root `Cargo.lock` SHA-256:
  `9112dbeab0bfa59107e00ba6570b177b16a4faa18d1e822df72b057bf0682157`
- Fuzz `Cargo.lock` SHA-256:
  `ed8e0cc72ff9051f8e08b455bcff97a608683f87ff09ee217e30328649e29f2c`
- Public README SHA-256:
  `786055d7ffa2ff5774951c9eb581c3ebc36787c862981cdf9889925181a915eb`

GitHub reports 11 changed files, 1,955 additions, and 23 deletions. The direct
`same-file` edge uses version 1.0.6 already present in the workspace lock; the
dependency-policy gate reports advisories, bans, licenses, and sources OK.

## Exact local validation

One final complete `cargo xtask ci` command exited 0 on exact committed source
`cbce9d6a5f0ff057613df8b4bebb00168a4b3a1d`,
`x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,671/1,671 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python cases passed, with one registered
  caller-supplied-XSD boundary explicitly deselected;
- 22/22 EarthScope libmseed differential cases completed with 12 equivalent
  accepts, 3 common rejects, 6 project-stricter rejects, and 1 contained
  reference-crash/project-reject case;
- 38,362 deterministic fuzz-smoke executions ran over 174 reviewed corpus
  files and 74,187 bytes, corpus-set SHA-256
  `764202610c882ffe09e3d4d17147fc624768b07dac8eb3bb9393634446401c1f`;
  and
- format, workspace/fuzz checks, warnings-denied Clippy, doctests, warnings-
  denied rustdoc, both dependency policies, bundled-context verification, Ruff,
  mypy, spelling, workflow, and TOML gates passed.

The aggregate has nine more Windows-host cases than ADR-0067: two capture-
storage cases and seven RT0 executor cases. A Unix-only symlink/multiple-hard-
link case is registered in source but did not execute on this Windows host.

Focused evidence covers exact delete/absence and already-missing state; wrong
length/hash/name/bound; wrong authority or receipt; missing intent; unknown or
tampered preflight inventory; ordered missing/failure stop; injected storage
failure; false-success absence detection; injected post-mutation unknown
inventory; exact successor result/tombstone chain; tombstone write failure and
conservative recovery; repeat refusal; invalid final time; and deadline-missed
incident state. No test opens a provider transport.

The deterministic fuzz smoke remains finite, non-sanitized class-5/6 evidence.
No local nightly sanitizer campaign ran; none is claimed.

## Hosted observation

GitHub Actions run `33210446852` targeted exact source commit
`cbce9d6a5f0ff057613df8b4bebb00168a4b3a1d` and created 16 jobs. Every job
completed in two to three seconds with `steps: []` under the existing account
billing/spending-limit refusal.

The hosted run supplies no Linux, macOS, second-Windows, sanitizer, coverage, or
independent execution evidence. Its failure conclusion is an account-level
runner refusal, not a code-test result, under ADR-0045. The local gate does not
replace that missing evidence.

## Gate and claim impact

The exact ADR-0068 deletion-executor subcheck passes at evidence classes 5 and
6. Overall G07 remains `no_go` because named incident/operations ownership,
reference-host ACL/capacity/filesystem facts, expiry execution, permission-loss,
and destructive drills remain absent. G09 remains `no_go` because no real
abrupt-process-exit/recovery drill ran on the exact reference filesystem. G04
remains `no_go` because the new component did not execute under a sanitizer and
independent security review is absent. G10/G11 and every other hard gate remain
`no_go`; aggregate activation remains `no_go`.

No completion-matrix row changes state: counts remain 21 implemented, 25
partial, and 50 not implemented. This unit establishes no provider permission
or qualification, complete exposure, registered-live format-2 qualification,
reference-host deletion/recovery qualification, latency, throughput,
availability, science, warning, public-candidate, or operational claim.

The next bounded action is an incremental registered-live format-2 owner with
provider construction still unreachable. Reference-host/clock/capacity/
recovery/long-run work, owned sanitizer evidence, named and independent review,
exact activation, and the separately registered no-retention preflight remain
later. A waveform payload request remains prohibited until one immutable
activation genuinely passes every G01-G11 gate.
