---
title: Grype scan
description: Skanuje zbudowany obraz kontenera pod kątem podatności przez Grype, jako krok raportu i krok bramki.
topic: devops
tags: [security, github-action, aquasecurity-trivy-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v7.4.3

## Kiedy używać

- Obraz kontenera ma zawodzić w CI przy naprawionych podatnościach wysokiej ważności, z raportem JSON zachowanym do przeglądu.

## Kiedy nie używać

- Skanujesz SBOM; do tego w katalogu używany jest `aquasecurity/trivy-action`.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/devcontainer-scan.yml` (dwa kroki, raport, potem bramka):

```yaml
- name: Scan vulnerabilities (report)
  uses: anchore/scan-action@11983a512817154c80a9db660c1a184be7513ed6 # v7.4.3
  with:
    image: fsw-lint-${{ matrix.target }}:ci
    config: .grype.yaml
    only-fixed: true
    severity-cutoff: high
    fail-build: false
    output-format: json
    output-file: reports/grype-${{ matrix.target }}.json

- name: Scan vulnerabilities (gate)
  uses: anchore/scan-action@11983a512817154c80a9db660c1a184be7513ed6 # v7.4.3
  with:
    image: fsw-lint-${{ matrix.target }}:ci
    config: .grype.yaml
    only-fixed: true
    severity-cutoff: high
    fail-build: true
    output-format: table
    cache-db: ${{ matrix.target == 'php' }}
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `only-fixed` | `true` | Ignoruje podatności, na które nie ma jeszcze poprawki. |
| `severity-cutoff` | `high` | Ten sam poziom w raporcie i w bramce. |
| `fail-build` | `false` (raport) / `true` (bramka) | Raport zawsze działa; bramka kończy zadanie błędem. |
| `config` | `.grype.yaml` | Reguły ignorowania z powodem i warunkiem usunięcia. |
| `cache-db` | tylko dla jednego zadania macierzy | Jedno zadanie zapisuje cache bazy Grype. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunek wstępny: lokalnie zbudowany obraz.

## Warianty

2 użycia w jednym projekcie, `v7.4.3`: `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-scan.yml`, z `.grype.yaml` ignorującym środowiska uruchomieniowe po końcu wsparcia i znaleziska Go według miejsca instalacji.

## Pułapki

- Z `only-fixed` obraz na bazie po końcu wsparcia pokazuje „brak podatności”, bo poprawek nie ma; to znaczy „nie da się przeskanować”, a nie „czysty”.

### Problemy już naprawione (z historii repozytoriów)

- **Strojenie skanu.** Próg raportu wyrównano z bramką, cache bazy zapisywano tylko z jednego zadania macierzy, a znaleziska Go w `symfony-cli` dopasowywano według miejsca instalacji zamiast jednego wpisu na poradnik (`gander-pages/feng-shui-wlade`, `b99efa3`).
