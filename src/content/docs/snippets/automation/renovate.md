---
title: Renovate
description: Opens pull requests that update dependencies and GitHub Action pins, with one shared preset for all repositories.
topic: devops
tags: [automation, config, dependabot]
---

**Repositories:** public and private · **Plan:** free - Uses the Renovate GitHub App (Mend); check its current free-tier terms before relying on it for private repositories. · **Pinned by:** none

## Use when

- A repository has dependencies or pinned Action SHAs that must stay current without manual checking.
- Many repositories should share one update policy, kept in a single preset repository.

## Don't use when

- GitHub Dependabot is enough and no SHA-pin comment updates or shared presets are needed.
- The repository must not get automated pull requests (for example a frozen archive).

## Availability and cost

Works on public and private repositories. The author runs the Renovate GitHub App; whether private repositories stay free depends on the app's current terms, which were not checked against upstream. Self-hosting Renovate is free but needs a runner and a token.

## GitHub setup

- **Scope org**: Settings > GitHub Apps. Install the Renovate app and give it access to the repository. Without it, `renovate.json` is ignored and no pull requests appear.

## Snippet

`renovate.json` (config, repository root):

```json
{
    "$schema": "https://docs.renovatebot.com/renovate-schema.json",
    "extends": ["github>gander-settings/renovate"]
}
```

`.github/workflows/renovate-config-validation.yml` (workflow, optional): checks the file on every change. It runs on `pull_request` and `push` limited to the Renovate config paths, with `permissions: contents: read`, then:

```yaml
- name: Checkout code
  uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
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
| `extends` | `github>gander-settings/renovate` | All rules live in one preset repository; each project only references it. |
| `$schema` | `https://docs.renovatebot.com/renovate-schema.json` | Editor validation. |

## Requirements

- Permissions: none for the app itself; `contents: read` for the validation workflow.
- Secrets: none.
- Prerequisites: the preset repository `gander-settings/renovate` must exist and be readable by the app.

## Variants

43 projects have a `renovate.json`. 28 contain only the `extends` line (indentation varies: tabs, 2 or 4 spaces). The rest add to it:

- **Parameterised presets** from the shared repository: `github>gander-settings/renovate:before(typescript,7)` (stay below a major, 4 projects), `:pin(node,26)`, `:pin(php,8.1)`, `:vue`, `:legacy`. Example: `gander-tools/symfony-callback-denormalizer/renovate.json`.
- **Inline `packageRules`** for one project: `allowedVersions: "<7"` for `typescript` (3 projects), a Symfony hold at `<7`, a manual-review rule for a `wrangler` major, `rangeStrategy: "bump"` with `rebaseWhen: "never"`. Give each rule a `description` that says when to remove it.
- **Frozen legacy stack**: one project combines `:legacy`, many `:before(...)` presets, `constraints` and `constraintsFiltering: strict` to hold an old PHP 7.4 and Node 12 stack (the longest file; copy it only for that case).

- **With validation workflow**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/renovate-config-validation.yml`.
- **Follow-up workflow on Renovate PRs**: `gander-workers/surreal-locations/.github/workflows/renovate-types.yml` regenerates `worker-configuration.d.ts` after a `wrangler` bump, because Renovate cannot run commands after an upgrade. It runs only when the PR author is `renovate[bot]` and the head is in the same repository, and it uses two jobs so the one that runs dependency code holds a read-only token.

## Pitfalls

- Renovate cannot run post-upgrade commands: generated files (Worker types, lockfile fix-ups) go stale and need a follow-up workflow.
- A typo in the preset name makes the app report a config error instead of opening pull requests; the validation workflow catches it only for `renovate.json`, not for a missing preset repository.
- The preset's own rules are not in this catalog; read `gander-settings/renovate` before changing update behaviour.

### Problems already fixed (from repository history)

- **Invalid keys silently stop updates.** `minimumReleaseAgeBehaviour` (British spelling) is not a valid key, and `matchDeprecated` is not a package-rule selector; both blocked PR creation until fixed (`gander-mcp/osm-tagging-schema-mcp`, `fc4edb2`, `d0706dd`, the second "validated with renovate-config-validator"). This is what the validation workflow is for.
- **Renovate 42 changed `minimumReleaseAge`.** Without release timestamps, dependencies stayed "awaiting schedule" and no PR appeared; `minimumReleaseAgeBehavior: "timestamp-optional"` restores the old behaviour (`2ddb350`).
- **PRs that never merged.** Renovate kept updating open PRs, resetting the three-day age wait. The fix was `prCreation: "immediate"` with `rebaseWhen: "never"` and `minimumReleaseAge: "3 days"`; it now lives in the shared `automerge` and `automerge-delayed` presets (`9198f78`, `fc4edb2`).
- **Old stacks need constraints, not only holds.** Holding single packages was not enough for the PHP 7.4 and Node 12 project; `constraints` with `constraintsFiltering: "strict"` filters releases by runtime (`gander-pages/feng-shui-wlade`, `4e19357`, `7bd0dbe`), and `lockFileMaintenance` is disabled there because Renovate cannot install Node 12 (`271a115`).
- **Version lines are locked with presets.** `:pin(...)` and `:before(...)` replaced hand-written rules (`gander-pages/feng-shui-wlade`, `17fc511`; `gander-tools/playground-js-lib`, `6551d3a`). Drop a TypeScript hold when the toolchain moves (`gander-scripts/claude.ai-dismiss-reauth`, `c5f32cd`).
