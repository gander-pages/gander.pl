---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Pimcore
description: "Notatki o Pimcore: nieopublikowane obiekty w kontrolerach, uprawnienia miejsc workflow i sterownik Tinkerwell."
topic: pimcore
tags: [pimcore, symfony, workflow, tinkerwell]
---

## Nieopublikowane obiekty w kontrolerach

Dla żądań spoza sesji zalogowanego administratora. Nieopublikowane obiekty są wtedy dostępne na tej trasie dla **każdego**, więc zabezpiecz ją osobno.

### Pimcore 10

```php
use Pimcore\Model\DataObject;
use Sensio\Bundle\FrameworkExtraBundle\Configuration\ParamConverter;

class SomeController extends AbstractController {
    #[Route('/data/{object}/get')]
    #[ParamConverter(name: 'object', options: ['unpublished' => true])]
    public function getDataAction(DataObject $object): Response {}
}
```

### Pimcore 11 i 12

```php
use Pimcore\Model\DataObject;
use Pimcore\Request\Attribute\DataObjectParam;

class SomeController extends AbstractController {
    #[Route('/data/{object}/get')]
    public function getDataAction(
        #[DataObjectParam(unpublished: true)] DataObject $object
    ): Response {}
}
```

## Uprawnienia miejsc workflow

```yaml {6-11}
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

Wygrywa pierwszy wpis, którego `condition` jest prawdziwy: tu użytkownicy z `ROLE_EDITOR` mogą publikować i usuwać, a pozostali nie. `ROLE_<NAZWA ROLI WIELKIMI LITERAMI>` oznacza rolę Pimcore.

- Uprawnienia elementów: `save`, `publish`, `unpublish`, `delete`, `rename`, `view`, `settings`, `versions`, `properties`.
- `modify` to skrót dla `save`, `publish`, `unpublish`, `delete` i `rename`.

Źródła: [Uprawnienia](https://docs.pimcore.com/platform/Pimcore/Workflow_Management/Configuration/Permissions), [Szczegóły konfiguracji](https://docs.pimcore.com/platform/Pimcore/Workflow_Management/Configuration/Configuration_Details/).

## Sterownik Tinkerwell

Własny sterownik, zapisany w projekcie jako `.tinkerwell/PimcoreTinkerwellDriver.php`:

```php
<?php
class PimcoreTinkerwellDriver extends TinkerwellDriver
{
    public function canBootstrap($projectPath): bool
    {
        return file_exists($projectPath . '/vendor/pimcore/pimcore');
    }

    public function bootstrap($projectPath): void
    {
        require_once $projectPath . '/vendor/autoload.php';

        \Pimcore\Bootstrap::setProjectRoot();
        \Pimcore\Bootstrap::bootstrap();
        \Pimcore\Bootstrap::kernel();
    }

    public function appVersion(): string
    {
        return 'Pimcore ' . \Composer\InstalledVersions::getPrettyVersion('pimcore/pimcore');
    }

    public function getAvailableVariables(): array
    {
        $kernel = \Pimcore::getKernel();

        return [
            'kernel' => $kernel,
            'container' => $kernel->getContainer()->get('test.service_container'),
        ];
    }
}
```

Bez pakietu PsySH kontener testowy wymaga tych usług, tylko w środowisku deweloperskim:

```yaml
when@dev:
    services:
        test.service_container:
            class: Symfony\Bundle\FrameworkBundle\Test\TestContainer
            arguments: [ '@kernel', 'test.private_services_locator' ]
            public: true
        test.private_services_locator:
            class: Symfony\Component\DependencyInjection\ServiceLocator
            arguments: [ [] ]
            public: true
```

Gdy pojawi się błąd `user not exists`, dodaj użytkownika z UID zgodnym z hostem:

```yaml
services:
    php:
        user: 'dev:dev'
        build:
            dockerfile_inline: |
                FROM pimcore/pimcore:php8.2-debug-latest
                RUN adduser --disabled-password --gecos '' --uid 1000 dev
```
