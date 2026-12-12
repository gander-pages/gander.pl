---
title: Paths filter
description: Detects which groups of files changed in a push or pull request, so later jobs or steps can be skipped.
topic: devops
tags: [ci, github-action, on.<event>.paths]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v4.0.3

## Use when

- A workflow should run heavy jobs (tests, dependency review) only when relevant files changed.
- You need named groups such as `code`, `docs` and `security` to branch on.

## Don't use when

- A plain `on.<event>.paths` filter is enough; it needs no extra action, but it skips the whole workflow instead of single steps.

## Availability and cost

Third-party action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/test.yml` (workflow step):

```yaml
- name: Check for file changes
  uses: dorny/paths-filter@ceb8a2b8f2d89434be7ff52d3de7ec3738c5cc9d # v4.0.3
  id: filter
  with:
    filters: |
      code:
        - 'src/**'
        - 'package.json'
        - 'package-lock.json'
        - '.github/workflows/**'
      docs:
        - '*.md'
```

Later steps read `steps.filter.outputs.code`.

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `filters` | multi-line map of named globs | One named group per kind of change; output is `true` or `false` per group. |

## Requirements

- Permissions: `contents: read` (and `pull-requests: read` on pull requests). Secrets: none.
- Prerequisites: `actions-checkout` for push events.

## Variants

5 uses in one project, `v4.0.3`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/test.yml`, with groups `code`, `docs`, `any`, `dependencies`, `security` and `workflows` in different workflows.

## Pitfalls

- The group list must include workflow files; otherwise changing an Action version does not trigger the job.

### Problems already fixed (from repository history)

- **Action versions were not watched.** The dependency-review path filter only checked `package.json` and `package-lock.json`, so dependency review never ran when Action pins changed in workflow files; workflow files were added to the filter (`gander-mcp/osm-tagging-schema-mcp`, `640752f`).
