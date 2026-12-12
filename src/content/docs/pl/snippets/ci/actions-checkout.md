---
title: Checkout
description: Klonuje repozytorium do katalogu roboczego runnera, żeby kolejne kroki mogły czytać, budować i testować jego pliki.
topic: devops
tags: [ci, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v7.0.1

## Kiedy używać

- Zadanie potrzebuje plików repozytorium: build, testy, lint, wydanie albo dowolny krok czytający źródła.
- Zadanie wydania potrzebuje pełnej historii i tagów (generowanie changelogu przez git-cliff).
- Zadanie `pull_request` ma budować commit z końca gałęzi PR, a nie commit scalający.

## Kiedy nie używać

- Zadanie tylko woła API albo używa plików z artefaktu (np. `actions/download-artifact`); pomiń checkout i jego koszt.
- Reużywalny workflow w tym samym repozytorium już pobrał kod we wspólnym zadaniu; przekaż go jako artefakt.

## Dostępność i koszt

Repozytoria publiczne i prywatne, plan GitHub Free: bez ograniczeń. Działa na runnerach hostowanych przez GitHub i liczy się do zwykłych minut Actions (darmowe minuty dla repozytoriów publicznych; wliczony limit dla prywatnych).

## Konfiguracja GitHub

Nic nie trzeba ustawiać. Domyślny `GITHUB_TOKEN` wystarcza dla repozytorium, w którym działa workflow; ustaw `permissions: contents: read` w workflow.

## Snippet

`.github/workflows/ci.yml` (workflow):

```yaml
permissions:
  contents: read

jobs:
  build:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout
        uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `persist-credentials` | `false` | Domyślnie w około 75 ze 124 użyć: token nie zostaje w `.git/config`, więc kolejne kroki i akcje firm trzecich nie mogą go użyć. |
| `fetch-depth` | `0` | Tylko w zadaniach wydania i changelogu: git-cliff potrzebuje pełnej historii i tagów. W pozostałych domyślnie `1`. |
| `ref` | `${{ github.event.pull_request.head.sha }}` | Tylko w zadaniach `pull_request`, które mają budować koniec gałęzi PR, a nie commit scalający. |

## Wymagania

- Uprawnienia: `contents: read` (`contents: write` daj zadaniu tylko wtedy, gdy musi wypychać).
- Sekrety: brak.
- Runner: dowolny runner hostowany przez GitHub lub własny z `git`.
- Warunki wstępne: brak. Zwykle to pierwszy krok po kroku utwardzającym runnera.

## Warianty

Wszystkie 23 projekty przypinają przez SHA z wersją w komentarzu na końcu linii, żeby Renovate mógł podbić oba. Użycia według kształtu:

- **Domyślny**: sam krok albo z `persist-credentials: false`. Przykład: `gander-mcp/osm-overpass-mcp/.github/workflows/code.yml`.
- **Pełna historia**: `fetch-depth: 0` dla zadań wydania i publikacji, z komentarzem w rodzaju „git-cliff needs history and tags”. Przykład: `gander-mcp/osm-overpass-mcp/.github/workflows/release.yml`.
- **Koniec gałęzi PR**: `ref: ${{ github.event.pull_request.head.sha }}`, z `persist-credentials: false` tam, gdzie zadanie uruchamia kod zależności. Przykład: `gander-workers/surreal-locations/.github/workflows/renovate-types.yml`.
- **Koniec gałęzi PR, płytki**: to samo `ref` z `fetch-depth: 1`. Przykład: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/fix-lockfile-libc.yml`.

## Pułapki

- Bez `persist-credentials: false` token zostaje w `.git/config` do końca zadania; kolejny krok uruchamiający kod projektu lub zależności może go odczytać. Ustaw to, chyba że późniejszy krok musi wypychać.
- `fetch-depth: 1` (domyślne) psuje kroki changelogu i `git describe`; kończą się błędem albo dają pusty changelog. W zadaniach wydania użyj `0`.
- Pobranie SHA końca gałęzi PR w workflow `pull_request_target` uruchamia niezaufany kod z tokenem do zapisu. Wariant z `ref` jest tu używany pod `pull_request`, z `persist-credentials: false` tam, gdzie działa kod zależności.
- Przypinaj SHA, nie tag: przesunięty tag zmienia to, co działa z Twoim tokenem.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
