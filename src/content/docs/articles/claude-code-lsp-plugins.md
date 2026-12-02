---
lastUpdated: 2026-12-02T13:15:00+01:00
title: Claude Code LSP plugins that don't install themselves
description: Why LSP plugins from the official Claude Code marketplace don't work after installation, and how to install the missing language servers on Linux.
topic: linux
tags: [claude code, lsp, plugins, linux, typescript, php, intelephense, python, pyright, bun]
---

**LSP plugins** in Claude Code give the agent what an editor gives a developer: go to definition, find references, type hints and error diagnostics. Instead of searching files as plain text, Claude asks a language server (Language Server Protocol) and gets an answer based on real code analysis.

In theory, you install a plugin from the official marketplace and everything should just work. In practice, at least for me, it didn't. This article covers the installation on Linux.

## The symptom

The plugin is installed and enabled, yet Claude Code reports:

```text
● Language server "plugin:typescript-lsp:typescript" couldn't start: its program "typescript-language-server" wasn't found. Check that it's installed and on your PATH. If you don't need it, disable the plugin that provides it.
```

The message says exactly what is missing: the `typescript-language-server` program on the `PATH`. What it doesn't say is where to get it.

At the time of writing, there is an open GitHub issue, [anthropics/claude-code#15148](https://github.com/anthropics/claude-code/issues/15148), that describes a similar problem: the `typescript-lsp`, `pyright-lsp` and `gopls-lsp` plugins install, but stay useless. The reporter shows in the logs that the LSP manager starts with zero servers, and that only the `README.md` file ends up in the plugin cache directory.

## A plugin is not a server

The key observation is simple: an LSP plugin in Claude Code **does not contain the language server itself**. It is only configuration that tells Claude Code which command to run for a given file extension. The commands are defined in [`marketplace.json`](https://github.com/anthropics/claude-plugins-official/blob/main/.claude-plugin/marketplace.json), and the server itself has to be installed separately and available on the `PATH`.

Instead of helplessly throwing up my hands, I looked at the README files of the plugins I needed. Each of them has an *Installation* section with instructions for installing the dependencies.

## Installing the dependencies

The READMEs install with `npm install -g` or `yarn global add` (Pyright also with `pip` and `pipx`). I use Bun, so the commands below are in that form. With npm, just replace `bun install -g` with `npm install -g`.

### TypeScript and JavaScript: `typescript-lsp`

The plugin runs `typescript-language-server --stdio` for `.ts`, `.tsx`, `.js`, `.jsx`, `.mts`, `.cts`, `.mjs` and `.cjs` files. The server also needs the `typescript` package itself, and it has to be TypeScript 6 or older. Source: [README](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/typescript-lsp/README.md).

```bash
bun install -g typescript-language-server typescript@6
```

The README installs plain `typescript`, which today means TypeScript 7. That version doesn't work with `typescript-language-server`. TypeScript 7 is the native port of the compiler and no longer ships `tsserver.js`, the component the server talks to. If a project has TypeScript 7 in its `node_modules`, the server falls back to the global `typescript`. When that one is also version 7, it gives up:

```text
plugin:typescript-lsp:typescript
✘ Request initialize failed with message: The TypeScript of the workspace (TypeScript 7.0.2 at "…/node_modules/typescript/lib") provides no tsserver.js.
  No other valid TypeScript installation was found. Exiting.
```

A global TypeScript 6 is enough for the fallback to succeed, and the project can keep TypeScript 7. If you already installed version 7 globally, `bun install -g typescript@6` replaces it.

### PHP: `php-lsp`

The plugin runs `intelephense --stdio` for `.php` files. Source: [README](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/php-lsp/README.md).

```bash
bun install -g intelephense
```

:::note[License]
Day to day we use the free version of Intelephense. If you need more features or want to use it commercially, you have to buy a license at [intelephense.com](https://intelephense.com/).
:::

### Python: `pyright-lsp`

The plugin runs `pyright-langserver --stdio` for `.py` and `.pyi` files. That executable comes with the `pyright` package. Source: [README](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/pyright-lsp/README.md).

```bash
bun install -g pyright
```

### Telling Claude Code where the servers are

Packages installed globally with Bun go to `~/.bun/bin`. If Claude Code doesn't see that directory on its `PATH`, it reports the "wasn't found" error even though the server is installed. Set `PATH` in the `env` block of `~/.claude/settings.json`:

```json
{
  "env": {
    "PATH": "/home/you/.bun/bin:/usr/local/bin:/usr/bin:/bin"
  }
}
```

Claude Code doesn't expand variables in `env` values, so `$HOME`, `$PATH` and `~` stay literal text. The value also replaces your shell's `PATH` instead of extending it. Use absolute paths and include the system directories. To get a ready value, run:

```bash
echo "$HOME/.bun/bin:$PATH"
```

After restarting Claude Code, the plugins started working for me.

## All LSP plugins

At the time of writing, the official marketplace [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) has 13 LSP plugins. None of them installs its server by itself. The table lists the program Claude Code looks for. The plugin's README describes how to install it.

| Plugin | Language | Program |
| --- | --- | --- |
| [`clangd-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/clangd-lsp/README.md) | C, C++ | `clangd` |
| [`csharp-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/csharp-lsp/README.md) | C# | `csharp-ls` |
| [`gopls-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/gopls-lsp/README.md) | Go | `gopls` |
| [`jdtls-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/jdtls-lsp/README.md) | Java | `jdtls` |
| [`kotlin-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/kotlin-lsp/README.md) | Kotlin | `kotlin-lsp` |
| [`liquid-lsp`](https://github.com/Shopify/liquid-skills/blob/main/plugins/liquid-lsp/README.md) | Liquid (Shopify) | `shopify` |
| [`lua-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/lua-lsp/README.md) | Lua | `lua-language-server` |
| [`php-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/php-lsp/README.md) | PHP | `intelephense` |
| [`pyright-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/pyright-lsp/README.md) | Python | `pyright-langserver` |
| [`ruby-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/ruby-lsp/README.md) | Ruby | `ruby-lsp` |
| [`rust-analyzer-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/rust-analyzer-lsp/README.md) | Rust | `rust-analyzer` |
| [`swift-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/swift-lsp/README.md) | Swift | `sourcekit-lsp` |
| [`typescript-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/typescript-lsp/README.md) | TypeScript, JavaScript | `typescript-language-server` |

## Final thoughts

If an LSP plugin "doesn't work", the first step should be reading its README, not reinstalling the plugin. Issue [#15148](https://github.com/anthropics/claude-code/issues/15148) describes a deeper problem with loading the `lspServers` configuration, so if you still see `No LSP server available for file type` after installing the server, it's worth following that thread.
