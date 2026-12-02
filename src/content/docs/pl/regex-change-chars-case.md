---
lastUpdated: 2023-04-11T01:08:30+02:00
title: "RegEx: zmiana wielkości liter"
topic: misc
tags: [regex, case, uppercase, lowercase, initial, first, capital]
---

| wzorzec | opis                       | przykład         |
|---------|----------------------------|------------------|
| `\U`    | wielkie litery             | `ABC DEF GHI`    |
| `\L`    | małe litery                | `abc def ghi`    |
| `\I`    | wielkie pierwsze litery    | `Abc Def Ghi`    |
| `\F`    | wielka pierwsza litera     | `Abc def ghi`    |
| `\E`    | koniec zmiany wielkości    |                  |
| `\Xn`   | zastosuj do odwołania      | `\U1` = `\U\1\E` |

Źródło: [Replacement Text Case Conversion](https://www.regular-expressions.info/replacecase.html)
