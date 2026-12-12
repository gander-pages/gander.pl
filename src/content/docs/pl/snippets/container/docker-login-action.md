---
title: Docker login
description: Logowanie do rejestru ghcr.io albo Docker Hub.
topic: devops
tags: [container, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v4.8.0

## Kiedy używać

- Workflow wypycha obraz do ghcr.io (z `GITHUB_TOKEN`) albo Docker Hub (z sekretem z tokenem).

## Kiedy nie używać

- Workflow tylko buduje; logowanie niepotrzebne.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free. Limitów miejsca w GitHub Container Registry nie sprawdzano.

## Konfiguracja GitHub

- **Zakres repo**: zadanie potrzebuje `packages: write` dla ghcr.io. Dla Docker Hub dodaj `DOCKERHUB_USERNAME` i `DOCKERHUB_TOKEN` jako sekrety repozytorium; bez nich krok logowania się nie powiedzie.

## Snippet

`.github/workflows/publish-docker.yml` (krok workflow):

```yaml
- name: Log in to GitHub Container Registry
  uses: docker/login-action@ba754150c9dbbaa912ae0ac3cfba43f84195cef2
  with:
    registry: ghcr.io
    username: ${{ github.actor }}
    password: ${{ secrets.GITHUB_TOKEN }}
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `registry` | `ghcr.io` albo `${{ env.REGISTRY }}` | Docelowy rejestr. |
| `username` | `${{ github.actor }}` albo `secrets.DOCKERHUB_USERNAME` | Kto wypycha. |
| `password` | `secrets.GITHUB_TOKEN` albo `secrets.DOCKERHUB_TOKEN` | Wbudowany token dla ghcr.io; token dostępu dla Docker Hub. |

## Wymagania

- Uprawnienia: `packages: write`. Sekrety: `DOCKERHUB_USERNAME`, `DOCKERHUB_TOKEN` tylko dla Docker Hub.

## Warianty

3 użycia w 3 projektach: jedno przez SHA, jedno `v2`, jedno `v4.8.0`.

- ghcr.io: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`, `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-image.yml`.
- Docker Hub: `gander-tools/docker-dev/.github/workflows/main.yml`.

## Pułapki

- Dla Docker Hub używaj tokenu dostępu o ograniczonym zakresie, nie hasła do konta.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
