# GIS-2 monitored-site registry and local protocol — 2026-08-24

## Verdict and scope

Engineering gate **E: pass** for the bounded GIS-2 backend, protocol,
persistence, reconnect, deletion, and diagnostic-redaction foundation at public
implementation commit `2355f13e809477014d35cdb3b17bbade0cf7cce1`, exact
tree `2a0e4bc6a0f9e3e728bfee6c70a5c7044c800cfe`, merged by PR #79 as
public main `e654c6371c81330b903b1de18a6525e35647b5de`.

The pass covers strict version-1 compatibility readers, canonical local
protocol version 2, bounded monitored-site contracts and commands, backend-owned
stable identities and optimistic revisions, explicit session/local-file
persistence, restart/reconnect state, privacy-erasing deletion stream rotation,
aggregate-only default diagnostics, and an explicit value-free
site-impact-unavailable product.

This is evidence class 5 registered synthetic/fault-injection evidence and
class 6 component/conformance evidence on one maintainer Windows machine. It is
not scientific, site-impact-accuracy, warning-time, live-latency,
supported-platform, independent-review, privacy-certification, penetration-test,
or operational evidence. Scientific C1 remains `insufficient evidence`. No
software-completion matrix row changes state.

## Compatibility and command boundary

The released local-client version-1 command and product-kind enums are closed.
Adding monitored-site mutation or site products while continuing to identify
messages as version 1 would make older strict readers reject a purportedly known
contract. ADR-0046 therefore selects an explicit successor:

- `eew.local-client.protocol/2` and version-2 hello/snapshot/delta/command/
  result/error identities;
- `eew.local-client.product-envelope/2` with distinct
  `monitored_site_state` and `site_impact` kinds;
- create, replace, delete, and select-site commands;
- `maximum_monitored_sites` in negotiated limits;
- frozen `schemas/local-client/v1` schema/vectors unchanged and executed beside
  canonical `schemas/local-client/v2` schema/vectors;
- strict Rust validation refuses a version-2 site command or site product under
  a version-1 identity.

The current backend/console pair negotiates version 2 and refuses a version-1-
only peer rather than silently downgrading. This preserves prior readers; it
does not claim that old clients can consume new site state.

Create accepts one complete bounded draft and allocates an opaque backend-owned
ID from a monotonic counter. Replace and delete carry the expected site revision
and reject stale input without changing registry or product sequence. Select
verifies service, stream, client, and site identity but remains presentation
state: it publishes no delta and revises no science or configuration.

Only manual and map-click provenance are admitted. Imported, OS, geocoder, and
demo sources are representable for future readers but fail current command
admission. No OS permission, geocoder, external request, account, or automatic
location capture exists.

## Private configuration and persistence

Each accepted record retains:

- stable site ID, positive revision, and bounded label;
- finite latitude/longitude, optional elevation, and horizontal-uncertainty
  radius with explicit metre units;
- manual/map-click source, acquisition time, local-only privacy policy, and
  session-only/local-file persistence policy;
- active state, optional local decision-profile identity, and created/updated
  times.

The default `eewd serve` registry is session-only. An explicit
`--site-registry PATH` enables local-file records. The versioned
`eew.monitored-site-registry/1` file is capped at 1,048,576 bytes, rejects
unknown fields, duplicate/non-backend IDs, counter reuse, excess sites,
malformed records, and symlink targets, and is written through a same-directory
temporary file, file `sync_all`, and atomic replacement. A failed replacement
does not mutate the in-memory registry or product stream.

Session-only records never enter the file. Local-file records survive a daemon
rebuild and republish through the same snapshot path. The shipped daemon limit
is 32 sites; the canonical protocol ceiling is 1,024.

## Coherent site and unavailable-impact products

Every current site projects two distinct products at the same site revision:

1. `eew.local-client.monitored-site-state/1`, carrying the exact private local
   configuration over the authorized platform pipe; and
2. `eew.product.site-impact-unavailable/1`, carrying only site identity/
   revision, an unavailable reason, an explicit statement that coordinate
   uncertainty was not evaluated because no impact was computed, and the
   experimental claim boundary.

The unavailable product has no source revision, arrival, shaking, intensity,
decision, or numeric impact value. Its only lineage reference is the exact site
configuration product. Available site impact remains unimplemented until an
authoritative source/arrival/ground-motion producer and registered uncertainty
handling exist. The renderer still cannot derive site science from map pixels.

Create and replace publish ordered two-change deltas. Reconnect sends a coherent
snapshot containing both current products at matching revisions. Backward seek,
scenario changes, and session changes rebuild site projection into their new
stream without turning a private site into replay science.

