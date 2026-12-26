//! Gazec macOS client.
#[cfg(not(target_os = "macos"))]
compile_error!("Gazec requires macOS");

fn main() {
    winc_app::run();
}
