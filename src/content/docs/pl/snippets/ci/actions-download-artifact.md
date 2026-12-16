---
title: Download artifact
description: Pobiera artefakt wysłany we wcześniejszym zadaniu workflow.
topic: devops
tags: [ci, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v8.0.2

## Kiedy używać

- Zadanie uruchamiające kod projektu wysyła swój wynik, a drugie zadanie z tokenem do zapisu pobiera go bez uruchamiania tego kodu.

## Kiedy nie używać

- Plik powstaje w tym samym zadaniu; transfer niepotrzebny.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free; liczy się do miejsca na artefakty.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/renovate-types.yml` (krok workflow w drugim zadaniu):

```yaml
- name: Download types
  uses: actions/download-artifact@9000827ccba6bdab643e8b6fd33ac0654aef8333 # v8.0.2
  with:
    name: worker-configuration
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `name` | `worker-configuration` | Nazwa użyta przez `actions/upload-artifact` w pierwszym zadaniu. |

## Wymagania

- Uprawnienia: `contents: read` (zadanie wypychające wynik potrzebuje `contents: write`). Sekrety: brak.
- Warunki wstępne: `actions-upload-artifact` we wcześniejszym zadaniu.

## Warianty

1 użycie w `gander-workers/surreal-locations/.github/workflows/renovate-types.yml`: pierwsze zadanie (token tylko do odczytu, uruchamia kod zależności z PR) wysyła wygenerowany plik; drugie (token do zapisu, bez kodu projektu) pobiera go i przyjmuje tylko ten jeden plik.

## Pułapki

- Oddziel zadanie uruchamiające niezaufany kod zależności od zadania z tokenem do zapisu.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
