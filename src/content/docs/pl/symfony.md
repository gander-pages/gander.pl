---
lastUpdated: 2023-04-11T01:08:30+02:00
title: Symfony 5/6
topic: symfony
tags: [symfony, php]
---

## Walidacja formularzy Symfony


Ograniczenia `EqualTo` i `NotEqualTo` mają atrybut `propertyPath`,
który zaczyna przechodzenie od instancji „własnego” pola (wyświetlanej jako `Form`),
więc aby porównać inne pole, trzeba przejść do instancji formularza „root”.

```php
$this->createFormBuilder()
  ->add('field_one')
  ->add('field_two', [
    'constraints' => [
      new NotEqualTo(propertyPath: 'root[field_one].data'),
    ]
  ])
  ->getForm();
```

## Pomocnik IDE


[Framework: IDE](https://symfony.com/doc/current/reference/configuration/framework.html#ide)
&plus;
[PhpStorm URL Handler](https://github.com/sanduhrs/phpstorm-url-handler)

`config/local/framework.yaml`:

```yaml
framework:
    ide: phpstorm://open?file=%%f&line=%%l&/www/project.localhost/>/home/user/PhpstormProjects/project/
```
