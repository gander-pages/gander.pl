---
title: Cosign installer
description: Instaluje CLI cosign, żeby workflow mógł podpisać obraz kontenera po digeście.
topic: devops
tags: [security, github-action, actions-attest-build-provenance]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v3.1.6 (wydanie cosign; instalator przypięty przez SHA)

## Kiedy używać

- Opublikowany obraz kontenera ma nieść podpis bez kluczy (keyless), który konsumenci mogą zweryfikować.

## Kiedy nie używać

- Artefakt jest już atestowany atestacjami GitHub i nic więcej nie potrzeba.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free. Podpisywanie keyless używa publicznych usług Sigstore i tożsamości workflow (nie sprawdzano u źródła).

## Konfiguracja GitHub

- **Zakres repo**: zadanie potrzebuje `id-token: write` do podpisywania keyless.

## Snippet

`.github/workflows/publish-docker.yml` (kroki workflow):

```yaml
- name: Install Cosign
  uses: sigstore/cosign-installer@115e4ce455e573aa6e9ba51e8d040ddd5c1378af
  with:
    cosign-release: "v3.1.6"

- name: Sign container image with Cosign
  env:
    DIGEST: ${{ steps.digest.outputs.digest }}
  run: |
    cosign sign --yes --recursive "${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}@${DIGEST}"
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `cosign-release` | `"v3.1.6"` | Przypięta wersja cosign; zmiany mogą zmienić format tożsamości podpisu. |
| `--yes --recursive` | przy `cosign sign` | Bez pytań; podpisuje manifesty wszystkich platform. |

## Wymagania

- Uprawnienia: `id-token: write`, `packages: write`. Sekrety: brak.
- Warunki wstępne: obraz został wypchnięty i znany jest jego digest.

## Warianty

1 użycie w `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`, przypięte przez SHA bez komentarza z wersją.

## Pułapki

- Podpisuj po digeście, nie po tagu.
- Zmiana głównej wersji cosign może zepsuć udokumentowane polecenia `cosign verify`.

### Problemy już naprawione (z historii repozytoriów)

- **Zmiana formatu tożsamości.** cosign v2.3.0 zmienił domyślny format tożsamości keyless w GitHub Actions i zepsuł każde udokumentowane polecenie weryfikacji z `--certificate-identity-regexp`, więc wersję przypięto do v2.2.4, dopóki nie zaktualizowano dokumentacji (`gander-mcp/osm-tagging-schema-mcp`, `ce8cafb`); workflow przypina teraz v3.1.6.
