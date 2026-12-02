---
lastUpdated: 2023-10-26T18:20:32+02:00
title: "Pimcore: rozwiązywanie argumentów akcji"
description: "Migracja z ParamConverter na MapEntity i DataObjectParam przy pobieraniu nieopublikowanych obiektów w Pimcore 10 i 11."
topic: pimcore
subtitle: "Migracja z ParamConverter do MapEntity"
tags: [ Pimcore, ParamConverter, MapEntity, DataObjectParam, Symfony, Symfony 6.2 ]
---


## Migracja z ParamConverter do MapEntity

Aby pobrać nieopublikowany obiekt jako użytkownik niebędący administratorem, trzeba przygotować następującą konfigurację

### Pimcore 10.x

Używa:
+ `\Sensio\Bundle\FrameworkExtraBundle\Configuration\ParamConverter`
+ `\Pimcore\Bundle\CoreBundle\Request\ParamConverter\DataObjectParamConverter`

```php
class SomeController extends AbstractController {
    #[Route('/data/{object}/get')]
    #[ParamConverter(name: 'object', options: ['unpublished' => true])]    
    public function getDataAction(DataObject $object): Response {}
}
```

### Pimcore 11.x

Używa:
+ `\Symfony\Bridge\Doctrine\Attribute\MapEntity`
+ `\Pimcore\Bundle\CoreBundle\Request\ParamResolver\DataObjectParamResolver`
+ `\Pimcore\Request\Attribute\DataObjectParam`

```php
class SomeController extends AbstractController {
    #[Route('/data/{object}/get')]
    public function getDataAction(
        #[DataObjectParam(unpublished: true)] DataObject $object
    ): Response {}
}
```

## Odnośniki

[New in Symfony 6.2: Built-in Cache, Security, Template and Doctrine Attributes](https://symfony.com/blog/new-in-symfony-6-2-built-in-cache-security-template-and-doctrine-attributes)


