---
lastUpdated: 2026-12-02T13:15:00+01:00
title: Wtyczki LSP do Claude Code, które same się nie instalują
description: Dlaczego wtyczki LSP z oficjalnego marketplace'u Claude Code nie działają po instalacji i jak zainstalować brakujące serwery językowe w Linuksie.
topic: linux
tags: [claude code, lsp, plugins, linux, typescript, php, intelephense, python, pyright, bun]
---

**Wtyczki LSP** w Claude Code dają agentowi to, co edytor daje programiście: przejście do definicji, wyszukiwanie odwołań, podpowiedzi typów i diagnostykę błędów. Zamiast przeszukiwać pliki jak zwykły tekst, Claude pyta serwer językowy (Language Server Protocol) i dostaje odpowiedź opartą na rzeczywistej analizie kodu.

W teorii instalujesz wtyczkę z oficjalnego marketplace'u i wszystko powinno po prostu działać. W praktyce, przynajmniej u mnie, tak nie było. Ten artykuł opisuje instalację w Linuksie.

## Objaw

Wtyczka jest zainstalowana i włączona, a mimo to Claude Code zgłasza:

```text
● Language server "plugin:typescript-lsp:typescript" couldn't start: its program "typescript-language-server" wasn't found. Check that it's installed and on your PATH. If you don't need it, disable the plugin that provides it.
```

Komunikat mówi dokładnie, czego brakuje: programu `typescript-language-server` w `PATH`. Nie mówi natomiast, skąd go wziąć.

