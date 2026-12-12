---
title: Dockle
description: Audytuje zbudowany obraz kontenera pod kątem kontroli z benchmarku CIS Docker i kończy błędem przy ostrzeżeniach.
topic: devops
tags: [security, github-action, aquasecurity-trivy-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v0.4.15

## Kiedy używać

- Obraz kontenera ma być sprawdzony pod kątem złych praktyk (sekrety w ENV, użytkownik root, pliki setuid) przed publikacją.

## Kiedy nie używać

- Potrzebujesz skanowania pakietów pod kątem podatności; użyj Grype lub Trivy.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/devcontainer-scan.yml` (krok workflow):

```yaml
- name: Audit image
  uses: goodwithtech/dockle-action@e30e6af832aad6ea7dca2a248d31a85eab6dbd68 # v0.4.15
  with:
    image: fsw-lint-${{ matrix.target }}:ci
    ignore: DKL-DI-0004
    sensitive-word: secret
    format: json
    output: reports/dockle-${{ matrix.target }}.json
    exit-code: "1"
    exit-level: warn
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `exit-code` / `exit-level` | `"1"` / `warn` | WARN i FATAL kończą zadanie błędem; znaleziska INFO z bazowych obrazów są akceptowane. |
| `ignore` | `DKL-DI-0004` | Fałszywy alarm na warstwie upstreamowego `python:alpine`. |
| `sensitive-word` | `secret` | Pusta wartość sprawia, że Dockle oznacza każdy klucz ENV (CIS-DI-0010). |
| `format` / `output` | `json` / `reports/dockle-<target>.json` | Raport zachowany do przeglądu. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: lokalnie zbudowany obraz.

## Warianty

1 użycie w `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-scan.yml`, w macierzy po celach obrazu. Komentarz wyjaśnia, że przy ustawionych `output` i `exit-code` Dockle uruchamia się dwa razy: raz dla raportu JSON, raz żeby wypisać listę i zakończyć błędem.

## Pułapki

- Zaakceptowane znaleziska INFO (content trust, HEALTHCHECK, pliki setuid/setgid z Debiana lub Alpine) są opisane przy kroku; trzymaj tę listę krótką i uzasadnioną.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
