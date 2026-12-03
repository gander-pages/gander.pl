---
lastUpdated: 2026-12-03T13:30:00+01:00
title: JetBrains IDEs
description: "Notes on JetBrains IDEs on Linux: inotify limit, desktop entries, LightEdit, File Watchers, file types and plugins."
topic: jetbrains
tags: [jetbrains, phpstorm, linux, file watchers]
---

## Inotify watches limit

For the IDE warning that the inotify watch limit is too low. Check the current value first, because newer kernels may already default to `1048576`:

```shell
sysctl fs.inotify.max_user_watches
echo 'fs.inotify.max_user_watches = 1048576' | sudo tee /etc/sysctl.d/idea.conf
sudo sysctl --system
```

Restart the IDE. Source: [Inotify Watches Limit (Linux)](https://youtrack.jetbrains.com/articles/SUPPORT-A-1715/Inotify-Watches-Limit-Linux).

## Desktop entries

The Toolbox App and _Tools | Create Desktop Entry_ create them for you. Write one by hand only for a manual tarball install, e.g. `~/.local/share/applications/jetbrains-phpstorm.desktop`, with `/opt/phpstorm` pointing to the extracted directory:

```ini
[Desktop Entry]
Type=Application
Name=PhpStorm
Icon=/opt/phpstorm/bin/phpstorm.svg
Exec=/opt/phpstorm/bin/phpstorm.sh %f
Categories=Development;IDE;
Terminal=false
StartupWMClass=jetbrains-phpstorm
```

## LightEdit

[LightEdit mode](https://www.jetbrains.com/help/phpstorm/lightedit-mode.html) as a separate application for single files, in `~/.local/share/applications/PhpStormLightEdit.desktop`:

```ini
[Desktop Entry]
Type=Application
Name=PhpStorm LightEdit
Comment=Open files in PhpStorm LightEdit mode
Icon=/opt/phpstorm/bin/phpstorm.svg
Exec=/opt/phpstorm/bin/phpstorm.sh -e %F
MimeType=text/plain;
Terminal=false
```

Make it the default application for text files:

```shell
update-desktop-database ~/.local/share/applications
xdg-mime default PhpStormLightEdit.desktop text/plain
```

## File Watchers

Custom watchers live in _Settings | Tools | File Watchers_.

### Macro preview

Prints the values of [path macros](https://www.jetbrains.com/help/idea/built-in-macros.html), so you can check them before using them in a real watcher. Set _Program_ to `printf` and _Arguments_ to (one line):

```text
"%s\n" "FileDir: $FileDir$" "FileName: $FileName$" "FileNameWithoutExtension: $FileNameWithoutExtension$" "FileExt: $FileExt$" "FilePath: $FilePath$" "FileRelativePath: $FileRelativePath$" "ProjectFileDir: $ProjectFileDir$"
```

![File Watcher dialog with the macro preview settings](../assets/img/macro-preview.png)

:::note
A Sass/SCSS watcher skips partial files unless the environment variable `COMPILE_PARTIAL=true` is set and _Track only root files_ is off.
:::

### Node.js from nvm

File Watchers do not load your shell profile, so they don't see Node.js installed by `nvm`. Add to the profile:

```shell
export NVM_SYMLINK_CURRENT=true
```

Open a new shell and run `nvm use` once. This creates `~/.nvm/current`. In the watcher set (the IDE needs absolute paths):

| Field                 | Value                               |
|-----------------------|-------------------------------------|
| Program               | `/home/user/.nvm/current/bin/npm`   |
| Arguments             | `run my-script $FilePath$`          |
| Working directory     | `$ProjectFileDir$`                  |
| Environment variables | `PATH=/home/user/.nvm/current/bin:$PATH` |

The symlink follows the last `nvm use` in any shell, and several shells switching versions at once can race. See the [nvm notes](https://github.com/nvm-sh/nvm#additional-notes).

## File types

Patterns worth adding in _Settings | Editor | File Types_:

| File type  | Patterns                               |
|------------|----------------------------------------|
| Dockerfile | `Dockerfile.*`                         |
| JSON       | `*.json.dist`, `composer.lock`         |
| YAML       | `*.yml.dist`, `*.yaml.dist`            |

## Plugins

- [.env files](https://plugins.jetbrains.com/plugin/9525--env-files)
- [.ignore](https://plugins.jetbrains.com/plugin/7495--ignore)
- [Legacy Icon Pack for 2018.2+](https://plugins.jetbrains.com/plugin/10777-legacy-icon-pack-for-2018-2-)
- [PHP Annotations](https://plugins.jetbrains.com/plugin/7320-php-annotations) (only for legacy Doctrine annotations)
- [PHP Toolbox](https://plugins.jetbrains.com/plugin/8133-php-toolbox)
- [SonarQube for IDE](https://plugins.jetbrains.com/plugin/7973-sonarqube-for-ide)
- [String Manipulation](https://plugins.jetbrains.com/plugin/2162-stringmanipulation)
- [Symfony Plugin](https://plugins.jetbrains.com/plugin/7219-symfony-plugin)
