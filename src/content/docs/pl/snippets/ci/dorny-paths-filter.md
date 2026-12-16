---
title: Paths filter
description: Wykrywa, które grupy plików się zmieniły, żeby pomijać zadania.
topic: devops
tags: [ci, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v4.0.3

## Kiedy używać

- Workflow ma uruchamiać ciężkie zadania (testy, dependency review) tylko wtedy, gdy zmieniły się istotne pliki.
- Potrzebujesz nazwanych grup, takich jak `code`, `docs` i `security`, żeby na ich podstawie rozgałęziać kroki.

## Kiedy nie używać

- Wystarczy zwykły filtr `on.<event>.paths`; nie wymaga dodatkowej akcji, ale pomija cały workflow, a nie pojedyncze kroki.

## Dostępność i koszt

Akcja firmy trzeciej: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/test.yml` (krok workflow):

```yaml
- name: Check for file changes
  uses: dorny/paths-filter@ceb8a2b8f2d89434be7ff52d3de7ec3738c5cc9d # v4.0.3
  id: filter
  with:
    filters: |
      code:
        - 'src/**'
        - 'package.json'
        - 'package-lock.json'
        - '.github/workflows/**'
      docs:
        - '*.md'
```

Kolejne kroki czytają `steps.filter.outputs.code`.

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `filters` | wielowierszowa mapa nazwanych wzorców | Jedna nazwana grupa na rodzaj zmiany; wynik to `true` lub `false` dla każdej grupy. |

## Wymagania

- Uprawnienia: `contents: read` (oraz `pull-requests: read` w pull requestach). Sekrety: brak.
- Warunek wstępny: `actions-checkout` dla zdarzeń push.

## Warianty

5 użyć w jednym projekcie, `v4.0.3`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/test.yml`, z grupami `code`, `docs`, `any`, `dependencies`, `security` i `workflows` w różnych workflow.

## Pułapki

- Lista grup musi obejmować pliki workflow; inaczej zmiana wersji akcji nie uruchomi zadania.

### Problemy już naprawione (z historii repozytoriów)

- **Wersje akcji nie były obserwowane.** Filtr ścieżek dla dependency review sprawdzał tylko `package.json` i `package-lock.json`, więc dependency review nigdy się nie uruchamiało, gdy zmieniały się przypięcia akcji w plikach workflow; pliki workflow dodano do filtra (`gander-mcp/osm-tagging-schema-mcp`, `640752f`).
