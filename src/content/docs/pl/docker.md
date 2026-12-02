---
lastUpdated: 2023-04-11T01:08:30+02:00
title: Docker
topic: docker
tags: [docker]
---

## Trwały wolumen w Windows 10 Pro


```yaml
volumes:
    db: ~
services:
    volumes: db:/var/data
```

## Docker z wbudowanym serwerem PHP


Uruchom `php -S 0.0.0.0:8080`

_Źródło: [https://stackoverflow.com/a/25596185](https://stackoverflow.com/a/25596185)_
