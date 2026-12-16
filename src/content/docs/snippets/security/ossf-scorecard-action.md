---
title: OpenSSF Scorecard
description: Scores the repository against OpenSSF supply-chain checks and publishes the result.
topic: devops
tags: [security, github-action, zizmorcore-zizmor-action]
---

**Repositories:** public and private · **Plan:** free (public), paid (private) - Private repositories need GitHub Code Security to see results in code scanning. · **Pinned by:** sha · **Version:** v2.6.0

## Use when

- A public repository should show a supply-chain score and track findings (branch protection, pinned dependencies, token permissions).

## Don't use when

- A private repository without GitHub Code Security: SARIF upload to code scanning is unavailable.
- You need the check on pull requests; branch-level checks only make sense on the default branch.

## Availability and cost

Public repositories: free, and `publish_results` publishes to the OpenSSF API. Private repositories: the analysis runs but uploading SARIF to code scanning needs GitHub Code Security. Publishing results is intended for public repositories (not checked against upstream).

## GitHub setup

- **Scope repo**: the job needs `security-events: write` and `id-token: write` (for publishing results). No other setting was recorded.

## Snippet

`.github/workflows/scorecard.yml` (workflow):

```yaml
on:
  schedule:
    - cron: "0 2 * * *"
  workflow_dispatch:

permissions: read-all

jobs:
  analysis:
    runs-on: ubuntu-26.04
    permissions:
      security-events: write
      id-token: write
      contents: read
      actions: read
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - name: Run analysis
        uses: ossf/scorecard-action@23f22cd43608bae7a1f1fa2603d7314dee9538a5 # v2.6.0
        with:
          results_file: results.sarif
          results_format: sarif
          publish_results: true
```

Followed by `github/codeql-action/upload-sarif` with `sarif_file: results.sarif`.

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `results_format` | `sarif` | Input for code scanning. |
| `results_file` | `results.sarif` | Passed to `upload-sarif`. |
| `publish_results` | `true` | Publishes the score. |

## Requirements

- Permissions: `security-events: write`, `id-token: write`, `contents: read`, `actions: read`. Secrets: none.

## Variants

4 uses across 4 projects, all `v2.6.0`.

- Scheduled: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/security-main.yml`.
- Disabled (`workflow_dispatch` only, with a note on how to re-enable): `gander-tools/ck-auto-indexer/.github/workflows/scorecard.yml`.
- Always on: `gander-tools/playground-js-lib/.github/workflows/scorecard.yml`.

## Pitfalls

- Branch-protection checks are repository-level; running on pull requests gives warnings.

### Problems already fixed (from repository history)

- **Warnings on pull requests.** Code scanning showed "configuration not found" for branch-protection checks on PR branches; Scorecard now runs only on schedule and manual trigger (`gander-mcp/osm-tagging-schema-mcp`, `85de3df`).
- **Findings fixed over time.** Scorecard alerts led to pinning the `npm install -g` commands by integrity hash, replacing `curl | bash` with an APT repository, pinning the OSS-Fuzz base image by manifest digest, and adding top-level `read-all` permissions (`c69ed6f`, `3fba8e4`, `34286a3`, `d63b991`).
- **Artifact quota.** The SARIF artifact step was dropped when storage ran out; the upload to code scanning remained (`gander-tools/ck-auto-indexer`, `c9924c9`).
