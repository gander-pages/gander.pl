---
title: Docker login
description: Logs in to a container registry (GitHub Container Registry or Docker Hub) before a push.
topic: devops
tags: [container, github-action, docker/login-action with ghcr.io only]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v4.8.0

## Use when

- A workflow pushes an image to ghcr.io (with `GITHUB_TOKEN`) or Docker Hub (with a token secret).

## Don't use when

- The workflow only builds; no login needed.

## Availability and cost

Open-source action: public and private repositories, Free plan. GitHub Container Registry package storage limits were not checked.

## GitHub setup

- **Scope repo**: the job needs `packages: write` for ghcr.io. For Docker Hub, add `DOCKERHUB_USERNAME` and `DOCKERHUB_TOKEN` as repository secrets; without them the login step fails.

## Snippet

`.github/workflows/publish-docker.yml` (workflow step):

```yaml
- name: Log in to GitHub Container Registry
  uses: docker/login-action@ba754150c9dbbaa912ae0ac3cfba43f84195cef2
  with:
    registry: ghcr.io
    username: ${{ github.actor }}
    password: ${{ secrets.GITHUB_TOKEN }}
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `registry` | `ghcr.io` or `${{ env.REGISTRY }}` | Target registry. |
| `username` | `${{ github.actor }}` or `secrets.DOCKERHUB_USERNAME` | Who pushes. |
| `password` | `secrets.GITHUB_TOKEN` or `secrets.DOCKERHUB_TOKEN` | Built-in token for ghcr.io; an access token for Docker Hub. |

## Requirements

- Permissions: `packages: write`. Secrets: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN` for Docker Hub only.

## Variants

3 uses across 3 projects: one by SHA, one `v2`, one `v4.8.0`.

- ghcr.io: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`, `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-image.yml`.
- Docker Hub: `gander-tools/docker-dev/.github/workflows/main.yml`.

## Pitfalls

- Use a scoped access token for Docker Hub, not the account password.

### Problems already fixed (from repository history)

None found in repository history.
