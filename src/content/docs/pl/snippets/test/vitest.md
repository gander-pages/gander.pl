---
title: Vitest
description: Runner testów skonfigurowany pod typ projektu (zwykły Node, Vue albo Cloudflare Workers).
topic: devops
tags: [test, tool, jest]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** brak · **Wersja:** 5.1.2

## Kiedy używać

- Projekt TypeScript lub JavaScript potrzebuje szybkiego runnera testów z tym samym modelem konfiguracji co Vite.
- Testy muszą działać w środowisku Cloudflare Workers (`@cloudflare/vitest-plugin`) z bindingami z `wrangler.jsonc` projektu.

## Kiedy nie używać

- Projekt nie jest w JavaScript ani TypeScript; użyj runnera tego języka.
- Testy potrzebują prawdziwej przeglądarki; Vitest działa tu w `node` (albo jsdom per plik), nie w przeglądarce.

## Dostępność i koszt

Open source, działa w Node: bez funkcji GitHub i konta. Repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`vitest.config.ts` (konfiguracja, zwykły Node):

```ts
import { defineConfig } from "vitest/config";

export default defineConfig({
  test: { include: ["test/**/*.test.ts"] },
});
```

`package.json` (skrypty i zależność):

```json
{
  "scripts": { "test": "vitest run", "test:watch": "vitest" },
  "devDependencies": { "vitest": "5.1.2" }
}
```

Krok w CI (w `.github/workflows/code.yml`, po `npm ci --ignore-scripts`): `run: npm test`.

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `test.include` | `test/**/*.test.ts` (albo `src/**/*.test.{ts,tsx}`) | Testy są znajdowane tylko tam, gdzie trzeba. |
| `vitest run` | dla `test` | Jednorazowe uruchomienie dla CI i hooków; samo `vitest` to tryb watch. |
| `cloudflareTest({ wrangler: { configPath } })` | `./wrangler.jsonc` | Testy Workera używają prawdziwej konfiguracji bindingów. |
| `miniflare.bindings` | fałszywe wartości sekretów | Testy i CI nie potrzebują pliku `.dev.vars`. |
| Wersja | dokładnie `5.1.2` | Ta sama wersja u każdego współautora; podbija ją Renovate. |

## Wymagania

- Uprawnienia: `contents: read`. Sekrety: brak.
- Warunki wstępne: `actions-checkout`, `actions-setup-node`, zainstalowane zależności.

## Warianty

6 projektów ma `vitest.config.*`:

- **Zwykły Node**: `gander-actions/skel-template-cli/vitest.config.ts` i `gander-labs/desklet-n8n-todoist/vitest.config.js` (konfiguracja w JavaScript, `test/**/*.test.js`).
- **Vue**: `gander-labs/github-dashboard/vitest.config.ts` używa `@vitejs/plugin-vue`, `globals: true`, `passWithNoTests` oraz `environment: "node"` z komentarzem, że testy webowe włączają jsdom per plik.
- **Cloudflare Workers**: `gander-workers/github-viewer/vitest.config.ts`, `gander-workers/claude-ping-pong/vitest.config.mts` i `gander-workers/surreal-locations/vitest.config.ts` (który dodaje fałszywe bindingi dla sekretów).
- **Powiązany skrypt**: `github-viewer` ma też `test:scripts`, który uruchamia testy shellowe obok `vitest run`.

## Pułapki

- `vitest` bez `run` zostaje w trybie watch i wiesza się w CI i hookach.
- Testy Workera potrzebują poprawnego `wrangler.jsonc`; nieaktualny wygenerowany plik typów psuje `cf-typegen:check` w tym samym zadaniu.
- Sekrety czytane w testach Workerów muszą istnieć jako fałszywe bindingi, inaczej testy padają tylko w CI, gdzie nie ma `.dev.vars`.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
