---
title: OpenSSF Scorecard
description: Ocenia repozytorium według kontroli łańcucha dostaw OpenSSF i publikuje wynik.
topic: devops
tags: [security, github-action, zizmorcore-zizmor-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy (publiczne), płatny (prywatne) - Prywatne repozytoria wymagają GitHub Code Security, żeby widzieć wyniki w code scanning. · **Przypinanie:** sha · **Wersja:** v2.6.0

## Kiedy używać

- Repozytorium publiczne ma pokazywać ocenę łańcucha dostaw i śledzić znaleziska (ochrona gałęzi, przypięte zależności, uprawnienia tokenu).

## Kiedy nie używać

- Repozytorium prywatne bez GitHub Code Security: wysyłanie SARIF do code scanning jest niedostępne.
- Potrzebujesz kontroli na pull requestach; kontrole na poziomie gałęzi mają sens tylko na domyślnej gałęzi.

## Dostępność i koszt

Repozytoria publiczne: za darmo, a `publish_results` publikuje w API OpenSSF. Repozytoria prywatne: analiza działa, ale wysłanie SARIF do code scanning wymaga GitHub Code Security. Publikowanie wyników jest przeznaczone dla repozytoriów publicznych (nie sprawdzano u źródła).

## Konfiguracja GitHub

- **Zakres repo**: zadanie potrzebuje `security-events: write` i `id-token: write` (do publikowania wyników). Innych ustawień nie zapisano.

## Snippet

`.github/workflows/scorecard.yml` (workflow):

```yaml
on:
  schedule:
    - cron: "0 2 * * *"
  workflow_dispatch:

permissions: read-all

jobs:
  analysis:
    runs-on: ubuntu-26.04
    permissions:
      security-events: write
      id-token: write
      contents: read
      actions: read
    steps:
      - uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
        with:
          persist-credentials: false
      - name: Run analysis
        uses: ossf/scorecard-action@23f22cd43608bae7a1f1fa2603d7314dee9538a5 # v2.6.0
        with:
          results_file: results.sarif
          results_format: sarif
          publish_results: true
```

Po nim następuje `github/codeql-action/upload-sarif` z `sarif_file: results.sarif`.

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `results_format` | `sarif` | Wejście dla code scanning. |
| `results_file` | `results.sarif` | Przekazywane do `upload-sarif`. |
| `publish_results` | `true` | Publikuje ocenę. |

## Wymagania

- Uprawnienia: `security-events: write`, `id-token: write`, `contents: read`, `actions: read`. Sekrety: brak.

## Warianty

4 użycia w 4 projektach, wszystkie `v2.6.0`.

- Według harmonogramu: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/security-main.yml`.
- Wyłączone (tylko `workflow_dispatch`, z notatką, jak je włączyć): `gander-tools/ck-auto-indexer/.github/workflows/scorecard.yml`.
- Zawsze włączone: `gander-tools/playground-js-lib/.github/workflows/scorecard.yml`.

## Pułapki

- Kontrole ochrony gałęzi działają na poziomie repozytorium; uruchamianie na pull requestach daje ostrzeżenia.

### Problemy już naprawione (z historii repozytoriów)

- **Ostrzeżenia na pull requestach.** Code scanning pokazywał „configuration not found” dla kontroli ochrony gałęzi na gałęziach PR; Scorecard działa teraz tylko według harmonogramu i ręcznie (`gander-mcp/osm-tagging-schema-mcp`, `85de3df`).
- **Znaleziska naprawiane z czasem.** Alerty Scorecard doprowadziły do przypięcia poleceń `npm install -g` hashem integralności, zastąpienia `curl | bash` repozytorium APT, przypięcia obrazu bazowego OSS-Fuzz digestem manifestu i dodania uprawnień `read-all` na najwyższym poziomie (`c69ed6f`, `3fba8e4`, `34286a3`, `d63b991`).
- **Limit artefaktów.** Krok artefaktu SARIF usunięto, gdy skończyło się miejsce; wysyłanie do code scanning zostało (`gander-tools/ck-auto-indexer`, `c9924c9`).
