# CI and required checks

Pull-request CI requires no repository secret and has read-only repository
permissions. Network-dependent provider tests do not exist in the default suite.
Superseded runs are cancelled by workflow concurrency.

## Jobs

- `rust-lint-linux`: formatting, check, Clippy, and warning-denied Rustdoc;
- `repository-lint-linux`: source spelling, workflow, and TOML linting;
- `test (ubuntu-latest)`, `test (windows-latest)`, and `test (macos-latest)`:
  nextest plus doctests, with JUnit artifacts retained on failure;
- `dependency-policy-linux`: `cargo deny check`;
- `fuzz-sanitizer-linux (provider_audit)`, `fuzz-sanitizer-linux
  (inventory_text)`, `fuzz-sanitizer-linux (http_response)`,
  `fuzz-sanitizer-linux (capture_envelope)`, and `fuzz-sanitizer-linux
  (capture_manifest)`: pinned nightly/cargo-fuzz builds
  and bounded 100,000-execution AddressSanitizer campaigns, with
  target-specific failure artifacts retained;
- `coverage-linux`: LLVM coverage over the deterministic workspace test suite,
  uploaded as an artifact without a scientific correctness claim.

Actions are pinned to full commit revisions. Rust and quality-tool versions are
also pinned in workflow commands. Concrete commands are visible in the workflow;
CI does not hide them behind a shell-only script.

## Recommended branch protection

Require the following checks before merging to the protected default branch:

```text
rust-lint-linux
repository-lint-linux
test (ubuntu-latest)
test (windows-latest)
test (macos-latest)
dependency-policy-linux
fuzz-sanitizer-linux (provider_audit)
fuzz-sanitizer-linux (inventory_text)
fuzz-sanitizer-linux (http_response)
fuzz-sanitizer-linux (capture_envelope)
fuzz-sanitizer-linux (capture_manifest)
coverage-linux
```

Also require an up-to-date branch, at least one approving review, conversation
resolution, and no direct force push or deletion. Repository settings are an
operator action and are not claimed to be changed by files in this workspace.

JUnit and coverage artifacts are diagnostic engineering records. They do not
satisfy scientific R or public-candidate C gates.
