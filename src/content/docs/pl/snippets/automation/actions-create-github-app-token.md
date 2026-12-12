---
title: Create GitHub App token
description: Tworzy krótkotrwały token instalacji aplikacji GitHub, żeby wywołania API działały jako aplikacja, tylko z żądanymi uprawnieniami.
topic: devops
tags: [automation, github-action, GITHUB_TOKEN, personal access token]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v3.2.0

## Kiedy używać

- Workflow ma działać jako bot (przypisywanie recenzentów, zapis w pull requestach) albo potrzebuje więcej, niż daje `GITHUB_TOKEN`.

## Kiedy nie używać

- `GITHUB_TOKEN` ma już potrzebne uprawnienia.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free. Wymaga aplikacji GitHub, którą trzeba utworzyć i zainstalować.

## Konfiguracja GitHub

- **Zakres org lub repo**: utwórz aplikację GitHub i zainstaluj ją w repozytorium; jej client ID zapisz w zmiennej `APP_CLIENT_ID`, a klucz prywatny w sekrecie `APP_PRIVATE_KEY`. Bez nich krok nie utworzy tokenu.

## Snippet

`.github/workflows/auto-assign.yml` (krok workflow):

```yaml
- uses: actions/create-github-app-token@bcd2ba49218906704ab6c1aa796996da409d3eb1 # v3.2.0
  id: app-token
  with:
    client-id: ${{ vars.APP_CLIENT_ID }}
    private-key: ${{ secrets.APP_PRIVATE_KEY }}
    permission-pull-requests: write
    permission-contents: read
    permission-issues: read
```

Kolejne kroki używają `${{ steps.app-token.outputs.token }}`.

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `client-id` | `vars.APP_CLIENT_ID` | Aplikacja się identyfikuje. |
| `private-key` | `secrets.APP_PRIVATE_KEY` | Podpisuje żądanie tokenu. |
| `permission-*` | `pull-requests: write`, `contents: read`, `issues: read` | Zawęża token do tego, czego potrzebuje zadanie. |

## Wymagania

- Uprawnienia: brak dla samego workflow. Sekrety: `APP_PRIVATE_KEY`; zmienna `APP_CLIENT_ID`.

## Warianty

1 użycie w `gander-actions/Auto-Assign-Bot/.github/workflows/auto-assign.yml`, dzięki czemu żądania pojawiają się pod nazwą aplikacji. Komentarz przypomina, że dla recenzentów-zespołów potrzebne jest `permission-members: read`.

## Pułapki

- Żądaj tylko tych `permission-*`, których zadanie używa; token jest do nich ograniczony, nawet jeśli aplikacja ma więcej.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
