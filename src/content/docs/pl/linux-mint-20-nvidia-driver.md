---
archived: "Instrukcja dla Linux Mint 20 i sterownika NVIDIA 450."
lastUpdated: 2023-04-11T01:08:30+02:00
title: Sterownik NVIDIA w Linux Mint 20
topic: linux
tags: [linux, mint, nvidia, driver]
---

Konfiguracja:
-------------

*   System:
    *   Jądro: 5.4.0-52-generic x86\_64
    *   Środowisko graficzne: Cinnamon 4.6.7
    *   Dystrybucja: Linux Mint 20 Ulyana
    *   Baza: Ubuntu 20.04 focal
*   Grafika:
    *   Urządzenie: NVIDIA GM204 \[GeForce GTX 970\]
    *   Sterownik: nvidia v: 450.80.02

Kroki:
------
```bash
sudo apt-get purge *nvidia*
sudo apt-get autoremove
reboot
```
Pobierz sterownik nvidia
```bash
echo 'blacklist nouveau' | sudo tee /etc/modprobe.d/disable-nouveau.conf
sudo update-initramfs -u
reboot
```
`_CTRL + ALT + F1_`, aby przełączyć się w tryb tekstowy
```bash
sudo service lightdm stop
```
Uruchom instalator nvidia


| pytanie          | odpowiedź |
|------------------|-----------|
| alternate method | continue |
| DKMS             | yes      |
| 32bit            | yes      |
| ?                | yes      |
| nvidia-xconfig   | no       |

```bash
sudo service lightdm start
```

*   Uruchom _NVIDIA X Server Settings_ (`nvidia-settings`)
*   Przejdź do _X Server Display Configuration_
*   Kliknij _Save to X Configuration File_

Źródła:
-------

*   » [Mint 20 Nvidia Driver Installation Update](https://forums.linuxmint.com/viewtopic.php?t=154932&start=39) «
*   [Release Notes for Linux Mint 20 Cinnamon](https://www.linuxmint.com/rel_ulyana_cinnamon.php)
*   [Unix Driver Archive](https://www.nvidia.com/en-us/drivers/unix/)
*   [ACPI errors and graphics card drivers issues](https://forums.linuxmint.com/viewtopic.php?t=328023)
*   [NVIDIA X server settings is displaying empty window](https://superuser.com/questions/1394120/nvidia-x-server-settings-is-displaying-empty-window)
