---
title: Create GitHub App token
description: Mints a short-lived installation token for a GitHub App so API calls act as the app, with only the permissions requested.
topic: devops
tags: [automation, github-action, GITHUB_TOKEN, personal access token]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v3.2.0

## Use when

- A workflow must act under a bot identity (assign reviewers, write to pull requests) or needs more than `GITHUB_TOKEN` can do.

## Don't use when

- `GITHUB_TOKEN` already has the permissions you need.

## Availability and cost

Open-source action: public and private repositories, Free plan. Needs a GitHub App you create and install.

## GitHub setup

- **Scope org or repo**: create a GitHub App and install it on the repository; store its client ID in the variable `APP_CLIENT_ID` and its private key in the secret `APP_PRIVATE_KEY`. Without them the step fails to create a token.

## Snippet

`.github/workflows/auto-assign.yml` (workflow step):

```yaml
- uses: actions/create-github-app-token@bcd2ba49218906704ab6c1aa796996da409d3eb1 # v3.2.0
  id: app-token
  with:
    client-id: ${{ vars.APP_CLIENT_ID }}
    private-key: ${{ secrets.APP_PRIVATE_KEY }}
    permission-pull-requests: write
    permission-contents: read
    permission-issues: read
```

Later steps use `${{ steps.app-token.outputs.token }}`.

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `client-id` | `vars.APP_CLIENT_ID` | The app identifies itself. |
| `private-key` | `secrets.APP_PRIVATE_KEY` | Signs the token request. |
| `permission-*` | `pull-requests: write`, `contents: read`, `issues: read` | Narrows the token to what the job needs. |

## Requirements

- Permissions: none for the workflow itself. Secrets: `APP_PRIVATE_KEY`; variable `APP_CLIENT_ID`.

## Variants

1 use in `gander-actions/Auto-Assign-Bot/.github/workflows/auto-assign.yml`, so that requests appear under the app name. A comment notes that `permission-members: read` is needed for team reviewers.

## Pitfalls

- Request only the `permission-*` the job uses; the token is limited to them even if the app has more.

### Problems already fixed (from repository history)

None found in repository history.
