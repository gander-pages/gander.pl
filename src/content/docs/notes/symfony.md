---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Symfony
description: "Comparing form fields, opening files in the IDE, serialization groups and workflow transitions in Symfony."
topic: symfony
tags: [symfony, php]
---

## Compare form fields

`EqualTo` and `NotEqualTo` resolve `propertyPath` from the field itself, so start from `root` to reach another field. In nested forms use `parent[field_one].data`.

```php
$this->createFormBuilder()
    ->add('field_one')
    ->add('field_two', null, [
        'constraints' => [
            new NotEqualTo(propertyPath: 'root[field_one].data'),
        ],
    ])
    ->getForm();
```

## Open files in the IDE

In `config/packages/framework.yaml`, with the guest and host path mapping:

```yaml
when@dev:
    framework:
        ide: 'phpstorm://open?file=%%f&line=%%l&/www/project.localhost/>/home/user/PhpstormProjects/project/'
```

See [Framework: ide](https://symfony.com/doc/current/reference/configuration/framework.html#ide) + [PhpStorm URL Handler](https://github.com/sanduhrs/phpstorm-url-handler) for the `phpstorm://` links.

## Serialization groups

Only for the standalone Serializer component (the framework wires this itself):

```php
$classMetadataFactory = new ClassMetadataFactory(new AttributeLoader());
$normalizer = new ObjectNormalizer($classMetadataFactory);
```

## Workflow transitions

- `state_machine`: a transition has one input. In YAML, `from: [a, b]` is expanded into separate transitions.
- `workflow`: `from: [a, b]` means **both** places are required. For "either of them", add several transitions with the same name.

[Workflow docs](https://symfony.com/doc/current/workflow.html)
