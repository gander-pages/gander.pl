---
title: Attest
description: Creates a signed attestation of any predicate, here an SBOM, bound to a built file.
topic: devops
tags: [security, github-action, sigstore-cosign-installer]
---

**Repositories:** public and private · **Plan:** free (public), paid (private) - Private repositories need GitHub Enterprise Cloud. · **Pinned by:** sha · **Version:** v4.2.2

## Use when

- A release should carry an SBOM attestation next to the build provenance, so consumers can verify what is inside.

## Don't use when

- You only need build provenance; use `actions/attest-build-provenance`.

## Availability and cost

Public repositories: free. Private repositories: attestations are limited to GitHub Enterprise Cloud (from GitHub documentation as known when writing; not re-checked).

## GitHub setup

- **Scope repo**: the job needs `id-token: write` and `attestations: write`.

## Snippet

`.github/workflows/publish.yml` (workflow step):

```yaml
- name: Generate SLSA SBOM attestation
  uses: actions/attest@1e69f48acb82d1966a394da916b4c1698aa569d6 # v4.2.2
  with:
    subject-path: "*.tgz"
    sbom-path: sbom.json
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `subject-path` | `"*.tgz"` or `${{ env.TARBALL }}` | The attested file. |
| `sbom-path` | `sbom.json` | The SBOM to bind to it. |

## Requirements

- Permissions: `id-token: write`, `attestations: write`, `contents: read`.
- Prerequisites: an SBOM file (`anchore-sbom-action`) and the built file.

## Variants

2 uses across 2 projects, both `v4.2.2`, next to `attest-build-provenance`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-npm.yml`, `gander-mcp/osm-overpass-mcp/.github/workflows/publish.yml`.

## Pitfalls

- The SBOM must describe the same package that is attested.

### Problems already fixed (from repository history)

None found in repository history.
