---
title: reviewdog setup
description: Instaluje reviewdog (znalezione jako nieużywane; zobacz artykuł).
topic: devops
tags: [lint, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v1.5.0

## Kiedy używać

- Linter ma raportować uwagi jako komentarze recenzji w pull requeście.

## Kiedy nie używać

- Nic potem nie uruchamia reviewdog; jedyne znalezione użycie jest zainstalowane i nigdy nie wywołane (zobacz Pułapki). Wybierz akcję z własnymi adnotacjami, np. `raven-actions/actionlint`.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/actionlint.yml` (krok workflow):

```yaml
- uses: reviewdog/action-setup@d8a7baabd7f3e8544ee4dbde3ee41d0011c3a93f # v1.5.0
  with:
    reviewdog_version: latest
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `reviewdog_version` | `latest` | Nie przypięte; nieprzypięte wersje zmieniają zachowanie bez diffu. |

## Wymagania

- Uprawnienia: brak. Sekrety: brak.

## Warianty

1 użycie w `gander-tools/playground-js-lib/.github/workflows/actionlint.yml`. Zadanie instaluje reviewdog, ale żaden krok go nie uruchamia; zadanie actionlint pobiera actionlint skryptem `curl | bash`. Wygląda to na nieużywaną pozostałość; `raven-actions/actionlint` robi to samo (zobacz ten artykuł).

## Pułapki

- `reviewdog_version: latest` to nieprzypięte pobranie.
- Krok instalacji bez konsumenta dodaje zależność łańcucha dostaw bez żadnej korzyści.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
