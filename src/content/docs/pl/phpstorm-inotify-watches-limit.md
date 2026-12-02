---
lastUpdated: 2023-04-11T01:08:30+02:00
title: Limit obserwacji inotify w PhpStorm
topic: jetbrains
tags: [phpstorm, inotify, watches, limit]
---

```bash
echo 'fs.inotify.max_user_watches = 524288' | sudo tee -a /etc/sysctl.d/idea.conf
sudo sysctl -p --system
```
Uruchom ponownie IDE.

Źródło: [Inotify Watches Limit](https://confluence.jetbrains.com/display/IDEADEV/Inotify+Watches+Limit)