W chwili pisania na GitHubie jest otwarte zgłoszenie [anthropics/claude-code#15148](https://github.com/anthropics/claude-code/issues/15148), które opisuje podobny problem: wtyczki `typescript-lsp`, `pyright-lsp` i `gopls-lsp` się instalują, ale pozostają bezużyteczne. Zgłaszający pokazuje w logach, że menedżer LSP startuje z zerową liczbą serwerów, a do katalogu pamięci podręcznej wtyczki trafia tylko plik `README.md`.

## Wtyczka to nie serwer

Kluczowa obserwacja jest prosta: wtyczka LSP w Claude Code **nie zawiera samego serwera językowego**. To tylko konfiguracja, która mówi Claude Code, jakie polecenie uruchomić dla danego rozszerzenia pliku. Polecenia są zdefiniowane w [`marketplace.json`](https://github.com/anthropics/claude-plugins-official/blob/main/.claude-plugin/marketplace.json), a sam serwer trzeba zainstalować osobno i udostępnić w `PATH`.

Zamiast bezradnie rozkładać ręce, zajrzałem do plików README potrzebnych mi wtyczek. Każdy z nich ma sekcję *Installation* z instrukcją instalacji zależności.

## Instalacja zależności

Pliki README instalują zależności przez `npm install -g` lub `yarn global add` (Pyright także przez `pip` i `pipx`). Używam Buna, więc poniższe polecenia są w tej formie. Z npm wystarczy zamienić `bun install -g` na `npm install -g`.

### TypeScript i JavaScript: `typescript-lsp`

Wtyczka uruchamia `typescript-language-server --stdio` dla plików `.ts`, `.tsx`, `.js`, `.jsx`, `.mts`, `.cts`, `.mjs` i `.cjs`. Serwer potrzebuje też samego pakietu `typescript`, i to w wersji 6 lub starszej. Źródło: [README](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/typescript-lsp/README.md).

```bash
bun install -g typescript-language-server typescript@6
```

README instaluje zwykły `typescript`, a to dziś oznacza TypeScript 7. Ta wersja nie działa z `typescript-language-server`. TypeScript 7 to natywny port kompilatora i nie zawiera już `tsserver.js`, czyli komponentu, z którym rozmawia serwer. Jeśli projekt ma TypeScript 7 w `node_modules`, serwer sięga po globalny `typescript`. Gdy ten też jest w wersji 7, poddaje się:

```text
plugin:typescript-lsp:typescript
✘ Request initialize failed with message: The TypeScript of the workspace (TypeScript 7.0.2 at "…/node_modules/typescript/lib") provides no tsserver.js.
  No other valid TypeScript installation was found. Exiting.
```

Wystarczy globalny TypeScript 6, a projekt może dalej używać TypeScriptu 7. Jeśli wersja 7 jest już zainstalowana globalnie, `bun install -g typescript@6` ją zastąpi.

### PHP: `php-lsp`

Wtyczka uruchamia `intelephense --stdio` dla plików `.php`. Źródło: [README](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/php-lsp/README.md).

```bash
bun install -g intelephense
```

:::note[Licencja]
Na co dzień używamy darmowej wersji Intelephense. Jeśli potrzebujesz więcej funkcji lub chcesz używać go komercyjnie, musisz kupić licencję na [intelephense.com](https://intelephense.com/).
:::

### Python: `pyright-lsp`

Wtyczka uruchamia `pyright-langserver --stdio` dla plików `.py` i `.pyi`. Ten plik wykonywalny jest dostarczany z pakietem `pyright`. Źródło: [README](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/pyright-lsp/README.md).

```bash
bun install -g pyright
```

### Wskazanie Claude Code, gdzie są serwery

Pakiety zainstalowane globalnie przez Buna trafiają do `~/.bun/bin`. Jeśli Claude Code nie widzi tego katalogu w swoim `PATH`, zgłasza błąd „wasn't found”, mimo że serwer jest zainstalowany. Ustaw `PATH` w bloku `env` w pliku `~/.claude/settings.json`:

```json
{
  "env": {
    "PATH": "/home/ty/.bun/bin:/usr/local/bin:/usr/bin:/bin"
  }
}
```

Claude Code nie rozwija zmiennych w wartościach `env`, więc `$HOME`, `$PATH` i `~` zostają dosłownym tekstem. Do tego wartość zastępuje `PATH` z powłoki, zamiast go rozszerzać. Użyj ścieżek absolutnych i dopisz katalogi systemowe. Gotową wartość wypisze polecenie:

```bash
echo "$HOME/.bun/bin:$PATH"
```

Po ponownym uruchomieniu Claude Code wtyczki zaczęły u mnie działać.

## Wszystkie wtyczki LSP

W chwili pisania oficjalny marketplace [anthropics/claude-plugins-official](https://github.com/anthropics/claude-plugins-official) ma 13 wtyczek LSP. Żadna z nich nie instaluje swojego serwera sama. Tabela podaje program, którego szuka Claude Code. Sposób jego instalacji opisuje README wtyczki.

| Wtyczka | Język | Program |
| --- | --- | --- |
| [`clangd-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/clangd-lsp/README.md) | C, C++ | `clangd` |
| [`csharp-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/csharp-lsp/README.md) | C# | `csharp-ls` |
| [`gopls-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/gopls-lsp/README.md) | Go | `gopls` |
| [`jdtls-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/jdtls-lsp/README.md) | Java | `jdtls` |
| [`kotlin-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/kotlin-lsp/README.md) | Kotlin | `kotlin-lsp` |
| [`liquid-lsp`](https://github.com/Shopify/liquid-skills/blob/main/plugins/liquid-lsp/README.md) | Liquid (Shopify) | `shopify` |
| [`lua-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/lua-lsp/README.md) | Lua | `lua-language-server` |
| [`php-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/php-lsp/README.md) | PHP | `intelephense` |
| [`pyright-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/pyright-lsp/README.md) | Python | `pyright-langserver` |
| [`ruby-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/ruby-lsp/README.md) | Ruby | `ruby-lsp` |
| [`rust-analyzer-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/rust-analyzer-lsp/README.md) | Rust | `rust-analyzer` |
| [`swift-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/swift-lsp/README.md) | Swift | `sourcekit-lsp` |
| [`typescript-lsp`](https://github.com/anthropics/claude-plugins-official/blob/main/plugins/typescript-lsp/README.md) | TypeScript, JavaScript | `typescript-language-server` |

## Podsumowanie

Jeśli wtyczka LSP „nie działa”, pierwszym krokiem powinno być przeczytanie jej README, a nie ponowna instalacja wtyczki. Zgłoszenie [#15148](https://github.com/anthropics/claude-code/issues/15148) opisuje głębszy problem z wczytywaniem konfiguracji `lspServers`, więc jeśli po zainstalowaniu serwera nadal widzisz `No LSP server available for file type`, warto śledzić ten wątek.
