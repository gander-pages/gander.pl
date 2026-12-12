---
title: actionlint
description: Lintuje pliki workflow i kończy zadanie błędem przy problemach.
topic: devops
tags: [lint, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v2.3.0

## Kiedy używać

- Pliki workflow mają być sprawdzane przy każdej zmianie: błędne `needs`, złe wyrażenia `${{ }}`, problemy shellcheck w blokach `run:`.
- Chcesz adnotacji w pull requeście zamiast nieudanego uruchomienia odkrytego później.

## Kiedy nie używać

- Repozytorium nie ma workflow.
- Potrzebujesz reguł bezpieczeństwa (wstrzykiwanie, nieprzypięte akcje); połącz z zizmor, który sprawdza inne rzeczy.

## Dostępność i koszt

Repozytoria publiczne i prywatne, plan Free, zwykłe minuty Actions.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/workflow-lint.yml` (workflow):

```yaml
jobs:
  actionlint:
    runs-on: ubuntu-26.04
    timeout-minutes: 5
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - uses: raven-actions/actionlint@b2c081142d48083ced1b35912160cab58b91b816 # v2.3.0
        with:
          fail-on-error: true
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `fail-on-error` | `true` (4 użycia) | Zadanie kończy się błędem, gdy workflow ma błąd. |
| `matcher` | `true` (2) | Adnotacje w linii. |
| `cache` | `true` (2) | Używa ponownie pobranej binarki actionlint. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: `actions-checkout`.

## Warianty

10 użyć w 10 projektach, wszystkie `v2.3.0`.

- **Obok zizmor** w jednym workflow: `gander-tools/csp-gander-tools/.github/workflows/workflow-lint.yml`.
- **Własny workflow z utwardzeniem**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/actionlint.yml`.

## Pułapki

- Istniejące uwagi shellcheck w starych workflow mogą za pierwszym razem zablokować CI; napraw je albo tymczasowo zrób zadanie nieblokującym.

### Problemy już naprawione (z historii repozytoriów)

- **Błędy shellcheck.** SC2242 i inne uwagi shellcheck w workflow kończyły zadanie lint błędem (`gander-mcp/osm-tagging-schema-mcp`, `f83fad0`, `076fce6`).
- **Blokujące czy nieblokujące.** Jeden projekt zrobił zadanie nieblokującym z powodu starych uwag shellcheck, a potem znów je zablokował (`gander-tools/playground-js-lib`, `a94bf86`, `96f4562`).
