---
lastUpdated: 2025-08-10T12:12:54+02:00
title: "Automatyczne usuwanie nieudanych workflow GitHub Actions z poziomu CLI"
topic: git
description: |
    Praktyczny poradnik, jak automatycznie usuwać nieudane uruchomienia workflow w repozytorium GitHub za pomocą GitHub CLI z xargs i jq.
---

# Automatyczne usuwanie nieudanych workflow GitHub Actions z poziomu CLI

Podczas pracy z CI/CD, zwłaszcza w trakcie intensywnego testowania lub rozwoju, repozytorium GitHub może szybko zapełnić się nieudanymi workflow (uruchomieniami), które utrudniają nawigację i mogą zużywać zasoby. GitHub CLI (`gh`) pozwala zautomatyzować ich usuwanie.

```shell
gh run list \
  --status failure \
  --all \
  --limit 200 \
  --json databaseId \
  --jq '.[].databaseId' | xargs -I{} gh run delete {}
```

## Szczegółowe objaśnienie każdego argumentu i polecenia

📖 **Dokumentacja poleceń**:
- [gh run list](https://cli.github.com/manual/gh_run_list) - polecenie GitHub CLI run list
- [gh run delete](https://cli.github.com/manual/gh_run_delete) - polecenie GitHub CLI run delete
- [xargs](https://man7.org/linux/man-pages/man1/xargs.1.html) - wykonywanie poleceń ze standardowego wejścia
- [jq](https://jqlang.github.io/jq/manual/) - procesor JSON

### 1. `gh run list`

Wyświetla listę workflow (uruchomień) w repozytorium:

- **`gh`** — to GitHub CLI, narzędzie do zarządzania GitHubem z terminala.
- **`run list`** — wyświetla listę uruchomień workflow GitHub Actions.

#### Argumenty:

- **`--status failure`**
    - Filtruje uruchomienia według statusu zakończenia. Wartość `failure` wybiera uruchomienia, które zakończyły się niepowodzeniem.
    - Inne wartości: `queued`, `completed`, `in_progress`, `requested`, `waiting`, `pending`
- **`--all`**
    - Uwzględnia wyłączone workflow.
    - Bez tej flagi wyświetlane są tylko aktywne workflow i ostatnie uruchomienia.
- **`--limit 200`**
    - Ustawia maksymalną liczbę pobieranych uruchomień workflow (domyślnie 20).
    - Wartość 200 pozwala przetworzyć więcej nieudanych uruchomień w jednym wywołaniu polecenia.
    - Można ją dostosować do wielkości repozytorium i potrzeb porządkowania.
- **`--json databaseId`**
    - Zwraca wyniki w formacie JSON, zawierające dla każdego uruchomienia workflow tylko pole `databaseId`.
    - `databaseId` to unikalny identyfikator potrzebny do operacji usuwania.
- **`--jq '.[].databaseId'`**
    - Stosuje filtr jq, aby wyodrębnić z wyniku JSON tylko wartości `databaseId`.
    - Zamienia to tablicę JSON w prostą listę identyfikatorów, po jednym w wierszu.

### 2. `| xargs -I{} gh run delete {}`

Przetwarza kolejne kroki w bashu (potok):

- **`|`** — przekazuje wynik poprzedniego polecenia do następnego.
- **`xargs`** — przetwarza każdy wiersz wejścia (czyli każdy `databaseId`).
- **`-I{}`** — określa, że `{}` zostanie zastąpione wartością każdego wiersza (każdym identyfikatorem).
- **`gh run delete {}`**
    - Usuwa z repozytorium GitHub uruchomienie workflow o podanym `databaseId`.

## Jak to działa — krok po kroku

1. `gh run list --status failure --all --limit 200 --json databaseId --jq '.[].databaseId'`  
   Wyświetla listę identyfikatorów maksymalnie 200 nieudanych workflow w repozytorium.

2. Uzyskane identyfikatory (każdy w nowym wierszu) są przekazywane potokiem `|` do `xargs`.

3. `xargs -I{} gh run delete {}`  
   Dla każdego z tych identyfikatorów uruchamia polecenie usuwające z repozytorium uruchomienie workflow o podanym ID.

## Wymagania

- Zainstalowane GitHub CLI (https://cli.github.com/)
- Odpowiednie uprawnienia do usuwania workflow w danym repozytorium.
- System obsługujący polecenia bash/Unix (Linux, macOS; w Windows wymagany jest PowerShell/Cygwin/WSL).

## Przykładowe zastosowania

- **Porządki po testach**: usuwanie zbędnych, nieudanych uruchomień po intensywnym testowaniu CI/CD.
- **Optymalizacja zasobów**: pozbycie się starych, nieudanych workflow, aby przejrzyściej śledzić bieżący stan CI.

## Uwaga!

Polecenie **trwale usuwa** workflow, których później nie da się odzyskać — używaj ostrożnie!

---
