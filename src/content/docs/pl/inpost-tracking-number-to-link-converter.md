---
archived: "Skrypt zakłada dawny układ obsługiwanych stron."
lastUpdated: 2023-04-11T01:21:17+02:00
title: Zamiana numeru przesyłki InPost na link
topic: javascript
tags: [javascript, inpost, tracking, number, link, parcel, allegro, manager]
---

Kod można uruchomić w rozszerzeniu [Violentmonkey](https://violentmonkey.github.io/) dla przeglądarek _Google Chrome_, _Firefox_, _Microsoft Edge_.

```js
jQuery(function($) {
    // manager.paczkomaty.pl
    // allegro.pl
    $('.number > span, div.jsAddPackage.jsonLabel li').each(function (index, item) {
        item = $(item);
        var value = $.trim(item.text());
        if (/^\d{24}$/.test(value))
        {
            item.html(
                $('<a/>')
                .text(value)
                .attr('href', 'https://twoj.inpost.pl/pl/znajdz-przesylke?parcel=' + value)
                .attr('target', '_blank')
                .get()
            );
        }
    });
});
```
