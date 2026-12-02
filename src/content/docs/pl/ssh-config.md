---
lastUpdated: 2023-04-11T01:08:30+02:00
title: ~/.ssh/config
topic: linux
tags: [ssh, config]
---

## Dziedziczenie konfiguracji

**Użyta zostanie pierwsza uzyskana wartość:**

Konfiguracja:

```
Host foo
User foot

Host barry
IdentityFile ~/.ssh/another

Host bar*
User bart

Host barman
User barman
HostName barman.example.com

Host foo bar*
HostName example.com

Host foo
IdentityFile ~/.ssh/foo

Host bar*
IdentityFile ~/.ssh/%h
```

Efekt:


| polecenie | wynik                                             |
|-----------|---------------------------------------------------|
| `ssh foo` | `ssh foot@example.com -i ~/.ssh/foo`              |
| `ssh bar` | `ssh bart@example.com -i ~/.ssh/bar`              |
| `ssh barman` | `ssh bart@barman.example.com -i ~/.ssh/barman` |
| `ssh barry` | `ssh bart@example.com -i ~/.ssh/another`        |
| `ssh barqa` | `ssh bart@example.com -i ~/.ssh/barqa`          |

Źródło: [https://linux.die.net/man/5/ssh\_config](https://linux.die.net/man/5/ssh_config)

## Zapobieganie błędowi **_"Too many authentication failures"_**

Użyj:

```
Host *
IdentitiesOnly=yes
```

Źródło: [How to Fix "SSH Too Many Authentication Failures" Error](https://www.tecmint.com/fix-ssh-too-many-authentication-failures-error/)

