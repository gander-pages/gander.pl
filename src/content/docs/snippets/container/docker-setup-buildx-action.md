---
title: Setup Buildx
description: Sets up Docker Buildx so builds can use the GitHub Actions cache and multiple platforms.
topic: devops
tags: [container, github-action, docker build]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v4.4.1

## Use when

- A workflow builds images with `docker/build-push-action` and wants layer caching (`type=gha`) or multi-platform builds.

## Don't use when

- A plain `docker build` on the runner is enough and no cache is needed.

## Availability and cost

Open-source action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/publish-docker.yml` (workflow step):

```yaml
- name: Set up Docker Buildx
  uses: docker/setup-buildx-action@21162887f0d6e25b4e8eafb0cf44cf9bf7f6acd3
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `cache-binary` | `false` (1 use) | Skips caching the Buildx binary. |

## Requirements

- Permissions: none. Secrets: none.

## Variants

3 uses across 3 projects: one by SHA only, one `v2`, one `v4.4.1`.

- `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`, `gander-tools/docker-dev/.github/workflows/main.yml`, `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-image.yml`.

## Pitfalls

- Two of three pins have no matching version comment; Renovate cannot resolve them.

### Problems already fixed (from repository history)

None found in repository history.
