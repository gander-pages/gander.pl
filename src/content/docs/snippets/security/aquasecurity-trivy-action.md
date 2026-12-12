---
title: Trivy
description: Scans an SBOM or a container image for known vulnerabilities and fails the job on serious ones.
topic: devops
tags: [security, github-action, anchore-scan-action]
---

**Repositories:** public and private · **Plan:** free - SARIF upload on private repositories needs GitHub Code Security. · **Pinned by:** sha · **Version:** v0.36.0

## Use when

- A release or CI job should fail on CRITICAL or HIGH vulnerabilities in dependencies or a container image.
- You already produce an SBOM (`anchore/sbom-action`) and want to scan it.

## Don't use when

- You want runtime or secret scanning; use a different scanner.
- The repository is private and you want results in the Security tab without Code Security (the SARIF upload is not available).

## Availability and cost

Open-source action: public and private repositories, Free plan. Uploading SARIF to the Security tab on private repositories needs GitHub Code Security.

## GitHub setup

No setup required for the scan itself.

## Snippet

`.github/workflows/code.yml` (workflow step):

```yaml
- name: Scan SBOM for vulnerabilities
  uses: aquasecurity/trivy-action@ed142fd0673e97e23eac54620cfb913e5ce36c25 # v0.36.0
  with:
    scan-type: sbom
    scan-ref: sbom.spdx.json
    severity: CRITICAL,HIGH
    exit-code: "1"
    ignore-unfixed: true
    format: sarif
    output: trivy-results.sarif
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `scan-type` | `sbom` (4 uses) | Scans the generated SBOM, not the file tree. |
| `severity` | `CRITICAL,HIGH` | Only serious findings fail the job. |
| `exit-code` | `"1"` | Non-zero exit fails CI. |
| `ignore-unfixed` | `true` | No failure for a CVE with no patch yet. |
| `format` / `output` | `sarif` / `trivy-results.sarif` (or `table`) | SARIF for code scanning, table for the log. |
| `image-ref` | the pushed image by digest | Used in the Docker publish workflow. |

## Requirements

- Permissions: `contents: read`; `security-events: write` to upload SARIF.
- Prerequisites: an SBOM file (`anchore-sbom-action`) or a pushed image.

## Variants

5 uses across 5 projects, all `v0.36.0`.

- **SBOM scan**: `gander-workers/github-viewer/.github/workflows/code.yml`.
- **Image scan after push**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml` (image by digest).

## Pitfalls

- Upload the SBOM before the scan step, so it is available even when the scan fails the job.
- Version comments must exist next to the SHA, or Renovate cannot resolve new digests.

### Problems already fixed (from repository history)

- **Renovate could not find new digests.** The pin had no version comment; after the project moved to `v`-prefixed tags (v0.35.0+) a `# v0.35.0` comment was added (`gander-mcp/osm-tagging-schema-mcp`, `120f98f`).
