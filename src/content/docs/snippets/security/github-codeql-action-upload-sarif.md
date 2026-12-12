---
title: Upload SARIF
description: Sends a SARIF results file (Scorecard, Trivy) to GitHub code scanning so findings show in the Security tab.
topic: devops
tags: [security, github-action, actions-upload-artifact]
---

**Repositories:** public and private · **Plan:** free (public), paid (private) - Private repositories need GitHub Code Security for code scanning. · **Pinned by:** sha · **Version:** v4.39.6

## Use when

- A scanner writes SARIF (OpenSSF Scorecard, Trivy) and the findings should appear in the Security tab.
- You want results kept in code scanning, which is not limited by artifact storage.

## Don't use when

- The repository is private and has no GitHub Code Security: code scanning is unavailable there (see Availability).
- The scanner output is only needed as a file; use `actions/upload-artifact`.

## Availability and cost

Public repositories: free. Private repositories: code scanning needs GitHub Code Security (a paid add-on). `github-viewer` keeps its Trivy upload step commented out with the note "Disabled while the repo is private: code scanning needs GitHub Code Security there. Re-enable when the repo goes public."

## GitHub setup

- **Scope repo**: code scanning must be available for the repository (public, or private with GitHub Code Security); without it the upload step fails. The exact settings path was not checked.
- The job needs `security-events: write`.

## Snippet

`.github/workflows/scorecard.yml` (workflow step):

```yaml
permissions:
  security-events: write

steps:
  - name: Upload SARIF results
    if: always()
    uses: github/codeql-action/upload-sarif@819595899d1cfe1cc8699600736abce75d59edb3 # v4.39.6
    with:
      sarif_file: results.sarif
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `sarif_file` | `results.sarif`, `trivy-results.sarif`, `scorecard-results.sarif` | The file the previous scanner step wrote. |
| `if` | `always()` | Upload findings even when the scan step failed the job. |

## Requirements

- Permissions: `security-events: write` (and `contents: read`). Secrets: none.
- Prerequisites: a step that writes a SARIF file.

## Variants

9 uses across 6 projects: 4 on `v4.39.6`, 3 on `v4.38.1`, 2 pinned only by SHA.

- **Scorecard results**: `gander-tools/ck-auto-indexer/.github/workflows/scorecard.yml`, `gander-tools/playground-js-lib/.github/workflows/scorecard.yml`.
- **Trivy image scan**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml` (`security-events: write`).
- **Disabled**: `gander-workers/github-viewer/.github/workflows/code.yml` (commented out while the repo is private).

## Pitfalls

- Fails with a permission error on private repositories without Code Security; guard it with a condition or comment it out.
- `security-events: write` is a job-level permission; keep it off other jobs.

### Problems already fixed (from repository history)

- **Artifact storage quota.** When the quota ran out, the SARIF artifact step of Scorecard failed on every run, but the SARIF results still reached code scanning through this action because it is not gated by artifact storage (`gander-tools/ck-auto-indexer`, `c9924c9`).
