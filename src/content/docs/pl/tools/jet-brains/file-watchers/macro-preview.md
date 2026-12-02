---
lastUpdated: 2023-08-05T18:07:56+02:00
title: "JetBrains: File Watchers"
description: "File Watcher, który wypisuje wartości makr ścieżek w IDE JetBrains, wraz z przykładowym wynikiem."
topic: jetbrains
subtitle: Podgląd makr
tags: [ JetBrains, File Watcher, Preview, Argument, Macro ]
---


## Podgląd makr

### Program:

```shell
printf
```

### Argumenty:

```
"\n
FileDir: $FileDir$\n
FileDirName: $FileDirName$\n
FileDirPathFromParent: $FileDirPathFromParent$\n
FileDirRelativeToProjectRoot: $FileDirRelativeToProjectRoot$\n
FileDirRelativeToSourcepath: $FileDirRelativeToSourcepath$\n
FileExt: $FileExt$\n
FileName: $FileName$\n
FileNameWithoutAllExtensions: $FileNameWithoutAllExtensions$\n
FileNameWithoutExtension: $FileNameWithoutExtension$\n
FileParentDir: $FileParentDir$\n
FilePath: $FilePath$\n
FilePathRelativeToProjectRoot: $FilePathRelativeToProjectRoot$\n
FilePathRelativeToSourcepath: $FilePathRelativeToSourcepath$\n
FileRelativeDir: $FileRelativeDir$\n
FileRelativePath: $FileRelativePath$\n
ProjectFileDir: $ProjectFileDir$\n
\n"
```

### Przykładowy wynik

```
FileDir: /home/user/PhpstormProjects/Example/assets/styles/partials
FileDirName: partials
FileDirPathFromParent: 
FileDirRelativeToProjectRoot: assets/styles/partials
FileDirRelativeToSourcepath: 
FileExt: scss
FileName: _vars.scss
FileNameWithoutAllExtensions: _vars
FileNameWithoutExtension: _vars
FileParentDir: /home/user/PhpstormProjects/Example/assets/styles
FilePath: /home/user/PhpstormProjects/Example/assets/styles/partials/_vars.scss
FilePathRelativeToProjectRoot: assets/styles/partials/_vars.scss
FilePathRelativeToSourcepath: 
FileRelativeDir: assets/styles/partials
FileRelativePath: assets/styles/partials/_vars.scss
ProjectFileDir: /home/user/PhpstormProjects/Example
```


### Zrzut ekranu

![Editor](../../../../tools/jet-brains/file-watchers/macro-preview.png)


<br/>

<details>
<summary>Uwaga</summary>

Zmienna środowiskowa `COMPILE_PARTIAL=true` jest wymagana, aby `File Watcher` uruchamiał się dla częściowych plików SCSS (partials).

</details>
