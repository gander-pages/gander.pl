---
lastUpdated: 2023-11-09T21:40:02+01:00
title: "Pimcore: Workflow Management"
description: "Overriding Pimcore element permissions on workflow places, with conditions and the list of available actions."
topic: pimcore
tags: [ Pimcore, Workflow ]
---



## [Override Pimcore Permissions On Workflow Places][places.permissions]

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
If a user has a `ROLE_EDITOR`, he can perform `publish` and `delete` operations even if his role does not have them.

:::note[Keywords ]
+ `condition` allows you to set an expression that must be met for a given action to be available
+ `save`, `publish`, `unpublish`, `delete`, `rename`, `view`, `settings`, `versions`, `properties` are available `DataObject` actions
+ `modify` is equivalent for `save`, `publish`, `unpublish`, `delete` and `rename`.
:::

## Sources

+ [Workflow Configuration Details][workflow.details]
+ [Modifying Pimcore Permissions Based On Workflow Places][places.permissions]

[workflow.details]: https://pimcore.com/docs/platform/Pimcore/Workflow_Management/Configuration_Details/
[places.permissions]: https://pimcore.com/docs/platform/Pimcore/Workflow_Management/Permissions/
