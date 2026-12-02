---
lastUpdated: 2023-04-11T01:08:30+02:00
title: Porady dotyczące Dockera
topic: docker
tags: [docker, tips]
---

## Usuwanie:

```bash
docker container ls --all | tail -n +2 | awk '{print $1}' | xargs docker container rm -f
docker network ls | tail -n +2 | awk '{print $1}' | xargs docker network rm
docker volume ls | tail -n +2 | awk '{print $2}' | xargs docker volume rm -f
docker image ls | tail -n +2 | awk '{print $3}' | xargs docker image rm -f
```

## Pobieranie:

```bash
docker images | tail -n +2 | awk '{print $1":"$2}' | xargs -l docker pull
```

### Powiązane treści:

*   [LAMP](/lamp)
