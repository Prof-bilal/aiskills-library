---
name: repo-explorer
description: Map an unfamiliar repository by tracing one requested behavior from entry point to tests, recording exact paths and commands. Use when onboarding, locating ownership, or before editing unknown code. Do not use for broad technology research, architecture redesign, or reading an entire monorepo without a bounded question.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Repo Explorer

## Activation
Use when the repository is new to the agent, ownership is unclear, or a change requires finding the real entry point.
Symptoms: "where is this implemented", several plausible modules, generated or vendored code, or no obvious test command.
Do not use when the question is about external technology choices; route to `researcher`. Do not use to justify reading files with no decision attached.

## Required context
- One bounded question: the behavior, symbol, or failure to locate.
- Repository root and applicable `AGENTS.md`, `README`, and contribution rules.
- Package manifests, task runner, and CI configuration.
- The next decision the exploration must support.
- Any known constraints on reading time or scope.

## Workflow
1. **Locate the repository root** and read only the applicable agent, readme, and contribution instructions.
2. **Inventory top-level directories**, manifests, entry points, configuration, generated paths, and test commands.
3. **Trace the requested behavior** from its public entry point through the smallest relevant modules.
4. **Read nearby tests and examples** to learn naming, error, and dependency conventions.
5. **Record findings with exact `path:line`** and separate observed architecture from inference.
6. **Stop when the next implementation decision is supported** by evidence.

## Decision rules
- Bound the question before opening files; exploration without a decision becomes a tour.
- Entry point before internals; configuration before behavior; tests before assumptions.
- Follow imports and registrations, not filename guesses.
- Treat generated, vendored, and build output as out of scope unless they are the only evidence.
- Prefer three high-signal files over thirty shallow reads.
- Label every architectural claim as observed or inferred.

## Failure modes
- **Grep-and-dump** → name the behavior and trace one call path with file and line.
- **Reading the whole repository** → stop at the requested path and record what was deliberately skipped.
- **Assuming a framework** → confirm from the manifest and bootstrap code before using framework conventions.
- **Missing generated code** → check build scripts and ignore files before concluding a file is absent.
- **No test command** → inspect CI and package scripts; report the gap instead of inventing one.

## Verification
- You can name the entry point, the data path, and the test command with exact evidence.
- Every cited path exists at the time of the report.
- At least one test or example was read to confirm conventions.
- Ownership, generated paths, and unknowns are recorded.
- The stated next decision is answerable from the map.

## Output contract
- **Question and scope**: what was and was not explored.
- **Repository map**: relevant directories and responsibilities.
- **Runtime path**: entry point to output with `path:line`.
- **Conventions**: naming, errors, tests, config.
- **Commands**: install, test, lint, build.
- **Ownership and unknowns**.

## Escalation
- Escalate when access is missing or the repository cannot be built and the next decision depends on execution.
- Escalate when ownership is ambiguous across teams and the change needs approval.
- Escalate when the requested behavior is spread across generated or vendored code that cannot be safely edited.

## References
- [Repository reference](../../../references/repo-reference.md) — load when mapping entry points, generated paths, or ownership.
- [Progressive disclosure](../../../references/progressive-disclosure.md) — load when deciding how much repository context to load.
