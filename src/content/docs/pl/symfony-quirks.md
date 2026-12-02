---
lastUpdated: 2023-04-11T01:08:30+02:00
title: Osobliwości Symfony
topic: symfony
tags: [symfony, php]
---

Serializer
==========

Grupy
-----

Aby grupy działały, trzeba zainicjalizować `MetaClassFactory`.

Workflow
========

Trzeba dodać dokładnie jedno przejście `from` -> `to`. Jeśli potrzebujesz `[from, from, from]` -> `to`, dodaj kilka przejść o tej samej nazwie.
