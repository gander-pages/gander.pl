---
title: Deploy Pages
description: Publikuje stronę w GitHub Pages.
topic: devops
tags: [deploy, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy (publiczne), płatny (prywatne) - Prywatne repozytoria wymagają płatnego planu dla Pages. · **Przypinanie:** sha · **Wersja:** v5

## Kiedy używać

- Statyczna strona albo dokumentacja ma być publikowana z domyślnej gałęzi w GitHub Pages.

## Kiedy nie używać

- Workflow działa na pull requestach; zadanie wdrożenia jest ograniczone do domyślnej gałęzi.

## Dostępność i koszt

Repozytoria publiczne: za darmo. Repozytoria prywatne: Pages wymaga płatnego planu (nie sprawdzano ponownie).

## Konfiguracja GitHub

- **Zakres repo**: Settings > Pages > Source musi być ustawione na GitHub Actions; środowisko `github-pages` tworzy się samo. Bez włączonych Pages wdrożenie się nie powiedzie.

## Snippet

`.github/workflows/pages.yml` (zadanie `deploy` w workflow):

```yaml
deploy:
  if: github.ref == 'refs/heads/main' && github.event_name != 'pull_request'
  needs: build
  runs-on: ubuntu-latest
  permissions:
    pages: write
    id-token: write
  environment:
    name: github-pages
    url: ${{ steps.deployment.outputs.page_url }}
  steps:
    - id: deployment
      uses: actions/deploy-pages@368f82528645a54fb793d4d04e342629a3f51346 # v5
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `environment` | `github-pages` z `url` | Pokazuje adres wdrożonej strony w uruchomieniu. |
| `if` | domyślna gałąź, nie pull request | Pull requesty tylko sprawdzają, że strona się buduje. |

## Wymagania

- Uprawnienia: `pages: write`, `id-token: write` tylko w zadaniu wdrożenia.
- Warunek wstępny: `actions-upload-pages-artifact` we wcześniejszym zadaniu.

## Warianty

1 użycie w `gander-labs/composer-audit-ignore/.github/workflows/pages.yml`.

## Pułapki

- Kończy się błędem, gdy Pages nie są włączone dla repozytorium.

### Problemy już naprawione (z historii repozytoriów)

- **Utwardzenie.** Wdrażanie tylko z main, a dwa uprawnienia do zapisu ograniczone do tego zadania (`gander-labs/composer-audit-ignore`, `4f23b83`).
