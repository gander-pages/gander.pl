---
title: Labeler
description: Nadaje etykiety pull requestom według reguł z `.github/labeler.yml` (nazwa gałęzi, zmienione pliki).
topic: devops
tags: [automation, github-action, actions/labeler]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v1.14.0

## Kiedy używać

- Pull requesty mają dostawać etykiety automatycznie: gałęzie botów (`renovate/`, `claude/`) albo zmiany w dokumentacji.

## Kiedy nie używać

- Potrzebujesz etykiet tylko według zmienionych ścieżek; `actions/labeler` robi to bez akcji firm trzecich.

## Dostępność i koszt

Akcja firmy trzeciej: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

- **Zakres repo**: workflow potrzebuje `pull-requests: write` i `issues: write`, a nadawane etykiety muszą istnieć albo akcja je tworzy (nie sprawdzano).

## Snippet

`.github/workflows/labeler.yml` (krok workflow) i `.github/labeler.yml` (reguły):

```yaml
- name: Apply labels
  uses: srvaroa/labeler@bf262763a8a8e191f5847873aecc0f29df84f957 # v1.14.0
  env:
    GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
```

```yaml
version: 1
labels:
  - label: "renovate"
    branch: "^renovate/.*"
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `GITHUB_TOKEN` | `secrets.GITHUB_TOKEN` | Przekazywany przez `env`, nie `with`. |

## Wymagania

- Uprawnienia: `contents: read`, `pull-requests: write`, `issues: write`. Sekrety: brak.
- Warunki wstępne: `actions-checkout`, `.github/labeler.yml`.

## Warianty

1 użycie, `v1.14.0`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/labeler.yml` na `pull_request`, z regułami dla gałęzi `claude/` i `renovate/` oraz zmian w dokumentacji.

## Pułapki

- Działa na `pull_request`; pull requesty z forków dostają token tylko do odczytu i nie mogą dostać etykiet.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
