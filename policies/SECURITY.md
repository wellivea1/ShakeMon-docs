# Security Policy

This experimental repository does not provide a qualified public alert service.
A doctor report, sanitizer run, or development capture is not security
certification. Current capability and review state are in STATUS.

## Reporting a vulnerability

Use the repository host's private security advisory channel or contact the
maintainers privately. Do not publish credentials, restricted waveform data,
raw capture objects, or exploitable payloads.

Include the affected commit/platform, impact, and a minimal appropriate
reproduction. Preserve affected immutable evidence, classify exposure, correct
or roll back the affected behavior, and disclose an incident when safe.

## Development controls

- Forbid unsafe Rust in the current workspace; keep dependency/FFI boundaries
  explicit and reviewed if introduced.
- Bound parser bytes, allocations, queues, payloads, retained state, retries,
  and blocking work. Reject malformed input and unknown configuration fields.
- Preserve exact source/epoch/units/time identity, integrity hashes, no-clobber
  writes, loss reporting, and explicit incomplete/orphan recovery states.
- Keep capture outside Git and raw payloads out of ordinary logs. Protect
  credentials and private locations. Authorized development diagnostics are
  local artifacts governed by their input rights, access and retention.
- Keep dependencies locked and run the applicable advisory/source/license checks.
  Pull-request validation requires no repository credential.
- Use suitable transport authentication and record unauthenticated sources
  honestly; a hash of received bytes does not authenticate the sender.
- Keep default provider execution disabled until a supported, configured mode
  has its required rights, limits, clocks, and focused tests.

Routine engineering uses relevant tests and a concise change record under
[planning/03](../planning/03-iterative-build-plan.md) and
[ADR-0081](../decisions/0081-proportionate-development-and-bounded-task-completion.md).
Public documentation, allowed metadata discovery, and development diagnosis do
not need an independent reviewer or a new research registration.

A serious identified vulnerability remains a real blocker for its affected
exposure. Absence of independent commissioning is a qualification gap, not a
reason to create unlimited preparatory software.

## Untrusted parser assurance — SEC-001

Reuse the existing shared harnesses, corpora, differential fixtures, and
[review inventory](../evidence/reports/2026-08-30-parser-security-review-commissioning-inventory.md).
The inventory has 16 targets and records selected caller/limit campaigns.
It owns exact source identities, limits, corpus hashes, campaigns and gaps;
do not copy that chronology into this policy.

For a changed parser or caller:

1. Test valid inputs and consequential malformed, over-limit, truncation and
   state-transition cases at the actual selected boundary.
2. Run the affected conformance/fuzz/sanitizer checks when the change affects
   untrusted parsing, memory safety or a registered campaign's validity.
3. Bind a claim to the actual implementation and tested limits. A smaller
   harness cannot qualify a larger caller.
4. Record a concrete gap or finding once. Create a new harness only if the
   existing one cannot exercise the changed boundary.

Do not rerun every campaign for an unrelated document, UI, or output-format
change. Ordinary CI still executes the configured deterministic smoke tests.
No finite campaign proves defect absence or substitutes for independent review.

SEC-001 remains open for its registered production/deployment scope.
Commissioning needs named roles, scope acceptance, independence where required,
review execution, and finding disposition. Preparation stops when commissionable;
further work must address a specific gap or reviewer finding.

## Development capture versus registered RT0

The planned internal development profile has use-specific provider rights,
explicit source/configuration, bounded resources and retries, correct clock and
identity handling, integrity/loss checks, safe local storage, and a stop path.
It does not require independent operational commissioning or the old immutable
RT0 activation bureaucracy.

Schema-4 binaries now implement bounded development capture and optional daemon
metadata refresh. Provider execution requires the explicit enabled development
profile and its configured bounds. Registered RT0 remains a separate gated mode;
never bypass its activation checks or label network input synthetic.

The existing registered RT0 activation, host, retention, logging, deletion and
revocation contracts retain their named scope and current no-go verdicts.
They govern attempts claiming those registrations. Their tests do not qualify
the actual host, crash durability, complete exposure, or operational latency.

## Deployment and external alerting

Independent security/scientific/operations review remains mandatory at the
specified registered, pilot, public-candidate and protective-action gates.
Retain provider authentication/trust decisions, least privilege, credentials/key
management, signed configurations/messages, replay protection, expiry and
cancellation, incident ownership, privacy and qualified recovery.

Review boundaries with actual deployment exposure. Signing does not validate
seismology; authentication does not imply independent corroboration. Do not
promote a development result to a prospective or operational claim.

See the [threat/privacy model](THREAT_AND_PRIVACY_MODEL.md) for abuse cases and
[governance](../planning/05-licensing-and-governance.md) for release stages.
The [publishing boundary](PUBLISHING.md) remains unchanged.
