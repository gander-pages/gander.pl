---
title: actionlint
description: Lints GitHub Actions workflow files (syntax, expressions, shell scripts) and fails the job on errors.
topic: devops
tags: [lint, github-action, rhysd/actionlint]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v2.3.0

## Use when

- Workflow files should be checked on every change: wrong `needs`, bad `${{ }}` expressions, shellcheck problems in `run:` blocks.
- You want annotations on the pull request instead of a failed run discovered later.

## Don't use when

- The repository has no workflows.
- You want security rules (injection, unpinned actions); pair it with zizmor, which checks different things.

## Availability and cost

Public and private repositories, Free plan, normal Actions minutes.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/workflow-lint.yml` (workflow):

```yaml
jobs:
  actionlint:
    runs-on: ubuntu-26.04
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: raven-actions/actionlint@b2c081142d48083ced1b35912160cab58b91b816 # v2.3.0
        with:
          fail-on-error: true
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `fail-on-error` | `true` (4 uses) | The job fails when a workflow has an error. |
| `matcher` | `true` (2) | Inline annotations. |
| `cache` | `true` (2) | Reuses the downloaded actionlint binary. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`.

## Variants

10 uses across 10 projects, all `v2.3.0`.

- **Alongside zizmor** in one workflow: `gander-tools/csp-gander-tools/.github/workflows/workflow-lint.yml`.
- **Own workflow with hardening**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/actionlint.yml`.

## Pitfalls

- Existing shellcheck findings in old workflows can block CI the first time; fix them or temporarily make the job non-blocking.

### Problems already fixed (from repository history)

- **Shellcheck errors.** SC2242 and other shellcheck findings in a workflow failed the lint job (`gander-mcp/osm-tagging-schema-mcp`, `f83fad0`, `076fce6`).
- **Blocking versus non-blocking.** One project made the job non-blocking because of old shellcheck issues, then turned blocking back on (`gander-tools/playground-js-lib`, `a94bf86`, `96f4562`).
