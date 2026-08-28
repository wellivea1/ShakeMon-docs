# ADR-0064 Package C — downstream continuity acknowledgement

## Identity

- Date: 2026-08-28
- Gate IDs: SC-CR-09, SC-RS-03, SC-RS-10, and software-only G08/G09/G10
  evidence
- Evidence classes: 5, registered synthetic/fault-injection tests; and 6,
  component tests plus analytical/source review
- Public source commit:
  `c70b1bb34337477f51f9f6b9ae611ce1432e9ea0`, exact tree
  `732026e1ef357c3ec232cbf59b467695581fe92f`
- Publication status: public PR #124 merged at
  `fbe699e60cbd7b72f3c5af8721cf1b5036e595d4`; its exact tree
  `732026e1ef357c3ec232cbf59b467695581fe92f` equals the reviewed source tree
- Base: public PR #123 merge
  `800c44d02216abcc298e98f107f501fc45ceeaf3`, tree
  `aba7a60fe12f3e280fef83a3b495d8797e0d7789`
- Maintainer review: public PR #124 exact diff, final local gate, hosted-run
  metadata, released-schema compatibility, claim boundary, and merge identity;
  no actionable finding remained after the runtime-only continuity field was
  excluded explicitly from acquisition-exposure serialization and covered by a
  regression test
- Governing decision: ADR-0064, retaining ADR-0063 through ADR-0059,
  ADR-0028, ADR-0026, ADR-0002, and ADR-0045

This is ADR-0064 Package C only. It establishes a bounded acknowledgement
barrier between the injected acquisition owner and downstream consumers, with
the existing `eewd` StationXML owner as the only active consumer. It does not
contact a provider, authorize provider use, establish complete exposure, own
application shutdown or restart recovery, activate any scientific consumer, or
enable warning behavior.

## Versioned bounded continuity hub

`AcquisitionContinuityHub` owns one ordered, nonempty, unique registration of at
most eight stable consumer kinds: StationXML, waveform, station, detector,
event, ground motion, policy, and alert. Only StationXML is active in this
package. The other seven names are inert contract slots; they are not runtime
pipelines or capability claims.

The hub delivers two versioned command families:

- commit carries continuity generation, the exact `CaptureReceipt`, exposure
  and durable-resume ordinals, and one coherent `ClockReading`; and
- invalidation carries a stable cause, triggering and continuity exposure
  ordinals, previous and next generation, canonical last-durable-record SHA-256,
  last durable resume cursor, and effective time.

Stable invalidation causes cover branch loss, storage-integrity loss,
duplicate conflict, sequence discontinuity, sequence reset, and legacy sequence
wrap. Every consumer returns an exact echo acknowledgement. A mismatched
acknowledgement, consumer error, or elapsed finite acknowledgement deadline
poisons the hub and stops acquisition. The deadline is bounded from 1 through
300,000 milliseconds and the acquisition owner requires it to equal the
registered capture-admission timeout.

A commit consumer may return typed `downstream_unavailable`; this preserves an
otherwise durable raw result without manufacturing metadata or rewriting raw
evidence. An invalidation cannot return unavailable: every registered consumer
must apply and acknowledge the barrier. The hub summary reports registered
consumers, timeout, current generation, commit and invalidation acknowledgement
counts, and poisoned state while retaining provider, science, and warning
claims as false.

## Acquisition ordering and failure behavior

`InjectedAcquisitionOwner` dispatches and receives all required invalidation
acknowledgements before publishing a later-generation commit. Branch loss,
storage-integrity loss, committed discontinuity, reset, and legacy wrap use the
ordered resolution path. A terminal duplicate-conflict invalidation is returned
from pre-admission accounting and delivered immediately before any pending
later-generation raw commit becomes visible.

On timeout, consumer failure, or acknowledgement mismatch, the owner returns a
typed error, poisons the hub, stops reading, and publishes no later command. A
raw record whose bounded branch work was already in flight may remain immutable
evidence, but it cannot cross the failed downstream visibility boundary.

Final cross-check requires the hub generation to equal the acquisition-exposure
generation, the acknowledged commit count to equal committed frames, the
acknowledged invalidation count to equal generation, and the hub to remain
unpoisoned. The acquisition-owner summary is version 2 and retains its version-1
schema identity constant; no prior immutable object is rewritten.

## StationXML consumer integration

The `eewd` StationXML owner now implements the same commit/invalidate interface.
Every normalization dispatch and result carries a continuity generation. An
invalidation:

- updates the accepted generation and clears stale last-dispatch/result state;
- inserts one FIFO worker barrier and awaits its exact acknowledgement;
- converts queued or active older-generation work into explicit
  `continuity_invalidated` unavailable outcomes;
- performs a final generation check under the summary lock so a racing old
  result cannot become current after acknowledgement; and
- rejects subsequent old-generation commits while allowing the acknowledged
  new generation.

Immutable StationXML snapshots, transition metadata, and captured raw objects
are retained. Tests verify unchanged raw and metadata file counts across
invalidation. Disabled metadata mode still acknowledges each commit as typed
downstream-unavailable and applies invalidation barriers. The StationXML owner
summary and owner identity advance to version 2 while retaining version-1
constants.

