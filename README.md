<p align="center"><img src="crates/winc-app/assets/icon.png" width="128" alt="Gazec"></p>

# Gazec

[简体中文](README.zh-CN.md)

Gazec is a native macOS code editor derived from [Winc](https://github.com/DEEIX-AI/Winc). It includes a terminal, Git tools, language servers, document previews and SSH workspaces.

## Build on macOS

Install Xcode, its command line tools and rustup. Cargo uses the toolchain pinned in `rust-toolchain.toml`.

```sh
cargo build -p winc-pty
cargo run -- .
cargo xtask server linux darwin
cargo xtask app
open target/release/bundle/Gazec.app
```

The server step is optional. It builds helpers for Intel and Apple silicon Macs and for x86_64 and arm64 Linux hosts. The app bundles locally built helpers. The first build downloads dependencies and Sparkle. The local app is ad hoc signed and automatic updates are off by default.

## Use

Install the `gazec` command from the Gazec menu. Run `gazec .` to open a directory, `gazec file.rs:12` to jump to a line, or `gazec ssh://host/path` to open a remote directory.

Settings and sessions live in `~/Library/Application Support/Gazec`. Project settings use `.gazec/config.json`, run configurations use `.gazec/run.json`, and workspace files use `.gazec-project`. Gazec does not migrate Winc data automatically.

## Development

See [upstream synchronization](UPSTREAM.md), [macOS packaging](release/README.md) and [contributing](.github/CONTRIBUTING.md). Internal Rust crate names and the Winc plugin protocol are retained for compatibility.

Gazec is distributed under [GPL-3.0-or-later](LICENSE). See [NOTICE](NOTICE) for the original authors and third-party notices.
