---
title: Upload Pages artifact
description: Packages the built site folder as the artifact that the Pages deploy job publishes.
topic: devops
tags: [deploy, github-action, actions-upload-artifact]
---

**Repositories:** public and private · **Plan:** free (public), paid (private) - Private repositories need a paid plan for Pages. · **Pinned by:** sha · **Version:** v5

## Use when

- A built site must go to GitHub Pages through `actions/deploy-pages`.

## Don't use when

- You deploy to another host.

## Availability and cost

Public repositories: free. Private repositories: Pages needs a paid plan (not re-checked). The artifact counts against artifact storage.

## GitHub setup

- **Scope repo**: Settings > Pages > Source must be GitHub Actions.

## Snippet

`.github/workflows/pages.yml` (workflow step after the build):

```yaml
- uses: actions/upload-pages-artifact@fc324d3547104276b827a68afc52ff2a11cc49c9 # v5
```

It uploads `_site` by default, so no inputs are needed for the Jekyll output.

## Inputs I use

| Input | Value | Why |
|---|---|---|
| (none) | defaults | The default path matches the Jekyll destination. |

## Requirements

- Permissions: `contents: read`.
- Prerequisites: a build step that writes the site folder.

## Variants

1 use in `gander-labs/composer-audit-ignore/.github/workflows/pages.yml`, followed by the deploy job.

## Pitfalls

- The deploy job needs `pages: write` and `id-token: write`; keep them off the build job.

### Problems already fixed (from repository history)

None found in repository history.
