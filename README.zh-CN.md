<p align="center"><img src="crates/winc-app/assets/icon.png" width="128" alt="Gazec"></p>

# Gazec

[English](README.md)

Gazec 是基于 [Winc](https://github.com/DEEIX-AI/Winc) 独立维护的 macOS 原生代码编辑器，提供终端、Git、语言服务器、文档预览和 SSH 远程开发功能。

## 本地运行

安装 Xcode、命令行工具及 rustup。Cargo 会读取 `rust-toolchain.toml` 选择 Rust 工具链。

```sh
cargo build -p winc-pty
cargo run -- .
```

## 打包

```sh
cargo xtask server linux darwin
cargo xtask app
open target/release/bundle/Gazec.app
```

第一条命令可选，用于构建 Intel 和 Apple 芯片 Mac、x86_64 和 arm64 Linux 主机所需的 SSH 服务程序。打包时会收录本地已构建的服务程序。首次构建需要联网下载依赖和 Sparkle。默认使用本地临时签名，关闭自动更新。

## 使用

从 Gazec 菜单安装命令行工具后，可用 `gazec .` 打开当前目录，`gazec file.rs:12` 跳转到指定行，或用 `gazec ssh://host/path` 打开远程目录。

配置和会话保存在 `~/Library/Application Support/Gazec`。项目配置使用 `.gazec/config.json`，运行配置使用 `.gazec/run.json`，工作区文件扩展名为 `.gazec-project`。应用不会自动迁移 Winc 数据。

## 维护

参阅[上游同步说明](UPSTREAM.md)和[打包说明](release/README.md)。内部保留 Winc 的 Rust 包名和插件协议。

本项目使用 [GPL-3.0-or-later](LICENSE) 许可。原作者和第三方声明见 [NOTICE](NOTICE)。
