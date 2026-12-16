---
title: SBOM (Syft)
description: Generates a software bill of materials (SPDX JSON) for the repository with Syft.
topic: devops
tags: [security, github-action, docker-scout]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v0.24.4

## Use when

- A CI job should produce an SBOM to scan with Trivy or to keep as release evidence.

## Don't use when

- You only need dependency alerts; Dependabot or Renovate cover that without an SBOM.

## Availability and cost

Open-source action: public and private repositories, Free plan. Uploading the SBOM as an artifact uses artifact storage; one private project removed it because of the account-wide quota (see below).

## GitHub setup

No setup required.

## Snippet

`.github/workflows/code.yml` (workflow step):

```yaml
- name: Generate SBOM (SPDX)
  uses: anchore/sbom-action@dfcb83b97731532d72be422cbc51ee64adb6fd56 # v0.24.4
  with:
    path: .
    format: spdx-json
    output-file: sbom.spdx.json
    syft-version: v1.51.1
    config: .syft.yaml
    upload-artifact: false
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `path` | `.` | Scan the repository root. |
| `format` | `spdx-json` | Standard format that Trivy reads. |
| `output-file` | `sbom.spdx.json` | Fixed name for the next step. |
| `syft-version` | `v1.51.1` | Pinned Syft; a comment says lockfile cataloging needs syft v1.46.0 or newer. |
| `config` | `.syft.yaml` | Project Syft settings. |
| `upload-artifact` | `false` | The workflow uploads explicitly, with its own retention. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`, dependencies in a lockfile.

## Variants

5 uses across 5 projects, all `v0.24.4`.

- With explicit upload: `gander-workers/github-viewer/.github/workflows/code.yml`.
- Own workflow: `gander-tools/playground-js-lib/.github/workflows/sbom.yml`.
- Private repository without artifact upload: `gander-workers/claude-ping-pong/.github/workflows/code.yml` (comment: Actions artifacts share an account-wide 500 MB quota that runs out and then every run fails; restore the upload for a public repository).

## Pitfalls

- An old Syft cannot catalog lockfiles; pin `syft-version` at v1.46.0 or newer.

### Problems already fixed (from repository history)

None found in repository history.
