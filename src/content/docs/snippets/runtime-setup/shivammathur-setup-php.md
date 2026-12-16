---
title: Setup PHP
description: Installs a PHP version with chosen extensions and tools (Composer) on the runner.
topic: devops
tags: [runtime-setup, github-action, docker/php images]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** 2.40.0

## Use when

- A PHP job on a GitHub-hosted runner needs a specific PHP version, extensions or Composer.
- The PHP version should come from an earlier step (for example read from `composer.json`).

## Don't use when

- The project runs its tests inside a Docker image that already has PHP.
- The job needs no PHP.

## Availability and cost

Third-party action: public and private repositories, Free plan, normal Actions minutes. No account.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/ci.yml` (workflow step):

```yaml
- uses: shivammathur/setup-php@eb7c497e18156a6bbabfef1d3a82760b9eda3962 # 2.40.0
  with:
    php-version: '8.4'
    extensions: gd, intl, zip, pdo_sqlite, exif
    tools: composer:v2
    coverage: none
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `php-version` | `'8.4'`, `${{ matrix.php }}`, or `${{ steps.php.outputs.version }}` | Fixed, matrix, or computed in a previous step. |
| `tools` | `composer:v2` (13 uses) | Composer 2. |
| `extensions` | for example `gd, intl, zip, pdo_sqlite, exif` | Only what the project needs. |
| `coverage` | `none` (5), `xdebug` (1) | `none` is faster; `xdebug` only where coverage is collected. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`; usually followed by `ramsey/composer-install`.

## Variants

13 uses across 3 projects, all pinned to the same commit with the version comment `2.40.0` (one comment says `v2`).

- **Fixed version**: `gander-pages/wianki/.github/workflows/ci.yml`.
- **Version from a step output**: `gander-pages/feng-shui-wlade/.github/workflows/release.yml`.
- **Matrix**: `gander-labs/composer-audit-ignore/.github/workflows/ci.yml`.

## Pitfalls

- A version comment that does not match the SHA is flagged by zizmor; use the real tag name.
- `coverage: none` is not the default; without it Xdebug may slow jobs.

### Problems already fixed (from repository history)

- **Pin did not match its comment.** zizmor flagged the hash as not belonging to the version in the comment; the action was repinned to the commit of v2.40.0 and the comment corrected to the real tag name (`gander-pages/wianki`, `1b28975`, `3a8ea67`).
- **`COMPOSER_AUTH` broke old Composer.** setup-php exports a GitHub token in `COMPOSER_AUTH`; older Composer versions reject it while building the Composer instance, which failed every functional test on the CI matrix. The tests now ignore it (`gander-labs/composer-audit-ignore`, `8281cef`).
