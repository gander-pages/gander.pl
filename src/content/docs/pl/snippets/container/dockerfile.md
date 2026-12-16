---
title: Hardened Node Dockerfile
description: Wieloetapowy obraz Node z przypiętym digestem, użytkownikiem nie-root i celem release.
topic: devops
tags: [container, config]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** sha · **Wersja:** node:26-alpine

## Kiedy używać

- Usługa Node lub serwer MCP jest dostarczana jako kontener, a obraz ma być mały, powtarzalny i uruchamiany jako nie-root.
- Obraz ma zawierać dokładnie ten kod, który opublikowano w npm (cel release).

## Kiedy nie używać

- Obraz jest środowiskiem deweloperskim z wieloma narzędziami; zobacz warianty PHP.
- Aplikacja nie jest w Node.

## Dostępność i koszt

Dockerfile nie wymaga żadnej funkcji GitHub. Budowanie i publikowanie w GitHub Container Registry działa w repozytoriach publicznych i prywatnych na planie Free (obowiązują limity miejsca w rejestrze; nie sprawdzano ich względem aktualnych warunków).

## Konfiguracja GitHub

Sam Dockerfile nie wymaga ustawień. Publikowanie wymaga `packages: write` w workflow.

## Snippet

`Dockerfile` (skrócony z `gander-mcp/osm-tagging-schema-mcp/Dockerfile`):

```dockerfile
FROM --platform=$BUILDPLATFORM node:26-alpine@sha256:<digest> AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --ignore-scripts
COPY tsconfig.json ./
COPY src/ ./src/
RUN npm run build
RUN test -f dist/index.js || (echo "Build failed" && exit 1)

FROM node:26-alpine@sha256:<digest> AS runtime-base
WORKDIR /app
COPY package*.json ./
RUN npm ci --omit=dev --ignore-scripts && npm cache clean --force
RUN addgroup -g 1001 -S mcp && \
    adduser -S -D -H -u 1001 -h /app -s /sbin/nologin -G mcp -g mcp mcp && \
    chown -R mcp:mcp /app
USER mcp
ENV NODE_ENV=production
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
    CMD node -e "require('http').get('http://localhost:3000/health', r => process.exit(r.statusCode === 200 ? 0 : 1)).on('error', () => process.exit(1))"

FROM runtime-base AS development
COPY --from=builder /app/dist ./dist
ENTRYPOINT ["node", "dist/index.js"]

FROM runtime-base AS release
COPY dist/ ./dist/
RUN test -f dist/index.js || (echo "dist/ not provided" && exit 1)
ENTRYPOINT ["node", "dist/index.js"]
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| Obraz bazowy | `node:26-alpine@sha256:...` | Przypięty digestem, więc przesunięty tag nie zmieni builda. |
| `--ignore-scripts` | przy każdym `npm ci` | Podczas builda nie uruchamiają się skrypty instalacyjne. |
| `--omit=dev` | w etapie uruchomieniowym | Tylko zależności produkcyjne. |
| `USER` | użytkownik nie-root (uid 1001) | Proces nie działa jako root. |
| `--target release` | z gotowym `dist/` | Obraz zawiera ten sam kod co pakiet npm. |

## Wymagania

- Warunki wstępne: `package-lock.json`, `.dockerignore`, a dla `--target release` katalog `dist/` w kontekście builda.
- Workflow publikacji: zobacz [Docker build and push](/pl/snippets/container/docker-build-push-action).

## Warianty

Istnieją 4 pliki Dockerfile, tylko pierwszy jest tym wzorcem:

- **Node wieloetapowy**: `gander-mcp/osm-tagging-schema-mcp/Dockerfile`.
- **Obraz builda OSS-Fuzz**: `gander-mcp/osm-tagging-schema-mcp/.ossfuzz/Dockerfile`, oparty na buildera OSS-Fuzz przypiętym digestem, przygotowany na ewentualne zgłoszenie w przyszłości.
- **Stary devcontainer PHP**: `gander-pages/feng-shui-wlade/.devcontainer/Dockerfile`: etapy PHP 7.4 i Node 12, binarka Composera skopiowana z przypiętego obrazu oraz Symfony CLI pobierane jako przypięte wydanie ze zweryfikowanym SHA-256 zamiast `curl | bash`. Kieruje apt na `archive.debian.org`, bo Debian 11 jest po końcu wsparcia.
- **Obraz deweloperski PHP**: `gander-tools/docker-dev/Dockerfile` z argumentami builda dla wersji PHP i Xdebug oraz użytkownikiem `dev`.

## Pułapki

- Przypięty digest się starzeje; aktualizuj go przez Renovate albo poleceniem `curl ... | jq` z komentarza w Dockerfile.
- Cel release nie zadziała, dopóki `dist/` nie zostanie skopiowany do kontekstu builda.
- `--ignore-scripts` pomija też skrypt `prepare`, np. `lefthook install`, i tu o to chodzi.
- Health check różni się dla transportu stdio (bez HTTP); w źródle jest wtedy zwykła kontrola Node.

### Problemy już naprawione (z historii repozytoriów)

- **Build wieloplatformowy: `npm: not found` (kod 127) na ARM64.** Etap builder musi działać na hoście budującym: `FROM --platform=$BUILDPLATFORM` (`gander-mcp/osm-tagging-schema-mcp`, `7ad619a`).
- **„exec format error” z przypiętego digestu.** Digest skopiowany z jednej architektury wskazywał `linux/arm/v6` i psuł buildy wieloplatformowe, więc przypięcie usunięto (`ff2e465`). Obecny Dockerfile przypina digest listy manifestów, który obejmuje wszystkie platformy; kopiuj digest z listy manifestów, nie z pojedynczego obrazu.
- **Skrypty instalacyjne uruchamiały się w obrazie.** `npm ci` uruchamiało `prepare` (Lefthook) podczas builda; naprawiono przez `--ignore-scripts` (`2cb75ca`, `8b6f603`).
- **Brak `dist/` w obrazie release.** `.dockerignore` wykluczał `dist/`, więc cel release nie miał czego skopiować (`7f3da52`, `f2d4588`). Nie umieszczaj `dist/` na liście ignorowanych, gdy używasz `--target release`.
- **Instalatory w starym obrazie deweloperskim się psuły.** Instalacja Symfony CLI i wyszukiwanie pakietów apt wielokrotnie zawodziły w 2023 (`gander-tools/docker-dev`, `d5a6288`, `359950a`, `2a9207b`); nowszy devcontainer używa przypiętego wydania ze zweryfikowanym SHA-256.
