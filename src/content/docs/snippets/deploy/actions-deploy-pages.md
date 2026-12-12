---
title: Deploy Pages
description: Publishes the Pages artifact to GitHub Pages from a protected environment.
topic: devops
tags: [deploy, github-action, cloudflare-pages]
---

**Repositories:** public and private · **Plan:** free (public), paid (private) - Private repositories need a paid plan for Pages. · **Pinned by:** sha · **Version:** v5

## Use when

- A static site or docs should be published from the default branch to GitHub Pages.

## Don't use when

- The workflow runs on pull requests; the deploy job is limited to the default branch.

## Availability and cost

Public repositories: free. Private repositories: Pages needs a paid plan (not re-checked).

## GitHub setup

- **Scope repo**: Settings > Pages > Source must be GitHub Actions; the `github-pages` environment is created by it. Without Pages enabled the deploy fails.

## Snippet

`.github/workflows/pages.yml` (workflow job `deploy`):

```yaml
deploy:
  if: github.ref == 'refs/heads/main' && github.event_name != 'pull_request'
  needs: build
  runs-on: ubuntu-latest
  permissions:
    pages: write
    id-token: write
  environment:
    name: github-pages
    url: ${{ steps.deployment.outputs.page_url }}
  steps:
    - id: deployment
      uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346 # v5
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `environment` | `github-pages` with `url` | Shows the deployed URL in the run. |
| `if` | default branch, not a pull request | Pull requests only prove the site builds. |

## Requirements

- Permissions: `pages: write`, `id-token: write` on the deploy job only.
- Prerequisites: `actions-upload-pages-artifact` in an earlier job.

## Variants

1 use in `gander-labs/composer-audit-ignore/.github/workflows/pages.yml`.

## Pitfalls

- Fails when Pages is not enabled for the repository.

### Problems already fixed (from repository history)

- **Hardening.** Deploy only from main, with the two write permissions limited to this job (`gander-labs/composer-audit-ignore`, `4f23b83`).
