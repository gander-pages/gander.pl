---
title: Harden-Runner
description: Monitors, and optionally blocks, outbound network calls of a GitHub-hosted runner job.
topic: devops
tags: [security, github-action]
---

**Repositories:** public and private · **Plan:** free - Sends runner telemetry to the StepSecurity service. Its free tier and private-repository terms were not checked against upstream. · **Pinned by:** sha · **Version:** v2.24.0

## Use when

- Any job that installs dependencies or runs third-party actions and should be watched for unexpected outbound connections (supply-chain attacks).
- You want an inventory of the domains a job calls, before writing a block list.

## Don't use when

- The job runs on a self-hosted runner you cannot give the agent to (this setup targets GitHub-hosted Ubuntu runners).
- You need a hard guarantee today: in `audit` mode it only logs. Use `block` with `allowed-endpoints` once the list is known.

## Availability and cost

Works in public and private repositories, with no GitHub plan requirement. The action reports to the StepSecurity service; its free tier, the insights available for private repositories and what happens above the limit were not checked against upstream. Check the current StepSecurity terms before using it on private repositories.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/code.yml` (workflow step, always the first step of the job):

```yaml
steps:
  - name: Harden Runner
    uses: step-security/harden-runner@a0aec960f8e7f7f2a0335a089fb53d28a4bedeab # v2.24.0
    with:
      egress-policy: audit
  - name: Checkout
    uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `egress-policy` | `audit` (53 of 54 uses) | Log outbound calls without breaking the job. A comment in many workflows says to switch to `block` once the log shows the full set of domains. |
| `egress-policy` | `block` (1 use) | `fix-lockfile-libc.yml` only allows `github.com:443`. |
| `allowed-endpoints` | `github.com:443` | Needed with `block`. |
| `disable-sudo` | `true` (8 uses) | Removes `sudo` for the job; used in release, SBOM, scorecard and dependency-review jobs. |

## Requirements

- Permissions: none. Secrets: none.
- Runner: GitHub-hosted Linux.
- Prerequisites: must be the first step, before checkout, to see all later traffic.

## Variants

54 uses across 11 projects, all pinned by SHA. 52 use `v2.24.0`; 2 are still on `v2.22.1`.

- **Audit only**: `gander-workers/github-viewer/.github/workflows/code.yml`, with the comment explaining how to move to `block`.
- **Block with allow-list**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/fix-lockfile-libc.yml`.
- **Audit plus `disable-sudo`**: `gander-tools/playground-js-lib/.github/workflows/release.yml` and `sbom.yml`.

## Pitfalls

- Put it first; a step before it runs unmonitored.
- `audit` never fails a job, so a compromised dependency calling out is only visible in the log.
- With `block`, every new tool or registry a job starts using needs an allowed endpoint, or the job fails with a connection error.
- `disable-sudo` breaks steps that call `sudo` (apt installs).

### Problems already fixed (from repository history)

None found in repository history.
