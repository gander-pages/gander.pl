---
archived: "Krótkie wskazówki związane z ExtJS 7.0.0 w Pimcore 11; nie są już utrzymywane."
lastUpdated: 2023-11-29T10:52:15+01:00
title: "Pimcore: ExtJS"
description: "Krótkie wskazówki o ExtJS w Pimcore 11: używana wersja, udostępnianie tras Symfony i właściwe dla Pimcore Class.create."
topic: pimcore
tags: [ Pimcore, ExtJS ]
---


:::tip[Wskazówki]
+ Pimcore **11** używa ExtJS **7.0.0**
+ Konfiguracja tras Symfony `{options: {expose: true}}` jest potrzebna dla `Routing.generate(...)` na frontendzie
+ `Class.create` jest specyficzne dla Pimcore i nie jest częścią ExtJS
:::
