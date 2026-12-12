---
title: Setup uv
description: Instaluje uv, żeby `uvx` mógł uruchamiać CLI napisane w Pythonie.
topic: devops
tags: [runtime-setup, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v10.4.2

## Kiedy używać

- Zadanie ma uruchomić CLI w Pythonie (`uvx zizmor .`) bez ręcznej instalacji pakietów Pythona.

## Kiedy nie używać

- Projekt jest projektem Pythona z własną konfiguracją środowiska; użyj tej, którą już ma.

## Dostępność i koszt

Akcja hostowana przez GitHub: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/workflow.yml` (krok workflow):

```yaml
- name: Install uv
  uses: astral-sh/setup-uv@36300bab3f61b84e19f32b6bd26b7897f3c7e951 # v10.4.2
  with:
    enable-cache: false
- name: Run zizmor
  run: uvx zizmor .
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `enable-cache` | `false` (wszystkie 5 użyć) | Brak przywracania cache w workflow, który lintuje workflow, więc nie ma drogi do zatrucia cache. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: `actions-checkout`.

## Warianty

5 użyć w 5 projektach, `v10.4.2`; wszystkie tylko do uruchamiania zizmor przez `uvx`.

- `gander-mcp/osm-overpass-mcp/.github/workflows/workflow.yml`, `gander-tools/ck-auto-indexer/.github/workflows/workflow.yml`, `gander-workers/claude-ping-pong/.github/workflows/workflow.yml`.

## Pułapki

- Przypnij też wersję narzędzia uruchamianego przez `uvx`; nieprzypięty `uvx zizmor` zmienia zachowanie bez diffu.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
