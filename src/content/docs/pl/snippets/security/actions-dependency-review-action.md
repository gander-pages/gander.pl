---
title: Dependency review
description: Sprawdza zmiany zależności w pull requeście pod kątem znanych podatności i kończy kontrolę błędem powyżej progu ważności.
topic: devops
tags: [security, github-action, dependabot-alerts]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy (publiczne), płatny (prywatne) - Prywatne repozytoria wymagają GitHub Code Security. · **Przypinanie:** sha · **Wersja:** v5.0.1

## Kiedy używać

- Pull requesty zmieniające zależności lub wersje akcji w workflow mają być blokowane, gdy dodają podatny pakiet.

## Kiedy nie używać

- Repozytorium prywatne bez GitHub Code Security (zobacz Dostępność).
- Potrzebujesz tylko alertów na domyślnej gałęzi; to pokrywają Dependabot lub Renovate.

## Dostępność i koszt

Repozytoria publiczne: za darmo. Repozytoria prywatne: graf zależności i dependency review wymagają GitHub Code Security (według dokumentacji GitHub znanej w momencie pisania; nie sprawdzano ponownie).

## Konfiguracja GitHub

- **Zakres repo**: graf zależności musi być włączony (Settings > Advanced Security); dokładnej ścieżki nie zapisano. Zadanie potrzebuje `pull-requests: read`, żeby porównać zmiany.

## Snippet

`.github/workflows/dependency-review.yml` (workflow):

```yaml
on:
  pull_request:

permissions:
  contents: read

jobs:
  dependency-review:
    runs-on: ubuntu-26.04
    permissions:
      contents: read
      pull-requests: read
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - name: Dependency Review
        uses: actions/dependency-review-action@bbc44d14a204704ccc493733616cd1e93a0321ec # v5.0.1
        with:
          fail-on-severity: moderate
          comment-summary-in-pr: always
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `fail-on-severity` | `moderate` | Kończy błędem przy podatnościach umiarkowanych lub poważniejszych. |
| `comment-summary-in-pr` | `always` | Komentarz z podsumowaniem w każdym pull requeście. |
| `warn-on-openssf-scorecard-level` | `3` | Ostrzega, ale nie kończy błędem, przy niskim poziomie Scorecard. |
| `deny-licenses`, `allow-licenses` | zakomentowane | Reguły licencji zostawione jako przykłady. |

## Wymagania

- Uprawnienia: `contents: read`, `pull-requests: read` (oraz `pull-requests: write`, żeby dodać komentarz). Sekrety: brak.

## Warianty

2 użycia w 2 projektach, `v5.0.1`.

- `gander-mcp/osm-tagging-schema-mcp/.github/workflows/dependency-review.yml` (uruchamiane na pull requestach, z filtrem ścieżek).
- `gander-tools/playground-js-lib/.github/workflows/dependency-review.yml`.

## Pułapki

- Wersje akcji w plikach workflow to zależności; filtry ścieżek muszą obejmować `.github/workflows/**`.
- Nazwy gałęzi w workflow muszą pasować do chronionej gałęzi (tu `master`).

### Problemy już naprawione (z historii repozytoriów)

- **Zmiany w workflow nie były sprawdzane.** Filtr ścieżek obserwował tylko `package.json` i `package-lock.json`, więc zmiana przypięcia akcji nie uruchamiała przeglądu (`gander-mcp/osm-tagging-schema-mcp`, `640752f`).
- **Błędne odwołania do gałęzi.** Wyzwalacze wskazywały `main`, a chroniona gałąź to `master`; naprawiono razem z usunięciem wyłączonego workflow CodeQL (`4f4b418`).
