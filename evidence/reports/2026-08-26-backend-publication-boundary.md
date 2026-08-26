# Authoritative backend publication boundary

## Identity

- Date: 2026-08-26
- Gate ID: SC-RA-07 engineering slice
- Evidence classes: 5, registered synthetic/fault injection; and 6,
  component/integration tests and analytical reasoning
- Public implementation commit:
  `6030720f5af8ce14743282c5399a8ecb2470d65a`
- Public PR and merged main: PR #113 at
  `d27e065b760911cadd4cee7e3783741c2714d117`, exact tree
  `aa3bd1ef95812357c614387d32f6d933c0d48fc6`
- Governing decisions: ADR-0057, extending ADR-0054

## Boundary and versioned contract

The local protocol advances to `eew.local-client.protocol/3`. Every current
snapshot and delta must carry
`eew.local-client.backend-publication/1`, whose fixed boundary is
`local_state_message_writer_admission`. The reading identifies the attempt to
place that exact, fully preflighted state message into the bounded local frame
writer. It is not scientific product creation, external `t_pub`, completed
delivery, client presentation, or device output.

The record carries one UTC value and one process-monotonic value from the same
injected backend `Clock` reading. The current daemon emits
`host_unqualified`: estimated UTC offset, uncertainty, and synchronization
source are all absent. A schema-valid `disciplined` clock must carry all three;
`replay_exact` is forbidden at this live publication boundary. Monotonic values
are comparable only within the same backend service instance.

Protocol-1 and protocol-2 readers, schemas, and vectors remain executable.
They reject the version-3 field rather than silently accepting it. Protocol 3
requires the field on snapshots and deltas. The product-envelope schema remains
version 2 because runtime publication evidence is not canonical scientific
product content.

## Public artifacts

| Artifact | Bytes | SHA-256 |
|---|---:|---|
| `schemas/local-client/v3/README.md` | 3,273 | `e216d80319df28fabddd4007b2f16130135c849d79fade4bcaabf88f57b6aad3` |
| `schemas/local-client/v3/protocol.schema.json` | 52,697 | `5b72c4987ede8a97f63da349b1582e001eb293d174dfaa1dea9815daf09c87c6` |
| `schemas/local-client/v3/conformance-vectors.json` | 79,850 | `0377cd13cb84948df039db20fa0aaa0e85431d2f9addf44d616229f6f836f421` |

The version-3 vector package contains 18 fixtures: 9 valid and 9 invalid. It
retains the 16 version-2 cases with the required version/publication changes and
adds two negative cases: a snapshot missing publication and a delta claiming a
disciplined clock without its required evidence. The four-step reducer vector
remains executable for all three protocol releases. Rust/schema cross-checks
also prove a complete disciplined record is admitted, a replay-clock record is
rejected, and a version-2 reader refuses a version-3 publication field.

The deterministic bundled-scenario hash domains advance to version 3. The
journal SHA-256 is
`f58226db7acf004e67ace0aae8d0d67d4cd96e6999481b07f61f9b81cd5fdd31`;
the final snapshot SHA-256 is
`bd05bf2c943075ac53339ae5a91645deeaef2bcd60e2f95e1b0e1a86460769fe`.

## Ordering, failure, and recovery evidence

The IO-free backend produces unstamped snapshot/delta drafts. The session:

1. validates the complete current draft and proves it is unstamped;
2. obtains one backend UTC/process-monotonic reading;
3. rejects a failed or backward monotonic clock before writing state-frame
   bytes;
4. attaches and validates the publication record; and
5. enters the existing bounded frame writer.

Registered tests prove an already stamped or malformed draft consumes no clock
reading, publication-clock failure/backstep writes no state frame, and a new
session recovers already committed state through a coherent fresh snapshot.
An unread client drives the bounded writer to its timeout; the state remains
committed and reconnectable. The publication boundary can therefore precede a
failed write and is deliberately not described as delivery.

The end-to-end framed-session test observes actual bundled backend detection
and phase-pick products in publication-stamped deltas. Service/store/journal
tests prove the runtime publication record is absent from product envelopes and
authoritative scientific state.

## Client transit evidence and latency decomposition

The console strictly validates the version-3 state message before reducing it.
Its client-local transit record retains replay `generated_utc`, the observed
backend publication UTC, and client host-validation UTC as separate fields.
Both endpoint UTC clocks are currently `host_unqualified`; no subtraction is
performed.

| Boundary or interval | Result |
|---|---|
| Replay message generation | retained as replay-domain UTC; not publication |
| Backend writer admission | observed host UTC plus process-monotonic reading |
| Backend UTC discipline | unavailable: no offset, uncertainty, or source |
| Client validation | observed client host UTC, independently unqualified |
| Backend publication to client validation | unavailable: unmonitored clock relation |
| External signed publication and delivery | unavailable |
| UI frame presentation, audio, and protective action | unavailable |

No one-way duration, latency percentile, warning time, or performance
improvement is reported.

## Local gate

The exact source commit and the merged main commit have the same tree. That tree
completed the full local gate on `x86_64-pc-windows-msvc`, Rust 1.97.0:

- `cargo xtask ci`: pass;
- 1,468/1,468 Rust tests, zero skipped;
- 252/252 locked Python tests, zero skipped, with the exact caller-supplied FDSN
  StationXML 1.2 XSD enabled;
- Ruff formatting/lint over 35 files and strict mypy over 33 files;
- 22 EarthScope libmseed differential cases;
- 28,107 deterministic offline fuzz-smoke cases with corpus-set SHA-256
  `f10e057cbb4168c03799cf2ec42f87c776fda250949a7c82dff5597d5754b4a8`;
  and
- all workspace/fuzz checks, strict Clippy, doctests, rustdoc, dependency
  policy, bundled-context, spelling, workflow, and TOML gates.

The caller-supplied StationXML XSD was 86,162 bytes with SHA-256
`5d5ce5e6fd26510f87a15bce194894bfaacd3e38a8d04ee26123e8a07da56096`.
Its bytes and local path are not retained by this report.

GitHub Actions run `32955526490` created 12 jobs. Every job completed with zero
steps, runner ID 0, and the account billing/spending-limit annotation. No hosted
repository code executed, so the run adds no hosted, sanitizer, coverage, or
cross-platform evidence.

## License, provenance, security, and scope

No dependency, provider boundary, data source, model, coefficient, corpus,
license, patent, privacy, credential, or external distribution boundary
changed. No provider was contacted and no external payload was used. The wire
schema is public and language-neutral; the local transport remains bounded and
local to the platform. The new field carries no secret or private-site value.

## Verdict and next bounded action

The bounded SC-RA-07 engineering invariant passes at evidence classes 5 and 6.
SC-RA-07 remains `partial`: monitored backend/client clock discipline,
cross-process delivery, external signed publication, UI-frame presentation,
audio, and protective-action boundaries are absent. This result does not pass
a research or public-candidate gate and does not change the 20 implemented / 26
partial / 50 not-implemented completion counts.

The next bounded action is independent external review of the protocol-3
schema, clock-domain contract, writer ordering, and fault evidence. After that
review, resume the next dependency-permitted completion-matrix audit. Do not
begin detector selection, association, or downstream science unless a genuinely
new stream class passes the frozen C1 prerequisite.
