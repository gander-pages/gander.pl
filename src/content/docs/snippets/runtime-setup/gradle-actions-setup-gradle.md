---
title: Setup Gradle
description: Prepares Gradle on the runner with its build cache and job summary.
topic: devops
tags: [runtime-setup, github-action, gradle build cache]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** sha · **Version:** v6.5.0

## Use when

- A Gradle project (here an Android app) runs `./gradlew` in CI and wants Gradle caching.

## Don't use when

- The project does not use Gradle.

## Availability and cost

Open-source action: public and private repositories, Free plan. Cache storage counts toward the repository cache limit (not checked).

## GitHub setup

No setup required.

## Snippet

`.github/workflows/ci.yml` (workflow step, after `setup-java`):

```yaml
- uses: gradle/actions/setup-gradle@9de80aa3c95575db3e2f0b073e31fbed0151b9b6 # v6.5.0
- name: Unit tests
  run: ./gradlew :core:test
```

## Inputs I use

| Input | Value | Why |
|---|---|---|
| (none) | defaults | The action is used without inputs. |

## Requirements

- Permissions: `contents: read`. Secrets: none.
- Prerequisites: `actions-setup-java`.

## Variants

2 uses in one project, `v6.5.0`: `gander-labs/posazki-demimoza-android/.github/workflows/ci.yml` (tests, lint, debug APK) and `release.yml` (signed release).

## Pitfalls

- A release job that restores a signing keystore must not share a cache write with untrusted builds; the release workflow here checks that its secrets exist before building.

### Problems already fixed (from repository history)

None found in repository history.
