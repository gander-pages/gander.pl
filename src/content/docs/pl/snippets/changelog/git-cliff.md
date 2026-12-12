---
title: git-cliff
description: Buduje CHANGELOG.md i notatki do wydań z commitów w formacie Conventional Commits.
topic: git
tags: [changelog, tool]
---

**Repozytoria:** publiczne i prywatne · **Plan:** darmowy · **Przypinanie:** brak · **Wersja:** 2.14.2

## Kiedy używać

- Wydania opierają się na Conventional Commits, a changelog ma być generowany, nie pisany ręcznie.
- Workflow wydania potrzebuje notatek do wydania na GitHubie (`--strip header`) i aktualizacji `CHANGELOG.md` (`--prepend`).

## Kiedy nie używać

- Commity nie są w formacie Conventional; przy `filter_unconventional = true` znikają z wyniku.
- Narzędzie do wydań samo generuje changelog i notatki.

## Dostępność i koszt

CLI open source instalowane z npm: bez funkcji GitHub i bez konta. Repozytoria publiczne i prywatne, plan Free.

## Konfiguracja GitHub

Do wygenerowania changelogu nic nie trzeba ustawiać. Zadanie, które wypycha gałąź wydania, potrzebuje `contents: write`, a otwarcie pull requesta `pull-requests: write`; to uprawnienia workflow, a nie ustawienia repozytorium.

## Snippet

`cliff.toml` (konfiguracja, katalog główny repozytorium):

```toml
[changelog]
header = "# Changelog\n"
body = """
{% if version %}\
## {{ version }} - {{ timestamp | date(format="%Y-%m-%d") }}
{% else %}\
## Unreleased
{% endif %}\
{% for group, commits in commits | group_by(attribute="group") %}
### {{ group | striptags | trim | upper_first }}
{% for commit in commits %}\
- {% if commit.scope %}**{{ commit.scope }}:** {% endif %}{{ commit.message | upper_first }}
{% endfor %}
{% endfor %}
"""
trim = true

[git]
conventional_commits = true
filter_unconventional = true
# "v?" so --bumped-version (bare X.Y.Z) matches; tags themselves are vX.Y.Z
tag_pattern = "v?[0-9].*"
sort_commits = "oldest"
commit_parsers = [
    { message = "^chore\\(release\\)", skip = true },
    { message = "^feat", group = "Features" },
    { message = "^fix", group = "Fixes" },
    { message = "^perf", group = "Performance" },
    { message = "^refactor", group = "Refactoring" },
    { message = "^docs", group = "Documentation" },
    { message = "^(test|ci|build|chore|style)", group = "Maintenance" },
]
```

`package.json` (devDependency): `"git-cliff": "2.14.2"`.

`.github/workflows/release.yml` (krok workflow, po checkout z `fetch-depth: 0`):

```yaml
- run: npx git-cliff --unreleased --tag "$TAG" --prepend CHANGELOG.md
```

## Używane wejścia

| Wejście | Wartość | Dlaczego |
|---|---|---|
| `--unreleased --tag "$TAG"` | z `--prepend CHANGELOG.md` | Dopisuje na początku pliku tylko sekcję nowego wydania. |
| `--strip header -o <file>` | dla notatek do wydania | Tekst wydania na GitHubie bez nagłówka „Changelog”. |
| `tag_pattern` | `v?[0-9].*` | Pasuje do tagów `vX.Y.Z` i do samej wersji z `--bumped-version`. |
| `skip` dla `^chore\(release\)` | pomiń | Commit wydania nie pojawia się we własnym changelogu. |
| Wersja | `2.14.2` (jeden projekt `~2.14.2`) | Przypięta w `devDependencies`, żeby wynik był stabilny. |

## Wymagania

- Uprawnienia: `contents: read`; zadanie z gałęzią wydania też wypycha, więc zachowuje dane uwierzytelniające z checkout.
- Warunki wstępne: checkout z `fetch-depth: 0` (pełna historia i tagi) oraz komunikaty commitów w formacie Conventional Commits.

## Warianty

10 projektów ma `cliff.toml`; minimalny, jak wyżej, dzielą 2, pozostałe go rozszerzają.

- **Minimalny**: `gander-workers/github-viewer/cliff.toml`.
- **Dłuższy nagłówek i nagłówki w stylu Keep a Changelog**: wielowierszowy nagłówek mówiący, że plik jest generowany, oraz `## [version] - date` z `trim_start_matches(pat="v")`. Przykład: `gander-mcp/osm-overpass-mcp/cliff.toml`.
- **W workflow wydania**: `gander-mcp/osm-overpass-mcp/.github/workflows/release.yml` (dopisanie do changelogu na gałęzi wydania) i `gander-mcp/osm-overpass-mcp/.github/workflows/tag-release.yml` (notatki do wydania na GitHubie).

## Pułapki

- Płytki klon (`fetch-depth: 1`) daje pusty lub błędny changelog: git-cliff potrzebuje historii i tagów.
- Commity niezgodne z Conventional Commits są po cichu pomijane przez `filter_unconventional = true`.
- Wzorzec tagu wymagający `v` psuje się, gdy narzędzie przekazuje wersję bez niego; zostaw opcjonalne `v?`.
- Zadanie wydania wypycha gałąź, więc nie może użyć `persist-credentials: false` przy checkout (zwróć uwagę na `zizmor: ignore[artipacked]` w `release.yml`).

### Problemy już naprawione (z historii repozytoriów)

- **Podwójne `v` w tagu.** Ręczny workflow wydania budował `vv1.0.1`, bo zmienna z wersją już zawierała `v`, więc wypchnięcie tagu się nie udawało (`gander-mcp/osm-tagging-schema-mcp`, `ecfa961`).
- **`cliff-jumper` nie ma `--release-as`.** Ręczne podbicie wersji przepisano na `npm version` plus bezpośrednio `git-cliff` (`gander-mcp/osm-tagging-schema-mcp`, `de99ce0`).
- **Commity wydań trafiały do changelogu.** Naprawiono parserem `skip` dla `^chore(release)` (`gander-tools/playground-js-lib`, `bc3079e`); wspólny szablon go zachowuje.
- **Zmiany łamiące wyglądały jak zwykłe funkcje.** Szablon nie renderował `commit.breaking`; wpisy dostają teraz prefiks BREAKING (`gander-labs/Claude-Hub`, `8770da2`).
- **Wczesne próby się nie udały.** `playground-js-lib` przeszedł w lutym 2025 przez kilka „eksperymentów z changelogiem”, zanim się ustabilizował; wybierz wspólny `cliff.toml` zamiast nowego projektu.
