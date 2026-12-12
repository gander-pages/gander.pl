---
title: Delete package versions
description: Prunes old versions of a container package so only the current one stays stored.
topic: devops
tags: [automation, github-action, ghcr-cleanup-action]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v5.0.0

## Use when

- A package registry image is rebuilt often and only the newest version should remain (one `latest` tag).

## Don't use when

- Older versions must stay for rollback or for supply-chain audits.

## Availability and cost

Open-source action: public and private repositories, Free plan. Deleting reduces package storage use.

## GitHub setup

- **Scope repo**: the job needs `packages: write`. The package must be linked to the repository.

## Snippet

`.github/workflows/devcontainer-image.yml` (workflow step, after the push):

```yaml
- name: Prune old versions
  uses: actions/delete-package-versions@e5bc658cc4c965c472efe991f8beea3981499c55 # v5.0.0
  with:
    package-name: ${{ env.PACKAGE }}
    package-type: container
    delete-only-untagged-versions: "true"
    min-versions-to-keep: 0
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `package-type` | `container` | Container registry packages. |
| `delete-only-untagged-versions` | `"true"` | The new image carries the `latest` tag, so the old one is untagged and deleted. |
| `min-versions-to-keep` | `0` | No extra versions kept. |

## Requirements

- Permissions: `packages: write`, `contents: read`. Secrets: none.
- Prerequisites: the new image was pushed first.

## Variants

1 use in `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-image.yml`, with `concurrency` and `cancel-in-progress: false` so two runs cannot prune each other.

## Pitfalls

- Never run it before the push; with `min-versions-to-keep: 0` a failed push leaves no image.
- Do not combine with a cancelling concurrency group.

### Problems already fixed (from repository history)

- **Cleanup action pinned to a valid commit.** A different cleanup action (`ghcr-cleanup-action`) in another project referenced a non-existent commit SHA and was fixed (`gander-mcp/osm-tagging-schema-mcp`, `91d898b`).
