# Configuration contract

`config/example.toml` is strict and credential-free. Unknown fields, wrong types,
and unsupported schema versions fail with the TOML location or a stable dotted
field name.

## Fields

| Field | Constraint |
|---|---|
| `schema_version` | exactly `1` |
| `runtime.channel_capacity` | integer from 1 through 4096 |
| `capture.max_payload_bytes` | integer from 1 through the 16 MiB format limit |
| queue/payload product | `runtime.channel_capacity * capture.max_payload_bytes` must not exceed 256 MiB |
| `capture.data_directory.kind` | `platform_data` or `absolute` |
| `capture.data_directory.relative` | non-empty relative path without parent/root components |
| `capture.data_directory.path` | absolute path when `kind = "absolute"` |
| `provider.enabled` | exactly `false` in this milestone |

The platform strategy resolves through `LOCALAPPDATA` on Windows,
`~/Library/Application Support` on macOS, and `XDG_DATA_HOME` or `~/.local/share`
on other Unix systems. Resolved capture paths inside the nearest Git worktree are
rejected. The same check applies to `eewctl` command-line overrides.

The product check prevents individually valid extremes from describing a queue
with 64 GiB of payload slots. The committed example is 64 slots times 1 MiB, or
64 MiB. This is an admission bound, not an eager allocation or a total-process
RSS estimate; channel metadata, response handles, allocator behavior, stacks,
runtime state, logs, filesystem cache, and operating-system memory are outside
that arithmetic.

No provider endpoint or credential is accepted. When a later authorized adapter
needs secrets, values must come from environment variables or a dedicated secret
source, never committed TOML.

## Validation

```text
cargo run -p eewctl -- config validate
cargo run -p eewctl -- config validate --json
```

Configuration validity means only that local groundwork invariants are satisfied.
It does not establish provider access, scientific validity, security review, or
warning capability.
