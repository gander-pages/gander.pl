---
title: Renovate
description: Otwiera pull requesty aktualizujące zależności i przypięcia akcji GitHub, ze wspólnym presetem dla wszystkich repozytoriów.
topic: devops
tags: [automation, config, dependabot]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy - Używa aplikacji Renovate GitHub App (Mend); sprawdź aktualne warunki darmowego planu, zanim zaczniesz na niej polegać w repozytoriach prywatnych. · **Przypinanie:** brak

## Kiedy używać

- Repozytorium ma zależności lub przypięte SHA akcji, które mają być aktualne bez ręcznego sprawdzania.
- Wiele repozytoriów ma dzielić jedną politykę aktualizacji, trzymaną w jednym repozytorium z presetem.

## Kiedy nie używać

- Wystarczy GitHub Dependabot i nie trzeba aktualizować komentarzy przy przypiętych SHA ani wspólnych presetów.
- Repozytorium nie może dostawać automatycznych pull requestów (np. zamrożone archiwum).

## Dostępność i koszt

Działa w repozytoriach publicznych i prywatnych. Autor używa aplikacji Renovate GitHub App; to, czy prywatne repozytoria pozostają darmowe, zależy od aktualnych warunków aplikacji, których nie sprawdzano u źródła. Własny hosting Renovate jest darmowy, ale wymaga runnera i tokenu.

## Konfiguracja GitHub

- **Zakres org**: Settings > GitHub Apps. Zainstaluj aplikację Renovate i daj jej dostęp do repozytorium. Bez tego `renovate.json` jest ignorowany i pull requesty się nie pojawiają.

## Snippet

`renovate.json` (konfiguracja, katalog główny repozytorium):

```json
{
    "$schema": "https://docs.renovatebot.com/renovate-schema.json",
    "extends": ["github>gander-settings/renovate"]
}
```

`.github/workflows/renovate-config-validation.yml` (workflow, opcjonalnie): sprawdza plik przy każdej zmianie. Uruchamia się na `pull_request` i `push` ograniczonych do ścieżek konfiguracji Renovate, z `permissions: contents: read`, a potem:

```yaml
- name: Checkout code
  uses: actions/checkout@3d3c42e5aac5ba805825da76410c181273ba90b1 # v7.0.1
- name: Validate Renovate configuration
  uses: rinchsan/renovate-config-validator@8cf44ae5646f111f838a03ac7ebd4e1c1f9be983 # v0.2.1
  with:
      pattern: |
          renovate.json
          .github/renovate.json
          .renovaterc.json
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `extends` | `github>gander-settings/renovate` | Wszystkie reguły są w jednym repozytorium z presetem; projekty tylko się do niego odwołują. |
| `$schema` | `https://docs.renovatebot.com/renovate-schema.json` | Walidacja w edytorze. |

## Wymagania

- Uprawnienia: brak dla samej aplikacji; `contents: read` dla workflow walidacji.
- Sekrety: brak.
- Warunek wstępny: repozytorium z presetem `gander-settings/renovate` musi istnieć i być czytelne dla aplikacji.

## Warianty

43 projekty mają `renovate.json`. 28 zawiera tylko linię `extends` (wcięcia są różne: tabulatory, 2 lub 4 spacje). Reszta coś dodaje:

- **Parametryzowane presety** ze wspólnego repozytorium: `github>gander-settings/renovate:before(typescript,7)` (zostań poniżej głównej wersji, 4 projekty), `:pin(node,26)`, `:pin(php,8.1)`, `:vue`, `:legacy`. Przykład: `gander-tools/symfony-callback-denormalizer/renovate.json`.
- **Własne `packageRules`** dla jednego projektu: `allowedVersions: "<7"` dla `typescript` (3 projekty), blokada Symfony na `<7`, reguła ręcznego przeglądu dla głównej wersji `wrangler`, `rangeStrategy: "bump"` z `rebaseWhen: "never"`. Dodaj do każdej reguły `description` mówiący, kiedy ją usunąć.
- **Zamrożony stary stos**: jeden projekt łączy `:legacy`, wiele presetów `:before(...)`, `constraints` i `constraintsFiltering: strict`, żeby utrzymać stary stos PHP 7.4 i Node 12 (najdłuższy plik; kopiuj go tylko w takim przypadku).

- **Z workflow walidacji**: `gander-mcp/osm-tagging-schema-mcp/.github/workflows/renovate-config-validation.yml`.
- **Workflow uzupełniający na PR-ach Renovate**: `gander-workers/surreal-locations/.github/workflows/renovate-types.yml` generuje ponownie `worker-configuration.d.ts` po aktualizacji `wrangler`, bo Renovate nie potrafi uruchamiać poleceń po aktualizacji. Działa tylko wtedy, gdy autorem PR jest `renovate[bot]`, a gałąź jest w tym samym repozytorium, i ma dwa zadania, żeby to, które uruchamia kod zależności, miało token tylko do odczytu.

## Pułapki

- Renovate nie uruchamia poleceń po aktualizacji: pliki generowane (typy Workera, poprawki lockfile) się starzeją i potrzebują workflow uzupełniającego.
- Literówka w nazwie presetu sprawia, że aplikacja zgłasza błąd konfiguracji zamiast otwierać pull requesty; workflow walidacji wyłapie to tylko dla `renovate.json`, nie dla brakującego repozytorium z presetem.
- Reguł samego presetu nie ma w tym katalogu; przeczytaj `gander-settings/renovate`, zanim zmienisz zachowanie aktualizacji.

### Problemy już naprawione (z historii repozytoriów)

- **Nieprawidłowe klucze po cichu zatrzymują aktualizacje.** `minimumReleaseAgeBehaviour` (brytyjska pisownia) nie jest poprawnym kluczem, a `matchDeprecated` nie jest selektorem reguły pakietu; oba blokowały tworzenie PR, dopóki ich nie poprawiono (`gander-mcp/osm-tagging-schema-mcp`, `fc4edb2`, `d0706dd`, drugi „validated with renovate-config-validator”). Po to jest workflow walidacji.
- **Renovate 42 zmienił `minimumReleaseAge`.** Bez znaczników czasu wydań zależności zostawały „awaiting schedule” i PR się nie pojawiał; `minimumReleaseAgeBehavior: "timestamp-optional"` przywraca stare zachowanie (`2ddb350`).
- **PR-y, które nigdy się nie scaliły.** Renovate stale aktualizował otwarte PR-y, zerując trzydniowe oczekiwanie. Poprawką było `prCreation: "immediate"` z `rebaseWhen: "never"` i `minimumReleaseAge: "3 days"`; teraz jest we wspólnych presetach `automerge` i `automerge-delayed` (`9198f78`, `fc4edb2`).
- **Stare stosy potrzebują ograniczeń, nie tylko blokad.** Blokowanie pojedynczych pakietów nie wystarczyło w projekcie z PHP 7.4 i Node 12; `constraints` z `constraintsFiltering: "strict"` filtruje wydania według środowiska uruchomieniowego (`gander-pages/feng-shui-wlade`, `4e19357`, `7bd0dbe`), a `lockFileMaintenance` jest tam wyłączone, bo Renovate nie potrafi zainstalować Node 12 (`271a115`).
- **Linie wersji blokuje się presetami.** `:pin(...)` i `:before(...)` zastąpiły ręcznie pisane reguły (`gander-pages/feng-shui-wlade`, `17fc511`; `gander-tools/playground-js-lib`, `6551d3a`). Zdejmij blokadę TypeScript, gdy toolchain pójdzie dalej (`gander-scripts/claude.ai-dismiss-reauth`, `c5f32cd`).
