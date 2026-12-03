---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Code snippets
description: "Changing letter case in regex replacements, loading a script without jQuery and parsing CLI arguments with yargs."
topic: javascript
tags: [regex, javascript, nodejs, yargs]
---

## Change letter case with regex

Tokens for the _replacement_ field of find and replace.

| Token | Effect |
|---|---|
| `\U` | uppercase until `\E` |
| `\L` | lowercase until `\E` |
| `\u` | uppercase the next character |
| `\l` | lowercase the next character |

They work in JetBrains IDEs, VS Code, Notepad++, GNU sed and Perl. JavaScript `String.replace` has none; use a callback. Example: find `(\w+)`, replace `\u\L$1` (`\1` in sed), `hELLO` becomes `Hello`.

Source: [Replacement Text Case Conversion](https://www.regular-expressions.info/replacecase.html).

## Load a script without jQuery

A replacement for `$.getScript`. In ES modules prefer `import()`.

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

## CLI arguments with yargs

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

For simple cases Node.js has the built-in `util.parseArgs`. [yargs docs](https://github.com/yargs/yargs/tree/main/docs).

## Libraries

| Name                           | Description         | Code                                                | Language |
|--------------------------------|---------------------|-----------------------------------------------------|----------|
| [Knex.js](https://knexjs.org/) | SQL query builder   | [knex/knex](https://github.com/knex/knex)           | Node.js  |
| [Faker](https://fakerjs.dev/)  | Fake data generator | [faker-js/faker](https://github.com/faker-js/faker) | Node.js  |
