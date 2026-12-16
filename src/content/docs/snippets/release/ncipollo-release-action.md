---
title: Release action
description: Creates or updates a GitHub Release, with assets, as a draft first and published after the package is staged.
topic: devops
tags: [release, github-action, softprops/action-gh-release, gh release]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v1.21.0

## Use when

- A release workflow must create a GitHub Release with attached files and publish it only after the package step succeeds.

## Don't use when

- The repository has immutable releases enabled and you update a published release: assets cannot be added after publishing.

## Availability and cost

Open-source action: public and private repositories, Free plan.

## GitHub setup

- **Scope repo**: the job needs `contents: write`. If the organization enables immutable releases, create a draft, upload assets, then publish.

## Snippet

`.github/workflows/publish-npm.yml` (workflow steps):

```yaml
- name: Create draft GitHub Release with artifacts
  uses: ncipollo/release-action@339a81892b84b4eeb0f6e744e4574d79d0d9b8dd # v1.21.0
  with:
    tag: ${{ steps.version.outputs.tag }}
    artifacts: dist.tar.gz
    allowUpdates: true
    draft: true
    token: ${{ secrets.GITHUB_TOKEN }}

- name: Publish GitHub Release
  uses: ncipollo/release-action@339a81892b84b4eeb0f6e744e4574d79d0d9b8dd # v1.21.0
  with:
    tag: ${{ steps.version.outputs.tag }}
    allowUpdates: true
    draft: false
    omitBodyDuringUpdate: true
    omitNameDuringUpdate: true
    token: ${{ secrets.GITHUB_TOKEN }}
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `draft` | `true`, then `false` | Create, then publish after npm staging succeeded. |
| `allowUpdates` | `true` | The second call updates the same release. |
| `omitBodyDuringUpdate`, `omitNameDuringUpdate` | `true` | Do not overwrite text already set. |
| `artifacts` | `dist.tar.gz` | The release asset. |

## Requirements

- Permissions: `contents: write`. Secrets: none (`GITHUB_TOKEN`).

## Variants

2 uses in one project, `v1.21.0`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-npm.yml` (draft, then publish).

## Pitfalls

- Updating a published release fails when immutable releases are enabled.

### Problems already fixed (from repository history)

- **Immutable releases.** `allowUpdates: true` on a published release failed with "Cannot upload assets to an immutable release"; the workflow now uses draft, upload, npm publish, then publish, with `omit*` options so uploaded assets are left alone (`gander-mcp/osm-tagging-schema-mcp`, `1b42715`).
- **Docker `latest` tag only on release.** The publish trigger moved to the release event (`6042d14`, `b67c7dd`).
