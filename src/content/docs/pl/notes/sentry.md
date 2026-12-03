---
lastUpdated: 2024-11-25T22:08:36+01:00
title: "Sentry"
description: "Self-hosted Sentry 24.x: wymagania serwera, kopia zapasowa konfiguracji i ustawień, instalacja i przywracanie."
topic: self-hosted
tags: [ sentry, self-hosted, install, reinstall, import, export ]
outline: [ 2, 3 ]
---

## Instalacja, kopia zapasowa i ponowna instalacja

### Wymagania

Według [oficjalnej dokumentacji](https://develop.sentry.dev/self-hosted/#required-minimum-system-resources) minimalne wymagania dla Sentry `24.x` to `4 CPU cores` / `16 GB RAM` (listopad 2024), przy czym ważniejsza jest pamięć RAM.

Moje testy pokazują, że Sentry `24.x` działa na następujących konfiguracjach _VPS_:

| Dostawca | Serwer  | Rdzenie CPU |   RAM   |
|:--------:|:-------:|:-----------:|:-------:|
| Hetzner  | `CPX41` |    `4`    | `16 GB` |
| Contabo  | `VPS 2` |    `6`    | `16 GB` |

![cpu](../../assets/img/sentry-cpu.png)

![ram](../../assets/img/sentry-ram.png)

Dodatkowe wymagania to `Docker Engine` i opcjonalnie `reverse proxy`.

### Przed ponowną instalacją

#### Kopia zapasowa plików konfiguracyjnych

+ `sentry/config.yml`
+ `sentry/sentry.conf.py`
+ `sentry/enhance-image.sh`
+ `geoip/GeoIP.conf`
+ `.env.custom`

#### Kopia zapasowa ustawień

np. do pliku `sentry/backup.json` za pomocą następującego polecenia:

```shell
./sentry-admin.sh export global /etc/sentry/backup.json
```

Możesz nie mieć uprawnień do utworzenia tego pliku. Wtedy możesz utworzyć go samodzielnie i nadać uprawnienia do zapisu.

##### [Dokumentacja: Backup & Restore](https://develop.sentry.dev/self-hosted/backup/)

### Przed instalacją

Postępuj zgodnie z [oficjalną dokumentacją instalacji](https://develop.sentry.dev/self-hosted/),
ale przed uruchomieniem `install.sh` upewnij się, że następujące pliki znajdują się we właściwych miejscach:

#### Ważne pliki konfiguracyjne

+ `sentry/config.yml` skonfigurowany na podstawie `sentry/config.example.yml`.
+ `sentry/sentry.conf.py` skonfigurowany na podstawie `sentry/sentry.conf.example.py`.

#### Przy przywracaniu ustawień

+ `sentry/backup.json`, jeśli chcesz przywrócić _Sentry Configuration_ z kopii zapasowej.

#### Dodatkowe pliki konfiguracyjne

+ `sentry/enhance-image.sh` skonfigurowany na podstawie `sentry/enhance-image.example.sh`.
+ `geoip/GeoIP.conf` skonfigurowany zgodnie z [dokumentacją](https://develop.sentry.dev/self-hosted/geolocation/).

### Po instalacji

Jeśli chcesz przywrócić _Sentry Configuration_, odpowiedz na poniższe pytanie `n` i wykonaj kolejne kroki:

```
Would you like to create a user account now? [Y/n]: n
``` 

```shell
./sentry-admin.sh import global /etc/sentry/backup.json
```

```
Proceeding with this operation will irrecoverably delete all existing
low-volume data - are you sure want to continue? [y/n]: y
```

### Uruchomienie

```shell
docker compose up -d
```

### Uwagi dodatkowe

<details>
<summary><code>--no-report-self-hosted-issues</code></summary>

Ustaw zmienną środowiskową w pliku `/etc/environment`:
```txt
REPORT_SELF_HOSTED_ISSUES=0
```
Aby uniknąć raportowania danych o błędach i wydajności Twojej instancji Sentry.

</details>
