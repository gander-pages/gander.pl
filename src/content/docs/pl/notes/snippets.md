---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Fragmenty kodu
description: "Zmiana wielkości liter w zamianie regex, ładowanie skryptu bez jQuery i parsowanie argumentów CLI przez yargs."
topic: javascript
tags: [regex, javascript, nodejs, yargs]
---

## Zmiana wielkości liter w regex

Znaczniki do pola _zamień na_ przy wyszukiwaniu i zamianie.

| Znacznik | Działanie |
|---|---|
| `\U` | wielkie litery aż do `\E` |
| `\L` | małe litery aż do `\E` |
| `\u` | następny znak wielką literą |
| `\l` | następny znak małą literą |

Działają w IDE JetBrains, VS Code, Notepad++, GNU sed i Perlu. `String.replace` w JavaScripcie ich nie ma; użyj funkcji. Przykład: szukaj `(\w+)`, zamień na `\u\L$1` (w sed `\1`), a `hELLO` stanie się `Hello`.

Źródło: [Replacement Text Case Conversion](https://www.regular-expressions.info/replacecase.html).

## Ładowanie skryptu bez jQuery

Zamiennik `$.getScript`. W modułach ES lepiej użyć `import()`.

```js
const getScript = url => new Promise((resolve, reject) => {
    const script = document.createElement('script');
    script.src = url;
    script.onload = () => resolve(script);
    script.onerror = () => reject(new Error(`Failed to load script: ${url}`));
    document.head.appendChild(script);
});

await getScript('https://example.com/library.js');
```

## Argumenty CLI w yargs

```bash
npm install yargs
```

```js
import yargs from 'yargs';
import { hideBin } from 'yargs/helpers';

const argv = yargs(hideBin(process.argv))
    .option('o', { alias: 'option', type: 'boolean', default: false })
    .parse();
```

W prostych przypadkach wystarczy wbudowane w Node.js `util.parseArgs`. [yargs docs](https://github.com/yargs/yargs/tree/main/docs).

## Biblioteki

| Nazwa                          | Opis                | Kod                                                 | Język    |
|--------------------------------|---------------------|-----------------------------------------------------|----------|
| [Knex.js](https://knexjs.org/) | Konstruktor zapytań SQL | [knex/knex](https://github.com/knex/knex)           | Node.js  |
| [Faker](https://fakerjs.dev/)  | Generator fikcyjnych danych | [faker-js/faker](https://github.com/faker-js/faker) | Node.js  |
