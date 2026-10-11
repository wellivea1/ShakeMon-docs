# ADR-0102 — Explicit private historical replay reconstruction

- Status: accepted development implementation; qualification remains open
- Date: 2026-10-11
- Scope: M4 backend/client recovery; SC-DP-02/03 remain partial

## Decision

Give the existing historical daemon an explicit private checkpoint consumer.
Reuse local /3 product readers, core decision checkpoint readers and scientific
operators. Re-verify original descriptor/input bytes and the exact daemon binary,
recompute science, then adopt retained envelopes and the last usable policy owner
atomically. Preserve allocation, original references, hysteresis, terminal signal
suppression, history and modeled clocks. A fresh transport epoch starts at journal
origin; resume paused. Reconnect uses the existing snapshot and optional signatures.

Use one bounded private state file with strict /1 versioning and the documented
[reader contract](../../schemas/replay-reconstruction/v1/README.md). Require an
explicit persistent-site registry and absolute descriptor path. Retain original
path spelling and configuration/model byte identities. Value-free admission
refusals stay withheld; recovery does not claim the original dynamic byte budget.
Missing reference context, incompatible state or changed inputs refuse adoption.

One OS lease excludes cooperating writers. A bounded blocking worker flushes a
temporary file and replaces the prior mutable checkpoint atomically. A five-second
deadline latches publication on failure; a late worker retains the lease until
terminal completion. A state message/command is acknowledged only after the file
check/write succeeds. Original immutable captures/ledgers are never rewritten.

## Alternatives and limits

Replaying only the final cursor loses policy allocation, terminal suppression and
hysteresis, and can reissue decisions. Trusting serialized numerical products
without rechecking original inputs hides changed provenance. Expanding existing
host-clock delivery ledgers to carry replay owners would mix incompatible clocks
and add registration machinery before a qualified delivery consumer exists.
The explicit development checkpoint supplies this actual consumer while those
owners retain their independent readers and controls.

Host-clock authority-ledger options and session-only sites are excluded from this
mode. Historical science is computed before adoption; checkpoint I/O has a visible
bounded publication failure and does not run an inference or host authority owner.
Current registry and checkpoint are separate writes; partial failures refuse
acknowledgement/recovery. Successful deletion removes current saved-site data and
policy context. Keep all files private and retain prior immutable evidence.

This mutable checkpoint does not independently attest every historical policy
command or authenticate an operator. Exact-binary migration, arbitrary filesystem
edit races, directory-flush/power-loss durability, supported platforms, external
adapters, post-event outcomes, governance and prospective delivery qualification
remain open. No host-downtime replay advance, lease renewal, warning or protective
action follows. The campaign and all 96 required criteria remain unchanged.

## Checks and rollback

At source `70655ca`, focused consumers and six-package strict Clippy pass. Actual
daemon kill/restart preserves original products, paused clocks and a fresh journal;
changed inputs refuse without rewriting the file. Signed storage refusal, authority/
reference checks, message pressure, deletion and native writer/path/late-worker checks
pass. The retained natural boundary reconstructs 52 policy checkpoints over 1,128
points, with unchanged payloads and zero SI/MMI difference; no new scientific claim.

Full `cargo xtask ci` passed with terminal exit 0: 2,142 Rust tests / 11 default
opt-in skips, one doctest, 406 locked Python tests / one deselected, strict workspace/
fuzz Clippy, Rustdoc, dependency/license, parser-reference and repository checks.
Windows x86_64 MSVC / Rust 1.97.0, one worker. The initial aggregate timed out its
four-station locator-based recovery fixture at the 60-second engineering CI limit.
Narrowing only this authored independent-motion fixture to one complete station
retains both scenarios and all assertions, and passes in 28.510 seconds under the
same limit. No protected/scientific threshold was changed. The original failure
log remains `target/validation/replay-reconstruction-integrated-ci-20261011.log`;
the complete successful log is
`target/validation/replay-reconstruction-integrated-ci-repaired-20261011.log`.

Disable the explicit option and choose an independent new state path for fresh
development. Keep the original checkpoint and matching reader/binary; do not erase
or silently migrate evidence. The ordinary local /3 mode remains available.
