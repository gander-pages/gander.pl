---
title: Grype scan
description: Scans a built container image for vulnerabilities with Grype, as a report step and a gate step.
topic: devops
tags: [security, github-action, aquasecurity-trivy-action]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v7.4.3

## Use when

- A container image should fail CI on high severity fixed vulnerabilities, with a JSON report kept for review.

## Don't use when

- You scan an SBOM; `aquasecurity/trivy-action` is used for that elsewhere in the catalog.

## Availability and cost

Open-source action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/devcontainer-scan.yml` (two steps, report then gate):

```yaml
- name: Scan vulnerabilities (report)
  uses: anchore/scan-action@11983a512817154c80a9db660c1a184be7513ed6 # v7.4.3
  with:
    image: fsw-lint-${{ matrix.target }}:ci
    config: .grype.yaml
    only-fixed: true
    severity-cutoff: high
    fail-build: false
    output-format: json
    output-file: reports/grype-${{ matrix.target }}.json

- name: Scan vulnerabilities (gate)
  uses: anchore/scan-action@11983a512817154c80a9db660c1a184be7513ed6 # v7.4.3
  with:
    image: fsw-lint-${{ matrix.target }}:ci
    config: .grype.yaml
    only-fixed: true
    severity-cutoff: high
    fail-build: true
    output-format: table
    cache-db: ${{ matrix.target == 'php' }}
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `only-fixed` | `true` | Ignore vulnerabilities that have no fix yet. |
| `severity-cutoff` | `high` | Same level in the report and the gate. |
| `fail-build` | `false` (report) / `true` (gate) | Report always runs; the gate fails the job. |
| `config` | `.grype.yaml` | Ignore rules with a reason and a removal condition. |
| `cache-db` | only for one matrix job | One job saves the Grype database cache. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: a locally built image.

## Variants

2 uses in one project, `v7.4.3`: `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-scan.yml`, with `.grype.yaml` ignoring EOL runtimes and Go findings by install location.

## Pitfalls

- With `only-fixed`, an image on an end-of-life base shows "no vulnerabilities" because fixes do not exist; that means "not scannable", not "clean".

### Problems already fixed (from repository history)

- **Scan tuning.** The report cutoff was aligned with the gate, the DB cache saved from one matrix job only, and Go findings in `symfony-cli` matched by install location instead of one entry per advisory (`gander-pages/feng-shui-wlade`, `b99efa3`).
