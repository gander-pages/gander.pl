---
lastUpdated: 2026-12-03T14:00:00+01:00
title: Linux
description: "Notatki o Linuksie: SSH, powłoka, sudo, pakiety i biblioteki, sumy kontrolne, rozruch i pulpit."
topic: linux
tags: [linux, ssh, bash, debian, grub]
---

## Powłoka i SSH

### Konfiguracja klienta SSH

#### Dziedziczenie konfiguracji

**Użyta zostanie pierwsza uzyskana wartość:**

Konfiguracja:

```
Host foo
User foot

Host barry
IdentityFile ~/.ssh/another

Host bar*
User bart

Host barman
User barman
HostName barman.example.com

Host foo bar*
HostName example.com

Host foo
IdentityFile ~/.ssh/foo

Host bar*
IdentityFile ~/.ssh/%h
```

Efekt (OpenSSH 9.x, sprawdzone na 9.6p1):


| polecenie | wynik                                             |
|-----------|---------------------------------------------------|
| `ssh foo` | `ssh foot@example.com -i ~/.ssh/foo` |
| `ssh bar` | `ssh bart@example.com -i ~/.ssh/example.com` |
| `ssh barman` | `ssh bart@barman.example.com -i ~/.ssh/barman.example.com` |
| `ssh barry` | `ssh bart@example.com -i ~/.ssh/another -i ~/.ssh/example.com` |
| `ssh barqa` | `ssh bart@example.com -i ~/.ssh/example.com` |

`IdentityFile` to wyjątek: wszystkie pasujące wartości są dodawane i sprawdzane po kolei. `%h` to nazwa hosta po zastosowaniu `HostName`, a nie alias wpisany w wierszu poleceń (ten to `%n`).

Źródło: [https://man.openbsd.org/ssh_config](https://man.openbsd.org/ssh_config)

#### Zapobieganie błędowi "Too many authentication failures"

Użyj:

```
Host *
IdentitiesOnly yes
```

Źródło: [How to Fix "SSH Too Many Authentication Failures" Error](https://www.tecmint.com/fix-ssh-too-many-authentication-failures-error/)

To, co obowiązuje dla hosta, sprawdzisz przez `ssh -G <host>`. Przy `IdentitiesOnly yes` ustaw `IdentityFile` dla hosta, inaczej oferowane są tylko domyślne klucze.

### Profil Basha

`~/.bash_profile` dla Debiana i Ubuntu, gdzie domyślny `~/.profile` sam wczytuje `~/.bashrc`:

```bash
# PATH first: .profile below sources .bashrc, which may need these tools
if [[ -d "$HOME/.npm-global/bin" ]]; then
    PATH="$HOME/.npm-global/bin:$PATH"
fi
export PATH

# the leading ":" keeps PHP's default scan directory
export PHP_INI_SCAN_DIR=":$HOME/.config/php"

if [[ -f "$HOME/.profile" ]]; then
    source "$HOME/.profile"
fi
```

Zobacz [Bash startup files](https://www.gnu.org/software/bash/manual/html_node/Bash-Startup-Files.html). Efekt dla PHP sprawdzisz przez `php --ini`.

### Globalne pakiety npm bez sudo

```bash
mkdir -p ~/.npm-global
npm config set prefix "$HOME/.npm-global"
```

Dodaj `~/.npm-global/bin` do `PATH` jak w profilu powyżej. Pamięć podręczna `npx` jest w `~/.npm/_npx`.

### sudo bez hasła

To usuwa zabezpieczenie: każdy proces Twojego użytkownika może zostać rootem.

```bash
sudo visudo -f /etc/sudoers.d/90-nopasswd
```

Dodaj jedną linię z nazwą użytkownika:

```text
<username> ALL=(ALL:ALL) NOPASSWD: ALL
```

Pliki w `/etc/sudoers.d` z kropką w nazwie są ignorowane. Sprawdzenie:

```bash
sudo -k && sudo -n true && echo OK
```

Cofnięcie: `sudo rm /etc/sudoers.d/90-nopasswd`.

## System i pakiety

### Szukanie pakietów (Debian i Ubuntu)

```bash
# which installed package owns a file
dpkg -S /usr/bin/ldd

# which package provides a file that is not installed yet
sudo apt install apt-file && sudo apt-file update
apt-file search libfoo.so.1
```

### Brakująca biblioteka współdzielona

Przy błędzie `error while loading shared libraries` wypisz, czego brakuje:

```bash
ldd <executable> | grep 'not found'
```

`ldd` może uruchomić program; dla niezaufanego pliku użyj `readelf -d <plik> | grep NEEDED`. Pakiet znajdziesz przez `apt-file search` (wyżej). Dla programu 32-bitowego (`file <program>` pokazuje `ELF 32-bit`) uruchom `sudo dpkg --add-architecture i386 && sudo apt update`, a potem zainstaluj pakiet `:i386`.

Gdy biblioteka jest zainstalowana w niestandardowym katalogu:

```bash
ldconfig -p | grep libfoo
sudo ldconfig   # after adding the directory to /etc/ld.so.conf.d/
```

### Sumy kontrolne

```bash
sha256sum file1 file2 > sha256sums.txt
sha256sum --ignore-missing --check sha256sums.txt
md5sum --ignore-missing --check md5sums.txt
```

Z `--ignore-missing` polecenie i tak kończy się błędem, gdy żaden z wymienionych plików nie istnieje. MD5 wykrywa tylko przypadkowe uszkodzenia.

## Pulpit i rozruch

### Restart do ustawień firmware

Otwiera ustawienia UEFI. Działa tylko w systemie uruchomionym w trybie UEFI, z firmware, które to obsługuje:

```bash
sudo systemctl reboot --firmware-setup
```

### Pamiętanie ostatniej pozycji GRUB

W `/etc/default/grub`:

```ini
GRUB_DEFAULT=saved
GRUB_SAVEDEFAULT=true
```

Następnie w Debianie, Ubuntu i Mint:

```bash
sudo update-grub
sudo grub-editenv list
```

GRUB nie zapisze wyboru, gdy `/boot` leży na LVM, RAID, ZFS lub LUKS. Zobacz [Environment block](https://www.gnu.org/software/grub/manual/grub/html_node/Environment-block.html).

### Ikona Signal w zasobniku

```bash
signal-desktop --start-in-tray   # start hidden in the tray
signal-desktop --use-tray-icon   # show the window; closing it minimizes to the tray
```

Obie flagi mają pierwszeństwo przed ustawieniem zasobnika zapisanym w aplikacji.

### Opóźniona blokada ekranu

Tylko X11. Blokuje klawiaturę i mysz po 5 minutach, ostrzega 30 sekund wcześniej:

```bash
sudo apt install xtrlock xautolock libnotify-bin

xautolock -notify 30 -notifier "notify-send -t 25000 LOCK" -time 5 -locker xtrlock &
```

`xtrlock` **nie zasłania** ekranu, więc nie chroni prywatności.
