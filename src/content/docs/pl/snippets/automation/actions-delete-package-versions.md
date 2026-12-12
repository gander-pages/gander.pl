---
title: Delete package versions
description: Usuwa stare wersje pakietu kontenera, żeby zostawała tylko bieżąca.
topic: devops
tags: [automation, github-action, ghcr-cleanup-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v5.0.0

## Kiedy używać

- Obraz w rejestrze pakietów jest często budowany od nowa i ma zostać tylko najnowsza wersja (jeden tag `latest`).

## Kiedy nie używać

- Starsze wersje muszą zostać do wycofania zmian albo do audytów łańcucha dostaw.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free. Usuwanie zmniejsza zajęte miejsce pakietów.

## Konfiguracja GitHub

- **Zakres repo**: zadanie potrzebuje `packages: write`. Pakiet musi być powiązany z repozytorium.

## Snippet

`.github/workflows/devcontainer-image.yml` (krok workflow, po wypchnięciu):

```yaml
- name: Prune old versions
  uses: actions/delete-package-versions@e5bc658cc4c965c472efe991f8beea3981499c55 # v5.0.0
  with:
    package-name: ${{ env.PACKAGE }}
    package-type: container
    delete-only-untagged-versions: "true"
    min-versions-to-keep: 0
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `package-type` | `container` | Pakiety rejestru kontenerów. |
| `delete-only-untagged-versions` | `"true"` | Nowy obraz ma tag `latest`, więc stary traci tag i jest usuwany. |
| `min-versions-to-keep` | `0` | Żadne dodatkowe wersje nie zostają. |

## Wymagania

- Uprawnienia: `packages: write`, `contents: read`. Sekrety: brak.
- Warunek wstępny: nowy obraz został już wypchnięty.

## Warianty

1 użycie w `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-image.yml`, z `concurrency` i `cancel-in-progress: false`, żeby dwa uruchomienia nie czyściły się nawzajem.

## Pułapki

- Nigdy nie uruchamiaj przed wypchnięciem; przy `min-versions-to-keep: 0` nieudany push zostawia repozytorium bez obrazu.
- Nie łącz z grupą współbieżności, która anuluje uruchomienia.

### Problemy już naprawione (z historii repozytoriów)

- **Akcja czyszcząca przypięta do istniejącego commita.** Inna akcja czyszcząca (`ghcr-cleanup-action`) w innym projekcie wskazywała nieistniejący SHA commita i została poprawiona (`gander-mcp/osm-tagging-schema-mcp`, `91d898b`).
