---
archived: "Poprawki pod dawny układ konkretnych stron."
lastUpdated: 2023-04-11T01:21:17+02:00
title: Poprawki w JavaScript
topic: javascript
tags: [javascript, snippets]
---

Kod można uruchomić w rozszerzeniu [Violentmonkey](https://violentmonkey.github.io/) dla przeglądarek _Google Chrome_, _Firefox_, _Microsoft Edge_.

### m.piekielni.pl

```js
jQuery(function($){
    $('header,footer,iframe,.ads,#footer').remove();
    $('#mobile-content,.picture').css('max-width', 'none');
    $('.pictureWrapper').css('border-bottom', '1px dashed gray');
});
```

### sololearn.com
```js
$(document).keypress(function(e) {
    if(e.which == 13) { // Enter
        $('#textView > button:visible').trigger('click');
    }
});
```
