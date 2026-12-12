---
title: Docker build and push
description: Buduje i wypycha obraz z użyciem Buildx i cache.
topic: devops
tags: [container, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** v7.4.0

## Kiedy używać

- Workflow publikuje obraz kontenera w GitHub Container Registry przy wydaniu albo na gałęzi.
- Dockerfile ma kilka celów (development i release).

## Kiedy nie używać

- Obraz jest budowany tylko po to, żeby przetestować Dockerfile; buduj bez `push`.

## Dostępność i koszt

Akcja open source: repozytoria publiczne i prywatne, plan Free. Wypychanie do GitHub Container Registry zużywa miejsce na pakiety; nie sprawdzano go względem aktualnych limitów.

## Konfiguracja GitHub

Sama akcja nie wymaga ustawień. Zadanie potrzebuje `packages: write`; do atestacji obrazu także `id-token: write` i `attestations: write`.

## Snippet

`.github/workflows/publish-docker.yml` (krok workflow):

```yaml
- name: Build and push Docker image
  id: build-and-push
  uses: docker/build-push-action@ef1fb9688fc3626d0fd5e462f502cbbdc6456feb
  with:
    context: .
    file: Dockerfile
    target: release
    push: true
    tags: ${{ steps.meta.outputs.tags }}
    labels: ${{ steps.meta.outputs.labels }}
    cache-from: type=gha
    cache-to: type=gha,mode=max
    platforms: linux/amd64
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `target` | `release` albo domyślne `development` | Wybiera etap Dockerfile. |
| `tags` / `labels` | `${{ steps.meta.outputs.* }}` | Tworzy je `docker/metadata-action`. |
| `cache-from` / `cache-to` | `type=gha` / `type=gha,mode=max` | Używa warstw ponownie między uruchomieniami. |
| `platforms` | `linux/amd64` | Tylko publikowana platforma. |
| `push` | `true` | Publikuje obraz. |

## Wymagania

- Uprawnienia: `contents: read`, `packages: write`; do atestacji `id-token: write`, `attestations: write`.
- Warunki wstępne: [Docker login](/pl/snippets/container/docker-login-action), [Setup Buildx](/pl/snippets/container/docker-setup-buildx-action), [Docker metadata](/pl/snippets/container/docker-metadata-action), [Hardened Node Dockerfile](/pl/snippets/container/dockerfile).

## Warianty

4 użycia w 3 projektach: dwa przypięte przez SHA bez komentarza z wersją, jedno `v7.4.0`, jedno `v3`.

- Cele release i development: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/publish-docker.yml`.
- Macierz obrazów PHP: `gander-tools/docker-dev/.github/workflows/main.yml`.
- Obraz devcontainer: `gander-pages/feng-shui-wlade/.github/workflows/devcontainer-image.yml`.

## Pułapki

- Przypięć bez komentarza z wersją Renovate nie potrafi rozwiązać; dodaj `# vX.Y.Z`.
- O tym, co jest budowane, decyduje ref checkout; wybieraj go jawnie dla buildów z tagu, gałęzi i pull requesta.

### Problemy już naprawione (z historii repozytoriów)

- **Budowano złe źródło.** Buildy edge i PR używały gałęzi wybranej w interfejsie `workflow_dispatch`; dodano jawne refy checkout (`refs/tags/<version>`, domyślna gałąź, `refs/pull/<n>/head`) (`gander-mcp/osm-tagging-schema-mcp`, `5b51806`).
- **Format tagu.** Usunięto początkowe `v` z tagów Dockera i przywrócono wyzwalacz `workflow_run` (`707ee0b`).
- **Uprawnienia tokenu.** Po uwagach ze Scorecard dodano w workflow publikacji uprawnienia `read-all` na najwyższym poziomie (`d63b991`).
