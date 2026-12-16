---
title: Docker metadata
description: Computes image tags and labels (latest, version, edge, pr-N) for the build step.
topic: devops
tags: [container, github-action, manual tag strings]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** c3b064c (no version comment)

## Use when

- A publish workflow needs several tags per build type: release, edge and pull-request builds.

## Don't use when

- A single fixed tag is enough; write it directly in `build-push-action`.

## Availability and cost

Open-source action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/publish-docker.yml` (workflow step):

```yaml
- name: Docker metadata
  id: meta
  uses: docker/metadata-action@c3b064c6d7c32446d6bc214ea075f1caad2de35a
  with:
    images: ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}
    tags: |
      type=raw,value=latest,enable=${{ needs.extract-version.outputs.is-release == 'true' }},priority=1000
      type=raw,value=${{ needs.extract-version.outputs.version-tag }},enable=${{ needs.extract-version.outputs.is-release == 'true' }},priority=900
      type=edge,enable=${{ needs.extract-version.outputs.version-tag == 'edge' }},priority=800
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `images` | `ghcr.io/<owner>/<image>` | Image name. |
| `tags` | `type=raw` and `type=edge` rules with `enable` and `priority` | `latest` only on a release; `edge` and `pr-N` for other builds. |

## Requirements

- Permissions: none. Secrets: none.
- Prerequisites: a step that decides the build type.

## Variants

1 use in `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`, pinned by SHA without a version comment.

## Pitfalls

- Without a version comment Renovate cannot update the pin; add `# vX.Y.Z`.

### Problems already fixed (from repository history)

- **Tag fixes.** The `latest` tag only on a GitHub Release, the leading `v` stripped from tags, and short commit hashes instead of `sha256` tags (`gander-mcp/osm-tagging-schema-mcp`, `6042d14`, `707ee0b`, `a8aa618`).
