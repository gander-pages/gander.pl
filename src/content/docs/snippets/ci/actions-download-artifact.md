---
title: Download artifact
description: Fetches an artifact uploaded earlier in the same workflow run, so a second job can use it.
topic: devops
tags: [ci, github-action, cache]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v8.0.2

## Use when

- A job that runs project code uploads its result, and a second job with a write token downloads it without running that code.

## Don't use when

- The file is produced in the same job; no transfer needed.

## Availability and cost

Open-source action: public and private repositories, Free plan; counts against artifact storage.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/renovate-types.yml` (workflow step in the second job):

```yaml
- name: Download types
  uses: actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333 # v8.0.2
  with:
    name: worker-configuration
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `name` | `worker-configuration` | Name used by `actions/upload-artifact` in the first job. |

## Requirements

- Permissions: `contents: read` (the job pushing the result needs `contents: write`). Secrets: none.
- Prerequisites: `actions-upload-artifact` in an earlier job.

## Variants

1 use in `gander-workers/surreal-locations/.github/workflows/renovate-types.yml`: job one (read-only token, runs the PR's dependency code) uploads the regenerated file; job two (write token, no project code) downloads it and accepts only that one file.

## Pitfalls

- Separate the job that runs untrusted dependency code from the job that holds a write token.

### Problems already fixed (from repository history)

None found in repository history.
