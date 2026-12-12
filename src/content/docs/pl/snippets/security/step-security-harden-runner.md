---
title: Harden-Runner
description: Monitoruje, a opcjonalnie blokuje, wychodzące połączenia sieciowe zadania na runnerze hostowanym przez GitHub.
topic: devops
tags: [security, github-action]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy - Wysyła telemetrię runnera do usługi StepSecurity. Jej darmowy poziom i warunki dla repozytoriów prywatnych nie były sprawdzane u źródła. · **Przypinanie:** sha · **Wersja:** v2.24.0

## Kiedy używać

- Każde zadanie, które instaluje zależności lub uruchamia akcje firm trzecich i ma być obserwowane pod kątem nieoczekiwanych połączeń wychodzących (ataki na łańcuch dostaw).
- Chcesz mieć spis domen, z którymi zadanie się łączy, zanim napiszesz listę blokad.

## Kiedy nie używać

- Zadanie działa na własnym runnerze, któremu nie możesz dać agenta (ta konfiguracja jest dla runnerów Ubuntu hostowanych przez GitHub).
- Potrzebujesz twardej gwarancji już dziś: w trybie `audit` tylko loguje. Użyj `block` z `allowed-endpoints`, gdy lista będzie znana.

## Dostępność i koszt

Działa w repozytoriach publicznych i prywatnych, bez wymagań co do planu GitHub. Akcja raportuje do usługi StepSecurity; jej darmowy poziom, wgląd dostępny dla repozytoriów prywatnych i to, co dzieje się po przekroczeniu limitu, nie były sprawdzane u źródła. Sprawdź aktualne warunki StepSecurity, zanim użyjesz jej w repozytoriach prywatnych.

## Konfiguracja GitHub

Nic nie trzeba ustawiać.

## Snippet

`.github/workflows/code.yml` (krok workflow, zawsze pierwszy krok zadania):

```yaml
steps:
  - name: Harden Runner
    uses: step-security/harden-runner@a0aec960f8e7f7f2a0335a089fb53d28a4bedeab # v2.24.0
    with:
      egress-policy: audit
  - name: Checkout
    uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `egress-policy` | `audit` (53 z 54 użyć) | Loguje połączenia wychodzące bez psucia zadania. Komentarz w wielu workflow mówi, żeby przełączyć na `block`, gdy log pokaże pełny zestaw domen. |
| `egress-policy` | `block` (1 użycie) | `fix-lockfile-libc.yml` dopuszcza tylko `github.com:443`. |
| `allowed-endpoints` | `github.com:443` | Potrzebne przy `block`. |
| `disable-sudo` | `true` (8 użyć) | Usuwa `sudo` dla zadania; używane w zadaniach wydań, SBOM, scorecard i dependency-review. |

## Wymagania

- Uprawnienia: brak. Sekrety: brak.
- Runner: Linux hostowany przez GitHub.
- Warunek wstępny: musi być pierwszym krokiem, przed checkout, żeby widzieć cały późniejszy ruch.

## Warianty

54 użycia w 11 projektach, wszystkie przypięte przez SHA. 52 używają `v2.24.0`; 2 nadal `v2.22.1`.

- **Tylko audyt**: `gander-workers/github-viewer/.github/workflows/code.yml`, z komentarzem wyjaśniającym, jak przejść na `block`.
- **Blokada z listą dozwolonych**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/fix-lockfile-libc.yml`.
- **Audyt plus `disable-sudo`**: `gander-tools/playground-js-lib/.github/workflows/release.yml` i `sbom.yml`.

## Pułapki

- Umieść go jako pierwszy; krok przed nim działa bez nadzoru.
- `audit` nigdy nie kończy zadania błędem, więc skompromitowana zależność łącząca się na zewnątrz jest widoczna tylko w logu.
- Przy `block` każde nowe narzędzie lub rejestr, którego zadanie zaczyna używać, wymaga dozwolonego punktu końcowego, inaczej zadanie kończy się błędem połączenia.
- `disable-sudo` psuje kroki wywołujące `sudo` (instalacje apt).

### Problemy już naprawione (z historii repozytoriów)

Nic nie znaleziono w historii repozytoriów.
