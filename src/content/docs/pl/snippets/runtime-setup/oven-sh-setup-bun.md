---
title: Setup Bun
description: Instaluje przypięty Bun na runnerze.
topic: devops
tags: [runtime-setup, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v2.2.0

## Kiedy używać

- Projekt używa Bun jako menedżera pakietów lub środowiska uruchomieniowego, a CI ma uruchamiać `bun install`, `bun run` albo `bunx`.

## Kiedy nie używać

- Projekt używa tylko npm lub Node; użyj `actions/setup-node`.

## Dostępność i koszt

Akcja hostowana przez GitHub: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/ci.yml` (krok workflow):

```yaml
- name: Setup Bun
  uses: oven-sh/setup-bun@0c5077e51419868618aeaa5fe8019c62421857d6 # v2.2.0
  with:
    bun-version: "1.4.5"
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `bun-version` | `"1.4.5"` (wszystkie 9 użyć) | Dokładna wersja, żeby CI pasowało do formatu lockfile. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: `actions-checkout`.

## Warianty

9 użyć w 4 projektach, wszystkie `v2.2.0` i Bun `1.4.5`.

- `gander-tools/nms-lib/.github/workflows/ci.yml`, `gander-tools/flexy-deps/.github/workflows/publish.yml`, `gander-labs/Claude-Hub/.github/workflows/release.yml`.

## Pułapki

- Bun domyślnie nie uruchamia skryptów instalacyjnych zależności; pakiet taki jak Lefthook potrzebuje `trustedDependencies`, żeby zainstalować swoje hooki.
- Zmieniaj wersję Bun w jednym miejscu na repozytorium i zostaw aktualizację Renovate.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
