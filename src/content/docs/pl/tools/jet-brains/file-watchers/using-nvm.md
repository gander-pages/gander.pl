---
lastUpdated: 2023-08-10T15:11:46+02:00
title: "JetBrains: File Watchers"
description: "Jak sprawić, by Node.js zainstalowany przez nvm działał w File Watchers w IDE JetBrains, dzięki dowiązaniu current."
topic: jetbrains
subtitle: Używanie NVM
tags: [ JetBrains, File Watcher, NVM ]
---


## Używanie NVM

`nvm` nie działa w IDE JetBrains. Potrzebne jest obejście.

### Konfiguracja

Umieść poniższą zmienną w pliku `.bashrc`, `.zshrc` lub innym profilu powłoki.

```shell
export NVM_SYMLINK_CURRENT=true
```

Za każdym razem, gdy uruchomisz `nvm use`, skrypt utworzy w `$NVM_DIR/current` dowiązanie symboliczne do bieżącej wersji node. 

### File Watcher

#### Program

```shell
/home/user/.nvm/current/bin/npm
```

#### Argumenty

```
run my-script $FilePath$
```

### W przypadku braku `node`

```shell
sudo ln -s /home/user/.nvm/current/bin/node /usr/local/bin/node
```

<br/>

<details>
<summary>Uwaga</summary>

Zmienna środowiskowa `COMPILE_PARTIAL=true` jest wymagana, aby `File Watcher` uruchamiał się dla częściowych plików SCSS (partials).

</details>

Źródła:
+ [NVM README](https://github.com/nvm-sh/nvm/blob/master/README.md)
+ [Using nvm with WebStorm or other IDE](https://medium.com/@danielzen/using-nvm-with-webstorm-or-other-ide-d7d374a84eb1)
+ [node: No such file or directory](https://stackoverflow.com/a/62402757/4559414)

