# ADR-0016 - Documentation response cookie semantics

- Status: accepted
- Date: 2026-08-13
- Decision owners: project maintainer
- Related iteration/gates/risks: Iteration 0 first-region audit; DP-1; R1, R2,
  R7, R10, R12, R16; OQ10
- Supersedes: only ADR-0015 documentation-screen v1's rule that every
  unsolicited `Set-Cookie` signal stops all remaining documentation retrieval;
  the v1 registration, result, consumed request, and all provider-data access
  controls remain immutable

## Context

ADR-0015 registered a documentation-only screen of 29 exact official pages
across metropolitan France, Switzerland, and southern California. Version 1
made its first and only request to the Epos-France seismology portal. Verified
TLS and HTTP completed normally with status 200, the exact registered URL, no
redirect, and a 62,323-byte documentation body. The response also emitted a
`Set-Cookie` header named `pll_language`.

The v1 registration deliberately classified any cookie signal as a global
stop. The executor therefore preserved a failure result and did not contact
the remaining 28 pages. It sent, stored, and reused no cookie; retained no
cookie value or response body; and contacted no provider data endpoint. The
result is evidence that the original stop rule was broader than necessary for
public documentation, not evidence that the cybersecurity environment is
blocked or that cookie use is authorized.

A decision is required before a successor can review the unattempted pages.
The successor must distinguish an unsolicited response header from a cookie
that is required for authentication, access control, consent, navigation, or
content access, while preserving fail-closed behavior and the consumed v1
lineage.

## Decision drivers

- Scientific effect: documentation can only screen a later registration; it
  cannot establish live inventory, latency, continuity, rights, or scientific
  suitability.
- Critical-path latency: none; this decision applies only to offline official
  documentation retrieval and never to a production or provider-data path.
- Reliability/failure containment: every exact page remains one-shot, bounded,
  no-retry, no-redirect, and create-new; ambiguous access-control behavior
  still stops the entire screen.
- Determinism/replay: preserve v1 byte hashes and review text, omit the consumed
  URL from successor retrievals, and freeze every remaining URL before access.
- Licensing/data/patent/FTO: a reachable page or permissive statement supports
  only the field it explicitly documents; missing provider terms remain
  unknown and cannot be inferred from cookie handling.
- Security/privacy: never send, persist, or reuse cookies; retain only cookie
  names and bounded classifications; delete temporary headers and bodies.
- Operational cost and staffing: finish the already bounded official-source
  comparison without weakening data-endpoint or authentication controls.
- Migration/compatibility: v1 remains an immutable failed result. A successor
  uses new schema, protocol, registration, and result identifiers and carries
  the consumed source forward by exact evidence reference.

## Options considered

### Keep the global stop and declare the screen blocked

This exactly preserves v1 but treats an unsolicited language-preference header
on an otherwise public 200 response as equivalent to an access-control demand.
That classification is not supported by the retained observation and would
leave safe, documentation-only work undone. Rejected. Version 1 remains
preserved as the correct execution of its frozen rule.

### Retry the consumed Epos-France page under changed semantics

This could verify whether the same header recurs, but the exact v1 request was
single-use and already produced sufficient byte-level evidence for that page.
Retrying after seeing the outcome would violate the consumed-authority policy.
Rejected.

### Ignore every cookie signal

This would permit authentication, session, consent, or access-control flows to
be misclassified as ordinary public documentation. It could also encourage a
later request to send state. Rejected.

### Use search snippets or browser-rendered discovery as evidence

Discovery was not byte-frozen, may depend on third-party caches and browser
state, and cannot establish the exact official content reviewed. Rejected.

### Allow a narrow non-access-control classification

Record and ignore an unsolicited response cookie only when the exact public
page is directly available without it and every fail-closed condition below is
absent. Selected.

## Decision

1. Preserve documentation-screen v1 unchanged. Its Epos-France portal request
   is consumed and must never be retried. Its exact body SHA-256
   `7a97442e01bdb2592af2fd8539c0346228b728ec917883f38df133b6862e0e34`,
   byte count, transport metadata, and bounded review may be carried into a
   successor by reference; the body itself remains deleted.
2. A successor may register only the 28 exact official documentation URLs that
   v1 left unattempted. It must not add, substitute, redirect to, or discover a
   URL at execution time. It may contact no station, availability, SeedLink,
   waveform, GNSS, catalog, phase, or other provider data endpoint.
