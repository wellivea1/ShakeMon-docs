# RT0 ordinary-log application-boundary report

## Identity and scope

- Date: 2026-08-30 America/New_York
- Gate IDs: G04, G07, G08, G10, G11; SC-RS-01, SC-RS-03, SC-RS-10
- Evidence classes: 5 for registered generated-input tests and 6 for
  component, repository, and local-gate observations
- Public reviewed source head:
  `d3635af8732f74844e3f4f76c87fb2cb817b47e7`
- Public PR: #137, merged at
  `8a2b03b02a1f1763fa5af49c424215107142138d`
- Exact source and merge tree:
  `38345e07eef98b5238c2ae0a25577252cf4fe14b`
- Machine report: `2026-08-30-rt0-ordinary-logging.json`
- Machine-report SHA-256:
  `48a6f7010719f93b2a3355b5fde37fc7afc2d07f711484090b6e0e63632badf8`

This report covers ADR-0074's typed RT0 ordinary-log emitter and the narrow
`eewd` adapter that writes its canonical bytes to one already-open empty regular
file. It is not an actual log-file instance, qualified-host result, retention or
deletion result, RT0 application run, provider contact, activation, sanitizer
result for the new reader, or independent review.

## Implemented boundary

The core prepares a logging context only from an exact validated activation and
control pair plus a nonzero numeric run ordinal. It rechecks activation/control
identity, the frozen logging-contract identity, required redaction booleans,
local-only/no-upload state, single-use/no-retry control, and absent provider
construction. The control-registration ID is emitted as `registration_id`; the
run ID is derived as `rt0-run-` plus 20 decimal digits. No event API accepts a
caller-provided string.

Canonical events can contain only these nine top-level fields:

```text
bounded_count_or_size
clock_health_enum
continuity_generation
event_ordinal
failure_category_enum
registration_id
run_id
schema_id
stop_reason_enum
```

Closed schema IDs distinguish start, clock, continuity, terminal, and fifteen
activation-bound count/size observations. The strict reader first enforces a
1,024-byte bound, denies unknown fields and enum values, checks identity,
ordinal, shape, and activation limits, and then requires exact canonical bytes.

Each emitter is bounded to 1,024 bytes per event, 4 MiB including JSON-lines
delimiters, and `min(activation maximum records + start + terminal, 4098)`
events. It reserves one terminal event and worst-case terminal bytes before any
nonterminal emission. The emitter owns ordinals and has explicit
`awaiting_start`, `active`, `stop_required`, `terminal`, and `sink_failed`
states. Invalid sequencing requires `precontact_validation_failure`; a limit or
budget refusal requires `registered_limit_reached`.

A sink attempt consumes its ordinal before I/O. Any registration, capacity,
write, or flush failure is terminal and cannot be retried. File and platform
error sources are reduced to closed content-free categories.

## Application adapter and retained trust boundary

`eewd::rt0_logging::Rt0PreopenedLocalJsonLineSink` accepts only an already-open
empty regular `std::fs::File` and a validated registration. It accepts or
retains no path; exposes no socket, URL, upload, tracing, rotation, provider, or
deletion interface; checks exact control/run/next-ordinal identity; writes one
canonical object plus newline; flushes; enforces the aggregate byte ceiling;
and permanently poisons itself on failure.

The registration binds local-only structured redaction, no automatic upload,
and a retention ceiling no greater than both the activation and 86,400 seconds.
It is configuration, not evidence that the supplied file is on non-sync local
storage, ACL-restricted, exclusively owned, or deleted by deadline. The adapter
is compiled into the `eewd` library but is not called by `main` or any provider
path.

## Focused and deterministic evidence

Twelve new Rust tests comprise eight core logging tests, three application-sink
tests, and one shared-fuzz-harness success-path test. They cover context and
retention registration, exact field allowlisting, canonical parsing, all
measure limits and stop/failure mappings, terminal reserve, invalid sequence,
sink failure/no retry, exact JSON-lines bytes, content-free I/O failures,
cross-run mixing, and out-of-order direct sink use.

