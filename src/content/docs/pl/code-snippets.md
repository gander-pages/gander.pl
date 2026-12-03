---
archived: "Zbiór niepowiązanych fragmentów, nieutrzymywany."
lastUpdated: 2023-04-11T01:08:30+02:00
title: Fragmenty kodu
topic: javascript
tags: [code, snippets]
---

## Szybkie zaznaczanie tabel w Adminerze po prefiksie

```js
$('input[type="checkbox"][name="tables[]"][value^="prefix_"').trigger('click');
$('input[type="checkbox"][name="data[]"][value^="prefix_"').trigger('click');
```

## Domyślne kodowanie utf8 w MySQL w my.cnf

```ini
[mysqld]
collation-server     = utf8mb4_general_ci
character-set-server = utf8mb4
```

## RegEx

| wzorzec | opis                                 |
|:-------:|--------------------------------------|
| `(?: )` | Grupa nieprzechwytująca              |
| `(?! )` | Zapobiega dopasowaniu wzorca         |

[https://www.regular-expressions.info/lookaround.html](https://www.regular-expressions.info/lookaround.html)
