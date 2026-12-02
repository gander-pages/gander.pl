---
lastUpdated: 2024-03-28T21:52:37+01:00
title: "PhpStorm: LightEdit"
description: "A desktop entry file that adds PhpStorm LightEdit mode as a separate application on Linux."
topic: jetbrains
tags: [ JetBrains, PhpStorm, LightEdit ]
---


`PhpStormLightEdit.desktop`
```ini
[Desktop Entry]
Name=PhpStorm LightEdit
Exec="phpstorm.sh" -e %u
Comment=A smart LightEdit for PHP and Web
Terminal=false
PrefersNonDefaultGPU=false
Icon=phpstorm.svg
Type=Application
```

+ [JetBrains PhpStorm LightEdit mode](https://www.jetbrains.com/help/phpstorm/lightedit-mode.html)
+ [Selecting the Default Application for a File Type](https://orinanobworld.blogspot.com/2013/01/selecting-default-application-for-file.html)
+ [Desktop Entry Specification: field codes](https://specifications.freedesktop.org/desktop-entry-spec/desktop-entry-spec-latest.html#exec-variables)