One reviewed 19-byte compact seed reaches the ordinary-log success path through
the shared `rt0_control` target. The exact target now has 17 files, 419 bytes,
3,327 deterministic cases, and corpus SHA-256
`53930b5673d8c11f0fcf022be1b7543b48ec552fc8669c9b86264f515e158526`.
This is finite non-sanitized generated-input evidence. The prior owned Windows
campaign predates this reader and is not inherited by it.

## Exact local aggregate

One authoritative uninterrupted `cargo xtask ci` command exited 0 on reviewed
source head `d3635af8732f74844e3f4f76c87fb2cb817b47e7`, exact tree
`38345e07eef98b5238c2ae0a25577252cf4fe14b`:

- 1,731/1,731 registered Rust Nextest cases passed, with zero failed or
  skipped;
- 251/251 selected locked offline Python cases passed, with one registered
  caller-supplied-XSD marker deselected;
- 22/22 EarthScope libmseed differential cases completed: 12 equivalent
  accepts, three both-rejects, six project-stricter results, and one reference
  crash/project reject;
- 41,132 deterministic non-sanitized fuzz-smoke cases ran over 188 reviewed
  files and 74,542 bytes, corpus-set SHA-256
  `1074dfb6e4c644bdf5a880fa9c1d56b03ad9f6153a043fb6160deb6f4cb24f6e`;
  and
- format, workspace/fuzz checks, all-feature and fuzz Clippy, doctests,
  rustdoc, both dependency policies, bundled Natural Earth verification, Ruff,
  strict mypy, typos, actionlint, Taplo, and explicit repository lints passed.

The run used x86_64-pc-windows-msvc, rustc 1.97.0, and cargo 1.97.0. The
software-completion command separately and correctly remained nonzero: 21
implemented, 25 partial, 50 not implemented, zero externally blocked, one
superseded, and zero invalid/stale rows. This is continuation-required state,
not a failed component gate.

## Attempts excluded from the verdict

Two observations are retained but do not supply the final verdict:

1. The initial full aggregate on implementation commit `9cdc52c` passed 1,730
   of 1,731 Rust tests. Its only failure was the exact deterministic-corpus
   registry rejecting the newly reviewed seed. Commit `d3635af` registers the
   seed; the incomplete run is excluded.
2. A separate final-tree sandbox aggregate passed through rustdoc, then could
   not lock the existing external Cargo advisory database because that path was
   read-only. This was not a source failure. The unchanged command completed
   with ordinary access to the existing cache; only that complete run is
   authoritative.

## Hosted observation

GitHub Actions run `33298074985` targeted exact reviewed head `d3635af` and
created 16 jobs. Each completed in two to eight seconds with an empty step list.
The inspected annotation states that the job was not started because recent
account payments failed or the spending limit needed to be increased.

The run supplies no hosted test, sanitizer, coverage, cross-platform, or
independent evidence. Its account-level runner refusal is not a code-test
failure, and the complete local gate does not replace the missing dimensions.

## Gate and claim impact

| Boundary | Verdict | Evidence limit |
|---|---|---|
| typed ordinary-log construction/emission | `pass` | evidence classes 5/6, component only |
| preopened-file adapter | `pass` | evidence class 6 plus injected file failures |
| actual application composition | `insufficient_evidence` | adapter is not wired into `eewd` main |
| actual host locality and retention | `insufficient_evidence` | no file instance, host proof, expiry, or deletion |
| SC-RS-01, SC-RS-03, SC-RS-10 | `partial` | no durable export/application or current-source sanitizer |
| G01-G11 | `no_go` | all hard gates must pass in one immutable activation |
| global SEC-001 | open | current reader, other parsers, review, and transport work remain |
| aggregate activation | `no_go` | no provider or activation authority was created |

No endpoint, DNS lookup, socket, INFO command, waveform command, provider
payload, credential, actual host log file, retention action, or host mutation
was used. No complete-exposure, durability/recovery, latency, throughput,
availability, scientific, warning, public-candidate, or operational claim
follows.

## Next bounded action

Rerun the owned Windows `rt0_control` AddressSanitizer campaign on the exact
merged source so the newly added ordinary-log reader has current-source
coverage. Then continue the other registered parser sanitizer targets. The
separate candidate-host protected-policy/remediation/verifier/re-probe sequence
remains authority-bound and is not implied by repository publication.
