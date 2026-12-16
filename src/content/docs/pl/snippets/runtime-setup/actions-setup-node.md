---
title: Setup Node.js
description: Instaluje Node na runnerze, z `.nvmrc` albo ze stałej wersji.
topic: devops
tags: [runtime-setup, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v7.2.0

## Kiedy używać

- Zadanie potrzebuje Node i npm: build, testy, lint, publikacja.
- Wersja Node ma pochodzić z jednego pliku (`.nvmrc`) wspólnego dla deweloperów i CI.

## Kiedy nie używać

- Projekt używa Bun albo Deno; użyj `oven-sh/setup-bun` lub `denoland/setup-deno`.
- Zadanie działa w kontenerze, który już ma właściwy Node.

## Dostępność i koszt

Akcja hostowana przez GitHub: repozytoria publiczne i prywatne, plan Free, zwykłe minuty Actions.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/code.yml` (krok workflow, po checkout):

```yaml
- name: Setup Node
  uses: actions/setup-node@8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0
  with:
    node-version-file: .nvmrc
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `node-version-file` | `.nvmrc` (24 użycia) | Jedno źródło prawdy dla wersji Node. |
| `node-version` | `26` albo `"26.x"` (27 użyć) | Stała wersja główna tam, gdzie nie ma `.nvmrc`. |
| `package-manager-cache` | `false` (10 użyć) | Wyłącza automatyczny cache zależności w zadaniach publikacji i wydań. |
| `cache` | `npm` (8 użyć) | Cache pobranych pakietów w zadaniach builda i testów. |
| `registry-url` | `https://registry.npmjs.org` (4 użycia) | Tylko tam, gdzie krok publikacji wymaga skonfigurowanego rejestru. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunki wstępne: najpierw `actions-checkout`, gdy używasz `node-version-file` lub `cache`.

## Warianty

53 użycia w 18 projektach. 52 używają `v7.2.0`, jedno `v7.1.0`.

- **Wersja z pliku**: `gander-workers/github-viewer/.github/workflows/code.yml`.
- **Stała wersja główna**: `node-version: 26`.
- **Macierz**: jedno użycie przekazuje `${{ matrix.node }}`.
- **Wydanie bez cache**: `package-manager-cache: false`, np. `gander-mcp/osm-overpass-mcp/.github/workflows/release.yml`.

## Pułapki

- Cache w zadaniu publikującym artefakty można zatruć; wyłącz tam `cache` i `package-manager-cache`.
- `registry-url` sprawia, że akcja zapisuje `.npmrc`; przy npm Trusted Publishing (OIDC) nie jest potrzebne.

### Problemy już naprawione (z historii repozytoriów)

- **Zły SHA za komentarzem z wersją.** Przypięcie oznaczone `v6.1.0` było w rzeczywistości commitem v4.1.0; taka wersja nie istnieje i Renovate nie mógł sprawdzać nowych digestów (`gander-mcp/osm-tagging-schema-mcp`, `166a17f`). Bierz SHA z prawdziwego tagu wydania.
- **`registry-url` powodowało ostrzeżenie npm.** Dodaje przestarzałe `always-auth=true` do `.npmrc`; przy Trusted Publishers i npm 11.5.1+ usunięto je (`gander-mcp/osm-tagging-schema-mcp`, `09abfd2`).
- **Cache w workflow wydania.** Cache npm usunięto z workflow publikującego artefakty wydania, bo zizmor wskazał zatrucie cache (`gander-pages/feng-shui-wlade`, `04bce5a`).
