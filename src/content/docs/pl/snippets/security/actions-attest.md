---
title: Attest
description: Tworzy podpisaną atestację dowolnego predykatu, tu SBOM, powiązaną ze zbudowanym plikiem.
topic: devops
tags: [security, github-action, sigstore-cosign-installer]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy (publiczne), płatny (prywatne) - Prywatne repozytoria wymagają GitHub Enterprise Cloud. · **Przypinanie:** sha · **Wersja:** v4.2.2

## Kiedy używać

- Wydanie ma nieść atestację SBOM obok pochodzenia builda, żeby konsumenci mogli zweryfikować, co jest w środku.

## Kiedy nie używać

- Potrzebujesz tylko pochodzenia builda; użyj `actions/attest-build-provenance`.

## Dostępność i koszt

Repozytoria publiczne: za darmo. Repozytoria prywatne: atestacje są ograniczone do GitHub Enterprise Cloud (według dokumentacji GitHub znanej w momencie pisania; nie sprawdzano ponownie).

## Konfiguracja GitHub

- **Zakres repo**: zadanie potrzebuje `id-token: write` i `attestations: write`.

## Snippet

`.github/workflows/publish.yml` (krok workflow):

```yaml
- name: Generate SLSA SBOM attestation
  uses: actions/attest@1e69f48acb82d1966a394da916b4c1698aa569d6 # v4.2.2
  with:
    subject-path: "*.tgz"
    sbom-path: sbom.json
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `subject-path` | `"*.tgz"` albo `${{ env.TARBALL }}` | Atestowany plik. |
| `sbom-path` | `sbom.json` | SBOM do powiązania z plikiem. |

## Wymagania

- Uprawnienia: `id-token: write`, `attestations: write`, `contents: read`.
- Warunki wstępne: plik SBOM (`anchore-sbom-action`) i zbudowany plik.

## Warianty

2 użycia w 2 projektach, oba `v4.2.2`, obok `attest-build-provenance`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-npm.yml`, `gander-mcp/osm-overpass-mcp/.github/workflows/publish.yml`.

## Pułapki

- SBOM musi opisywać ten sam pakiet, który jest atestowany.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
