---
title: Composer install
description: Instaluje zależności PHP z cache.
topic: devops
tags: [runtime-setup, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** 4.0.0

## Kiedy używać

- Zadanie PHP potrzebuje `vendor/` z `composer.lock` i cache zależności.

## Kiedy nie używać

- Zadanie nie uruchamia kodu PHP; pomiń instalację.
- Skrypty Composera są potrzebne podczas instalacji; ta konfiguracja je wyłącza.

## Dostępność i koszt

Akcja firmy trzeciej: repozytoria publiczne i prywatne, plan Free, zwykłe minuty Actions.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/ci.yml` (krok workflow, po `shivammathur/setup-php`):

```yaml
- uses: ramsey/composer-install@65e4f84970763564f46a70b8a54b90d033b3bdda # 4.0.0
  with:
    composer-options: --no-scripts
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `composer-options` | `--no-scripts` (4 użycia) | Skrypty instalacyjne nie działają w CI. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunki wstępne: `actions-checkout`, `shivammathur-setup-php` z `tools: composer:v2`.

## Warianty

4 użycia w jednym projekcie, wszystkie `4.0.0`: `gander-pages/wianki/.github/workflows/ci.yml`.

## Pułapki

- Przywrócony cache to ryzyko w workflow publikujących; trzymaj go z dala od zadań wydających artefakty.

### Problemy już naprawione (z historii repozytoriów)

- **Przypięcie platformy dla Renovate.** `platform.php` przypięto w `composer.json`, żeby Renovate wybierał właściwe wersje dla PHP 7.4 (`gander-pages/wianki`, `da0638b`).
