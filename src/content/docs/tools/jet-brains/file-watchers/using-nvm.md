---
lastUpdated: 2023-08-10T15:11:46+02:00
title: "JetBrains: File Watchers"
description: "Making Node.js installed with nvm work in JetBrains File Watchers by using the current version symlink."
topic: jetbrains
subtitle: Using NVM
tags: [ JetBrains, File Watcher, NVM ]
---


## Using NVM

The `nvm` not working in JetBrains IDE. Need a workaround.

### Configuration

Put below variable into your `.bashrc`, `.zshrc`, or other shell profile.

```shell
export NVM_SYMLINK_CURRENT=true
```

Every time when you run `nvm use`, script will create symlink to the current version of node in `$NVM_DIR/current`. 

### File Watcher

#### Program

```shell
/home/user/.nvm/current/bin/npm
```

#### Arguments

```
run my-script $FilePath$
```

### In case of missing `node`

```shell
sudo ln -s /home/user/.nvm/current/bin/node /usr/local/bin/node
```

<br/>

<details>
<summary>Note</summary>

Environment variable `COMPILE_PARTIAL=true` is required to trigger `File Watcher` on SCSS partial files.

</details>

Sources:
+ [NVM README](https://github.com/nvm-sh/nvm/blob/master/README.md)
+ [Using nvm with WebStorm or other IDE](https://medium.com/@danielzen/using-nvm-with-webstorm-or-other-ide-d7d374a84eb1)
+ [node: No such file or directory](https://stackoverflow.com/a/62402757/4559414)

