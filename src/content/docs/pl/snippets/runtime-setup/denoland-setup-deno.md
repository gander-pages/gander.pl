---
title: Setup Deno
description: Instaluje Deno (przypięte tagiem, nie SHA).
topic: devops
tags: [runtime-setup, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** tag · **Wersja:** v2

## Kiedy używać

- Pakiet jest publikowany w JSR przez `deno publish` z CI.

## Kiedy nie używać

- Projekt używa tylko Node albo Bun.

## Dostępność i koszt

Akcja hostowana przez GitHub: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/publish.yml` (krok workflow):

```yaml
- name: Install deno
  uses: denoland/setup-deno@v2
  with:
    deno-version: v2.x
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `deno-version` | `v2.x` | Najnowsze Deno 2. |

## Wymagania

- Uprawnienia: `contents: read` oraz `id-token: write` (ustawione w workflow publikacji `nms-lib`). Sekrety: brak.
- Warunek wstępny: `actions-checkout`.

## Warianty

1 użycie w `gander-tools/nms-lib/.github/workflows/publish.yml`, przypięte ruchomym tagiem `v2`, a nie SHA, w przeciwieństwie do każdej innej akcji w katalogu.

## Pułapki

- Ruchomy tag zmienia to, co działa z Twoim tokenem; przypinaj przez SHA jak pozostałe akcje.

### Problemy już naprawione (z historii repozytoriów)

- **Zły SHA.** Wcześniejsze przypięcie SHA było niepoprawne i zastąpiono je SHA v2.0.3 (`gander-tools/playground-js-lib`, `b1b379f`); `nms-lib` nadal używa tagu.
