---
archived: "create-nuxt-app nie jest już utrzymywane."
lastUpdated: 2023-04-11T01:08:30+02:00
title: Jak rozwiązać SAOError podczas używania create-nuxt-app
topic: javascript
tags: [nuxt, create-nuxt-app, sao, saoerror]
---

Gdy:

```js
throw new SAOError(`Failed to install ${packageName} in ${cwd}`)
```
Wtedy:
```bash
sudo apt-get install g++ build-essential
```
Następnie:

```
create-nuxt-app v3.4.0
✨  Generating Nuxt.js project in ???
? Project name: ???
? Programming language: JavaScript
? Package manager: Yarn
? UI framework: Vuetify.js
? Nuxt.js modules: None
? Linting tools: None
? Testing framework: None
? Rendering mode: Universal (SSR / SSG)
? Deployment target: Server (Node.js hosting)
? Development tools: None
? What is your GitHub username? gander
? Version control system: None

🎉  Successfully created project ???
```
