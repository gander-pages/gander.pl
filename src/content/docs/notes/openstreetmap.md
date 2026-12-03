---
lastUpdated: 2023-11-09T13:08:41+01:00
title: "OpenStreetMap"
description: "Installing the JOSM editor on Linux Mint from the official APT repository, in the tested or development version."
topic: osm
tags: [ JOSM, Linux Mint, Install ]
---

## JOSM: install on Linux Mint

Add package resource list:
```shell
echo "deb [arch=amd64 signed-by=/usr/local/share/keyrings/josm-apt.gpg] https://josm.openstreetmap.de/apt $(grep ^DISTRIB_CODENAME= /etc/upstream-release/lsb-release| awk -F = '{print $(2)}') universe" | sudo tee /etc/apt/sources.list.d/josm.list > /dev/null
```

Download the public key:
```shell
wget -q https://josm.openstreetmap.de/josm-apt.key -O- | sudo gpg --dearmor -o /usr/local/share/keyrings/josm-apt.gpg
```

Update sources:
```shell
sudo apt-get update
```

Install tested version:
```shell
sudo apt-get install josm
```

Or install development version:
```shell
sudo apt-get install josm-latest
```

---

Source: https://josm.openstreetmap.de/wiki/Download#Ubuntu
