---
archived: "Obejście problemu z uruchamianiem konkretnego, starego systemu."
lastUpdated: 2023-04-11T01:08:30+02:00
title: Skanowanie w poszukiwaniu systemów plików btrfs (Scanning for btrfs file systems)
topic: linux
tags: [linux, ubuntu]
---

To nie _"BTRFS scanning"_ zawiesza ładowanie systemu. Po usunięciu `btrfs-tools` system nadal zatrzymuje się w tym miejscu na kilka sekund. Czasem pojawia się nowy komunikat: _"Begin: Running /scripts/local-premount"_.

Rozwiązanie:

*   otwórz `/etc/initramfs-tools/conf.d/resume`
*   zastąp `RESUME=UUID=xxx` wartością `RESUME=none`
*   uruchom `sudo update-initramfs -u`
*   uruchom ponownie system

Powiązane: [https://askubuntu.com/a/1034952](https://askubuntu.com/a/1034952)
