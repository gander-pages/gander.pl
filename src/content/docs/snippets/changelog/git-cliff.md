---
title: git-cliff
description: Builds CHANGELOG.md and release notes from Conventional Commits.
topic: git
tags: [changelog, tool, release-please]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** none · **Version:** 2.14.2

## Use when

- Releases follow Conventional Commits and the changelog should be generated, not written by hand.
- A release workflow needs notes for the GitHub release (`--strip header`) and a `CHANGELOG.md` update (`--prepend`).

## Don't use when

- Commits are not Conventional; with `filter_unconventional = true` they are dropped from the output.
- A release tool already generates the changelog and release notes for you.

## Availability and cost

Open-source CLI installed from npm: no GitHub feature, no account. Public and private repositories, Free plan.

## GitHub setup

No setup required for generating a changelog. A job that pushes a release branch needs `contents: write`, and opening the pull request needs `pull-requests: write`; both are workflow permissions, not repository settings.

## Snippet

`cliff.toml` (config, repository root):

```toml
[changelog]
header = "# Changelog\n"
body = """
{% if version %}\
## {{ version }} - {{ timestamp | date(format="%Y-%m-%d") }}
{% else %}\
## Unreleased
{% endif %}\
{% for group, commits in commits | group_by(attribute="group") %}
### {{ group | striptags | trim | upper_first }}
{% for commit in commits %}\
- {% if commit.scope %}**{{ commit.scope }}:** {% endif %}{{ commit.message | upper_first }}
{% endfor %}
{% endfor %}
"""
trim = true

[git]
conventional_commits = true
filter_unconventional = true
# "v?" so --bumped-version (bare X.Y.Z) matches; tags themselves are vX.Y.Z
tag_pattern = "v?[0-9].*"
sort_commits = "oldest"
commit_parsers = [
    { message = "^chore\\(release\\)", skip = true },
    { message = "^feat", group = "Features" },
    { message = "^fix", group = "Fixes" },
    { message = "^perf", group = "Performance" },
    { message = "^refactor", group = "Refactoring" },
    { message = "^docs", group = "Documentation" },
    { message = "^(test|ci|build|chore|style)", group = "Maintenance" },
]
```

`package.json` (devDependency): `"git-cliff": "2.14.2"`.

`.github/workflows/release.yml` (workflow step, after checkout with `fetch-depth: 0`):

```yaml
- run: npx git-cliff --unreleased --tag "$TAG" --prepend CHANGELOG.md
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `--unreleased --tag "$TAG"` | with `--prepend CHANGELOG.md` | Adds only the new release section to the top of the file. |
| `--strip header -o <file>` | for release notes | GitHub release text without the "Changelog" header. |
| `tag_pattern` | `v?[0-9].*` | Matches tags `vX.Y.Z` and the bare version from `--bumped-version`. |
| `skip` on `^chore\(release\)` | skip | The release commit does not appear in its own changelog. |
| Version | `2.14.2` (one project `~2.14.2`) | Pinned in `devDependencies` so output is stable. |

## Requirements

- Permissions: `contents: read`; the release-branch job also pushes, so it keeps the checkout credentials.
- Prerequisites: checkout with `fetch-depth: 0` (full history and tags) and Conventional Commit messages.

## Variants

10 projects have a `cliff.toml`; the minimal one above is shared by 2, the others add to it.

- **Minimal**: `gander-workers/github-viewer/cliff.toml`.
- **Longer header and Keep-a-Changelog style headings**: a multi-line header saying the file is generated, and `## [version] - date` with `trim_start_matches(pat="v")`. Example: `gander-mcp/osm-overpass-mcp/cliff.toml`.
- **In a release workflow**: `gander-mcp/osm-overpass-mcp/.github/workflows/release.yml` (prepend to the changelog on a release branch) and `gander-mcp/osm-overpass-mcp/.github/workflows/tag-release.yml` (notes for the GitHub release).

## Pitfalls

- A shallow clone (`fetch-depth: 1`) gives an empty or wrong changelog: git-cliff needs history and tags.
- Commits that are not Conventional are silently dropped because of `filter_unconventional = true`.
- A tag pattern that expects `v` breaks when a tool passes the version without it; keep the optional `v?`.
- The release job pushes a branch, so it cannot use `persist-credentials: false` on checkout (note the `zizmor: ignore[artipacked]` in `release.yml`).

### Problems already fixed (from repository history)

- **Double `v` in the tag.** A manual release workflow built `vv1.0.1` because the version variable already held the `v`, so the tag push failed (`gander-mcp/osm-tagging-schema-mcp`, `ecfa961`).
- **`cliff-jumper` has no `--release-as`.** The manual bump was rewritten with `npm version` plus `git-cliff` directly (`gander-mcp/osm-tagging-schema-mcp`, `de99ce0`).
- **Release commits appeared in the changelog.** Fixed with a `skip` parser for `^chore(release)` (`gander-tools/playground-js-lib`, `bc3079e`); the shared template keeps it.
- **Breaking changes looked like normal features.** The template did not render `commit.breaking`; entries now get a BREAKING prefix (`gander-labs/Claude-Hub`, `8770da2`).
- **Early attempts failed.** `playground-js-lib` went through several "changelog experiments" in February 2025 before settling; prefer the shared `cliff.toml` over a new design.
