---
title: Vitest
description: Test runner configured per project type (plain Node, Vue, or Cloudflare Workers).
topic: devops
tags: [test, tool, jest]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** none · **Version:** 5.1.2

## Use when

- A TypeScript or JavaScript project needs a fast test runner with the same config model as Vite.
- Tests must run inside the Cloudflare Workers runtime (`@cloudflare/vitest-plugin`) with the project's `wrangler.jsonc` bindings.

## Don't use when

- The project is not JavaScript or TypeScript; use that language's runner.
- Tests need a real browser; Vitest here uses `node` (or jsdom per file), not a browser.

## Availability and cost

Open-source, runs in Node: no GitHub feature, no account. Public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`vitest.config.ts` (config, plain Node):

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { include: ["test/**/*.test.ts"] },
});
```

`package.json` (scripts and dependency):

```json
{
  "scripts": { "test": "vitest run", "test:watch": "vitest" },
  "devDependencies": { "vitest": "5.1.2" }
}
```

CI step (in `.github/workflows/code.yml`, after `npm ci --ignore-scripts`): `run: npm test`.

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `test.include` | `test/**/*.test.ts` (or `src/**/*.test.{ts,tsx}`) | Tests are found only where intended. |
| `vitest run` | for `test` | One-shot run for CI and hooks; `vitest` alone is watch mode. |
| `cloudflareTest({ wrangler: { configPath } })` | `./wrangler.jsonc` | Worker tests use the real bindings config. |
| `miniflare.bindings` | fake secret values | Tests and CI need no `.dev.vars` file. |
| Version | exact `5.1.2` | Same version for every contributor; Renovate bumps it. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`, `actions-setup-node`, installed dependencies.

## Variants

6 projects have a `vitest.config.*`:

- **Plain Node**: `gander-actions/skel-template-cli/vitest.config.ts` and `gander-labs/desklet-n8n-todoist/vitest.config.js` (JavaScript config, `test/**/*.test.js`).
- **Vue**: `gander-labs/github-dashboard/vitest.config.ts` uses `@vitejs/plugin-vue`, `globals: true`, `passWithNoTests`, and an `environment: "node"` with a comment that web tests opt into jsdom per file.
- **Cloudflare Workers**: `gander-workers/github-viewer/vitest.config.ts`, `gander-workers/claude-ping-pong/vitest.config.mts` and `gander-workers/surreal-locations/vitest.config.ts` (which adds fake bindings for secrets).
- **Related script**: `github-viewer` also has `test:scripts` running shell tests next to `vitest run`.

## Pitfalls

- `vitest` without `run` stays in watch mode and hangs in CI and hooks.
- Worker tests need a valid `wrangler.jsonc`; a stale generated types file fails `cf-typegen:check` in the same job.
- Secrets read in Workers tests must exist as fake bindings, or tests fail only in CI where `.dev.vars` is absent.

### Problems already fixed (from repository history)

None found in repository history.
