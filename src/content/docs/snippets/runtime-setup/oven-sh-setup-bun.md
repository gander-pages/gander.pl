---
title: Setup Bun
description: Installs a pinned Bun version on the runner.
topic: devops
tags: [runtime-setup, github-action, actions-setup-node]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v2.2.0

## Use when

- A project uses Bun as package manager or runtime and CI must run `bun install`, `bun run` or `bunx`.

## Don't use when

- The project uses npm or Node only; use `actions/setup-node`.

## Availability and cost

GitHub-hosted action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/ci.yml` (workflow step):

```yaml
- name: Setup Bun
  uses: oven-sh/setup-bun@0c5077e51419868618aeaa5fe8019c62421857d6 # v2.2.0
  with:
    bun-version: "1.4.5"
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `bun-version` | `"1.4.5"` (all 9 uses) | Exact version, so CI matches the lockfile format. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`.

## Variants

9 uses across 4 projects, all `v2.2.0` and Bun `1.4.5`.

- `gander-tools/nms-lib/.github/workflows/ci.yml`, `gander-tools/flexy-deps/.github/workflows/publish.yml`, `gander-labs/Claude-Hub/.github/workflows/release.yml`.

## Pitfalls

- Bun does not run dependency install scripts by default; a package such as Lefthook needs `trustedDependencies` to install its hooks.
- Change the Bun version in one place per repository and let Renovate update it.

### Problems already fixed (from repository history)

None found in repository history.
