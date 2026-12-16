---
title: Biome
description: Formatuje i lintuje JavaScript, TypeScript i JSON oraz sprawdza oba w CI.
topic: devops
tags: [lint, tool]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** brak · **Wersja:** 2.6.10

## Kiedy używać

- Projekt JavaScript lub TypeScript potrzebuje formatowania i lintowania w jednym szybkim narzędziu zamiast Prettiera plus ESLint.
- CI ma zawieść przy każdej różnicy w formatowaniu lub lincie (`biome ci`), a deweloperzy poprawiają lokalnie przez `biome check --write`.

## Kiedy nie używać

- Projekt potrzebuje wtyczek ESLint, których Biome nie ma (reguły specyficzne dla frameworków); zostaw ESLint dla nich.
- Pliki nie są JS, TS, JSON ani CSS (np. PHP czy Kotlin); użyj formattera tego języka.

## Dostępność i koszt

Narzędzie open source uruchamiane z npm: bez konta i funkcji GitHub. Działa tak samo w repozytoriach publicznych i prywatnych na planie Free; zużywa tylko zwykłe minuty Actions.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`biome.json` (konfiguracja):

```json
{
    "$schema": "./node_modules/@biomejs/biome/configuration_schema.json",
    "vcs": { "enabled": true, "clientKind": "git", "useIgnoreFile": true },
    "formatter": { "indentStyle": "space", "indentWidth": 4 },
    "linter": { "enabled": true },
    "files": { "includes": ["**", "!**/*.md"] }
}
```

`package.json` (skrypty):

```json
{
    "scripts": {
        "lint": "biome ci .",
        "check": "biome check .",
        "fix": "biome check --write ."
    },
    "devDependencies": {
        "@biomejs/biome": "2.6.10"
    }
}
```

`.github/workflows/code.yml` (krok workflow, po `npm ci --ignore-scripts`):

```yaml
- name: Quality (Biome)
  run: npx biome ci .
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `vcs.useIgnoreFile` | `true` | Biome pomija wszystko z `.gitignore`. |
| `formatter.indentStyle` / `indentWidth` | `space`/`4` (większość), `space`/`2` albo `tab`/`2` | Wybierane per projekt; zobacz Warianty. |
| `files.includes` | `["**", "!**/*.md", ...]` | Wyklucza pliki generowane i Markdown. |
| wersja `@biomejs/biome` | dokładnie `2.6.10` w 13 z 14 projektów | Dokładne przypięcie, żeby formatowanie nie zmieniało się między uruchomieniami; podbija je Renovate. Jeden projekt używa `~2.6.10`. |
| polecenie w CI | `biome ci .` | Tylko do odczytu, kończy się błędem przy formatowaniu i lincie; `check --write` służy do lokalnych poprawek. |

## Wymagania

- Uprawnienia: `contents: read`.
- Sekrety: brak.
- Runner: dowolny z Node.
- Warunki wstępne: `actions-checkout`, `actions-setup-node`, zainstalowane zależności (`npm ci`).

## Warianty

14 projektów ma `biome.json`. Różnią się formatowaniem i ignorowanymi plikami:

- **4 spacje**: `gander-workers/github-viewer/biome.json`, `gander-tools/flexy-deps/biome.json`, `nms-lib`, `playground-js-lib`.
- **2 spacje**: `gander-workers/surreal-locations/biome.json`, `gander-pages/posazki-demimoza/biome.json`.
- **Tabulatory**: `gander-mcp/osm-tagging-schema-mcp/biome.json` (szerokość tabulatora 2, szerokość linii 100, zalecany zestaw reguł, `organizeImports` włączone, `noExplicitAny` jako ostrzeżenie) i `gander-tools/csp-gander-tools/biome.json`.
- **Układy skryptów**: `github-viewer` używa `lint`=`biome ci .`, `check`, `fix`. `osm-overpass-mcp` używa `lint`=`biome check .`, `fix`. `flexy-deps` rozdziela `format`, `lint` i `check`, każde z wariantem `:fix`.
- **Krok w CI**: `npx biome ci .` w `gander-workers/github-viewer/.github/workflows/code.yml` i `gander-mcp/osm-overpass-mcp/.github/workflows/code.yml`.

## Pułapki

- W CI używaj `biome ci`, nie `biome check`: `ci` to tryb tylko do odczytu przeznaczony dla CI. 2 z 14 projektów uruchamiają `biome check` jako skrypt `lint`, co lokalnie jest w porządku.
- Ścieżka `$schema` w `node_modules` nie rozwiąże się, dopóki zależności nie są zainstalowane; wersja z adresem URL (`https://biomejs.dev/schemas/<version>/schema.json`) działa bez instalacji, ale się starzeje: `osm-tagging-schema-mcp` wskazuje 2.6.2, a zainstalowane jest 2.6.10.
- Trzymaj wersję Biome dokładną: podbicie wersji minor może przeformatować repozytorium i zepsuć CI.

### Problemy już naprawione (z historii repozytoriów)

- **Niesformatowany kod zablokował wydanie.** `biome ci .` kończyło się błędem w workflow Release, bo wcześniejsze commity pomijały `biome check --write` (`gander-tools/ck-auto-indexer`, `93a2f88`). Źle sformatowany `jsr.json` zrobił to samo z publikacją po scaleniu Release Please (`gander-tools/playground-js-lib`, `50c778e`). Uruchamiaj poprawianie przed commitem; hook Lefthook to robi.
- **`npm ci` przepisywało lockfile.** npm 11.6.4 w CI gubił pola `libc` opcjonalnych pakietów platformowych Biome, więc `package-lock.json` przestawał pasować i CI padało. Lockfile wygenerowano ponownie bez wpisów `libc` (`gander-mcp/osm-tagging-schema-mcp`, `4aef4f0`, ponownie w `86ee970`).
- **Nowe wywołanie `bunx` nie przeszło quality gate w SonarCloud.** Reguła `githubactions:S8543` oznaczyła `bunx biome ci --reporter=github .` jako nieprzypięty pakiet; krok zmieniono na `bun run biome ci ...`, który uruchamia zablokowaną lokalną binarkę (`gander-labs/Claude-Hub`, zmiana OpenSpec `pin-biome-ci-invocation`).
- **Zakresy wersji dryfują.** Zakres z tyldą `~` przy `@biomejs/biome` zastąpiono dokładną wersją (`gander-mcp/osm-tagging-schema-mcp`, `59c03de`); wersje w `$schema` w `biome.json` trzeba podbijać przy każdej aktualizacji Biome (`gander-labs/Claude-Hub`, `5dcd229`).
- **Sprawdzano Markdown i pliki generowane.** Markdown wykluczono w `gander-workers/github-viewer` (`651fd26`); `openspec` i pliki SVG w `gander-pages/posazki-demimoza` (`31851a5`).
