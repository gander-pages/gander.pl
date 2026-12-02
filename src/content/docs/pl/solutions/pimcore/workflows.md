---
lastUpdated: 2023-11-09T21:40:02+01:00
title: "Pimcore: zarządzanie przepływami pracy (Workflow Management)"
description: "Nadpisywanie uprawnień Pimcore dla miejsc (places) w workflow, z warunkami i listą dostępnych akcji."
topic: pimcore
tags: [ Pimcore, Workflow ]
---



## [Nadpisywanie uprawnień Pimcore w miejscach przepływu pracy][places.permissions]

```yaml{6-11}
pimcore:
    workflows:
        my_workflow:
            places:
                my_place:
                    permissions:
                        - condition: "is_granted('ROLE_EDITOR')"
                          publish: true
                          delete: true
                        - publish: false
                          delete: false
```
Jeśli użytkownik ma `ROLE_EDITOR`, może wykonywać operacje `publish` i `delete`, nawet jeśli jego rola ich nie ma.

:::note[Słowa kluczowe]
+ `condition` pozwala ustawić wyrażenie, które musi być spełnione, aby dana akcja była dostępna
+ `save`, `publish`, `unpublish`, `delete`, `rename`, `view`, `settings`, `versions`, `properties` to dostępne akcje `DataObject`
+ `modify` jest równoważne `save`, `publish`, `unpublish`, `delete` i `rename`.
:::

## Źródła

+ [Szczegóły konfiguracji przepływu pracy][workflow.details]
+ [Modyfikowanie uprawnień Pimcore na podstawie miejsc przepływu pracy][places.permissions]

[workflow.details]: https://pimcore.com/docs/platform/Pimcore/Workflow_Management/Configuration_Details/
[places.permissions]: https://pimcore.com/docs/platform/Pimcore/Workflow_Management/Permissions/
