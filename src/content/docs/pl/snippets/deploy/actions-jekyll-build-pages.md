---
title: Jekyll build
description: Buduje stronę Jekyll dla GitHub Pages.
topic: devops
tags: [deploy, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy (publiczne), płatny (prywatne) - Prywatne repozytoria wymagają płatnego planu dla Pages. · **Przypinanie:** sha · **Wersja:** v1

## Kiedy używać

- Dokumentacja w katalogu (`./docs`) ma być publikowana jako strona Jekyll w GitHub Pages.

## Kiedy nie używać

- Strona używa innego generatora; zbuduj ją i wyślij wynik bezpośrednio przez `upload-pages-artifact`.

## Dostępność i koszt

Repozytoria publiczne: GitHub Pages są darmowe. Repozytoria prywatne: Pages wymagają płatnego planu (według znanej dokumentacji GitHub; nie sprawdzano ponownie).

## Konfiguracja GitHub

- **Zakres repo**: Settings > Pages > Source musi być ustawione na GitHub Actions dla zadania wdrożenia. Komentarz w workflow przypomina, że `configure-pages` kończy się błędem, dopóki Pages nie są włączone.

## Snippet

`.github/workflows/pages.yml` (zadanie `build` w workflow):

```yaml
- uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7
- uses: actions/jekyll-build-pages@44a6e6beabd48582f863aeeb6cb2151cc1716697 # v1
  with:
    source: ./docs
    destination: ./_site
- uses: actions/upload-pages-artifact@fc324d3547104276b827a68afc52ff2a11cc49c9 # v5
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `source` | `./docs` | Gdzie leżą pliki strony. |
| `destination` | `./_site` | Wynik builda. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: `actions-checkout`.

## Warianty

1 użycie w `gander-labs/composer-audit-ignore/.github/workflows/pages.yml`, przypięte z komentarzem `# v1`. Buduje też na pull requestach, żeby sprawdzić, że strona się buduje, a wdraża tylko z domyślnej gałęzi.

## Pułapki

- Zdalny motyw trzeba przypiąć do commita, inaczej strona zmienia się bez diffu.

### Problemy już naprawione (z historii repozytoriów)

- **Utwardzono workflow Pages.** Wdrażanie tylko z main, uprawnienia `pages` i `id-token` do zapisu ograniczone do zadania wdrożenia, zdalny motyw przypięty do commita v0.12.0, a `configure-pages` usunięto, bo `baseurl` jest ustawione w `_config.yml` (`gander-labs/composer-audit-ignore`, `4f23b83`, `0626471`).
