---
title: Lefthook
description: Uruchamia lokalnie przy commicie i pushu te same kontrole co CI, żeby błędy wychodziły przed wypchnięciem.
topic: git
tags: [git-hooks, tool, husky]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** brak · **Wersja:** 2.3.2

## Kiedy używać

- Kontrole CI (lint, typecheck, testy) mają najpierw zawieść na maszynie dewelopera, a nie po pushu.
- Repozytorium ma instalować hooki Git automatycznie przez `npm install` albo `bun install`, bez konfiguracji u każdego dewelopera.

## Kiedy nie używać

- Nikt nie commituje lokalnie, np. repozytorium edytowane tylko przez interfejs GitHub albo boty.
- Hook wymagałby narzędzi, których współautor może nie mieć (PHP, `vendor/`); zrób go wtedy opcjonalnym (zobacz Warianty).

## Dostępność i koszt

Narzędzie open source uruchamiane lokalnie: bez funkcji GitHub i konta. Repozytoria publiczne i prywatne, plan Free. Nie działa w CI.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`lefthook.yml` (konfiguracja, katalog główny repozytorium):

```yaml
pre-commit:
  parallel: true
  commands:
    biome:
      glob: "*.{ts,tsx,js,jsx,json,jsonc}"
      run: npx biome check --write --no-errors-on-unmatched {staged_files}
      stage_fixed: true
    typecheck:
      run: npm run typecheck

pre-push:
  commands:
    test:
      run: npm run test
```

`package.json` (skrypty i zależność):

```json
{
  "scripts": { "prepare": "lefthook install" },
  "devDependencies": { "lefthook": "2.3.2" }
}
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `parallel` | `true` w `pre-commit` | Formatter i typecheck działają jednocześnie. |
| `glob` | `*.{ts,tsx,js,jsx,json,jsonc}` | Uruchamia formatter tylko wtedy, gdy w staging są pasujące pliki. |
| `{staged_files}` | w `run` | Ogranicza kontrolę do plików w staging. |
| `stage_fixed` | `true` | Ponownie dodaje do staging pliki przepisane przez formatter, żeby poprawka trafiła do commita. |
| skrypt `prepare` | `lefthook install` | Instaluje hooki Git przy każdej instalacji zależności. |
| Wersja | dokładnie `2.3.2` | Ta sama wersja u każdego współautora. |

## Wymagania

- Uprawnienia i sekrety: brak.
- Warunki wstępne: krok instalacji menedżera pakietów, który uruchamia `prepare`. W Bun dodaj `lefthook` do `trustedDependencies`, żeby jego skrypt instalacyjny mógł działać (jak w `gander-labs/Claude-Hub/lefthook.yml`).

## Warianty

14 projektów ma `lefthook.yml`; żadne dwa nie są identyczne.

- **Node standardowy**: biome ze `stage_fixed`, `typecheck` i testy w `pre-push`. Przykłady: `gander-tools/ck-auto-indexer/lefthook.yml`, `gander-mcp/osm-overpass-mcp/lefthook.yml`.
- **Bun**: to samo z `bunx biome` i `bun run`. Przykład: `gander-labs/Claude-Hub/lefthook.yml`.
- **Jedna kontrola**: jedno zadanie uruchamiające `npm run check` albo `bun run check`, więc hook robi dokładnie to, co CI. Przykład: `gander-tools/nms-lib/lefthook.yml` (czyta też `rc: ~/.lefthookrc`).
- **Minimalny**: tylko biome w `pre-commit`, bez `stage_fixed`. Przykład: `gander-workers/github-viewer/lefthook.yml`.
- **PHP, opcjonalny**: `composer validate --strict`, `composer audit`, rector i ecs z `fail_text` wskazującym polecenie naprawy; włączany przez `lefthook install`, działa na hoście. Przykład: `gander-pages/feng-shui-wlade/lefthook.yml`.
- **Z commit-msg**: dodaje hook `commit-msg` dla commitlint. Przykład: `gander-tools/playground-js-lib/lefthook.yml` (zobacz [commitlint](/pl/snippets/git-hooks/commitlint)).

## Pułapki

- Hooki są instalowane dopiero po uruchomieniu `prepare`; `npm ci --ignore-scripts` (używane w CI i Dockerfile) celowo je pomija.
- Bun domyślnie nie uruchamia skryptów instalacyjnych zależności; bez `trustedDependencies` hooki nigdy się nie zainstalują.
- Trzymaj listę hooków jako podzbiór kontroli CI i napisz to w komentarzu; inaczej hooki rozjadą się z CI.
- Hooki omija `git commit --no-verify`, więc prawdziwą bramką pozostaje CI.

### Problemy już naprawione (z historii repozytoriów)

- **`postinstall` uruchamiał się w instalacjach konsumentów.** `lefthook install` jako `postinstall` kończył się błędem „fatal: not a git repository” u użytkowników instalujących opublikowany pakiet; zmieniono na `prepare`, które działa tylko w samym repozytorium (`gander-mcp/osm-tagging-schema-mcp`, `573aa23`).
- **Hook używał złego runnera.** Hook pre-commit wołał `bun` w projekcie npm i się psuł; zmieniono na `npm` (`gander-tools/playground-js-lib`, `69a4bf6`).
- **Hook naprawiający lockfile był za ciężki.** Polecenie pre-commit usuwające wpisy `libc` z lockfile dodano, a potem usunięto, żeby pre-commit pozostał prosty (`gander-mcp/osm-tagging-schema-mcp`, `48f1db9`, `4701dc9`). Trzymaj hooki szybkie, a ciężkie kontrole zostaw CI.
