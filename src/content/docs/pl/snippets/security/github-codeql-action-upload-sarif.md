---
title: Upload SARIF
description: Wysyła plik wyników SARIF (Scorecard, Trivy) do code scanning GitHub, żeby znaleziska pokazywały się w zakładce Security.
topic: devops
tags: [security, github-action, actions-upload-artifact]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy (publiczne), płatny (prywatne) - Prywatne repozytoria wymagają GitHub Code Security dla code scanning. · **Przypinanie:** sha · **Wersja:** v4.39.6

## Kiedy używać

- Skaner zapisuje SARIF (OpenSSF Scorecard, Trivy), a znaleziska mają się pojawić w zakładce Security.
- Chcesz zachować wyniki w code scanning, który nie jest ograniczony miejscem na artefakty.

## Kiedy nie używać

- Repozytorium jest prywatne i nie ma GitHub Code Security: code scanning jest tam niedostępny (zobacz Dostępność).
- Wynik skanera jest potrzebny tylko jako plik; użyj `actions/upload-artifact`.

## Dostępność i koszt

Repozytoria publiczne: za darmo. Repozytoria prywatne: code scanning wymaga GitHub Code Security (płatny dodatek). `github-viewer` ma krok wysyłania Trivy zakomentowany z notatką „Disabled while the repo is private: code scanning needs GitHub Code Security there. Re-enable when the repo goes public.”

## Konfiguracja GitHub

- **Zakres repo**: code scanning musi być dostępny dla repozytorium (publiczne albo prywatne z GitHub Code Security); bez tego krok wysyłania się nie powiedzie. Dokładnej ścieżki ustawień nie sprawdzano.
- Zadanie potrzebuje `security-events: write`.

## Snippet

`.github/workflows/scorecard.yml` (krok workflow):

```yaml
permissions:
  security-events: write

steps:
  - name: Upload SARIF results
    if: always()
    uses: github/codeql-action/upload-sarif@819595899d1cfe1cc8699600736abce75d59edb3 # v4.39.6
    with:
      sarif_file: results.sarif
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `sarif_file` | `results.sarif`, `trivy-results.sarif`, `scorecard-results.sarif` | Plik zapisany przez poprzedni krok skanera. |
| `if` | `always()` | Wysyła znaleziska nawet wtedy, gdy krok skanu zakończył zadanie błędem. |

## Wymagania

- Uprawnienia: `security-events: write` (i `contents: read`). Sekrety: brak.
- Warunek wstępny: krok, który zapisuje plik SARIF.

## Warianty

9 użyć w 6 projektach: 4 na `v4.39.6`, 3 na `v4.38.1`, 2 przypięte tylko przez SHA.

- **Wyniki Scorecard**: `gander-tools/ck-auto-indexer/.github/workflows/scorecard.yml`, `gander-tools/playground-js-lib/.github/workflows/scorecard.yml`.
- **Skan obrazu Trivy**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml` (`security-events: write`).
- **Wyłączone**: `gander-workers/github-viewer/.github/workflows/code.yml` (zakomentowane, dopóki repozytorium jest prywatne).

## Pułapki

- W repozytoriach prywatnych bez Code Security kończy się błędem uprawnień; zabezpiecz warunkiem albo zakomentuj.
- `security-events: write` to uprawnienie na poziomie zadania; nie dawaj go innym zadaniom.

### Problemy już naprawione (z historii repozytoriów)

- **Limit miejsca na artefakty.** Gdy limit się skończył, krok artefaktu SARIF ze Scorecard padał przy każdym uruchomieniu, ale wyniki SARIF nadal trafiały do code scanning przez tę akcję, bo nie podlega limitowi artefaktów (`gander-tools/ck-auto-indexer`, `c9924c9`).
