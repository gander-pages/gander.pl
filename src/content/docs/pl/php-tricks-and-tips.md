---
archived: "Pojedyncza wskazówka o OPcache z czasów osobnego Zend Optimizer+."
lastUpdated: 2023-04-11T01:08:30+02:00
title: Triki i porady PHP
topic: php
tags: [php, tricks, tips]
---

Deployer / Capistrano z OPcache
==============================

`php.ini:`
```ini
opcache.use_cwd = 1
opcache.revalidate_path = 1
```
Źródło: [https://github.com/zendtech/ZendOptimizerPlus/issues/126#issuecomment-220969886](https://github.com/zendtech/ZendOptimizerPlus/issues/126#issuecomment-220969886)
