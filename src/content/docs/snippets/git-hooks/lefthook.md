---
title: Lefthook
description: Runs the same checks locally on commit and push that CI runs, so failures show up before the push.
topic: git
tags: [git-hooks, tool, husky]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** none · **Version:** 2.3.2

## Use when

- CI checks (lint, typecheck, tests) should fail on the developer's machine first, not after the push.
- A repository wants Git hooks installed automatically by `npm install` or `bun install`, with no per-developer setup.

## Don't use when

- Nobody commits locally, for example a repository only edited through the GitHub UI or bots.
- The hook would need tools the contributor may not have (PHP, `vendor/`); make it opt-in instead (see Variants).

## Availability and cost

Open-source tool run locally: no GitHub feature, no account. Public and private repositories, Free plan. It does not run in CI.

## GitHub setup

No setup required.

## Snippet

`lefthook.yml` (config, repository root):

```yaml
pre-commit:
  parallel: true
  commands:
    biome:
      glob: "*.{ts,tsx,js,jsx,json,jsonc}"
      run: npx biome check --write --no-errors-on-unmatched {staged_files}
      stage_fixed: true
    typecheck:
      run: npm run typecheck

pre-push:
  commands:
    test:
      run: npm run test
```

`package.json` (scripts and dependency):

```json
{
  "scripts": { "prepare": "lefthook install" },
  "devDependencies": { "lefthook": "2.3.2" }
}
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `parallel` | `true` on `pre-commit` | Formatter and typecheck run at the same time. |
| `glob` | `*.{ts,tsx,js,jsx,json,jsonc}` | Runs the formatter only when matching files are staged. |
| `{staged_files}` | in `run` | Limits the check to staged files. |
| `stage_fixed` | `true` | Re-stages files the formatter rewrote, so the fix lands in the commit. |
| `prepare` script | `lefthook install` | Installs the Git hooks on every dependency install. |
| Version | exact `2.3.2` | Same version for every contributor. |

## Requirements

- Permissions and secrets: none.
- Prerequisites: a package manager install step that runs `prepare`. With Bun, add `lefthook` to `trustedDependencies` so its install script may run (as in `gander-labs/Claude-Hub/lefthook.yml`).

## Variants

14 projects have a `lefthook.yml`; none are identical.

- **Node standard**: biome with `stage_fixed`, `typecheck`, and tests on `pre-push`. Examples: `gander-tools/ck-auto-indexer/lefthook.yml`, `gander-mcp/osm-overpass-mcp/lefthook.yml`.
- **Bun**: the same with `bunx biome` and `bun run`. Example: `gander-labs/Claude-Hub/lefthook.yml`.
- **Single check**: one job running `npm run check` or `bun run check`, so the hook runs exactly what CI runs. Example: `gander-tools/nms-lib/lefthook.yml` (also reads `rc: ~/.lefthookrc`).
- **Minimal**: only biome on `pre-commit`, no `stage_fixed`. Example: `gander-workers/github-viewer/lefthook.yml`.
- **PHP, opt-in**: `composer validate --strict`, `composer audit`, rector and ecs with a `fail_text` that names the fix command; enable with `lefthook install`, runs on the host. Example: `gander-pages/feng-shui-wlade/lefthook.yml`.
- **With commit-msg**: adds a `commit-msg` hook for commitlint. Example: `gander-tools/playground-js-lib/lefthook.yml` (see [commitlint](/snippets/git-hooks/commitlint)).

## Pitfalls

- Hooks are only installed after `prepare` runs; `npm ci --ignore-scripts` (used in CI and Dockerfiles) skips it on purpose.
- Bun does not run dependency install scripts by default; without `trustedDependencies` the hooks never install.
- Keep the hook list a subset of the CI checks, and say so in a comment; hooks drift from CI otherwise.
- Hooks are bypassed by `git commit --no-verify`, so CI stays the real gate.

### Problems already fixed (from repository history)

- **`postinstall` ran in consumers' installs.** `lefthook install` as `postinstall` failed with "fatal: not a git repository" for users installing the published package; it became `prepare`, which runs only in the repository itself (`gander-mcp/osm-tagging-schema-mcp`, `573aa23`).
- **The hook used the wrong runner.** A pre-commit hook called `bun` in an npm project and failed; changed to `npm` (`gander-tools/playground-js-lib`, `69a4bf6`).
- **A hook that fixed the lockfile was too heavy.** A pre-commit command that removed `libc` entries from the lockfile was added and then removed again to keep pre-commit simple (`gander-mcp/osm-tagging-schema-mcp`, `48f1db9`, `4701dc9`). Keep hooks fast and let CI own the heavy checks.
