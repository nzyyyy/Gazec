# Gazec for macOS

Run `cargo xtask app` for a local ad hoc signed application or `cargo xtask dmg` for a disk image. Local artifacts are under `target/release/bundle`. Run `cargo xtask server linux darwin` first to include local SSH helpers.

The macOS signing scripts in this directory are for separate release builds. They expect a prebuilt target, for example `cargo build --locked --release -p winc -p winc-pty --target aarch64-apple-darwin`. The app phase is `bash release/macos/package.sh app aarch64-apple-darwin`. No public release is created automatically.

Automatic updates require an independent HTTPS endpoint and matching signing key. Without GAZEC_UPDATE_CHANNELS and GAZEC_UPDATE_PUBLIC_KEY at build time, the updater is disabled. The optional release configuration script reads GAZEC_UPDATE_URL and GAZEC_UPDATE_PRIVATE_KEY from the release environment. Keep private keys out of the repository and client builds.
