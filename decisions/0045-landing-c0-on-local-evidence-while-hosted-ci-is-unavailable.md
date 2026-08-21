# ADR-0045 — Landing the coverage-window migration on local evidence while hosted CI is unavailable

- Status: accepted
- Date: 2026-08-20
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 3, C0, DSP Gate A, ADR-0034,
  ADR-0040, ADR-0041, EXP-0005, PR #40, PR #58, SC-RA-07, SC-RA-08
- Supersedes: none; satisfies the merge gate PR #40 recorded for itself

## Context

PR #40 carried the ADR-0034 coverage-window migration and recorded its own merge
gate:

> - external review completed with no unresolved required changes;
> - hosted CI actually executes for the reviewed head, **or the maintainer makes
>   an explicit documented merge-policy decision about the external runner
>   blocker**;
> - the exact reviewed head remains locally green and the claim limits above stay
>   intact.

The second condition has not been satisfiable. Hosted GitHub Actions has created
every job with zero steps and rejected them on the account spending limit since
run `32376997570`, and again on run `32429180061` for the B0/U0 audit head. The
signature is identical each time: twelve jobs, zero steps, three to four seconds
from creation to failure. That is infrastructure state, not code-test evidence,
and it is not expected to reset for approximately two weeks.

Meanwhile the branch and `main` forked at `cde5cce` and diverged twenty-one and
seventeen commits respectively. An external progress review identified that fork
as the largest risk in the repository, and for a reason worth restating: every
commit on `main` has been building on the record-boundary assembler that
produced **zero available detector frames** on the real development slice at
every legal configuration. The console appears healthy only because it draws raw
counts through the archive viewport service and never touches the detector path.

So the choice was between waiting two weeks with the pipeline forked and the
divergence growing, or landing on local evidence and saying so.

## Decision — land, on local evidence, with the substitution recorded

The maintainer has made the explicit decision the gate's second condition allows.
The migration lands on `main` now, and this ADR is the documentation that
condition requires.

### What stood in for hosted CI

The complete local gate on the merged tree: `cargo xtask ci` exit 0, **1122
tests**, all fourteen stages — formatting, all-target and all-feature check,
warning-denied Clippy, fuzz-crate checks, doctests, Rust documentation, the
official-libmseed differential verifier, both dependency-policy graphs,
deterministic fuzz-smoke execution, spelling, Actions lint, and TOML formatting.

Three properties of the merge made local evidence unusually informative here, and
they are the reason this decision is not merely expedient:

1. **The two sides touch disjoint file sets.** The branch owns `eew-core` and
   `eew-ingest`; `main` owns `eew-protocol`, `eew-backend`, `eew-console`,
   `eew-detect`, and `eewd`. There were no textual conflicts to resolve, so
   there is no resolution to have got wrong.
2. **No API broke.** The merged tree builds with the backend's use of `eew-core`
   unchanged.
3. **No pinned hash moved.** The branch does not touch the bundled scenario the
   determinism test pins against, so the two determinism constants were not
   regenerated — which means they were not an opportunity to paper over a real
   change.

### What it does not establish

Everything hosted CI would have added, and this list is the point of writing
the decision down rather than merely making it:

- **No cross-platform evidence.** The gate ran on `x86_64-pc-windows-msvc` at
  Rust 1.97.0, on one machine. Linux and macOS behaviour after this merge is
  unobserved.
- **No sanitizer evidence.** The fuzz-sanitizer jobs did not run.
- **No coverage measurement.**
- **No independent reproduction.** One machine's green is one machine's green.

None of these is a reason the merge is wrong. Each is a claim this project
cannot make until the runner returns, and each is recorded as unobserved rather
than as a pass.

### What the merge itself does and does not claim

It reunites the pipeline. It makes no scientific claim, changes no gate verdict,
and does not make DSP Gate A or C0 any closer to passing than they were. The
negative result stands unchanged: on the exact private development slice at the
250 ms component deadline, GSC produced 0 available frames out of 2,742 and PASC
22 out of 1,217. Landing the assembler that those numbers were measured against
does not improve them, and ADR-0041 under EXP-0005 remains the registered
successor.

## Consequences

- **A merge commit, not a squash.** Eight commits cited by exact SHA in the
  internal record exist only on that branch — `177f2cf`, `38aa05b`, `3a4397f`,
  `6aece2d`, `a6ca449`, `beb5ae1`, `d8fa9c8`, `e2f0628`. Squashing would leave
  those citations pointing at commits unreachable from `main`, which would
  quietly break the evidence lineage the completion matrix depends on.
- **The branch is retained** for the same reason, and is not deleted on merge.
- **PR #40 closes as merged** rather than being abandoned, because its head
  becomes an ancestor of `main`.
- **When hosted CI returns, it runs against the merged head.** If it disagrees
  with the local gate, that disagreement is a finding to record and act on, not
  a formality to clear. This ADR is what makes that comparison possible: it
  states exactly what was and was not verified before the merge.
- The standing claim limits are unchanged. The system remains experimental, has
  no warning capability, and is not operationally qualified.
