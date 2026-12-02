---
lastUpdated: 2026-10-23T08:45:00+02:00
title: "No Man's Sky: kalkulator fregat"
description: "Interaktywny kalkulator opłacalności fregat w No Man's Sky, wygodny także na telefonie."
topic: games
tags: [nms, no mans sky, frigate, calc, calculator, fleet, game, mobile]
---

[No Man's Sky: Frigate Calc][calc]

## Opis

[No Man's Sky](https://www.nomanssky.com/) to gra, w której gracz eksploruje proceduralnie generowany wszechświat.

Aby móc podróżować daleko, potrzebujesz pieniędzy i surowców. Możesz posiadać flotę **fregat**, które wykonują samodzielne 
misje w odległych układach, zdobywając w ten sposób pieniądze i rzadkie surowce. Fregaty spotkane w kosmosie możesz kupić. 
Fregaty mają jednak określone statystyki, które decydują o koszcie wyprawy lub szansie na zdobycie surowców.

Sprytni gracze wymyślili metodę obliczania opłacalności danej jednostki. 
Jest dość prosta i można ją policzyć w pamięci, ale aby zminimalizować ryzyko pomyłki, 
lepiej użyć kalkulatora. Znalazłem arkusze kalkulacyjne przygotowane do tych obliczeń, 
ale ani jednego interaktywnego kalkulatora, który dla wygody dałoby się uruchomić na smartfonie. 
Dlatego stworzyłem ten [kalkulator][calc].

## Jak używać

1. Otwórz [kalkulator][calc] podczas oglądania fregaty w grze.
2. Wpisz statystyki i cechy fregaty. Możesz wpisać kilka wartości oddzielonych spacjami
   albo jedną sumę, jeśli nie chcesz wpisywać każdej wartości.
3. Wynik aktualizuje się w trakcie wpisywania. Pasek pokazuje, jak opłacalna jest fregata:
   zielony oznacza, że warto ją kupić, żółty, że jest przeciętna, a czerwony, że lepiej jej unikać.

Możesz policzyć to w pamięci, ale kalkulator zwalnia Cię z pamiętania wzoru.

## Kod źródłowy

+ [gander-tools/nms-frigate-calc](https://github.com/gander-tools/nms-frigate-calc): aplikacja kalkulatora
+ [gander-tools/nms-lib](https://github.com/gander-tools/nms-lib): biblioteka No Man's Sky do obliczeń dotyczących fregat

## Materiały

+ [A Guide to Evaluating Frigate Stats](https://www.reddit.com/r/NoMansSkyTheGame/comments/knjokc/a_guide_to_evaluating_frigate_stats/)
+ [Frigate – No Man's Sky Wiki](https://nomanssky.fandom.com/wiki/Frigate)

## Co dalej

Nadal gram w No Man's Sky i sam korzystam z kalkulatora. Przenoszę go do [nms-lib](https://github.com/gander-tools/nms-lib)
i testuję w [Gander Labs](https://github.com/gander-labs) kilka pomocników w fazie proof of concept,
które mogą stać się nowymi funkcjami, gdy będą gotowe:

+ planer surowców potrzebnych do rozbudowy osad,
+ dziennik fregat, który pomaga zarządzać flotą.
+ import zrzutów ekranu: zrób zdjęcie ekranu fregaty, a OCR odczyta za Ciebie statystyki.

[calc]: https://nms.gander.tools/
