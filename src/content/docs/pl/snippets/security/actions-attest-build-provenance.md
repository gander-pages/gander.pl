---
title: Attest build provenance
description: Tworzy podpisaną atestację pochodzenia builda SLSA dla zbudowanego pliku, np. tarballa npm.
topic: devops
tags: [security, github-action, sigstore-cosign-installer]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy (publiczne), płatny (prywatne) - Prywatne repozytoria wymagają GitHub Enterprise Cloud. · **Przypinanie:** sha · **Wersja:** v4.2.2

## Kiedy używać

- Zadanie wydania buduje artefakt (npm `.tgz`), który konsumenci powinni móc zweryfikować względem workflow, który go zbudował.

## Kiedy nie używać

- Repozytorium jest prywatne na planie bez obsługi atestacji (zobacz Dostępność).
- Dołączasz też SBOM; użyj do tego `actions/attest` w tym samym zadaniu.

## Dostępność i koszt

Repozytoria publiczne: za darmo. Repozytoria prywatne: atestacje artefaktów są ograniczone do GitHub Enterprise Cloud (według dokumentacji GitHub znanej w momencie pisania; nie sprawdzano ponownie).

## Konfiguracja GitHub

- **Zakres repo**: zadanie potrzebuje `id-token: write` i `attestations: write`.

## Snippet

`.github/workflows/publish.yml` (krok workflow, po zbudowaniu tarballa):

```yaml
permissions:
  id-token: write
  attestations: write
  contents: read

steps:
  - name: Generate SLSA build provenance attestation
    uses: actions/attest-build-provenance@4d101475d8b20a2381f78447822ac1eab6504dd8 # v4.2.2
    with:
      subject-path: "*.tgz"
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `subject-path` | `"*.tgz"` albo `${{ env.TARBALL }}` | Plik pakietu, który jest atestowany. |

## Wymagania

- Uprawnienia: `id-token: write`, `attestations: write`, `contents: read`.
- Warunki wstępne: zbudowany plik; działa przed publikacją w npm.

## Warianty

2 użycia w 2 projektach, oba `v4.2.2`: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-npm.yml` i `gander-mcp/osm-overpass-mcp/.github/workflows/publish.yml`. Oba używają go razem z `actions/attest` dla SBOM.

## Pułapki

- Atestuj ten sam plik, który jest publikowany; ponownie zbudowany tarball ma inny digest.

### Problemy już naprawione (z historii repozytoriów)

- **Zaostrzone uprawnienia.** Uprawnienia na najwyższym poziomie ustawiono na `read-all` w workflow publikacji (`gander-mcp/osm-tagging-schema-mcp`, `8f7f212`).
- **Usunięto token npm.** `NODE_AUTH_TOKEN` zastąpiono Trusted Publishers (OIDC) w tym samym procesie publikacji (`c80fb57`).
