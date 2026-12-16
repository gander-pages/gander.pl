---
title: Dockle
description: Audits a built container image against CIS Docker benchmark checks and fails on warnings.
topic: devops
tags: [security, github-action, aquasecurity-trivy-action]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v0.4.15

## Use when

- A container image should be checked for bad practices (secrets in ENV, root user, setuid files) before publishing.

## Don't use when

- You need vulnerability scanning of packages; use Grype or Trivy.

## Availability and cost

Open-source action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/devcontainer-scan.yml` (workflow step):

```yaml
- name: Audit image
  uses: goodwithtech/dockle-action@e30e6af832aad6ea7dca2a248d31a85eab6dbd68 # v0.4.15
  with:
    image: fsw-lint-${{ matrix.target }}:ci
    ignore: DKL-DI-0004
    sensitive-word: secret
    format: json
    output: reports/dockle-${{ matrix.target }}.json
    exit-code: "1"
    exit-level: warn
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `exit-code` / `exit-level` | `"1"` / `warn` | WARN and FATAL fail the job; INFO findings from upstream bases are accepted. |
| `ignore` | `DKL-DI-0004` | False positive on the upstream `python:alpine` layer. |
| `sensitive-word` | `secret` | An empty value makes Dockle flag every ENV key (CIS-DI-0010). |
| `format` / `output` | `json` / `reports/dockle-<target>.json` | Report kept for review. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: a locally built image.

## Variants

1 use in `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-scan.yml`, in a matrix over image targets. A comment explains that with both `output` and `exit-code` set, Dockle runs twice: once for the JSON report, once to print the list and fail.

## Pitfalls

- Accepted INFO findings (content trust, HEALTHCHECK, setuid/setgid files from Debian or Alpine) are documented next to the step; keep that list short and explained.

### Problems already fixed (from repository history)

None found in repository history.
