---
title: Setup Deno
description: Installs Deno on the runner so a workflow can run `deno install` and `deno publish`.
topic: devops
tags: [runtime-setup, github-action, actions-setup-node, oven-sh-setup-bun]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** tag · **Version:** v2

## Use when

- A package is published to JSR with `deno publish` from CI.

## Don't use when

- The project uses Node or Bun only.

## Availability and cost

GitHub-hosted action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/publish.yml` (workflow step):

```yaml
- name: Install deno
  uses: denoland/setup-deno@v2
  with:
    deno-version: v2.x
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `deno-version` | `v2.x` | Latest Deno 2. |

## Requirements

- Permissions: `contents: read`, and `id-token: write` (set in `nms-lib`'s publish workflow). Secrets: none.
- Prerequisites: `actions-checkout`.

## Variants

1 use in `gander-tools/nms-lib/.github/workflows/publish.yml`, pinned by the moving tag `v2`, not by SHA, unlike every other action in the catalog.

## Pitfalls

- A moving tag changes what runs with your token; pin by SHA like the other actions.

### Problems already fixed (from repository history)

- **Wrong SHA.** An earlier SHA pin was incorrect and was replaced with the v2.0.3 SHA (`gander-tools/playground-js-lib`, `b1b379f`); `nms-lib` still uses the tag.
