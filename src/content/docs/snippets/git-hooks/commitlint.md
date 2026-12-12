---
title: commitlint
description: Rejects commit messages that are not Conventional Commits, from a Git commit-msg hook.
topic: git
tags: [git-hooks, tool]
---

**Repositories:** public and private · **Plan:** free · **Pinned by:** none · **Version:** 21.3.0

## Use when

- Commit messages must follow Conventional Commits, for example because git-cliff builds the changelog from them.
- You want the check on the developer's machine, before the commit is created.

## Don't use when

- History is not Conventional and will not be; the rules would block every commit.
- You also need the check in CI for commits made from the GitHub UI or by bots; this setup is local only (no CI step was found).

## Availability and cost

Open-source CLI, no GitHub feature or account. Public and private repositories, Free plan.

## GitHub setup

No setup required.

## Snippet

`commitlint.config.js` (config):

```js
module.exports = {
    extends: ["@commitlint/config-conventional"],
    rules: {
        "type-enum": [2, "always", ["feat", "fix", "docs", "style", "refactor", "perf", "test", "build", "ci", "chore", "revert"]],
        "subject-empty": [2, "never"],
        "subject-full-stop": [2, "never", "."],
        "subject-case": [1, "always", "lower-case"],
        "body-leading-blank": [2, "always"],
        "footer-leading-blank": [0, "always"],
    },
};
```

`lefthook.yml` (hook):

```yaml
commit-msg:
  commands:
    commitlint:
      run: npx commitlint --edit {1}
```

`package.json` (devDependencies): `"@commitlint/cli": "21.3.0"`, `"@commitlint/config-conventional": "21.3.0"`.

## Inputs I use

| Input | Value | Why |
|---|---|---|
| `extends` | `@commitlint/config-conventional` | Standard Conventional Commits rules. |
| `type-enum` | the 11 standard types | Explicit list, level 2 (error). |
| `subject-case` | level 1 (warning), lower-case | Style hint that does not block. |
| `footer-leading-blank` | level 0 | Disabled. |
| `{1}` | path of the message file | Lefthook passes the commit-msg file as the first argument. |

## Requirements

- Permissions and secrets: none.
- Prerequisites: `lefthook` installed as the hook runner and both commitlint packages in `devDependencies`.

## Variants

Used in one project only: `gander-tools/playground-js-lib/commitlint.config.js` with its hook in `gander-tools/playground-js-lib/lefthook.yml`. The other projects use Conventional Commits (git-cliff relies on them) without a commitlint hook.

## Pitfalls

- The hook only runs on machines where `lefthook install` ran; nothing enforces it for UI or bot commits.
- A level 1 rule only warns; a commit with an upper-case subject still goes through.
- The config uses `module.exports`; a package with `"type": "module"` needs `.cjs` or an ESM export instead.

### Problems already fixed (from repository history)

None found in repository history.
