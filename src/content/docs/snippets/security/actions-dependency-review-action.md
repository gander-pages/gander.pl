---
title: Dependency review
description: Checks the dependency changes in a pull request for known vulnerabilities and fails the check above a severity.
topic: devops
tags: [security, github-action, dependabot-alerts]
---

**Repositories:** public and private · **Plan:** free (public), paid (private) - Private repositories need GitHub Code Security. · **Pinned by:** sha · **Version:** v5.0.1

## Use when

- Pull requests that change dependencies or workflow action versions should be blocked when they add a vulnerable package.

## Don't use when

- A private repository without GitHub Code Security (see Availability).
- You only need alerts on the default branch; Dependabot or Renovate cover that.

## Availability and cost

Public repositories: free. Private repositories: the dependency graph and dependency review need GitHub Code Security (from GitHub documentation as known when writing; not re-checked).

## GitHub setup

- **Scope repo**: the dependency graph must be enabled (Settings > Advanced Security); the exact path was not recorded. The job needs `pull-requests: read` to compare changes.

## Snippet

`.github/workflows/dependency-review.yml` (workflow):

```yaml
on:
  pull_request:

permissions:
  contents: read

jobs:
  dependency-review:
    runs-on: ubuntu-26.04
    permissions:
      contents: read
      pull-requests: read
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - name: Dependency Review
        uses: actions/dependency-review-action@bbc44d14a204704ccc493733616cd1e93a0321ec # v5.0.1
        with:
          fail-on-severity: moderate
          comment-summary-in-pr: always
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `fail-on-severity` | `moderate` | Fails on moderate or higher vulnerabilities. |
| `comment-summary-in-pr` | `always` | Summary comment on every pull request. |
| `warn-on-openssf-scorecard-level` | `3` | Warns, does not fail, on low Scorecard level. |
| `deny-licenses`, `allow-licenses` | commented out | License rules left as examples. |

## Requirements

- Permissions: `contents: read`, `pull-requests: read` (and `pull-requests: write` to post the comment). Secrets: none.

## Variants

2 uses across 2 projects, `v5.0.1`.

- `gander-mcp/osm-tagging-schema-mcp/.github/workflows/dependency-review.yml` (runs on pull requests, with a path filter).
- `gander-tools/playground-js-lib/.github/workflows/dependency-review.yml`.

## Pitfalls

- Action versions in workflow files are dependencies; filter paths must include `.github/workflows/**`.
- Branch names in the workflow must match the protected branch (`master` here).

### Problems already fixed (from repository history)

- **Workflow changes were not reviewed.** The path filter only watched `package.json` and `package-lock.json`, so changing an Action pin did not start the review (`gander-mcp/osm-tagging-schema-mcp`, `640752f`).
- **Wrong branch references.** Triggers named `main` while the protected branch is `master`; fixed together with removing a disabled CodeQL workflow (`4f4b418`).
