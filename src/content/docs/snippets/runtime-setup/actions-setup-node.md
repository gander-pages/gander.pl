---
title: Setup Node.js
description: Installs a Node.js version on the runner and optionally caches or configures the npm registry.
topic: devops
tags: [runtime-setup, github-action, oven-sh-setup-bun, denoland-setup-deno]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v7.2.0

## Use when

- A job needs Node and npm: build, test, lint, publish.
- The Node version should come from one file (`.nvmrc`) shared by developers and CI.

## Don't use when

- The project uses Bun or Deno; use `oven-sh/setup-bun` or `denoland/setup-deno`.
- The job runs in a container that already has the right Node.

## Availability and cost

GitHub-hosted action: public and private repositories, Free plan, normal Actions minutes.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/code.yml` (workflow step, after checkout):

```yaml
- name: Setup Node
  uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
  with:
    node-version-file: .nvmrc
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `node-version-file` | `.nvmrc` (24 uses) | One source of truth for the Node version. |
| `node-version` | `26` or `"26.x"` (27 uses) | Fixed major where no `.nvmrc` exists. |
| `package-manager-cache` | `false` (10 uses) | Turns off the automatic dependency cache in jobs that publish or release. |
| `cache` | `npm` (8 uses) | Caches downloaded packages in build and test jobs. |
| `registry-url` | `https://registry.npmjs.org` (4 uses) | Only where a publish step needs the registry configured. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout` first when `node-version-file` or `cache` is used.

## Variants

53 uses across 18 projects. 52 use `v7.2.0`, one `v7.1.0`.

- **Version from file**: `gander-workers/github-viewer/.github/workflows/code.yml`.
- **Fixed major**: `node-version: 26`.
- **Matrix**: one use passes `${{ matrix.node }}`.
- **Release without cache**: `package-manager-cache: false`, for example `gander-mcp/osm-overpass-mcp/.github/workflows/release.yml`.

## Pitfalls

- Caches in a job that publishes artifacts can be poisoned; keep `cache` and `package-manager-cache` off there.
- `registry-url` makes the action write an `.npmrc`; with npm Trusted Publishing (OIDC) it is not needed.

### Problems already fixed (from repository history)

- **Wrong SHA behind a version comment.** A pin labelled `v6.1.0` was really the v4.1.0 commit; that version does not exist and Renovate could not look up new digests (`gander-mcp/osm-tagging-schema-mcp`, `166a17f`). Take the SHA from the real release tag.
- **`registry-url` caused an npm warning.** It adds the deprecated `always-auth=true` to `.npmrc`; with Trusted Publishers and npm 11.5.1+ it was removed (`gander-mcp/osm-tagging-schema-mcp`, `09abfd2`).
- **Cache in a release workflow.** The npm cache was dropped from a workflow that publishes release artifacts because zizmor flagged cache poisoning (`gander-pages/feng-shui-wlade`, `04bce5a`).