## Compatibility boundary

`ExposureTrackedCaptureAdmission` remains canonical schema
`eew.acquisition-exposure.capture-admission/1`. Its runtime continuity event is
marked non-serializing, and a registered regression test proves the field is
absent from canonical JSON and the schema identifier remains `/1`. Raw format 1,
capture-run-ledger versions 1/2, acquisition-exposure start/event/final version
1, and every released reader remain unchanged.

Package C changes eleven public files and adds no locked third-party package,
broker, database, service, sidecar, model, coefficient, raw format, or released
reader. Both Cargo lock files are unchanged from Package A, so this report does
not mislabel that earlier dependency inventory as a fresh scan.

## Deterministic tests and exact local aggregate

The exact tree adds seven registered Rust cases. Focused suites pass 4/4
continuity-hub tests, 19/19 injected-owner tests, and 9/9 StationXML ownership
integration tests. They cover:

- bounded/unique registration and acknowledgement identity mismatch;
- acknowledgement timeout, consumer error, poisoning, and timeout-registration
  mismatch;
- branch-loss, storage-integrity, discontinuity, reset, wrap, and conflict
  ordering before later-generation visibility;
- stopping before the next frame/command after acknowledgement failure;
- queued and active old-generation StationXML work becoming explicit
  unavailable outcomes before barrier acknowledgement;
- rejection of old generation and acceptance of new generation after the
  barrier;
- disabled-metadata acknowledgement behavior;
- immutable raw/metadata retention; and
- `/1` acquisition-exposure serialization compatibility.

Exact tree `732026e1ef357c3ec232cbf59b467695581fe92f` completed one full
`cargo xtask ci` run with exit 0 on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- 1,614/1,614 registered Rust Nextest cases passed, zero failed or skipped;
- 251/251 selected locked offline Python tests passed with zero failures or
  skips; one caller-supplied-StationXML-XSD boundary test was explicitly
  deselected;
- Ruff format/lint over 35 files and strict mypy over 33 source/test files
  passed;
- 22 EarthScope libmseed differential cases passed;
- 34,696 deterministic offline fuzz-smoke executions over 152 corpus files and
  61,592 bytes passed, with corpus-set SHA-256
  `45e96fe36dc5e48bc099db6ae9cabad21a36887776bd50cfc7d3a1e8bcd96ca6`;
  and
- root/fuzz formatting, checks, strict Clippy, doctests, rustdoc, both dependency
  policies, bundled-context verification, spelling, workflow, and TOML gates
  passed.

Cargo Deny reported existing duplicate-package and unmatched-allowance warnings
but returned `advisories ok, bans ok, licenses ok, sources ok` for both graphs.
The authoritative full run had access to the existing advisory and Python
caches. It used no provider endpoint or provider raw data.

## Hosted observation and review

Public PR #124 merged reviewed source commit
`c70b1bb34337477f51f9f6b9ae611ce1432e9ea0` at main commit
`fbe699e60cbd7b72f3c5af8721cf1b5036e595d4`. Both resolve to exact tree
`732026e1ef357c3ec232cbf59b467695581fe92f`; no unreviewed source entered the
merge.

GitHub Actions run `33165826659` targeted the exact source commit and created 13
jobs. Every job had runner ID 0, an empty runner name, and zero executed steps.
GitHub annotated every job that it was not started because recent account
payments failed or the spending limit must be increased. The run supplies no
hosted test, sanitizer, coverage, Linux, macOS, or independent execution
evidence and is not interpreted as a code-test failure under ADR-0045.

The maintainer audited the exact PR diff, generation and acknowledgement
ordering, timeout/poison behavior, StationXML race boundary, released-schema
compatibility, local gate, contact/claim boundaries, upstream base, and merge
identity. The compatibility review required an explicit non-serializing runtime
continuity field and canonical-JSON regression before the final exact-tree gate.
No actionable finding remained. This is source/contract and one-environment
execution review, not independent review or cross-platform execution.

## Verdict, limits, and next action

ADR-0064 Package C passes its bounded engineering invariants at evidence classes
5 and 6. It extends SC-CR-09, SC-RS-03, and SC-RS-10 evidence but changes no
matrix state: all three remain `partial`; completion counts remain 21
implemented, 25 partial, and 50 not implemented.

G08 remains no-go because one application owner does not yet enforce the
complete shutdown/finalization order and restart inspection/recovery is absent.
G09 remains no-go because no reference-filesystem disk-full, permission-loss,
abrupt-process-exit, or long-run clock/continuity drill ran. G10 remains no-go
because independent security and operations review is absent.

No R, C, scientific, warning, latency, throughput, live-capacity,
complete-exposure, provider-rights, or operational gate is satisfied. Package E
and a separately authorized RT0 provider-contacting shadow remain later
decisions.

The next bounded action is ADR-0064 Package D: implement one application owner
with fixed shutdown/finalization order plus inspect-only restart classification
and recovery-required results, using project-authored injected fixtures only.
No provider contact is authorized.
