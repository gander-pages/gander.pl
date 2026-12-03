---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Symfony
description: "Porównywanie pól formularza, otwieranie plików w IDE, grupy serializacji i przejścia workflow w Symfony."
topic: symfony
tags: [symfony, php]
---

## Porównywanie pól formularza

`EqualTo` i `NotEqualTo` rozwiązują `propertyPath` od samego pola, więc do innego pola trzeba przejść przez `root`. W zagnieżdżonych formularzach użyj `parent[field_one].data`.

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

## Otwieranie plików w IDE

W `config/packages/framework.yaml`, z mapowaniem ścieżek gościa i hosta:

```yaml
when@dev:
    framework:
        ide: 'phpstorm://open?file=%%f&line=%%l&/www/project.localhost/>/home/user/PhpstormProjects/project/'
```

Zobacz [Framework: ide](https://symfony.com/doc/current/reference/configuration/framework.html#ide) + [PhpStorm URL Handler](https://github.com/sanduhrs/phpstorm-url-handler) dla linków `phpstorm://`.

## Grupy serializacji

Dotyczy tylko komponentu Serializer użytego samodzielnie (framework konfiguruje to sam):

```php
$classMetadataFactory = new ClassMetadataFactory(new AttributeLoader());
$normalizer = new ObjectNormalizer($classMetadataFactory);
```

## Przejścia workflow

- `state_machine`: przejście ma jedno wejście. W YAML-u `from: [a, b]` rozwija się w osobne przejścia.
- `workflow`: `from: [a, b]` oznacza, że wymagane są **oba** miejsca. Dla „któregokolwiek” dodaj kilka przejść o tej samej nazwie.

[Dokumentacja Workflow](https://symfony.com/doc/current/workflow.html)
