---
title: Trivy
description: Skanuje SBOM albo obraz kontenera pod kątem znanych podatności i kończy zadanie błędem przy poważnych.
topic: devops
tags: [security, github-action, anchore-scan-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy - Wysyłanie SARIF w repozytoriach prywatnych wymaga GitHub Code Security. · **Przypinanie:** sha · **Wersja:** v0.36.0

## Kiedy używać

- Zadanie wydania lub CI ma zawodzić przy podatnościach CRITICAL lub HIGH w zależnościach albo obrazie kontenera.
- Masz już SBOM (`anchore/sbom-action`) i chcesz go przeskanować.

## Kiedy nie używać

- Chcesz skanować środowisko uruchomieniowe lub sekrety; użyj innego skanera.
- Repozytorium jest prywatne i chcesz wyniki w zakładce Security bez Code Security (wysyłanie SARIF jest niedostępne).

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free. Wysyłanie SARIF do zakładki Security w repozytoriach prywatnych wymaga GitHub Code Security.

## Konfiguracja GitHub

Sam skan nie wymaga ustawień.

## Snippet

`.github/workflows/code.yml` (krok workflow):

```yaml
- name: Scan SBOM for vulnerabilities
  uses: aquasecurity/trivy-action@ed142fd0673e97e23eac54620cfb913e5ce36c25 # v0.36.0
  with:
    scan-type: sbom
    scan-ref: sbom.spdx.json
    severity: CRITICAL,HIGH
    exit-code: "1"
    ignore-unfixed: true
    format: sarif
    output: trivy-results.sarif
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `scan-type` | `sbom` (4 użycia) | Skanuje wygenerowany SBOM, a nie drzewo plików. |
| `severity` | `CRITICAL,HIGH` | Tylko poważne znaleziska kończą zadanie błędem. |
| `exit-code` | `"1"` | Niezerowy kod wyjścia psuje CI. |
| `ignore-unfixed` | `true` | Brak błędu dla CVE, na które nie ma jeszcze łatki. |
| `format` / `output` | `sarif` / `trivy-results.sarif` (albo `table`) | SARIF dla code scanning, tabela do logu. |
| `image-ref` | wypchnięty obraz po digeście | Używane w workflow publikacji Dockera. |

## Wymagania

- Uprawnienia: `contents: read`; `security-events: write`, żeby wysłać SARIF.
- Warunki wstępne: plik SBOM (`anchore-sbom-action`) albo wypchnięty obraz.

## Warianty

5 użyć w 5 projektach, wszystkie `v0.36.0`.

- **Skan SBOM**: `gander-workers/github-viewer/.github/workflows/code.yml`.
- **Skan obrazu po wypchnięciu**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml` (obraz po digeście).

## Pułapki

- Wyślij SBOM przed krokiem skanu, żeby był dostępny nawet wtedy, gdy skan zakończy zadanie błędem.
- Komentarze z wersją muszą być obok SHA, inaczej Renovate nie rozwiąże nowych digestów.

### Problemy już naprawione (z historii repozytoriów)

- **Renovate nie znajdował nowych digestów.** Przypięcie nie miało komentarza z wersją; po przejściu projektu na tagi z prefiksem `v` (v0.35.0+) dodano komentarz `# v0.35.0` (`gander-mcp/osm-tagging-schema-mcp`, `120f98f`).
