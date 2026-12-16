---
title: Attest build provenance
description: Creates a signed SLSA build provenance attestation for a built file, such as an npm tarball.
topic: devops
tags: [security, github-action, sigstore-cosign-installer]
---

**Repositories:** public and private · **Plan:** free (public), paid (private) - Private repositories need GitHub Enterprise Cloud. · **Pinned by:** sha · **Version:** v4.2.2

## Use when

- A release job builds an artifact (npm `.tgz`) that consumers should be able to verify against the workflow that built it.

## Don't use when

- The repository is private on a plan without attestation support (see Availability).
- You also attach an SBOM; use `actions/attest` for that in the same job.

## Availability and cost

Public repositories: free. Private repositories: artifact attestations are limited to GitHub Enterprise Cloud (from GitHub documentation as known when writing; not re-checked).

## GitHub setup

- **Scope repo**: the job needs `id-token: write` and `attestations: write`.

## Snippet

`.github/workflows/publish.yml` (workflow step, after the tarball is built):

```yaml
permissions:
  id-token: write
  attestations: write
  contents: read

steps:
  - name: Generate SLSA build provenance attestation
    uses: actions/attest-build-provenance@4d101475d8b20a2381f78447822ac1eab6504dd8 # v4.2.2
    with:
      subject-path: "*.tgz"
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `subject-path` | `"*.tgz"` or `${{ env.TARBALL }}` | The package file that is attested. |

## Requirements

- Permissions: `id-token: write`, `attestations: write`, `contents: read`.
- Prerequisites: a built file; runs before the npm publish.

## Variants

2 uses across 2 projects, both `v4.2.2`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-npm.yml` and `gander-mcp/osm-overpass-mcp/.github/workflows/publish.yml`. Both use it together with `actions/attest` for the SBOM.

## Pitfalls

- Attest the same file that is published; a rebuilt tarball has a different digest.

### Problems already fixed (from repository history)

- **Permissions tightened.** Top-level permissions were set to `read-all` in the publish workflow (`gander-mcp/osm-tagging-schema-mcp`, `8f7f212`).
- **npm token removed.** `NODE_AUTH_TOKEN` was dropped in favour of Trusted Publishers (OIDC) in the same publish flow (`c80fb57`).
