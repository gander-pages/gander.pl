---
lastUpdated: 2026-12-05T00:40:00+01:00
title: Polecane oprogramowanie
description: "Programy warte instalacji, z opisem, licencją, platformami i linkami: LocalSend, Buggregator i StreetComplete."
topic: misc
tags: [software, recommended, localsend, buggregator, streetcomplete, openstreetmap, open source]
---

Programy, których używam i które polecam. Każdy wpis mówi, co robi program, na jakiej licencji jest
udostępniany, gdzie działa i gdzie go znaleźć.

## LocalSend

Przesyła pliki i tekst między urządzeniami w pobliżu przez sieć lokalną. Nie ma konta, serwera ani chmury
pośrodku, a internet nie jest potrzebny. Transfery idą przez HTTPS, a opcjonalny PIN może je dodatkowo
zabezpieczyć. To otwarty odpowiednik AirDropa, który działa też między telefonem a komputerem różnych producentów.

- **Licencja:** Apache-2.0, darmowy, bez reklam i śledzenia.
- **Platformy:** Windows, macOS, Linux, Android i iOS oraz [wersja webowa](https://web.localsend.org/).
- **Do czego:** przenoszenie zdjęć, dokumentów i tekstu między telefonem a komputerem bez kabli i komunikatorów.
- **Ograniczenie:** oba urządzenia muszą być w tej samej sieci. Wi-Fi z izolacją klientów ukrywa urządzenia przed sobą.
- **Linki:** [localsend.org](https://localsend.org/), [kod źródłowy](https://github.com/localsend/localsend).

## Buggregator

Serwer do debugowania na czas developmentu. To jeden proces, pojedynczy plik binarny o rozmiarze około 40 MB
albo obraz Dockera, który zbiera to, co aplikacja wysyła w trakcie pracy: błędy i ślady Sentry, wyniki `dump()`
z Symfony VarDumper i Ray, maile wysyłane przez SMTP, logi Monologa, profile XHProf oraz zwykłe żądania HTTP.
Wszystko pojawia się na żywo w jednym oknie przeglądarki. Aplikacja potrzebuje tylko zmienionych adresów,
a nie dodatkowego pakietu.

- **Licencja:** MIT, darmowy, bez konta.
- **Platformy:** Linux, macOS i Windows na Intel/AMD oraz ARM, albo Docker.
- **Do czego:** zastąpienie osobnego łapacza maili, podglądu webhooków i przeglądarki zrzutów na maszynie deweloperskiej.
- **Uwaga:** zdarzenia są trzymane w pamięci i giną po restarcie, chyba że skonfigurujesz plik bazy.
- **Linki:** [buggregator.dev](https://buggregator.dev/), [kod źródłowy](https://github.com/buggregator/server),
  [dokumentacja](https://docs.buggregator.dev/), [moje notatki o konfiguracji](/pl/notes/buggregator).

## StreetComplete

Aplikacja do poprawiania OpenStreetMap w trakcie spaceru. Znajduje w pobliżu brakujące dane na mapie i pokazuje je
jako zadania. Każde zadanie to jedno proste pytanie, na przykład o nazwę ulicy albo nawierzchnię ścieżki,
na które odpowiadasz na miejscu. Odpowiedź trafia do OpenStreetMap z Twojego konta, więc nie trzeba znać tagów OSM
ani używać osobnego edytora. Działa offline i oszczędnie korzysta z transferu danych.

- **Licencja:** GPL-3.0-only, darmowa.
- **Platformy:** Android i iOS.
- **Do czego:** zaczęcie współtworzenia OpenStreetMap z telefonu, bez wcześniejszej nauki schematu tagowania.
- **Uwaga:** zadania ograniczają się do pytań z prostą odpowiedzią; bardziej złożone zmiany wymagają pełnego edytora.
- **Linki:** [streetcomplete.app](https://streetcomplete.app/), [kod źródłowy](https://github.com/streetcomplete/StreetComplete),
  [lista zadań](https://wiki.openstreetmap.org/wiki/StreetComplete/Quests).
