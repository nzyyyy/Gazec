# Gazec 与 Winc 的同步

Gazec 的长期分支为 `main`，上游为 [DEEIX-AI/Winc](https://github.com/DEEIX-AI/Winc) 的 `dev`。最近完整同步基线为 [a9ef57151](https://github.com/DEEIX-AI/Winc/commit/a9ef57151172d3dc048859dc652d1e9b13eb88d5)，对应 Winc 0.3.1030。Gazec 的版本独立记录在 VERSION 中。

首次克隆后执行一次 `git remote add -t dev upstream https://github.com/DEEIX-AI/Winc.git`。只向 origin 推送。开始同步前确认工作区干净，本地 main 已与 origin/main 对齐。

```sh
git fetch --no-tags upstream
git switch main
git log --oneline --cherry-pick --right-only main...upstream/dev
git diff --stat main...upstream/dev
git switch -c sync/winc
```

整批更新使用 `git merge --no-ff --no-commit upstream/dev`，检查自动合并及冲突后提交。只引入一项功能时先核对依赖，再按顺序执行 `git cherry-pick -x <sha>`。只在整批更新后记录新的完整同步基线。单项移植在提交信息保留来源。

## 冲突处理

- 核对 Cargo.toml、VERSION、crates/winc-version 和 xtask/src/dmg.rs。保留 Gazec 发行版本、包标识、命令和菜单，检查上游插件协议变化后再更新 PLUGIN_API。
- 保留 crates/winc-app/assets 的 Gazec 图标、.gazec 配置、Gazec 钥匙串服务和缓存路径。检查 CLI、IPC、终端的 GAZEC_* 变量、SSH 远端目录和辅助程序名。
- 保留 winc-* crate 名、winc/ 插件消息、winc 清单字段和 .winc-bin 插件目录。插件仓库与 schema 仍使用上游生态。
- 核对 .github、release、xtask 和更新源。保持 macOS 客户端范围，防止重新引入上游发布密钥配置、赞助、CLA、外站同步及 Windows/Linux 客户端安装包。保留远程主机支持、LICENSE 与 NOTICE。
- 不对整个目录批量选用某一方。合并上游修复后，检查新增文件中是否包含旧数据路径或发行地址。

## 验证

```sh
cargo fmt --all --check
cargo xtask syntax --check
cargo clippy --workspace --all-targets --locked -- -D warnings
cargo test --workspace --locked --no-fail-fast -- --test-threads=4
cargo xtask server linux darwin
cargo xtask app
codesign --verify --deep --strict target/release/bundle/Gazec.app
target/release/bundle/Gazec.app/Contents/MacOS/gazec --version
```

实机检查打开项目、终端、插件、SSH、菜单和 Dock 图标。确认与 Winc 并存时数据互相独立。通过后将同步分支合入 main，保留合并历史，避免下次重新处理同一批上游提交。
