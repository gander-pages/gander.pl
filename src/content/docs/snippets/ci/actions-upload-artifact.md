---
title: Upload artifact
description: Stores files from a job (SBOM, reports, build output) so later jobs or people can download them.
topic: devops
tags: [ci, github-action]
---

**Repositories:** public and private · **Plan:** limited free - Artifact storage counts against a quota; when it is exhausted the upload step fails. · **Pinned by:** sha · **Version:** v7.0.2

## Use when

- A job produces a file that another job, a person or an audit needs: SBOM, license report, build output.
- Evidence should be kept even when a later step fails (upload before the failing step).

## Don't use when

- Results belong in the Security tab; use `github/codeql-action/upload-sarif` (not limited by artifact storage).
- The data must be kept for a long time; artifacts expire.

## Availability and cost

Public and private repositories, Free plan, with a storage quota and a retention period. One project hit the quota and every upload failed (see the fixed problems). The exact quota for the Free plan was not checked against upstream.

## GitHub setup

No setup required. The repository variable `ARTIFACT_RETENTION_DAYS` is read by two workflows as an optional override.

## Snippet

`.github/workflows/code.yml` (workflow step):

```yaml
- name: Upload SBOM
  uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
  with:
    name: sbom
    path: sbom.spdx.json
    retention-days: ${{ vars.ARTIFACT_RETENTION_DAYS || '3' }}
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `name` | `sbom`, `sbom-cyclonedx`, `license-report` | Name per report. |
| `path` | one file, or a multi-line list | The files to keep. |
| `retention-days` | `90` (6), `1` (2), or `vars.ARTIFACT_RETENTION_DAYS \|\| '3'` (2) | Short for throw-away files, long for release evidence. |
| `if-no-files-found` | `error` (3), `ignore` (2) | `error` where the file must exist. |

## Requirements

- Permissions: none beyond `contents: read`. Secrets: none.
- Prerequisites: the file must exist before the step runs.

## Variants

18 uses across 9 projects: 15 on `v7.0.2`, 3 on `v7.0.1`.

- **SBOM and license reports** next to `anchore/sbom-action`: `gander-workers/github-viewer/.github/workflows/code.yml`.
- **Build output between jobs**: `gander-workers/surreal-locations/.github/workflows/renovate-types.yml` uploads regenerated types for a second job to push.

## Pitfalls

- Names are unique per run; two uploads with the same name fail in v4 and later.
- Hidden files are skipped unless `include-hidden-files: true`.

### Problems already fixed (from repository history)

- **Storage quota exhausted.** The quota ran out, so the "Upload build artifact" and Scorecard SARIF artifact steps failed on every run; both uploads were dropped, and SARIF still reached code scanning through `upload-sarif` (`gander-tools/ck-auto-indexer`, `c9924c9`).
- **Immutable releases.** Uploading release assets to an already published release failed with "Cannot upload assets to an immutable release"; the workflow now creates a draft, uploads, publishes to npm, then publishes the draft (`gander-mcp/osm-tagging-schema-mcp`, `1b42715`). This concerns release-asset upload, not this action itself.
