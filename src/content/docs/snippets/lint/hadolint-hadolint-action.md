---
title: Hadolint
description: Lints a Dockerfile for best-practice problems and fails above a threshold.
topic: devops
tags: [lint, github-action, goodwithtech-dockle-action]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v3.5.0

## Use when

- A Dockerfile changes and should be linted for DL/SC rules on every pull request.

## Don't use when

- The Dockerfile is generated.

## Availability and cost

Open-source action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/devcontainer-lint.yml` (workflow step) and `.hadolint.yaml` (ignored rules with reasons):

```yaml
- name: Lint Dockerfile
  uses: hadolint/hadolint-action@06be81baf89a55ffd0e24b8f04a4185738dd3387 # v3.5.0
  with:
    dockerfile: .devcontainer/Dockerfile
    config: .hadolint.yaml
    failure-threshold: warning
```

```yaml
ignored:
  # Debian 11 is EOL and frozen on archive.debian.org, so pins would never move.
  - DL3008
  # Alpine drops old package revisions, so apk pins break rebuilds.
  - DL3018
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `dockerfile` | `.devcontainer/Dockerfile` | The file to lint. |
| `config` | `.hadolint.yaml` | Ignored rules, each with a reason. |
| `failure-threshold` | `warning` | Warnings and errors fail the job. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`.

## Variants

1 use in `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-lint.yml`, which ignores DL3008, DL3018, DL3059 and DL3066, each with a one-line reason in `.hadolint.yaml`.

## Pitfalls

- Every ignored rule needs a reason in the config, or it stays forever.

### Problems already fixed (from repository history)

None found in repository history.
