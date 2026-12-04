# 发发 FaFa for Orca

本地优先的微信公众号 Markdown 草稿发布工具箱 [Orca](https://www.onorca.dev) 插件。默认简体中文界面，并完整支持英文。

## 主要能力

- **工作区内容库发现**：自动识别 Orca 本地工作区根目录中的 `fafa.config.yaml`，支持一键初始化内容库。
- **文章侧边栏**：筛选文章、在 Orca 编辑器中打开源文稿、执行离线校验诊断，并切换工作区默认排版或单篇 front matter 覆盖（`theme`、自定义 CSS、`codeTheme`、`imageCaption`）。
- **离线微信排版预览**：支持桌面（760px）/ 手机（390px）宽度与日间/夜间外层阅读画布切换，不修改源文稿，也不覆盖文章配色或反色图片、Mermaid 与 LaTeX 静态图。
- **多格式导出**：复用共享导出管线生成 HTML、PDF 与 PNG，缺失 Chromium 运行时时支持一键安装恢复。
- **草稿箱安全边界**：仅写入微信公众号草稿箱，绝不执行正式发布；写入前必须完成无副作用预检并核对构建哈希后显式确认。
- **账号与操作历史**：管理公众号账号、探测草稿接口能力并查看本地操作记录。

## 运行前提

从 GitHub 或 Orca Marketplace 独立安装时，插件通过本机 `fafa` CLI 的 JSON 协议复用核心能力（自动依次查找 **设置 -> 插件 -> 发发 FaFa -> FaFa CLI 可执行文件路径**、`~/.local/bin/fafa` 与 `PATH`）。

请从主仓库安装 FaFa CLI：<https://github.com/elonzh/fafa>

## 在 Orca 中安装

```sh
orca plugin install elonzh/orca-fafa --json
```

确认 Orca 输出的权限清单后，按提示附带 `--approve <fingerprint>` 完成安装。

## 源码与许可

- 主仓库：<https://github.com/elonzh/fafa>
- Orca 插件分发仓库：<https://github.com/elonzh/orca-fafa>
- 许可证：MIT
