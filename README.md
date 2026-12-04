# FaFa for Orca

Local-first Markdown publishing toolbox for WeChat Official Account drafts inside [Orca](https://www.onorca.dev).

## Features

- **Workspace Discovery**: Automatically detects local Orca workspaces containing `fafa.config.yaml`.
- **Articles Sidebar**: Filter articles, open source Markdown in Orca's editor, run offline validation diagnostics, and switch workspace defaults or article front matter overrides (`theme`, custom CSS, `codeTheme`, `imageCaption`).
- **Offline WeChat Preview Panel**: Toggle between 760px desktop and 390px mobile widths and day/night outer reading canvas without modifying source content or inverting media.
- **Document Export**: Export HTML, PDF, and PNG using FaFa's shared export pipeline, with one-click managed Chromium browser installation when missing.
- **Draft-Box Safety**: Strictly delivers to the WeChat Official Account draft box only—never publishes directly—requiring side-effect-free preflight and explicit confirmation with build-hash verification.
- **Accounts & History**: Manage WeChat Official Account credentials, probe draft API capabilities, and inspect recent operations.
- **Bilingual UI**: Full `zh-CN` and `en` localization following Orca's interface language.

## Requirements

When installed standalone from GitHub or Orca Marketplace, this plugin runs FaFa through your local `fafa` CLI (auto-detected from `PATH` or `~/.local/bin/fafa`, or configured via **Settings -> Plugins -> FaFa -> FaFa CLI Executable Path**).

Install the FaFa CLI from the main repository: <https://cnb.cool/elonzh/fafa>

## Install in Orca

```sh
orca plugin install elonzh/orca-fafa --json
```

Review the requested capabilities printed by Orca and re-run with the returned `--approve <fingerprint>` flag.

## Source & License

- Main project: <https://cnb.cool/elonzh/fafa>
- Plugin distribution repository: <https://github.com/elonzh/orca-fafa>
- License: MIT
