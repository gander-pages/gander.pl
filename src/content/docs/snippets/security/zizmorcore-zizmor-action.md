---
title: zizmor
description: Audits GitHub Actions workflows for security problems (injection, unpinned actions, excessive permissions).
topic: devops
tags: [security, github-action, raven-actions-actionlint]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v0.9.2

## Use when

- Workflow files should be checked for security issues on every change, with annotations on the pull request.

## Don't use when

- You only need syntax and shell checks; use actionlint (zizmor does not replace it).

## Availability and cost

Open-source action: public and private repositories, Free plan. With `advanced-security: false` no SARIF is uploaded, so no GitHub Code Security is needed.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/ci.yml` (workflow step):

```yaml
- uses: zizmorcore/zizmor-action@1b4550e929643b8b26a62303c6bd64814271a4f1 # v0.9.2
  with:
    advanced-security: false
    annotations: true
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `advanced-security` | `false` (4 uses) | No SARIF upload; works on private repositories. |
| `annotations` | `true` (3) | Findings appear on the pull request. |
| `version` | `1.32.0` or `1.33.1` (2 uses) | Pins zizmor so a new release cannot change CI results unnoticed. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout` with `persist-credentials: false`.

## Variants

4 uses across 4 projects, all `v0.9.2`. Without the action, 5 projects run `uvx zizmor .` after `astral-sh/setup-uv`, and `csp-gander-tools` runs `pipx run zizmor==1.30.1 --min-severity medium .`.

- `gander-actions/skel-template-cli/.github/workflows/ci.yml`, `gander-pages/wianki/.github/workflows/ci.yml`, `gander-labs/desklet-n8n-todoist/.github/workflows/ci.yml`.

## Pitfalls

- Inline `zizmor: ignore[...]` comments must sit on the line zizmor reports; a version change can move it.
- Findings such as `artipacked` mean checkout keeps credentials; the release job that pushes needs an explicit ignore.

### Problems already fixed (from repository history)

- **Ignore on the wrong line.** zizmor 1.31.0 reported `dangerous-triggers` on the `pull_request_target` key instead of `on:`, so the inline ignore stopped matching and the job failed; the ignore moved and the version was pinned (`gander-labs/Claude-Hub`, `47b773d`).
- **A fix was reverted.** A batch of zizmor fixes in `ci.yml` was reverted and redone, and a dangerous-triggers ignore added to the auto-assign workflow (`gander-pages/wianki`, `b97c2d6`, `95ee6e2`, `cd094d0`).
- **Cache poisoning finding.** The npm cache was dropped from the release workflow (`gander-pages/feng-shui-wlade`, `04bce5a`).
