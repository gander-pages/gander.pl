---
lastUpdated: 2026-12-04T23:30:00+01:00
title: Organic Maps, mapa, którą możesz poprawić sam
description: Dlaczego używam Organic Maps, co grudniowe wydanie na Androida zmienia dla pieszych i rowerzystów i dlaczego warto mapować schody w OpenStreetMap.
topic: osm
tags: [organic maps, openstreetmap, mapy offline, nawigacja, android, ios, prywatność, schody, mapowanie]
---

[Organic Maps](https://organicmaps.app/) to darmowa aplikacja z otwartym kodem do map i nawigacji na Androida i iOS. Działa w pełni offline, nie ma reklam i cię nie śledzi. Mapy pochodzą z [OpenStreetMap](https://www.openstreetmap.org/), mapy świata tworzonej przez wolontariuszy, więc każda droga, ścieżka i klatka schodów w aplikacji została narysowana przez kogoś, kto tam był albo odrysował ją ze zdjęcia lotniczego.

Polecam ją każdemu, kto ma dość mapy wymagającej połączenia, konta i stosu uprawnień tylko po to, żeby pokazać drogę do sklepu. Zainstalujesz ją z [Google Play](https://play.google.com/store/apps/details?id=app.organicmaps), [App Store](https://apps.apple.com/app/organic-maps/id1567437057), [F-Droid](https://f-droid.org/en/packages/app.organicmaps/) albo jako APK z [wydań na GitHubie](https://github.com/organicmaps/organicmaps/releases).

## Co nowego

Wydanie na Androida [2026.12.02-5](https://github.com/organicmaps/organicmaps/releases/tag/2026.12.02-5-android) jest najważniejsze dla osób, które chodzą pieszo i jeżdżą na rowerze:

- unikanie schodów w trasach pieszych i rowerowych, a rowerzyści mogą dodatkowo unikać dróg gruntowych,
- trasy piesze oznaczają trudne szlaki, więc możesz je ominąć,
- wybór punktu startu na mapie lub wykresie wysokości i podążanie za zapisanym śladem w dowolnym kierunku,
- lepsze nagrywanie śladów i odzyskiwanie GPS, szybsze wyszukiwanie i lepsze wyszukiwanie adresów w USA i Kanadzie.

Aplikacja ma też nawigację rowerową, a nie tylko samochodową i pieszą. W tym roku doszły też trasy komunikacji miejskiej, trasy alternatywne, optymalizacja trasy zmieniająca kolejność punktów pośrednich, teren 3D i przycisk odwracający trasę. W czerwcu aplikacja zaczęła ostrzegać o schodach na trasach pieszych i rowerowych, a pół roku później potrafi je omijać. Opcje unikania znajdziesz w **Ustawieniach nawigacji**, z osobną zakładką dla samochodu, pieszego i roweru.

![Ustawienia nawigacji w Organic Maps: trzy ekrany dla samochodu (unikaj płatnych dróg, dróg gruntowych, przepraw promowych i autostrad), pieszego (unikaj przepraw promowych, schodów i trudnych szlaków) i roweru (unikaj dróg gruntowych, przepraw promowych i schodów)](../../assets/organic-maps-navigation-settings.png)

## Dlaczego sam poprawiam mapę

Nawigacja Google Maps w mojej okolicy ma poważne błędy. W jednym miejscu prowadziła mnie w stronę przepaści, ścieżką, która nie istnieje. Próbowałem to naprawić i zgłosiłem błąd wraz ze zdjęciami jako dokumentacją, a nawigacja i tak dalej tam prowadzi.

W OpenStreetMap jest inaczej: poprawiłem tam drogi i ścieżki osobiście, a poprawka jest na mapie dla wszystkich. Organic Maps nie prowadzi mnie w przepaść, bo korzysta z tych poprawionych danych. Z mapą, do której można tylko wysyłać zgłoszenia, tak się nie da.

Ta sama trasa w obu aplikacjach. Po lewej Google Maps, po prawej Organic Maps.

![Dwa ekrany nawigacji dla tego samego startu i celu: Google Maps po lewej i Organic Maps po prawej](../../assets/organic-maps-vs-google-maps.png)

## Schody są tak dobre, jak dane

Organic Maps nie wie, gdzie są schody. Wie tyle, ile mówi OpenStreetMap, a schody są tam tylko wtedy, gdy ktoś je zmapował jako linię z tagiem [`highway=steps`](https://wiki.openstreetmap.org/wiki/Tag:highway=steps). Tam, gdzie nikt tego nie zrobił, router chętnie poprowadzi cię po schodach, a „unikaj schodów” nic nie pomoże.

Tak to działa, gdy schody są na mapie. Trasa piesza między tymi samymi punktami: po lewej ze schodami (7 min, 490 m), po prawej z włączonym **Unikaj schodów** (10 min, 750 m). Router prowadzi dłuższą drogą dookoła.

![Dwie trasy piesze w Organic Maps między tymi samymi punktami: krótsza po schodach po lewej i dłuższa, omijająca je, po prawej](../../assets/organic-maps-avoid-stairs.png)

Przyznaję, że od dawna nie dokładałem schodów do mapy. Teraz mam ku temu powód: to ustawienie ma sens tylko wtedy, gdy schody są na mapie. Wybierz miejsce, które dobrze znasz, sprawdź, czy są tam schody, i dodaj brakujące.

Jeśli chcesz ulepszać mapę bez uczenia się tagów, spróbuj [StreetComplete](https://streetcomplete.app/). Pokazuje brakujące dane w okolicy jako zadania, odpowiadasz na proste pytanie na miejscu, a odpowiedź trafia do OpenStreetMap na Twoje konto. Pyta nawet, w którą stronę wznoszą się istniejące schody, ale nie rysuje nowych linii, więc brakujące schody nadal wymagają edytora, takiego jak iD.

Po lewej zadania wokół mnie na mapie. Po prawej jedno z nich: w którą stronę wznoszą się te schody?

![StreetComplete: mapa pełna znaczników zadań po lewej i zadanie o schodach z pytaniem, w którą stronę wznoszą się schody, po prawej](../../assets/streetcomplete-stairs-quest.png)

Krótka instrukcja z listą tagów wartych dodania do schodów jest na mojej stronie o OpenStreetMap: [Organic Maps na openstreetmap.gander.pl](https://openstreetmap.gander.pl/pl/organic-maps).
