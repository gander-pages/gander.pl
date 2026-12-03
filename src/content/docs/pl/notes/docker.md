---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Docker
description: "Sprzątanie Dockera, ponowne pobieranie obrazów, nazwany wolumen dla bazy, wbudowany serwer PHP i funkcje powłoki dla Compose."
topic: docker
tags: [docker, docker-compose]
---

## Usuwanie wszystkiego

**Uwaga, nieodwracalne:** usuwa wszystkie kontenery, obrazy, nieużywane sieci i wolumeny, razem z danymi baz.

```bash
docker rm -f $(docker ps -aq)
docker system prune -a -f
docker volume prune -a -f
```

## Ponowne pobranie wszystkich obrazów

```bash
docker image ls --format '{{.Repository}}:{{.Tag}}' | grep -v '<none>' | sort -u | xargs -r -L1 docker pull
```

## Nazwany wolumen na dane bazy

Przydatny, gdy montowanie katalogów jest wolne lub psuje uprawnienia, np. w Windows.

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

## Wbudowany serwer PHP

Serwer musi nasłuchiwać na `0.0.0.0` w kontenerze, a port trzeba opublikować:

```bash
docker run --rm -it -p 127.0.0.1:8080:8080 -v "$PWD:/app" -w /app php:cli php -S 0.0.0.0:8080
```

## Funkcje powłoki dla Compose

```bash
dev() {
  docker compose exec dev "${@:-bash}"
}

gander_dev() {
  docker run --rm -it -p "127.0.0.1:80:80" -v "$PWD:/www" "gander/dev:${1:-8.1}" "${2:-bash}"
}
```

`dev` otwiera powłokę w usłudze `dev`, a `dev pwd` uruchamia w niej polecenie.
