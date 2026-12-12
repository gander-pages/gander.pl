---
title: Labeler
description: Labels pull requests from rules in `.github/labeler.yml` (branch name, changed files).
topic: devops
tags: [automation, github-action, actions/labeler]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v1.14.0

## Use when

- Pull requests should get labels automatically: bot branches (`renovate/`, `claude/`) or documentation changes.

## Don't use when

- You only need labels by changed paths; `actions/labeler` covers that without a third-party action.

## Availability and cost

Third-party action: public and private repositories, Free plan.

## GitHub setup

- **Scope repo**: the workflow needs `pull-requests: write` and `issues: write`, and the labels it applies must exist or the action creates them (not checked).

## Snippet

`.github/workflows/labeler.yml` (workflow step) and `.github/labeler.yml` (rules):

```yaml
- name: Apply labels
  uses: srvaroa/labeler@bf262763a8a8e191f5847873aecc0f29df84f957 # v1.14.0
  env:
    GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

```yaml
version: 1
labels:
  - label: "renovate"
    branch: "^renovate/.*"
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `GITHUB_TOKEN` | `secrets.GITHUB_TOKEN` | Passed through `env`, not `with`. |

## Requirements

- Permissions: `contents: read`, `pull-requests: write`, `issues: write`. Secrets: none.
- Prerequisites: `actions-checkout`, `.github/labeler.yml`.

## Variants

1 use, `v1.14.0`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/labeler.yml` on `pull_request`, with rules for `claude/` and `renovate/` branches and documentation changes.

## Pitfalls

- Runs on `pull_request`; pull requests from forks get a read-only token and cannot be labeled.

### Problems already fixed (from repository history)

None found in repository history.
