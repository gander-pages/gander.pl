---
title: Setup uv
description: Installs the `uv` Python tool so `uvx` can run Python CLIs such as zizmor without a Python project.
topic: devops
tags: [runtime-setup, github-action, zizmorcore-zizmor-action]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v10.4.2

## Use when

- A job needs to run a Python-based CLI (`uvx zizmor .`) without installing Python packages by hand.

## Don't use when

- The project is a Python project with its own environment setup; use the Python setup it already has.

## Availability and cost

GitHub-hosted action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/workflow.yml` (workflow step):

```yaml
- name: Install uv
  uses: astral-sh/setup-uv@36300bab3f61b84e19f32b6bd26b7897f3c7e951 # v10.4.2
  with:
    enable-cache: false
- name: Run zizmor
  run: uvx zizmor .
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `enable-cache` | `false` (all 5 uses) | No cache restore in a workflow that lints workflows, so no cache poisoning path. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`.

## Variants

5 uses across 5 projects, `v10.4.2`; all used only to run zizmor via `uvx`.

- `gander-mcp/osm-overpass-mcp/.github/workflows/workflow.yml`, `gander-tools/ck-auto-indexer/.github/workflows/workflow.yml`, `gander-workers/claude-ping-pong/.github/workflows/workflow.yml`.

## Pitfalls

- Pin the tool version you run through `uvx` too; an unpinned `uvx zizmor` changes behaviour without a diff.

### Problems already fixed (from repository history)

None found in repository history.
