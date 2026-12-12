---
title: Biome
description: One tool that formats and lints JavaScript, TypeScript and JSON, and checks both in CI with `biome ci`.
topic: devops
tags: [lint, tool, eslint, prettier]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** none · **Version:** 2.6.10

## Use when

- A JavaScript or TypeScript project needs formatting and linting in one fast tool instead of Prettier plus ESLint.
- CI must fail on any formatting or lint difference (`biome ci`), while developers fix locally with `biome check --write`.

## Don't use when

- The project needs ESLint plugins Biome does not have (framework-specific rules); keep ESLint for those.
- The files are not JS, TS, JSON or CSS (for example PHP or Kotlin); use that language's own formatter.

## Availability and cost

Open-source tool run from npm: no account, no GitHub feature. Works the same in public and private repositories on the Free plan; it only uses normal Actions minutes.

## GitHub setup

No setup required.

## Snippet

`biome.json` (config):

```json
{
    "$schema": "./node_modules/@biomejs/biome/configuration_schema.json",
    "vcs": { "enabled": true, "clientKind": "git", "useIgnoreFile": true },
    "formatter": { "indentStyle": "space", "indentWidth": 4 },
    "linter": { "enabled": true },
    "files": { "includes": ["**", "!**/*.md"] }
}
```

`package.json` (scripts):

```json
{
    "scripts": {
        "lint": "biome ci .",
        "check": "biome check .",
        "fix": "biome check --write ."
    },
    "devDependencies": {
        "@biomejs/biome": "2.6.10"
    }
}
```

`.github/workflows/code.yml` (workflow step, after `npm ci --ignore-scripts`):

```yaml
- name: Quality (Biome)
  run: npx biome ci .
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `vcs.useIgnoreFile` | `true` | Biome skips everything in `.gitignore`. |
| `formatter.indentStyle` / `indentWidth` | `space`/`4` (most), `space`/`2`, or `tab`/`2` | Chosen per project; see Variants. |
| `files.includes` | `["**", "!**/*.md", ...]` | Excludes generated files and Markdown. |
| `@biomejs/biome` version | exact `2.6.10` in 13 of 14 projects | Exact pin so formatting does not change between runs; Renovate bumps it. One project uses `~2.6.10`. |
| CI command | `biome ci .` | Read-only, fails on formatting and lint; `check --write` is for local fixes. |

## Requirements

- Permissions: `contents: read`.
- Secrets: none.
- Runner: any with Node.
- Prerequisites: `actions-checkout`, `actions-setup-node`, installed dependencies (`npm ci`).

## Variants

14 projects have a `biome.json`. They differ in formatting and ignores:

- **4 spaces**: `gander-workers/github-viewer/biome.json`, `gander-tools/flexy-deps/biome.json`, `nms-lib`, `playground-js-lib`.
- **2 spaces**: `gander-workers/surreal-locations/biome.json`, `gander-pages/posazki-demimoza/biome.json`.
- **Tabs**: `gander-mcp/osm-tagging-schema-mcp/biome.json` (tab width 2, line width 100, recommended rule preset, `organizeImports` on, `noExplicitAny` as warning) and `gander-tools/csp-gander-tools/biome.json`.
- **Script layouts**: `github-viewer` uses `lint`=`biome ci .`, `check`, `fix`. `osm-overpass-mcp` uses `lint`=`biome check .`, `fix`. `flexy-deps` splits `format`, `lint` and `check` with a `:fix` variant each.
- **CI step**: `npx biome ci .` in `gander-workers/github-viewer/.github/workflows/code.yml` and `gander-mcp/osm-overpass-mcp/.github/workflows/code.yml`.

## Pitfalls

- Use `biome ci` in CI, not `biome check`: `ci` is the read-only mode meant for CI. 2 of 14 projects run `biome check` as their `lint` script, which is fine locally.
- A `$schema` path under `node_modules` fails to resolve until dependencies are installed; the URL form (`https://biomejs.dev/schemas/<version>/schema.json`) works without install but goes stale: `osm-tagging-schema-mcp` points at 2.6.2 while 2.6.10 is installed.
- Keep the Biome version exact: a minor bump can reformat the repository and fail CI.

### Problems already fixed (from repository history)

- **Unformatted code blocked a release.** `biome ci .` failed in the Release workflow because earlier commits skipped `biome check --write` (`gander-tools/ck-auto-indexer`, `93a2f88`). A badly formatted `jsr.json` did the same to a publish after a Release Please merge (`gander-tools/playground-js-lib`, `50c778e`). Run the fixer before committing; the Lefthook hook does this.
- **`npm ci` rewrote the lockfile.** npm 11.6.4 in CI dropped the `libc` fields of Biome's optional platform packages, so `package-lock.json` no longer matched and CI failed. The lockfile was regenerated without `libc` entries (`gander-mcp/osm-tagging-schema-mcp`, `4aef4f0`, again in `86ee970`).
- **A new `bunx` invocation failed the SonarCloud quality gate.** Rule `githubactions:S8543` flagged `bunx biome ci --reporter=github .` as an unpinned package; the step became `bun run biome ci ...`, which runs the locked local binary (`gander-labs/Claude-Hub`, OpenSpec change `pin-biome-ci-invocation`).
- **Range versions drift.** The tilde range `~` on `@biomejs/biome` was replaced by an exact version (`gander-mcp/osm-tagging-schema-mcp`, `59c03de`); `biome.json` `$schema` versions need a bump with each Biome upgrade (`gander-labs/Claude-Hub`, `5dcd229`).
- **Markdown and generated files were checked.** Markdown was excluded in `gander-workers/github-viewer` (`651fd26`); `openspec` and SVG files in `gander-pages/posazki-demimoza` (`31851a5`).
