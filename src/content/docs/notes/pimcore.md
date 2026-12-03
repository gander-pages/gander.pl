---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Pimcore
description: "Notes on Pimcore: unpublished objects in controllers, workflow place permissions and a Tinkerwell driver."
topic: pimcore
tags: [pimcore, symfony, workflow, tinkerwell]
---

## Unpublished objects in controllers

For requests that do not come from a logged-in admin session. **Anyone** can then reach unpublished objects on that route, so give it its own access check.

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

### Pimcore 11 and 12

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

## Workflow place permissions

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

The first entry whose `condition` is true wins: here users with `ROLE_EDITOR` may publish and delete, and everyone else may not. `ROLE_<ROLE NAME IN UPPERCASE>` refers to a Pimcore role.

- Element permissions: `save`, `publish`, `unpublish`, `delete`, `rename`, `view`, `settings`, `versions`, `properties`.
- `modify` is shorthand for `save`, `publish`, `unpublish`, `delete` and `rename`.

Sources: [Permissions](https://docs.pimcore.com/platform/Pimcore/Workflow_Management/Configuration/Permissions), [Configuration details](https://docs.pimcore.com/platform/Pimcore/Workflow_Management/Configuration/Configuration_Details/).

## Tinkerwell driver

A custom driver, saved as `.tinkerwell/PimcoreTinkerwellDriver.php` in the project:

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

Without the PsySH bundle the test container needs these services, for development only:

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

When the `user not exists` error occurs, add a user matching your host UID:

```yaml
services:
    php:
        user: 'dev:dev'
        build:
            dockerfile_inline: |
                FROM pimcore/pimcore:php8.2-debug-latest
                RUN adduser --disabled-password --gecos '' --uid 1000 dev
```
