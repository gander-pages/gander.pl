---
title: SBOM (Syft)
description: Generuje SBOM (zestawienie składników oprogramowania, SPDX JSON) dla repozytorium przez Syft.
topic: devops
tags: [security, github-action, docker-scout]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v0.24.4

## Kiedy używać

- Zadanie CI ma wytworzyć SBOM do przeskanowania Trivy albo do zachowania jako dowód wydania.

## Kiedy nie używać

- Potrzebujesz tylko alertów o zależnościach; Dependabot i Renovate załatwiają to bez SBOM.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free. Wysłanie SBOM jako artefaktu zużywa miejsce na artefakty; jeden prywatny projekt to usunął z powodu limitu na całe konto (zobacz niżej).

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/code.yml` (krok workflow):

```yaml
- name: Generate SBOM (SPDX)
  uses: anchore/sbom-action@dfcb83b97731532d72be422cbc51ee64adb6fd56 # v0.24.4
  with:
    path: .
    format: spdx-json
    output-file: sbom.spdx.json
    syft-version: v1.51.1
    config: .syft.yaml
    upload-artifact: false
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `path` | `.` | Skanuje katalog główny repozytorium. |
| `format` | `spdx-json` | Standardowy format czytany przez Trivy. |
| `output-file` | `sbom.spdx.json` | Stała nazwa dla następnego kroku. |
| `syft-version` | `v1.51.1` | Przypięty Syft; komentarz mówi, że katalogowanie lockfile wymaga syft v1.46.0 lub nowszego. |
| `config` | `.syft.yaml` | Ustawienia Syft projektu. |
| `upload-artifact` | `false` | Workflow wysyła jawnie, z własnym okresem przechowywania. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunki wstępne: `actions-checkout`, zależności w lockfile.

## Warianty

5 użyć w 5 projektach, wszystkie `v0.24.4`.

- Z jawnym wysłaniem: `gander-workers/github-viewer/.github/workflows/code.yml`.
- Własny workflow: `gander-tools/playground-js-lib/.github/workflows/sbom.yml`.
- Repozytorium prywatne bez wysyłania artefaktu: `gander-workers/claude-ping-pong/.github/workflows/code.yml` (komentarz: artefakty Actions dzielą limit 500 MB na całe konto, który się wyczerpuje i wtedy każde uruchomienie pada; przywróć wysyłanie dla repozytorium publicznego).

## Pułapki

- Stary Syft nie potrafi katalogować lockfile; przypnij `syft-version` na v1.46.0 lub nowszej.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
