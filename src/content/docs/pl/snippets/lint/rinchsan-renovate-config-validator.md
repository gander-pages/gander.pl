---
title: Renovate config validator
description: Waliduje renovate.json w CI.
topic: devops
tags: [lint, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v0.2.1

## Kiedy używać

- Repozytorium ma konfigurację Renovate edytowaną ręcznie, a literówka ma zepsuć CI.

## Kiedy nie używać

- W repozytorium nie ma konfiguracji Renovate.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/renovate-config-validation.yml` (krok workflow):

```yaml
- name: Validate Renovate configuration
  uses: rinchsan/renovate-config-validator@8cf44ae5646f111f838a03ac7ebd4e1c1f9be983 # v0.2.1
  with:
    pattern: |
      renovate.json
      .github/renovate.json
      .renovaterc.json
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `pattern` | lista nazw plików konfiguracji | Sprawdza ten z plików, który istnieje. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: `actions-checkout`.

## Warianty

1 użycie, `v0.2.1`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/renovate-config-validation.yml`, uruchamiane tylko wtedy, gdy zmienia się plik konfiguracji Renovate.

## Pułapki

- Waliduje składnię i klucze, ale nie wspólne repozytorium z presetem.

### Problemy już naprawione (z historii repozytoriów)

- **Nieprawidłowy klucz blokował aktualizacje.** `matchDeprecated` nie jest selektorem reguły pakietu; konfigurację poprawiono i „validated with renovate-config-validator” (`gander-mcp/osm-tagging-schema-mcp`, `d0706dd`).
