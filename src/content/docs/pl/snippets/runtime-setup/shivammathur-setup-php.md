---
title: Setup PHP
description: Instaluje PHP z rozszerzeniami i Composerem na runnerze.
topic: devops
tags: [runtime-setup, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** 2.40.0

## Kiedy używać

- Zadanie PHP na runnerze hostowanym przez GitHub potrzebuje konkretnej wersji PHP, rozszerzeń albo Composera.
- Wersja PHP ma pochodzić z wcześniejszego kroku (np. odczytana z `composer.json`).

## Kiedy nie używać

- Projekt uruchamia testy w obrazie Dockera, który już ma PHP.
- Zadanie nie potrzebuje PHP.

## Dostępność i koszt

Akcja firmy trzeciej: repozytoria publiczne i prywatne, plan Free, zwykłe minuty Actions. Bez konta.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/ci.yml` (krok workflow):

```yaml
- uses: shivammathur/setup-php@eb7c497e18156a6bbabfef1d3a82760b9eda3962 # 2.40.0
  with:
    php-version: '8.4'
    extensions: gd, intl, zip, pdo_sqlite, exif
    tools: composer:v2
    coverage: none
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `php-version` | `'8.4'`, `${{ matrix.php }}` albo `${{ steps.php.outputs.version }}` | Stała, z macierzy albo obliczona we wcześniejszym kroku. |
| `tools` | `composer:v2` (13 użyć) | Composer 2. |
| `extensions` | np. `gd, intl, zip, pdo_sqlite, exif` | Tylko to, czego projekt potrzebuje. |
| `coverage` | `none` (5), `xdebug` (1) | `none` jest szybsze; `xdebug` tylko tam, gdzie zbiera się pokrycie. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunki wstępne: `actions-checkout`; zwykle po nim `ramsey/composer-install`.

## Warianty

13 użyć w 3 projektach, wszystkie przypięte do tego samego commita z komentarzem wersji `2.40.0` (jeden komentarz mówi `v2`).

- **Stała wersja**: `gander-pages/wianki/.github/workflows/ci.yml`.
- **Wersja z wyniku kroku**: `gander-pages/feng-shui-wlade/.github/workflows/release.yml`.
- **Macierz**: `gander-labs/composer-audit-ignore/.github/workflows/ci.yml`.

## Pułapki

- Komentarz z wersją niepasujący do SHA jest oznaczany przez zizmor; użyj prawdziwej nazwy tagu.
- `coverage: none` nie jest domyślne; bez tego Xdebug może spowalniać zadania.

### Problemy już naprawione (z historii repozytoriów)

- **Przypięcie nie pasowało do komentarza.** zizmor wskazał, że hash nie należy do wersji z komentarza; akcję przypięto ponownie do commita v2.40.0, a komentarz poprawiono na prawdziwą nazwę tagu (`gander-pages/wianki`, `1b28975`, `3a8ea67`).
- **`COMPOSER_AUTH` psuło stary Composer.** setup-php eksportuje token GitHub w `COMPOSER_AUTH`; starsze wersje Composera odrzucają go przy budowaniu instancji Composera, co psuło każdy test funkcjonalny w macierzy CI. Testy teraz go ignorują (`gander-labs/composer-audit-ignore`, `8281cef`).
