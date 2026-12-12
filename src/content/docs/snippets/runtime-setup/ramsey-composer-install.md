---
title: Composer install
description: Installs PHP dependencies with Composer and caches them.
topic: devops
tags: [runtime-setup, github-action, composer install]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** 4.0.0

## Use when

- A PHP job needs `vendor/` from `composer.lock` and a dependency cache.

## Don't use when

- The job does not run PHP code; skip the install.
- Composer scripts are needed during install; this setup disables them.

## Availability and cost

Third-party action: public and private repositories, Free plan, normal Actions minutes.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/ci.yml` (workflow step, after `shivammathur/setup-php`):

```yaml
- uses: ramsey/composer-install@65e4f84970763564f46a70b8a54b90d033b3bdda # 4.0.0
  with:
    composer-options: --no-scripts
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `composer-options` | `--no-scripts` (4 uses) | Install scripts do not run in CI. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`, `shivammathur-setup-php` with `tools: composer:v2`.

## Variants

4 uses in one project, all `4.0.0`: `gander-pages/wianki/.github/workflows/ci.yml`.

## Pitfalls

- The restored cache is a risk in publishing workflows; keep it out of jobs that release artifacts.

### Problems already fixed (from repository history)

- **Platform pin for Renovate.** `platform.php` was pinned in `composer.json` so Renovate resolves the right versions for PHP 7.4 (`gander-pages/wianki`, `da0638b`).
