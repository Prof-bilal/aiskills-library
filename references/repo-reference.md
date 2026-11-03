# Repository reference

Use with `repo-explorer` when mapping an unfamiliar codebase or locating ownership.

## Exploration order

1. Root markers: `.git`, `AGENTS.md`, `README`, lockfile, workspace config.
2. Manifests: package, build, test, lint, and runtime version files.
3. Entry points: server bootstrap, CLI main, page route, job worker.
4. Configuration: environment schema, defaults, feature flags.
5. Tests: nearest test to the requested behavior and the command that runs it.
6. Ownership: `CODEOWNERS`, maintainers, or recent commit authors.

Stop at the first layer that answers the bounded question.

## Entry point patterns

| Kind | Look for |
|---|---|
| HTTP service | Route registration, app factory, server start |
| CLI | `bin`, `main`, command parser |
| Frontend | Router config, page directory, app shell |
| Worker | Queue consumer, scheduler, job registry |
| Library | Exported index, package `exports` |
| Migration | Migration runner and ordered files |

## Observed versus inferred

- **Observed**: read in a file, printed by a command, or shown in test output.
- **Inferred**: follows from naming or convention but was not confirmed.
- **Unknown**: not located; record what would confirm it.

Never let an inference become an observation in a later summary.

## Conventions to capture

- Naming and directory layout.
- Error and result types.
- Dependency injection or module wiring.
- Test style, fixtures, and factories.
- Logging and configuration access.
- Generated and vendored paths that must not be edited.

## Commands to recover

```bash
cat package.json
find . -maxdepth 2 -name 'README*' -o -name 'AGENTS.md'
rg -n "route|handler|register" src
rg -n "describe\\(|it\\(|test\\(" .
```

Adapt to the ecosystem; record the commands that actually worked.

## Ownership

Prefer a declared owner file. If none exists, use recent commit history as weak evidence and label it as inferred. Do not assign ownership from a single old commit.

## Stop condition

Stop when you can name the entry point, the path to the requested behavior, the test command, and the next implementation decision. Record what was deliberately skipped and why.
