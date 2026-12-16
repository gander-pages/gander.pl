---
title: Renovate config validator
description: Validates renovate.json files so an invalid key does not silently stop update pull requests.
topic: devops
tags: [lint, github-action, renovate-config-validator npx]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v0.2.1

## Use when

- A repository has a Renovate config that is edited by hand and a typo should fail CI.

## Don't use when

- No Renovate config in the repository.

## Availability and cost

Open-source action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/renovate-config-validation.yml` (workflow step):

```yaml
- name: Validate Renovate configuration
  uses: rinchsan/renovate-config-validator@8cf44ae5646f111f838a03ac7ebd4e1c1f9be983 # v0.2.1
  with:
    pattern: |
      renovate.json
      .github/renovate.json
      .renovaterc.json
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `pattern` | list of config file names | Checks whichever of the files exists. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`.

## Variants

1 use, `v0.2.1`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/renovate-config-validation.yml`, triggered only when a Renovate config file changes.

## Pitfalls

- It validates syntax and keys, not the shared preset repository.

### Problems already fixed (from repository history)

- **Invalid key blocked updates.** `matchDeprecated` is not a package-rule selector; the config was fixed and "validated with renovate-config-validator" (`gander-mcp/osm-tagging-schema-mcp`, `d0706dd`).
