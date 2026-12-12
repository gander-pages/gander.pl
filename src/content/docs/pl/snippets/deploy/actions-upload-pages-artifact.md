---
title: Upload Pages artifact
description: Pakuje zbudowaną stronę do wdrożenia.
topic: devops
tags: [deploy, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy (publiczne), płatny (prywatne) - Prywatne repozytoria wymagają płatnego planu dla Pages. · **Przypinanie:** sha · **Wersja:** v5

## Kiedy używać

- Zbudowana strona ma trafić do GitHub Pages przez `actions/deploy-pages`.

## Kiedy nie używać

- Wdrażasz na inny hosting.

## Dostępność i koszt

Repozytoria publiczne: za darmo. Repozytoria prywatne: Pages wymagają płatnego planu (nie sprawdzano ponownie). Artefakt liczy się do miejsca na artefakty.

## Konfiguracja GitHub

- **Zakres repo**: Settings > Pages > Source musi być ustawione na GitHub Actions.

## Snippet

`.github/workflows/pages.yml` (krok workflow po buildzie):

```yaml
- uses: actions/upload-pages-artifact@fc324d3547104276b827a68afc52ff2a11cc49c9 # v5
```

Domyślnie wysyła `_site`, więc dla wyniku Jekyll nie trzeba podawać żadnych wejść.

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| (brak) | wartości domyślne | Domyślna ścieżka pasuje do katalogu docelowego Jekyll. |

## Wymagania

- Uprawnienia: `contents: read`.
- Warunek wstępny: krok builda, który zapisuje katalog strony.

## Warianty

1 użycie w `gander-labs/composer-audit-ignore/.github/workflows/pages.yml`, po którym następuje zadanie wdrożenia.

## Pułapki

- Zadanie wdrożenia potrzebuje `pages: write` i `id-token: write`; nie dawaj ich zadaniu builda.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
