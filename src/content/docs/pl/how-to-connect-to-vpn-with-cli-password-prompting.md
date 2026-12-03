---
archived: "Skrypty przechowują hasło do VPN otwartym tekstem."
lastUpdated: 2023-04-11T01:08:30+02:00
title: Jak połączyć się z VPN, gdy CLI pyta o hasło
topic: linux
tags: [linux, vpn, nmcli, expect, screen]
---

## Wersja 3:

Teraz mogę ustawić to jako skrypt startowy.
```bash
alias vpn='~/vpn/runvpn-start.sh'
```
`runvpn-start.sh`:

```bash
#!/usr/bin/env bash

cd $(dirname "${0}")
nmcli con down id my-vpn
screen -S vpn -X kill
screen -S vpn -d -m ./runvpn-except.sh
nmcli con up id my-vpn
cd -
```

`runvpn-except.sh`:

```bash
#!/usr/bin/env expect

set pass MySecredPassword

spawn ./runvpn

expect Pass:
send "$pass\r"

interact

expect eof
```

## Wersja 2:

```bash
alias vpn='cd ~/vpn && screen -m -d -S vpn ./runvpn-except.sh && nmcli con up id my-vpn'
```

`runvpn-except.sh`:

```bash
#!/usr/bin/env expect

set pass MySecredPassword

spawn ./runvpn

expect Pass:
send "$pass\r"

interact

expect eof
```

## Wersja 1:

Wklej hasło ze schowka, gdy pojawi się pytanie; naciśnij `CTRL+A` i `D`, aby odłączyć sesję i kontynuować

```bash
alias vpn='cd ~/vpn && xclip -selection c ./pass && screen -S vpn ./runvpn && nmcli con up id my-vpn; xclip -selection c /dev/null'
```

#### Dokumentacja:

*   [https://linux.die.net/man/1/expect](https://linux.die.net/man/1/expect)
*   [https://linux.die.net/man/1/nmcli](https://linux.die.net/man/1/nmcli)
*   [https://linux.die.net/man/1/xclip](https://linux.die.net/man/1/xclip)
*   [https://linux.die.net/man/1/screen](https://linux.die.net/man/1/screen)
