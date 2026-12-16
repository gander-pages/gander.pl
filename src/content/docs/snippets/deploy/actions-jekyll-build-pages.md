---
title: Jekyll build
description: Builds a Jekyll site from a source folder, for GitHub Pages.
topic: devops
tags: [deploy, github-action, astro build]
---

**Repositories:** public and private · **Plan:** free (public), paid (private) - Private repositories need a paid plan for Pages. · **Pinned by:** sha · **Version:** v1

## Use when

- Documentation in a folder (`./docs`) should be published as a Jekyll site on GitHub Pages.

## Don't use when

- The site uses another generator; build it and upload the output with `upload-pages-artifact` directly.

## Availability and cost

Public repositories: GitHub Pages is free. Private repositories: Pages needs a paid plan (from GitHub documentation as known; not re-checked).

## GitHub setup

- **Scope repo**: Settings > Pages > Source must be GitHub Actions for the deploy job. A comment in the workflow notes that `configure-pages` fails while Pages is not enabled.

## Snippet

`.github/workflows/pages.yml` (workflow job `build`):

```yaml
- uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7
- uses: actions/jekyll-build-pages@44a6e6beabd48582f863aeeb6cb2151cc1716697 # v1
  with:
    source: ./docs
    destination: ./_site
- uses: actions/upload-pages-artifact@fc324d3547104276b827a68afc52ff2a11cc49c9 # v5
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `source` | `./docs` | Where the site files live. |
| `destination` | `./_site` | Build output. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`.

## Variants

1 use in `gander-labs/composer-audit-ignore/.github/workflows/pages.yml`, pinned with the comment `# v1`. It builds on pull requests too, to prove the site builds, and deploys only from the default branch.

## Pitfalls

- A remote theme must be pinned to a commit, or the site changes without a diff.

### Problems already fixed (from repository history)

- **Pages workflow hardened.** Deploy only from main, `pages` and `id-token` write limited to the deploy job, remote theme pinned to the v0.12.0 commit, and `configure-pages` dropped because `baseurl` is set in `_config.yml` (`gander-labs/composer-audit-ignore`, `4f23b83`, `0626471`).
