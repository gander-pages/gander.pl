---
lastUpdated: 2023-04-11T01:08:30+02:00
title: Node.js oraz NPM+NPX
topic: javascript
tags: [nodejs, npm, npx, bash, bash_profile]
---

*   [https://nodejs.org/en/](https://nodejs.org/en/)
*   [https://github.com/nodesource/distributions/blob/master/README.md#installation-instructions](https://github.com/nodesource/distributions/blob/master/README.md#installation-instructions)

## Globalne pakiety użytkownika:
```bash
mkdir ~/.npm-global
npm config set prefix '~/.npm-global'
echo 'export PATH=~/.npm-global/bin:$PATH' >> ~/.bash_profile
```
### Instalacja globalna:
```bash
npm install -g npm
npm install -g nodemon now serve local-web-server json-server
npm install -g typescript @vue/cli @vue/cli-service-global
```
### Zestawy startowe
```bash
npx create-<starter-kit-package>
npm init <starter-kit-package>
yarn create <starter-kit-package>
```
*   [https://yarnpkg.com/lang/en/docs/cli/create/](https://yarnpkg.com/lang/en/docs/cli/create/)
*   [https://docs.npmjs.com/cli/init](https://docs.npmjs.com/cli/init)

## NPX cache

```
~/.npm/_npx
```

### Powiązane treści:

*   [.bash\_profile](/bash-profile)
