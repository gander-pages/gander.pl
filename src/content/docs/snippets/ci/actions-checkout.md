---
title: Checkout
description: Clones the repository into the runner workspace so later steps can read, build and test its files.
topic: devops
tags: [ci, github-action]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v7.0.1

## Use when

- A job needs the repository files: build, test, lint, release, or any step that reads the source.
- A release job needs the full history and tags (git-cliff changelog generation).
- A `pull_request` job must build the PR head commit instead of the merge commit.

## Don't use when

- The job only calls an API or uses files from an artifact (for example `actions/download-artifact`); skip the checkout and its cost.
- A reusable workflow in the same repository already checked out the code in a shared job; pass it as an artifact instead.

## Availability and cost

Public and private repositories, GitHub Free plan: no restriction. It runs on GitHub-hosted runners and counts toward normal Actions minutes (free minutes for public repositories; the included quota for private ones).

## GitHub setup

No setup required. The default `GITHUB_TOKEN` is enough for the repository the workflow runs in; set `permissions: contents: read` on the workflow.

## Snippet

`.github/workflows/ci.yml` (workflow):

```yaml
permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `persist-credentials` | `false` | Default in about 75 of 124 uses: the token is not left in `.git/config`, so later steps and third-party actions cannot reuse it. |
| `fetch-depth` | `0` | Only for release and changelog jobs: git-cliff needs full history and tags. Default (`1`) otherwise. |
| `ref` | `${{ github.event.pull_request.head.sha }}` | Only in `pull_request` jobs that must build the PR head, not the merge commit. |

## Requirements

- Permissions: `contents: read` (give a job `contents: write` only when it must push).
- Secrets: none.
- Runner: any GitHub-hosted or self-hosted runner with `git`.
- Prerequisites: none. It is normally the first step after the runner hardening step.

## Variants

All 23 projects pin by SHA with the version in a trailing comment, so Renovate can bump both. Usages by shape:

- **Default**: a bare step, or with `persist-credentials: false`. Example: `gander-mcp/osm-overpass-mcp/.github/workflows/code.yml`.
- **Full history**: `fetch-depth: 0` for release and publish jobs, with a comment such as "git-cliff needs history and tags". Example: `gander-mcp/osm-overpass-mcp/.github/workflows/release.yml`.
- **PR head**: `ref: ${{ github.event.pull_request.head.sha }}`, with `persist-credentials: false` where the job runs dependency code. Example: `gander-workers/surreal-locations/.github/workflows/renovate-types.yml`.
- **PR head, shallow**: the same `ref` with `fetch-depth: 1`. Example: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/fix-lockfile-libc.yml`.

## Pitfalls

- Without `persist-credentials: false` the token stays in `.git/config` for the rest of the job; a later step that runs project or dependency code can read it. Set it unless a later step must push.
- `fetch-depth: 1` (the default) breaks changelog and `git describe` steps; they fail or produce an empty changelog. Use `0` in release jobs.
- Checking out the PR head SHA in a `pull_request_target` workflow runs untrusted code with a write token. The `ref` variant here is used under `pull_request`, with `persist-credentials: false` where dependency code runs.
- Pin the SHA, not the tag: a moved tag changes what runs with your token.

### Problems already fixed (from repository history)

None found in repository history.
