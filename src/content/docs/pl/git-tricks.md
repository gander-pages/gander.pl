---
lastUpdated: 2023-04-11T01:08:30+02:00
title: Triki w Git
topic: git
tags: [git]
---

**Rozpoczęcie repozytorium Git od pustego:**

```bash
# commit
git commit --allow-empty --message 'Initial commit'
# message
git commit --allow-empty-message --message ''
# commit and message
git commit --allow-empty --allow-empty-message --message ''
```

**Usunięcie wszystkich lokalnych gałęzi oprócz bieżącej**

```bash
git branch | grep -v `git branch --show-current` | xargs -r git branch -vD
```
