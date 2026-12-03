---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Docker
description: "Docker clean-up, re-pulling images, a named volume for a database, the PHP built-in server and Compose shell helpers."
topic: docker
tags: [docker, docker-compose]
---

## Remove everything

**Destructive:** removes all containers, images, unused networks and volumes, including database data.

```bash
docker rm -f $(docker ps -aq)
docker system prune -a -f
docker volume prune -a -f
```

## Pull all images again

```bash
docker image ls --format '{{.Repository}}:{{.Tag}}' | grep -v '<none>' | sort -u | xargs -r -L1 docker pull
```

## Named volume for database data

Useful where bind mounts are slow or break permissions, e.g. on Windows.

```yaml
services:
  db:
    image: mysql:8.4
    environment:
      MYSQL_ROOT_PASSWORD: example
    volumes:
      - db:/var/lib/mysql
volumes:
  db: {}
```

## PHP built-in server

The server must listen on `0.0.0.0` inside the container, and the port must be published:

```bash
docker run --rm -it -p 127.0.0.1:8080:8080 -v "$PWD:/app" -w /app php:cli php -S 0.0.0.0:8080
```

## Compose shell helpers

```bash
dev() {
  docker compose exec dev "${@:-bash}"
}

gander_dev() {
  docker run --rm -it -p "127.0.0.1:80:80" -v "$PWD:/www" "gander/dev:${1:-8.1}" "${2:-bash}"
}
```

`dev` opens a shell in the `dev` service, and `dev pwd` runs a command there.
