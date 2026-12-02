---
lastUpdated: 2023-04-11T01:08:30+02:00
title: 'Ubuntu: błąd ładowania bibliotek współdzielonych (error while loading shared libraries)'
topic: linux
tags: [ubuntu, linux, error, shared, libraries]
---

1.  Uruchom `ldd <executable>`, aby znaleźć brakujące biblioteki.
2.  Uruchom `dpkg -S <missing lib>`, aby znaleźć pakiety, które je zawierają.
3.  Zainstaluj brakujące biblioteki. Czasem użyj `:i386` zamiast `:amd64`.
