---
lastUpdated: 2023-04-11T01:08:30+02:00
title: sudo bez hasła
topic: linux
tags: [linux, sudo, password]
---

Aby `sudo` nie pytało o hasło:

`<username>` = nazwa Twojego użytkownika

Uruchom jako root:

```bash
visudo -f /etc/sudoers.d/<username>
```

Wpisz:
```bash
<username> ALL=(ALL) NOPASSWD: ALL
```
Zapisz i uruchom ponownie konsolę.

Jedno polecenie:
```bash
echo "$USER ALL=(ALL) NOPASSWD: ALL" | sudo tee /etc/sudoers.d/$USER
```
