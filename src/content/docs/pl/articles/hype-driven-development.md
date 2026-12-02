---
lastUpdated: 2026-11-26T21:00:00+01:00
title: Hype Driven Development
description: Czym jest Hype Driven Development, jak go rozpoznać, ile kosztuje i jak dobierać technologie do problemu, a nie do trendu.
topic: misc
tags: [hype, architecture, tech stack, decision making, software engineering]
---

**Hype Driven Development** to wybieranie technologii, frameworków lub architektury dlatego, że są *modne*, a nie dlatego, że pasują do problemu. Decyzje wynikają z konferencji, nowości na stronach dostawców oprogramowania i popularnych repozytoriów, a nie z analizy. Nowa technologia nie jest zła. Zła jest wtedy, gdy wybieramy ją *tylko dlatego, że jest nowa*.

Nazwę ukuł Marek Kirejczyk w artykule [Hype Driven Development](https://medium.com/daftcode-blog/hype-driven-development-3469fc2e9b22) (blog Daftcode, 2016). Zaproponował też remedium: *Solid Software Engineering*.

## Objawy

- **Decyzja zaczyna się od konferencji lub wpisu z nowościami na stronie dostawcy.** W następnym sprincie jest już zadanie „migracja na X”.
- **Narzędzie rozwiązuje problem, którego nie masz.** Mikroserwisy dla trzech użytkowników i jednego programisty. Kubernetes dla strony docelowej.
- **Argumenty dotyczą wrażeń.** „Wszyscy tego używają”, „to przyszłość”. Nikt nie wspomina o Twoich wymaganiach.
- **Brak spike'a, brak prototypu.** Nowość trafia prosto na produkcję.
- **Tylko jedna osoba naprawdę ją zna**, a już spogląda na kolejną błyskotkę.
- **Poprzedni hype wciąż jest w repozytorium.** README od 2019 roku mówi „jesteśmy w trakcie migracji”.

## Konsekwencje

- Zespół zwalnia, ucząc się narzędzia na żywym projekcie.
- Błędy pochodzą z nowego stosu, a nie z logiki biznesowej.
- Dokumentacji i odpowiedzi na Stack Overflow jest mało, bo narzędzie ma dwa miesiące.
- Migracje, przepisywanie kodu i dług techniczny, których nikt nie planował.

## Jak tego uniknąć

1. **Zacznij od problemu.** Zapisz, co boli dziś i co „lepiej” oznacza w liczbach.
2. **Czytaj dalej niż README.** Sprawdź dojrzałość, utrzymanie, licencję i otwarte zgłoszenia.
3. **Zbuduj spike'a poza projektem.** Prototyp jest tani, przepisanie kodu nie.
4. **Daj sobie kilka dni.** Pomysł często wygląda inaczej, gdy się z nim prześpisz.
5. **Pytaj ludzi, którzy używają tego na produkcji**, a nie tylko tych, którzy wygłosili o tym prelekcję.
6. **Policz koszt nauki**, na przykład dwa stosy żyjące obok siebie przez rok.
7. **Nudne jest w porządku.** Narzędzie, które zespół opanował, często wygrywa z modnym.
8. **Zapisz decyzję** (wystarczy ADR), aby później sprawdzić, czy jej powody są wciąż aktualne.

## Kiedy nowe jest w porządku

Nowe narzędzie zasługuje na swoje miejsce, gdy rozwiązuje mierzalny problem, jest utrzymywane, a spike to potwierdził. To nie hype, to inżynieria.

:::note[Dlaczego powstał ten artykuł]
Po panelu na [konferencji](https://live.symfony.com/2026-warsaw-con/) poczułem pokusę, by przenieść to, co usłyszałem, prosto do mojego projektu. Rozwiązania, o których się dowiedziałem, wyglądają na odpowiedź na moje problemy, ale zamiast je wdrażać, dam sobie kilka dni na przemyślenie sprawy i przetestuję je poza projektem. Ten artykuł wyjaśnia, dlaczego robię to w ten sposób.
:::
