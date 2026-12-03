---
archived: "Tweaks for the old layout of specific websites."
lastUpdated: 2023-04-11T01:21:17+02:00
title: JavaScript fixtures
topic: javascript
tags: [javascript, snippets]
---

The code can be run in [Violentmonkey](https://violentmonkey.github.io/) extension for _Google Chrome_, _Firefox_, _Microsoft Edge_.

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
