---
lastUpdated: 2023-04-11T01:08:30+02:00
title: Ustawienie GRUB tak, by pamiętał ostatnio wybrany system
topic: linux
tags: [linux, grub]
---

W pliku `/etc/default/grub` ustaw:
```
GRUB_DEFAULT=saved
GRUB_SAVEDEFAULT=true
```
następnie uruchom `sudo update-grub`
