---
archived: "Skrypt zakłada dawny interfejs LinkedIn."
lastUpdated: 2023-04-11T01:08:30+02:00
title: Usuwanie wielu kontaktów na LinkedIn
topic: javascript
tags: [linkedin, javascript]
---

1.   Użyj przeglądarki Google Chrome
2.   Przejdź na stronę _My network » Connections_
3.   Zaznacz pola wyboru przy osobach do usunięcia
4.   Otwórz _Console_ (lub naciśnij F12)
5.   Uruchom kod:

```js
JSON.stringify($('#list-panel input:checked').parents('li').map(function(){ return this.id; }).toArray());
```

6.   Skopiuj wygenerowany kod _( \["xxxxxxx","yyyyyyyyy","zzzzzzzz"\] )_
7.   Przejdź na stronę _Remove Connections_
8.   Wklej wygenerowany kod w konsoli:

```js
var ids = ["xxxxxxx","yyyyyyyyy","zzzzzzzz"];
```

9.   Uruchom kod:

```js
$('#pickside input').each(function(){ ($.inArray(this.value, ids) !== -1) && $(this).trigger('click'); });
```

10.   Kliknij przycisk _Remove connections_
