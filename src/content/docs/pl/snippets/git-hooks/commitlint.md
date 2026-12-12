---
title: commitlint
description: Odrzuca komunikaty commitów niezgodne z Conventional Commits w hooku commit-msg.
topic: git
tags: [git-hooks, tool]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** brak · **Wersja:** 21.3.0

## Kiedy używać

- Komunikaty commitów muszą być zgodne z Conventional Commits, np. dlatego, że git-cliff buduje z nich changelog.
- Chcesz sprawdzać to na maszynie dewelopera, zanim powstanie commit.

## Kiedy nie używać

- Historia nie jest w formacie Conventional i nie będzie; reguły zablokowałyby każdy commit.
- Potrzebujesz też kontroli w CI dla commitów z interfejsu GitHub albo od botów; ta konfiguracja jest tylko lokalna (nie znaleziono kroku w CI).

## Dostępność i koszt

CLI open source, bez funkcji GitHub i konta. Repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`commitlint.config.js` (konfiguracja):

```js
module.exports = {
    extends: ["@commitlint/config-conventional"],
    rules: {
        "type-enum": [2, "always", ["feat", "fix", "docs", "style", "refactor", "perf", "test", "build", "ci", "chore", "revert"]],
        "subject-empty": [2, "never"],
        "subject-full-stop": [2, "never", "."],
        "subject-case": [1, "always", "lower-case"],
        "body-leading-blank": [2, "always"],
        "footer-leading-blank": [0, "always"],
    },
};
```

`lefthook.yml` (hook):

```yaml
commit-msg:
  commands:
    commitlint:
      run: npx commitlint --edit {1}
```

`package.json` (devDependencies): `"@commitlint/cli": "21.3.0"`, `"@commitlint/config-conventional": "21.3.0"`.

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `extends` | `@commitlint/config-conventional` | Standardowe reguły Conventional Commits. |
| `type-enum` | 11 standardowych typów | Jawna lista, poziom 2 (błąd). |
| `subject-case` | poziom 1 (ostrzeżenie), małe litery | Wskazówka stylu, która nie blokuje. |
| `footer-leading-blank` | poziom 0 | Wyłączone. |
| `{1}` | ścieżka pliku z komunikatem | Lefthook przekazuje plik commit-msg jako pierwszy argument. |

## Wymagania

- Uprawnienia i sekrety: brak.
- Warunki wstępne: `lefthook` zainstalowany jako uruchamiacz hooków i oba pakiety commitlint w `devDependencies`.

## Warianty

Używane tylko w jednym projekcie: `gander-tools/playground-js-lib/commitlint.config.js` z hookiem w `gander-tools/playground-js-lib/lefthook.yml`. Pozostałe projekty używają Conventional Commits (polega na nich git-cliff) bez hooka commitlint.

## Pułapki

- Hook działa tylko na maszynach, na których uruchomiono `lefthook install`; nic nie wymusza go dla commitów z interfejsu ani od botów.
- Reguła poziomu 1 tylko ostrzega; commit z tematem pisanym wielką literą nadal przechodzi.
- Konfiguracja używa `module.exports`; pakiet z `"type": "module"` potrzebuje `.cjs` albo eksportu ESM.

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