3. For an exact documentation request, an unsolicited `Set-Cookie` response
   may be classified as `ignored_non_access_control` only when all of these are
   true:
   - the response is HTTP 200 over verified HTTPS at the exact registered URL;
   - no redirect, `Location`, authentication challenge, proxy challenge,
     protocol upgrade, or access-denial status is present;
   - the registered documentation content is directly available in that
     response without a follow-up request, form submission, login, consent
     action, or cookie use;
   - no cookie was sent, stored in a jar, persisted, or reused; and
   - bounded review finds no indication that the cookie is required to obtain
     or continue accessing the content.
4. Record only each cookie name and the classification. Do not retain its
   value, attributes, raw header, or certificate bytes. Delete the temporary
   header and body after hashing and bounded manual review.
5. Stop all remaining retrievals and preserve a failure if a response includes
   an authentication or proxy challenge; status 401, 403, or 407; redirect or
   `Location`; required cookie/session behavior; an unavailable-content cookie
   or consent wall; credential request; access-control ambiguity; provider data
   rather than documentation; or any existing global-stop condition. Do not
   bypass, retry, follow, submit, or vary the request.
6. A safely ignored cookie does not authorize sending a cookie on any later
   request and does not relax the stricter cookie prohibition in provider-data,
   metadata, capture, production, or scientific paths.
7. The successor must contain all three original candidate identities and a
   carried-forward source evidence record for the consumed page. It may mark at
   most one candidate for a later, separately registered observation. It cannot
   select a region or provider, authorize capture, activate Iteration 0.5, or
   make any scientific, warning, public-candidate, or operational claim.

## Consequences

### Positive

- Preserves the exact failed v1 outcome while allowing the 28 untouched public
  documentation pages to be screened once.
- Separates passive response metadata from active cookie/session use.
- Retains global fail-closed behavior for authentication, access control,
  required state, redirects, and provider data.
- Avoids another request to the already consumed Epos-France page.

### Negative

- Cookie classification still requires bounded human review of page behavior
  and cannot prove server intent from a header name alone.
- A required-cookie or ambiguous consent/access flow will stop the entire
  successor even if other candidates remain untouched.
- The successor needs a new machine schema and validator rather than mutating
  the version-1 evidence shape.

### Unknown/residual risk

- Other official pages may emit session-like names even when content is public;
  ambiguous cases must fail closed.
- A documentation page may change between registration and access or may be
  unavailable without proving the candidate unsuitable.
- Official documentation may still omit retention, redistribution, real-time
  transport, or instrument coverage needed for a later registration.
- Completing the screen may still yield no eligible candidate.

## Validation and rollback

- Registered benchmark/gate: a version-2 documentation-only registration with
  exactly 28 retrieval sources, one immutable carried-forward source, three
  candidates, explicit cookie classifications, and every qualification field
  false.
- Success criterion: all attempted exact pages obey their registered bounds;
  cookie signals are either safely ignored under every condition above or
  trigger the registered global stop; the result is strictly validated,
  written once, read back, and passes the exact clean repository gate.
- Failure/rollback trigger: any cookie sent, stored, reused, or used for access;
  retry of the consumed page; an unregistered URL or provider-data request;
  suppressed authentication/access-control signal; retained body/header; or an
  inferred eligibility claim. Stop, delete ephemeral material, preserve the
  append-only failure, and do not select a candidate.
- Compatibility plan: retain v1 registration/result/report and their hashes.
  Version 2 references but never rewrites them, has distinct identifiers and
  output paths, and cannot alter any provider-data transport policy.

## Provenance

- [`../audits/2026-08-13-provider-candidate-document-screen-registration-v1.json`](../audits/2026-08-13-provider-candidate-document-screen-registration-v1.json),
  SHA-256 `9f24f4bae6a63602973018e8bcb8b5802c4b33a51732536e942e15ab5fad0328`
- [`../evidence/reports/2026-08-13-provider-candidate-document-screen-v1.json`](../evidence/reports/2026-08-13-provider-candidate-document-screen-v1.json),
  SHA-256 `ffddfcc5d50f0420e718a00918f4b9be626686f2b301d5f1718eb5117cda7a5f`
- [`../evidence/reports/2026-08-13-provider-candidate-document-screen-v1.md`](../evidence/reports/2026-08-13-provider-candidate-document-screen-v1.md)
- [`0015-post-comparison-candidate-disposition.md`](0015-post-comparison-candidate-disposition.md)
- [`../planning/03-iterative-build-plan.md`](../planning/03-iterative-build-plan.md)
- [`../planning/06-risks-and-open-questions.md`](../planning/06-risks-and-open-questions.md)
