---
title: Cosign installer
description: Installs the cosign CLI so a workflow can sign a container image by digest.
topic: devops
tags: [security, github-action, actions-attest-build-provenance]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v3.1.6 (cosign release; installer pinned by SHA)

## Use when

- A published container image should carry a keyless signature that consumers can verify.

## Don't use when

- You already attest the artifact with GitHub attestations and need nothing else.

## Availability and cost

Open-source action: public and private repositories, Free plan. Keyless signing uses the public Sigstore services and the workflow identity (not checked against upstream).

## GitHub setup

- **Scope repo**: the job needs `id-token: write` for keyless signing.

## Snippet

`.github/workflows/publish-docker.yml` (workflow steps):

```yaml
- name: Install Cosign
  uses: sigstore/cosign-installer@115e4ce455e573aa6e9ba51e8d040ddd5c1378af
  with:
    cosign-release: "v3.1.6"

- name: Sign container image with Cosign
  env:
    DIGEST: ${{ steps.digest.outputs.digest }}
  run: |
    cosign sign --yes --recursive "${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}@${DIGEST}"
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `cosign-release` | `"v3.1.6"` | Pinned cosign version; changes can alter the signature identity format. |
| `--yes --recursive` | on `cosign sign` | No prompt; sign all platform manifests. |

## Requirements

- Permissions: `id-token: write`, `packages: write`. Secrets: none.
- Prerequisites: the image was pushed and its digest is known.

## Variants

1 use in `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`, pinned by SHA without a version comment.

## Pitfalls

- Sign by digest, not by tag.
- A cosign major change can break documented `cosign verify` commands.

### Problems already fixed (from repository history)

- **Identity format change.** cosign v2.3.0 changed the default keyless identity format in GitHub Actions and broke every documented `--certificate-identity-regexp` verify command, so the version was pinned to v2.2.4 until the docs were updated (`gander-mcp/osm-tagging-schema-mcp`, `ce8cafb`); the workflow now pins v3.1.6.
