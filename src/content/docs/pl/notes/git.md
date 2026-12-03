---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Git
description: "Puste commity i usuwanie wszystkich lokalnych gałęzi poza bieżącą."
topic: git
tags: [git]
---

## Puste commity

Pusty commit, pusty opis albo jedno i drugie:

```bash
git commit --allow-empty --message 'Initial commit'
git commit --allow-empty-message --message ''
git commit --allow-empty --allow-empty-message --message ''
```

## Usuwanie lokalnych gałęzi poza bieżącą

```bash
git for-each-ref --format='%(refname:short)' refs/heads/ \
  | grep -vxF "$(git branch --show-current)" \
  | xargs -r git branch -d
```

`-d` usuwa tylko zmergowane gałęzie; `-D` wymusza usunięcie i traci niezmergowane commity.
