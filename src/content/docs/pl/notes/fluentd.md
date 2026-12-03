---
lastUpdated: 2023-08-05T18:07:21+02:00
title: "Fluentd"
description: "Działająca konfiguracja Docker Compose dla Fluentd, Elasticsearch i Kibany, która zbiera logi dostępu serwera Apache."
topic: self-hosted
tags: [Fluentd, Docker, Compose, Elastic, Search, Elasticsearch, Kibana, Logs]
---

## Docker Compose

Postępując zgodnie z oficjalną dokumentacją, odkryłem, że opisane [tutaj](https://docs.fluentd.org/container-deployment/docker-compose) rozwiązanie jest już bardzo nieaktualne. 
Nie działa. Poszukałem więc i znalazłem rozwiązanie tutaj: [[Issue #391] Docker compose example from official docs broken?](https://github.com/fluent/fluentd-docs-gitbook/issues/391)

### Przygotowanie Dockera

#### `docker-compose.yml`

```yaml
version: "3"

services:
  web:
    image: httpd
    ports:
      - "80:80"
    links:
      - fluentd
    logging:
      driver: "fluentd"
      options:
        fluentd-address: localhost:24224
        tag: httpd.access

  fluentd:
    build: ./fluentd
    volumes:
      - ./fluentd/conf:/fluentd/etc
    links:
      - "elasticsearch"
    ports:
      - "24224:24224"
      - "24224:24224/udp"

  elasticsearch:
    image: docker.elastic.co/elasticsearch/elasticsearch:8.1.2
    container_name: elasticsearch
    environment:
      - "discovery.type=single-node"
      - xpack.security.enabled=false
    expose:
      - "9200"
    ports:
      - "9200:9200"

  kibana:
    image: docker.elastic.co/kibana/kibana:8.1.2
    links:
      - "elasticsearch"
    ports:
      - "5601:5601"
```


#### `fluentd/Dockerfile`

```dockerfile
FROM fluent/fluentd:v1.12.0-debian-1.0
USER root
RUN ["gem", "install", "elasticsearch", "--no-document", "--version", "< 8"]
RUN ["gem", "install", "fluent-plugin-elasticsearch", "--no-document", "--version", "5.2.2"]
USER fluent
```


#### `fluentd/conf/fluent.conf`

```
<source>
  @type forward
  port 24224
  bind 0.0.0.0
</source>

<match *.**>
  @type copy

  <store>
    @type elasticsearch
    host elasticsearch
    port 9200
    logstash_format true
    logstash_prefix fluentd
    logstash_dateformat %Y%m%d
    include_tag_key true
    type_name access_log
    tag_key @log_name
    flush_interval 1s
  </store>

  <store>
    @type stdout
  </store>
</match>
```


#### Uruchomienie kontenerów

```shell
docker compose up --detach
```

### Przygotowanie dashboardu


#### Wygenerowanie logów dostępu `http`

```shell
$ curl http://localhost:80/[1-10]
```


#### Widoki danych w Kibanie (Data Views)

+ Przejdź do http://localhost:5601/app/management/kibana/dataViews
+ Kliknij przycisk `Create data view`
+ W polu `Name` wpisz: 
  ```
  fluentd-*
  ```
+ Kliknij przycisk `Create data view`
+ Przejdź do widoku `Discover`: http://localhost:5601/app/discover

