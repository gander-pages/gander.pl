---
lastUpdated: 2023-11-09T13:08:41+01:00
title: "OpenStreetMap"
description: "Instalacja edytora JOSM w Linux Mint z oficjalnego repozytorium APT, w wersji stabilnej lub rozwojowej."
topic: osm
tags: [ JOSM, Linux Mint, Install ]
---

## JOSM: instalacja w Linux Mint

Dodaj listę źródeł pakietów:
```shell
echo "deb [arch=amd64 signed-by=/usr/local/share/keyrings/josm-apt.gpg] https://josm.openstreetmap.de/apt $(grep ^DISTRIB_CODENAME= /etc/upstream-release/lsb-release| awk -F = '{print $(2)}') universe" | sudo tee /etc/apt/sources.list.d/josm.list > /dev/null
```

Pobierz klucz publiczny:
```shell
wget -q https://josm.openstreetmap.de/josm-apt.key -O- | sudo gpg --dearmor -o /usr/local/share/keyrings/josm-apt.gpg
```

Zaktualizuj źródła:
```shell
sudo apt-get update
```

Zainstaluj wersję przetestowaną:
```shell
sudo apt-get install josm
```

Lub zainstaluj wersję rozwojową:
```shell
sudo apt-get install josm-latest
```

---

Źródło: https://josm.openstreetmap.de/wiki/Download#Ubuntu
