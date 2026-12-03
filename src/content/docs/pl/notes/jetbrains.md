---
lastUpdated: 2026-12-03T13:30:00+01:00
title: IDE JetBrains
description: "Notatki o IDE JetBrains w Linuksie: limit inotify, pliki .desktop, LightEdit, File Watchers, typy plików i wtyczki."
topic: jetbrains
tags: [jetbrains, phpstorm, linux, file watchers]
---

## Limit obserwacji inotify

Gdy IDE ostrzega, że limit obserwacji inotify jest za niski. Najpierw sprawdź obecną wartość, bo nowsze jądra mogą już domyślnie mieć `1048576`:

```shell
sysctl fs.inotify.max_user_watches
echo 'fs.inotify.max_user_watches = 1048576' | sudo tee /etc/sysctl.d/idea.conf
sudo sysctl --system
```

Uruchom IDE ponownie. Źródło: [Inotify Watches Limit (Linux)](https://youtrack.jetbrains.com/articles/SUPPORT-A-1715/Inotify-Watches-Limit-Linux).

## Pliki .desktop

Tworzą je za Ciebie Toolbox App oraz _Tools | Create Desktop Entry_. Ręcznie pisz je tylko przy instalacji z archiwum tar, np. `~/.local/share/applications/jetbrains-phpstorm.desktop`, gdzie `/opt/phpstorm` wskazuje rozpakowany katalog:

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

[Tryb LightEdit](https://www.jetbrains.com/help/phpstorm/lightedit-mode.html) jako osobna aplikacja do pojedynczych plików, w `~/.local/share/applications/PhpStormLightEdit.desktop`:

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

Ustawienie jako domyślnej aplikacji dla plików tekstowych:

```shell
update-desktop-database ~/.local/share/applications
xdg-mime default PhpStormLightEdit.desktop text/plain
```

## File Watchers

Własne watchery konfiguruje się w _Settings | Tools | File Watchers_.

### Podgląd makr

Wypisuje wartości [makr ścieżek](https://www.jetbrains.com/help/idea/built-in-macros.html), więc można je sprawdzić przed użyciem w prawdziwym watcherze. W polu _Program_ wpisz `printf`, a w _Arguments_ (w jednej linii):

```text
"%s\n" "FileDir: $FileDir$" "FileName: $FileName$" "FileNameWithoutExtension: $FileNameWithoutExtension$" "FileExt: $FileExt$" "FilePath: $FilePath$" "FileRelativePath: $FileRelativePath$" "ProjectFileDir: $ProjectFileDir$"
```

![Okno File Watcher z ustawieniami podglądu makr](../../assets/img/macro-preview.png)

:::note
Watcher Sass/SCSS pomija pliki częściowe (partials), chyba że ustawiona jest zmienna środowiskowa `COMPILE_PARTIAL=true`, a opcja _Track only root files_ jest wyłączona.
:::

### Node.js z nvm

File Watchers nie wczytują profilu powłoki, więc nie widzą Node.js zainstalowanego przez `nvm`. Dodaj do profilu:

```shell
export NVM_SYMLINK_CURRENT=true
```

Otwórz nową powłokę i raz uruchom `nvm use`. Powstanie `~/.nvm/current`. W watcherze ustaw (IDE wymaga ścieżek bezwzględnych):

| Pole                  | Wartość                             |
|-----------------------|-------------------------------------|
| Program               | `/home/user/.nvm/current/bin/npm`   |
| Arguments             | `run my-script $FilePath$`          |
| Working directory     | `$ProjectFileDir$`                  |
| Environment variables | `PATH=/home/user/.nvm/current/bin:$PATH` |

Dowiązanie wskazuje wersję z ostatniego `nvm use` w dowolnej powłoce, a jednoczesne przełączanie w kilku powłokach grozi wyścigiem. Zobacz [uwagi w nvm](https://github.com/nvm-sh/nvm#additional-notes).

## Typy plików

Wzorce, które warto dodać w _Settings | Editor | File Types_:

| Typ pliku  | Wzorce                                 |
|------------|----------------------------------------|
| Dockerfile | `Dockerfile.*`                         |
| JSON       | `*.json.dist`, `composer.lock`         |
| YAML       | `*.yml.dist`, `*.yaml.dist`            |

## Wtyczki

- [.env files](https://plugins.jetbrains.com/plugin/9525--env-files)
- [.ignore](https://plugins.jetbrains.com/plugin/7495--ignore)
- [Legacy Icon Pack for 2018.2+](https://plugins.jetbrains.com/plugin/10777-legacy-icon-pack-for-2018-2-)
- [PHP Annotations](https://plugins.jetbrains.com/plugin/7320-php-annotations) (tylko dla starych adnotacji Doctrine)
- [PHP Toolbox](https://plugins.jetbrains.com/plugin/8133-php-toolbox)
- [SonarQube for IDE](https://plugins.jetbrains.com/plugin/7973-sonarqube-for-ide)
- [String Manipulation](https://plugins.jetbrains.com/plugin/2162-stringmanipulation)
- [Symfony Plugin](https://plugins.jetbrains.com/plugin/7219-symfony-plugin)
