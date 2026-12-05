---
lastUpdated: 2026-12-04T23:30:00+01:00
title: Organic Maps, mapa, którą możesz poprawić sam
description: Dlaczego używam Organic Maps, co grudniowe wydanie na Androida zmienia dla pieszych i rowerzystów i jak możesz pomóc ulepszać mapę.
topic: osm
tags: [organic maps, openstreetmap, mapy offline, nawigacja, android, ios, prywatność, schody]
---

[Organic Maps](https://organicmaps.app/) to darmowa aplikacja z otwartym kodem do map i nawigacji na Androida i iOS. Działa w pełni offline, nie ma reklam i cię nie śledzi. Mapy pochodzą z [OpenStreetMap](https://www.openstreetmap.org/), mapy świata tworzonej przez wolontariuszy. Drogi, ścieżki i budynki dodają ludzie tacy jak ja, trochę jak w Wikipedii, gdzie każdy może coś dodać od siebie.

Polecam ją każdemu, kto ma dość mapy wymagającej połączenia, konta i stosu uprawnień tylko po to, żeby pokazać drogę do sklepu. Zainstalujesz ją z [Google Play](https://play.google.com/store/apps/details?id=app.organicmaps), [App Store](https://apps.apple.com/app/organic-maps/id1567437057), [F-Droid](https://f-droid.org/en/packages/app.organicmaps/) albo jako APK z [wydań na GitHubie](https://github.com/organicmaps/organicmaps/releases).

## Co nowego

Wydanie na Androida [2026.12.02-5](https://github.com/organicmaps/organicmaps/releases/tag/2026.12.02-5-android) jest najważniejsze dla osób, które chodzą pieszo i jeżdżą na rowerze:

- unikanie schodów w trasach pieszych i rowerowych, a rowerzyści mogą dodatkowo unikać dróg gruntowych,
- trasy piesze oznaczają trudne szlaki, więc możesz je ominąć,
- wybór punktu startu na mapie lub wykresie wysokości i podążanie za zapisanym śladem w dowolnym kierunku,
- lepsze nagrywanie śladów i odzyskiwanie GPS, szybsze wyszukiwanie i lepsze wyszukiwanie adresów w USA i Kanadzie.

Organic Maps nawiguje pieszo, rowerem, autem i komunikacją publiczną. W tym roku doszły też trasy komunikacji miejskiej, trasy alternatywne, optymalizacja trasy zmieniająca kolejność punktów pośrednich, teren 3D i przycisk odwracający trasę. W czerwcu aplikacja zaczęła ostrzegać o schodach na trasach pieszych i rowerowych, a pół roku później potrafi je omijać. Opcje unikania znajdziesz w **Ustawieniach nawigacji**, z osobną zakładką dla samochodu, pieszego i roweru.

![Ustawienia nawigacji w Organic Maps: trzy ekrany dla samochodu (unikaj płatnych dróg, dróg gruntowych, przepraw promowych i autostrad), pieszego (unikaj przepraw promowych, schodów i trudnych szlaków) i roweru (unikaj dróg gruntowych, przepraw promowych i schodów)](../../assets/organic-maps-navigation-settings.png)

## Dlaczego sam poprawiam mapę

Nawigacja Google Maps w mojej okolicy ma poważne błędy. W jednym miejscu prowadziła mnie w stronę przepaści, ścieżką, która nie istnieje. Próbowałem to naprawić i zgłosiłem błąd wraz ze zdjęciami jako dokumentacją, a nawigacja i tak dalej tam prowadzi.

W OpenStreetMap jest inaczej: poprawiłem tam drogi i ścieżki osobiście, a poprawka jest na mapie dla wszystkich. Organic Maps nie prowadzi mnie w przepaść, bo korzysta z tych poprawionych danych. Z mapą, do której można tylko wysyłać zgłoszenia, tak się nie da.

Ta sama trasa w obu aplikacjach. Po lewej Google Maps, po prawej Organic Maps.

![Dwa ekrany nawigacji dla tego samego startu i celu: Google Maps po lewej i Organic Maps po prawej](../../assets/organic-maps-vs-google-maps.png)

## Unikanie schodów

Na tę opcję długo czekano. Korzystam z niej, gdy jadę na wakacje z walizką: chcę skrócić drogę, ale nie chcę ryzykować schodów. Trasa piesza między tymi samymi punktami: po lewej ze schodami (7 min, 490 m), po prawej z włączonym **Unikaj schodów** (10 min, 750 m). Router prowadzi dłuższą drogą dookoła.

![Dwie trasy piesze w Organic Maps między tymi samymi punktami: krótsza po schodach po lewej i dłuższa, omijająca je, po prawej](../../assets/organic-maps-avoid-stairs.png)

## Pomóż ulepszać mapę

Sam jestem wolontariuszem. Jeśli chcesz pomóc, zacznij od [StreetComplete](https://streetcomplete.app/). Pokazuje brakujące dane w okolicy jako zadania, każde to proste pytanie, na które odpowiadasz na miejscu, a odpowiedź trafia do OpenStreetMap na Twoje konto. Praca z edytorami iD lub JOSM wymaga więcej wprawy i zaparcia, ale warto.

Po lewej zadania wokół mnie na mapie. Po prawej jedno z nich.

![StreetComplete: mapa pełna znaczników zadań po lewej i zadanie z pytaniem, w którą stronę wznoszą się schody, po prawej](../../assets/streetcomplete-stairs-quest.png)

Pełniejszy opis jest na mojej stronie o OpenStreetMap: [Organic Maps na openstreetmap.gander.pl](https://openstreetmap.gander.pl/pl/organic-maps).
