---
title: reviewdog setup
description: Installs the reviewdog CLI, which posts linter output as pull request comments.
topic: devops
tags: [lint, github-action, raven-actions-actionlint]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v1.5.0

## Use when

- A linter should report findings as review comments on a pull request.

## Don't use when

- Nothing runs reviewdog afterwards; the only use found is installed and never called (see Pitfalls). Prefer an action with its own annotations, such as `raven-actions/actionlint`.

## Availability and cost

Open-source action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/actionlint.yml` (workflow step):

```yaml
- uses: reviewdog/action-setup@d8a7baabd7f3e8544ee4dbde3ee41d0011c3a93f # v1.5.0
  with:
    reviewdog_version: latest
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `reviewdog_version` | `latest` | Not pinned; unpinned versions change behaviour without a diff. |

## Requirements

- Permissions: none. Secrets: none.

## Variants

1 use in `gander-tools/playground-js-lib/.github/workflows/actionlint.yml`. The job installs reviewdog but no step runs it; the actionlint job downloads actionlint with a `curl | bash` script instead. This looks like unused leftover; `raven-actions/actionlint` does the same job (see that article).

## Pitfalls

- `reviewdog_version: latest` is an unpinned download.
- A setup step with no consumer adds a supply-chain dependency for nothing.

### Problems already fixed (from repository history)

None found in repository history.
