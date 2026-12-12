---
title: Setup Buildx
description: Buildx z cache Actions.
topic: devops
tags: [container, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v4.4.1

## Kiedy używać

- Workflow buduje obrazy przez `docker/build-push-action` i chce cache warstw (`type=gha`) albo buildów wieloplatformowych.

## Kiedy nie używać

- Wystarczy zwykłe `docker build` na runnerze i cache nie jest potrzebny.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/publish-docker.yml` (krok workflow):

```yaml
- name: Set up Docker Buildx
  uses: docker/setup-buildx-action@21162887f0d6e25b4e8eafb0cf44cf9bf7f6acd3
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `cache-binary` | `false` (1 użycie) | Pomija cache binarki Buildx. |

## Wymagania

- Uprawnienia: brak. Sekrety: brak.

## Warianty

3 użycia w 3 projektach: jedno tylko przez SHA, jedno `v2`, jedno `v4.4.1`.

- `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`, `gander-tools/docker-dev/.github/workflows/main.yml`, `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-image.yml`.

## Pułapki

- Dwa z trzech przypięć nie mają pasującego komentarza z wersją; Renovate ich nie rozwiąże.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
