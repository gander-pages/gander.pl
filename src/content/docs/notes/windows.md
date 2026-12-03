---
lastUpdated: 2026-12-03T13:45:00+01:00
title: Windows
description: "Notes on Windows: automatic sign-in and switching the display output from the command line."
topic: windows
tags: [windows, login, display]
---

## Automatic sign-in

Anyone with physical access gets an unlocked session, so use it only on a single-user or kiosk machine.

1. Turn off _Only allow Windows Hello sign-in for Microsoft accounts_ in _Settings » Accounts » Sign-in options_; otherwise the checkbox below is missing.
2. Press `Win+R`, type `netplwiz` and confirm.
3. Select the user in the list.
4. Uncheck _Users must enter a user name and password to use this computer_ and click _Apply_.
5. Enter the password twice. For a Microsoft account use the email address and the account password, not the PIN.

To undo, check the box again. [Sysinternals Autologon](https://learn.microsoft.com/en-us/sysinternals/downloads/autologon) is an alternative.

## Switch display output

`Win + P` opens the _Project_ panel. The same choices from the command line:

| Command                      | Panel option     |
|------------------------------|------------------|
| `DisplaySwitch.exe /internal` | PC screen only   |
| `DisplaySwitch.exe /clone`    | Duplicate        |
| `DisplaySwitch.exe /extend`   | Extend           |
| `DisplaySwitch.exe /external` | Second screen only |
