---
title: Docker build and push
description: Builds a container image from a Dockerfile and pushes it to a registry, with Buildx cache.
topic: devops
tags: [container, github-action, kaniko]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v7.4.0

## Use when

- A workflow publishes a container image to GitHub Container Registry on release or on a branch.
- The Dockerfile has several targets (development and release).

## Don't use when

- The image is only built to test the Dockerfile; build without `push`.

## Availability and cost

Open-source action: public and private repositories, Free plan. Pushing to GitHub Container Registry uses package storage, which was not checked against current limits.

## GitHub setup

No setup required for the action. The job needs `packages: write`; to attest the image it also needs `id-token: write` and `attestations: write`.

## Snippet

`.github/workflows/publish-docker.yml` (workflow step):

```yaml
- name: Build and push Docker image
  id: build-and-push
  uses: docker/build-push-action@ef1fb9688fc3626d0fd5e462f502cbbdc6456feb
  with:
    context: .
    file: Dockerfile
    target: release
    push: true
    tags: ${{ steps.meta.outputs.tags }}
    labels: ${{ steps.meta.outputs.labels }}
    cache-from: type=gha
    cache-to: type=gha,mode=max
    platforms: linux/amd64
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `target` | `release` or the default `development` | Picks the Dockerfile stage. |
| `tags` / `labels` | `${{ steps.meta.outputs.* }}` | Produced by `docker/metadata-action`. |
| `cache-from` / `cache-to` | `type=gha` / `type=gha,mode=max` | Reuses layers between runs. |
| `platforms` | `linux/amd64` | Only the published platform. |
| `push` | `true` | Publishes the image. |

## Requirements

- Permissions: `contents: read`, `packages: write`; for attestation `id-token: write`, `attestations: write`.
- Prerequisites: [Docker login](/snippets/container/docker-login-action), [Setup Buildx](/snippets/container/docker-setup-buildx-action), [Docker metadata](/snippets/container/docker-metadata-action), [Hardened Node Dockerfile](/snippets/container/dockerfile).

## Variants

4 uses across 3 projects: two pinned by SHA without a version comment, one `v7.4.0`, one `v3`.

- Release and development targets: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`.
- Matrix of PHP images: `gander-tools/docker-dev/.github/workflows/main.yml`.
- Devcontainer image: `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-image.yml`.

## Pitfalls

- Pins without a version comment cannot be resolved by Renovate; add `# vX.Y.Z`.
- The checkout ref decides what is built; select it explicitly for tag, branch and pull-request builds.

### Problems already fixed (from repository history)

- **Wrong source built.** Edge and PR builds used the branch selected in the `workflow_dispatch` UI; explicit checkout refs were added (`refs/tags/<version>`, default branch, `refs/pull/<n>/head`) (`gander-mcp/osm-tagging-schema-mcp`, `5b51806`).
- **Tag format.** The leading `v` was stripped from Docker tags and the `workflow_run` trigger restored (`707ee0b`).
- **Token permissions.** Top-level `read-all` permissions were added to the publish workflow after Scorecard findings (`d63b991`).
