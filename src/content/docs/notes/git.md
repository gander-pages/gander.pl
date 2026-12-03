---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Git
description: "Empty commits and deleting all local branches except the current one."
topic: git
tags: [git]
---

## Empty commits

An empty commit, an empty message, or both:

```bash
git commit --allow-empty --message 'Initial commit'
git commit --allow-empty-message --message ''
git commit --allow-empty --allow-empty-message --message ''
```

## Delete local branches except the current one

```bash
git for-each-ref --format='%(refname:short)' refs/heads/ \
  | grep -vxF "$(git branch --show-current)" \
  | xargs -r git branch -d
```

`-d` deletes only merged branches; `-D` forces deletion and loses unmerged commits.