## Deletion and diagnostics

Deletion first removes the record from persistent/current registry state, then
rotates the stream epoch and rebuilds the product store. The replacement
snapshot and new catch-up journal contain neither deleted site product nor its
label/coordinate. This is an intentional privacy discontinuity rather than a
scientific product `delete`, and the client receives the replacement snapshot
before the completed command result.

Diagnostic bundle version 2 reports only aggregate site counts, active count,
persistence-policy counts, and whether a persistence path was configured. It
does not receive or serialize site IDs, labels, coordinates, elevation,
uncertainty, location-provider strings, decision-profile IDs, or the filesystem
path. Diagnostic version-1 JSON remains readable with zero defaults for the new
aggregate fields.

Tests use deliberately recognizable private labels, coordinates, uncertainty,
and profile IDs and assert their absence from serialized diagnostics. The
redaction proof is by construction plus component tests; it is not an
independent privacy or security audit.

## Registered failures and recovery

The bounded suite covers:

- zero/over-limit registry capacity and full-registry refusal;
- invalid coordinates, elevation, uncertainty, labels, source/provider shape,
  time ordering, and unsupported current location sources;
- missing persistence for a local-file request;
- malformed, oversized, duplicate, counter-reusing, and symlinked persisted
  state;
- atomic replacement failure with unchanged current registry;
- missing site and stale replace/delete revision;
- duplicate command identity and service/stream/client identity mismatch via the
  existing command/session boundary;
- session-only versus persisted restart behavior;
- reconnect snapshot equivalence and pipe message ordering;
- deletion disk removal and live snapshot/journal erasure;
- version-1 reader/schema rejection of version-2 extensions;
- unavailable-impact payload remaining value-free.

No overload or persistence failure is converted into a partial accepted site.
No command failure creates a station, event, source, warning, or scientific
value.

## Complete local and hosted gates

One uninterrupted `cargo xtask ci` on the exact tree committed as `2355f13`
passed on `x86_64-pc-windows-msvc` with Rust 1.97.0:

- 1,377/1,377 nextest cases, zero failed;
- one compile-fail doctest;
- formatting, all-feature workspace/fuzz checks, and strict Clippy;
- warning-free Rustdoc;
- both dependency advisory/license/source policy graphs;
- the 22-case EarthScope libmseed differential verifier;
- exact bundled-context verification;
- fuzz-smoke schema 8 with nine targets, 125 reviewed files, and 28,107 cases;
- typos, actionlint, and Taplo.

Focused pre-gate suites also passed the version-1/version-2 conformance vectors,
backend registry/service/session/persistence tests, products tests, daemon
restart path, and unchanged console tests. The deterministic bundled-scenario
hash domains advanced to version 2 and were deliberately repinned because every
envelope and message now identifies protocol version 2; the scenario's
scientific payloads did not change.

GitHub Actions run `32691564900` rejected all 12 configured jobs before any
step executed. The annotation states that recent account payments failed or the
Actions spending limit must be increased. It contributes no hosted Linux,
macOS, additional-Windows, sanitizer, coverage, or independent evidence. Merge
followed ADR-0045 and the user's instruction to use the complete local gate
rather than wait for the billing change.

## Rights, dependencies, publication, and claim limits

No provider was contacted. No external dataset, waveform, station metadata,
map package, source/arrival/shaking product, credential, key, signing boundary,
network source, CRS database, tile cache, geocoder, or OS-location permission
was added. The already locked/workspace `tempfile` crate became a direct runtime
dependency of `eew-backend`; both dependency-policy graphs pass and no new crate
version or license entered the lock.

The public change contains code, project-authored schemas/vectors, and synthetic
tests only. It contains no real user location. Exact test coordinates and labels
are synthetic fixtures and make no real-world claim.

## Remaining GIS-2 work and next action

This milestone closes the backend/protocol/privacy foundation, not GIS-2 as a
whole. Still absent:

- console transient inspection and manual/map-click draft editing;
- a visibly distinct explicit-save action and persistence choice;
- decoding site/unavailable-impact payloads into typed console state;
- map pins, site inspector, edit/delete/select controls, and accessible textual
  equivalents;
- physical-display and interaction acceptance;
- any available site-impact science.

The next bounded action is the client half of GIS-2: decode the two site product
schemas, keep transient inspection client-local, issue the version-2 commands
only on explicit user actions, and render deterministic pins/inspector/edit/
delete states with reconnect, stale-revision, accessibility, and privacy tests.
Do not add geocoding, OS location, network access, a new CRS, or available site
impact.
