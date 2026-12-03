---
lastUpdated: 2026-12-03T13:45:00+01:00
title: Windows
description: "Notatki o Windows: automatyczne logowanie i przełączanie wyjścia obrazu z wiersza poleceń."
topic: windows
tags: [windows, login, display]
---

## Automatyczne logowanie

Każdy z fizycznym dostępem dostaje odblokowaną sesję, więc używaj tego tylko na komputerze jednego użytkownika lub w trybie kiosku.

1. Wyłącz _Only allow Windows Hello sign-in for Microsoft accounts_ w _Settings » Accounts » Sign-in options_; inaczej pole z kroku 4 się nie pojawi.
2. Naciśnij `Win+R`, wpisz `netplwiz` i zatwierdź.
3. Zaznacz użytkownika na liście.
4. Odznacz _Users must enter a user name and password to use this computer_ i kliknij _Apply_.
5. Wpisz hasło dwukrotnie. Dla konta Microsoft podaj adres e-mail i hasło do konta, nie PIN.

Aby cofnąć, zaznacz pole ponownie. Alternatywą jest [Sysinternals Autologon](https://learn.microsoft.com/en-us/sysinternals/downloads/autologon).

## Przełączanie wyjścia obrazu

`Win + P` otwiera panel _Project_. Te same opcje z wiersza poleceń:

| Polecenie                    | Opcja w panelu   |
|------------------------------|------------------|
| `DisplaySwitch.exe /internal` | PC screen only   |
| `DisplaySwitch.exe /clone`    | Duplicate        |
| `DisplaySwitch.exe /extend`   | Extend           |
| `DisplaySwitch.exe /external` | Second screen only |
