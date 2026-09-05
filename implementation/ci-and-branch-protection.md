# CI and required checks

The [workflow](../../.github/workflows/ci.yml) is the source of truth for job
names, commands, pinned tools, platforms and artifact handling. Do not maintain
a second job list or per-run chronology here.

## Task-level validation

Follow planning/03 and ADR-0081:

- focused tests while editing;
- one configured full aggregate for the integrated code merge candidate;
- document/link/consistency checks for documentation-only changes;
- additional sanitizer, conformance, process or replay tests when the changed
  boundary requires them.

Existing hosted workflow and branch requirements still apply where configured.
These instructions do not change CI triggers or skip an executing check.
The whole-roadmap completion command is a release assessment, not a default
task or merge requirement. Its incomplete exit code is expected in development.

## CI and branch controls

Pull-request CI requires no repository credential and uses read-only repository
permissions. Provider-dependent tests are excluded from the ordinary suite.
Keep actions and quality tools pinned, cancel superseded runs, and retain
diagnosable failure/JUnit/coverage artifacts.

Configure required checks from the actual workflow: Rust/repository/Python
quality, supported-platform tests, dependency policy, and applicable parser
sanitizer/coverage jobs. Retain review, conversation-resolution and
no-force-push protections. Repository settings are operator actions; this
documentation does not claim to have changed them.

Record usable hosted results only after jobs execute. A zero-step billing or
capacity refusal supplies no test evidence; use the accepted local-evidence
fallback where applicable and report the remaining platform gap once.

Scientific R gates and public-candidate C gates require their own evidence.
A green CI run, coverage artifact or merged PR does not qualify a detector or
operational alert service.
