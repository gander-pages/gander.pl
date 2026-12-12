---
title: Docker metadata
description: Wylicza tagi i etykiety obrazu dla każdego typu builda.
topic: devops
tags: [container, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** c3b064c (bez komentarza z wersją)

## Kiedy używać

- Workflow publikacji potrzebuje kilku tagów zależnie od typu builda: wydanie, edge i build pull requesta.

## Kiedy nie używać

- Wystarcza jeden stały tag; wpisz go bezpośrednio w `build-push-action`.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/publish-docker.yml` (krok workflow):

```yaml
- name: Docker metadata
  id: meta
  uses: docker/metadata-action@c3b064c6d7c32446d6bc214ea075f1caad2de35a
  with:
    images: ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}
    tags: |
      type=raw,value=latest,enable=${{ needs.extract-version.outputs.is-release == 'true' }},priority=1000
      type=raw,value=${{ needs.extract-version.outputs.version-tag }},enable=${{ needs.extract-version.outputs.is-release == 'true' }},priority=900
      type=edge,enable=${{ needs.extract-version.outputs.version-tag == 'edge' }},priority=800
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `images` | `ghcr.io/<owner>/<image>` | Nazwa obrazu. |
| `tags` | reguły `type=raw` i `type=edge` z `enable` i `priority` | `latest` tylko przy wydaniu; `edge` i `pr-N` dla pozostałych buildów. |

## Wymagania

- Uprawnienia: brak. Sekrety: brak.
- Warunek wstępny: krok, który decyduje o typie builda.

## Warianty

1 użycie w `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`, przypięte przez SHA bez komentarza z wersją.

## Pułapki

- Bez komentarza z wersją Renovate nie zaktualizuje przypięcia; dodaj `# vX.Y.Z`.

### Problemy już naprawione (z historii repozytoriów)

- **Poprawki tagów.** Tag `latest` tylko przy GitHub Release, usunięte początkowe `v` z tagów i krótkie hashe commitów zamiast tagów `sha256` (`gander-mcp/osm-tagging-schema-mcp`, `6042d14`, `707ee0b`, `a8aa618`).
