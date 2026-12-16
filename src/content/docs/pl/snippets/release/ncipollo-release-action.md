---
title: Release action
description: Tworzy GitHub Release jako wersję roboczą, a potem ją publikuje.
topic: devops
tags: [release, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v1.21.0

## Kiedy używać

- Workflow wydania ma utworzyć GitHub Release z załączonymi plikami i opublikować go dopiero po udanym kroku pakietu.

## Kiedy nie używać

- Repozytorium ma włączone niezmienne wydania i aktualizujesz opublikowane wydanie: po publikacji nie da się dodać zasobów.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

- **Zakres repo**: zadanie potrzebuje `contents: write`. Jeśli organizacja włącza niezmienne wydania, utwórz wersję roboczą, wyślij zasoby, a potem opublikuj.

## Snippet

`.github/workflows/publish-npm.yml` (kroki workflow):

```yaml
- name: Create draft GitHub Release with artifacts
  uses: ncipollo/release-action@339a81892b84b4eeb0f6e744e4574d79d0d9b8dd # v1.21.0
  with:
    tag: ${{ steps.version.outputs.tag }}
    artifacts: dist.tar.gz
    allowUpdates: true
    draft: true
    token: ${{ secrets.GITHUB_TOKEN }}

- name: Publish GitHub Release
  uses: ncipollo/release-action@339a81892b84b4eeb0f6e744e4574d79d0d9b8dd # v1.21.0
  with:
    tag: ${{ steps.version.outputs.tag }}
    allowUpdates: true
    draft: false
    omitBodyDuringUpdate: true
    omitNameDuringUpdate: true
    token: ${{ secrets.GITHUB_TOKEN }}
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `draft` | `true`, potem `false` | Utwórz, a potem opublikuj po udanym staging w npm. |
| `allowUpdates` | `true` | Drugie wywołanie aktualizuje to samo wydanie. |
| `omitBodyDuringUpdate`, `omitNameDuringUpdate` | `true` | Nie nadpisuj już ustawionego tekstu. |
| `artifacts` | `dist.tar.gz` | Zasób wydania. |

## Wymagania

- Uprawnienia: `contents: write`. Sekrety: brak (`GITHUB_TOKEN`).

## Warianty

2 użycia w jednym projekcie, `v1.21.0`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-npm.yml` (wersja robocza, potem publikacja).

## Pułapki

- Aktualizacja opublikowanego wydania kończy się błędem, gdy włączone są niezmienne wydania.

### Problemy już naprawione (z historii repozytoriów)

- **Niezmienne wydania.** `allowUpdates: true` na opublikowanym wydaniu kończyło się błędem „Cannot upload assets to an immutable release”; workflow używa teraz kolejności: wersja robocza, wysłanie, publikacja w npm, publikacja wydania, z opcjami `omit*`, żeby nie ruszać wysłanych zasobów (`gander-mcp/osm-tagging-schema-mcp`, `1b42715`).
- **Tag `latest` w Dockerze tylko przy wydaniu.** Wyzwalacz publikacji przeniesiono na zdarzenie wydania (`6042d14`, `b67c7dd`).
