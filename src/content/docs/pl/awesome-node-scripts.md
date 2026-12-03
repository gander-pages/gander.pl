---
archived: "Node.js ma już wbudowane setTimeout zwracające Promise."
lastUpdated: 2023-04-11T01:08:30+02:00
title: Przydatne skrypty Node.js
topic: javascript
tags: [nodejs, javascript]
---

##  Promise **sleep**

```js
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

(async () => await sleep(1000))();

sleep(1000).then(() => console.log('Do something after 1s'));
```
