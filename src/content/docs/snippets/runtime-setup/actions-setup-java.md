---
title: Setup Java
description: Installs a JDK on the runner for Gradle builds.
topic: devops
tags: [runtime-setup, github-action, sdkman]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v6.3.0

## Use when

- An Android or JVM project needs a JDK before Gradle runs.

## Don't use when

- The project does not use Java or Kotlin.

## Availability and cost

GitHub-hosted action: public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`.github/workflows/ci.yml` (workflow step):

```yaml
- uses: actions/setup-java@d1374f8ac74474200d16ef8ecee22c7ae7a51880 # v6.3.0
  with:
    distribution: temurin
    java-version: 25
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `distribution` | `temurin` | Eclipse Temurin OpenJDK. |
| `java-version` | `25` | Exact major. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-checkout`; followed by `gradle-actions-setup-gradle`.

## Variants

2 uses in one project, `v6.3.0`: `gander-labs/posazki-demimoza-android/.github/workflows/ci.yml` and `release.yml`.

## Pitfalls

- Set the JDK before Gradle setup; Gradle uses the Java on the path.

### Problems already fixed (from repository history)

None found in repository history.
