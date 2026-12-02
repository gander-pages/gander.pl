---
lastUpdated: 2024-03-28T11:56:26+01:00
title: "Pimcore: sterownik Tinkerwell"
description: "Własny sterownik Tinkerwell dla Pimcore wraz z konfiguracją usług i Docker Compose, która może być potrzebna."
topic: pimcore
tags: [ Pimcore, Tinkerwell, Custom, Driver ]
---


```php
<?php
class PimcoreTinkerwellDriver extends TinkerwellDriver
{
    public function canBootstrap($projectPath): bool
    {
        return true;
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
        return [
            'kernel' => \Pimcore::getKernel(),
            'container' => \Pimcore::getKernel()?->getContainer()->get('test.service_container'),
        ];
    }
}
```

Gdy `PsySH Bundle` nie jest zainstalowany, potrzebna jest konfiguracja:

```yaml
services:
    test.service_container:
        class: Symfony\Bundle\FrameworkBundle\Test\TestContainer
        arguments: [ '@kernel', 'test.private_services_locator' ]
        public: true
```

Gdy wystąpi błąd `user not exists`:

```yaml
services:
    php:
        user: 'dev:dev'
        build:
            dockerfile_inline: |
                FROM pimcore/pimcore:php8.2-debug-latest
                RUN adduser --disabled-password --gecos '' --uid 1000 dev
```

