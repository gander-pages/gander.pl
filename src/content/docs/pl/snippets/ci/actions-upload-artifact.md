---
title: Upload artifact
description: Zachowuje SBOM-y, raporty i wyniki builda z zadania.
topic: devops
tags: [ci, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** ograniczony darmowy - Miejsce na artefakty liczy się do limitu; po jego wyczerpaniu krok wysyłania kończy się błędem. · **Przypinanie:** sha · **Wersja:** v7.0.2

## Kiedy używać

- Zadanie tworzy plik potrzebny innemu zadaniu, osobie albo audytowi: SBOM, raport licencji, wynik builda.
- Dowody mają zostać nawet wtedy, gdy późniejszy krok się nie powiedzie (wysyłaj przed krokiem, który może paść).

## Kiedy nie używać

- Wyniki mają trafić do zakładki Security; użyj `github/codeql-action/upload-sarif` (nie jest ograniczone miejscem na artefakty).
- Dane trzeba trzymać długo; artefakty wygasają.

## Dostępność i koszt

Repozytoria publiczne i prywatne, plan Free, z limitem miejsca i okresem przechowywania. Jeden projekt przekroczył limit i każde wysłanie się nie udawało (zobacz naprawione problemy). Dokładnego limitu planu Free nie sprawdzano u źródła.

## Konfiguracja GitHub

Nic nie trzeba ustawiać. Zmienną repozytorium `ARTIFACT_RETENTION_DAYS` dwa workflow czytają jako opcjonalne nadpisanie.

## Snippet

`.github/workflows/code.yml` (krok workflow):

```yaml
- name: Upload SBOM
  uses: actions/upload-artifact@cf430e030ddbb5b0abf93d22962f4752f3646cd9 # v7.0.2
  with:
    name: sbom
    path: sbom.spdx.json
    retention-days: ${{ vars.ARTIFACT_RETENTION_DAYS || '3' }}
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `name` | `sbom`, `sbom-cyclonedx`, `license-report` | Nazwa na raport. |
| `path` | jeden plik albo lista wielowierszowa | Pliki do zachowania. |
| `retention-days` | `90` (6), `1` (2) albo `vars.ARTIFACT_RETENTION_DAYS \|\| '3'` (2) | Krótko dla plików jednorazowych, długo dla dowodów wydania. |
| `if-no-files-found` | `error` (3), `ignore` (2) | `error` tam, gdzie plik musi istnieć. |

## Wymagania

- Uprawnienia: nic ponad `contents: read`. Sekrety: brak.
- Warunek wstępny: plik musi istnieć przed uruchomieniem kroku.

## Warianty

18 użyć w 9 projektach: 15 na `v7.0.2`, 3 na `v7.0.1`.

- **SBOM-y i raporty licencji** obok `anchore/sbom-action`: `gander-workers/github-viewer/.github/workflows/code.yml`.
- **Wynik builda między zadaniami**: `gander-workers/surreal-locations/.github/workflows/renovate-types.yml` wysyła wygenerowane typy, które drugie zadanie wypycha.

## Pułapki

- Nazwy są unikalne w obrębie uruchomienia; dwa wysłania z tą samą nazwą kończą się błędem od v4.
- Pliki ukryte są pomijane, chyba że ustawisz `include-hidden-files: true`.

### Problemy już naprawione (z historii repozytoriów)

- **Wyczerpany limit miejsca.** Limit się skończył, więc kroki „Upload build artifact” i wysyłania artefaktu SARIF ze Scorecard padały przy każdym uruchomieniu; oba wysyłania usunięto, a SARIF nadal trafiał do code scanning przez `upload-sarif` (`gander-tools/ck-auto-indexer`, `c9924c9`).
- **Niezmienne wydania.** Wysłanie zasobów do już opublikowanego wydania kończyło się błędem „Cannot upload assets to an immutable release”; workflow tworzy teraz wersję roboczą, wysyła, publikuje w npm, a potem publikuje wersję roboczą (`gander-mcp/osm-tagging-schema-mcp`, `1b42715`). Dotyczy to wysyłania zasobów wydania, nie tej akcji.
