# Documentation playbook

## Inputs

- Audience, starting state, and task to complete.
- Verified behavior, commands, and outputs.
- Version, compatibility, and permissions.
- Known failures and recovery steps.

## Stages

| Stage | Owner | Output | Gate |
|---|---|---|---|
| 1. Scope | technical-writer | Audience and task statement | One task per artifact |
| 2. Verify | repo-explorer/engineer | Confirmed commands and behavior | Executed, not inferred |
| 3. Draft | technical-writer | Instructions with expected output | Every command runnable |
| 4. Test | independent reader | Completion record and gaps | Task completed without private context |
| 5. Review | code-reviewer or peer | Accuracy findings | Names, links, and versions match |
| 6. Publish | git-workflow | Focused documentation commit | Links and checks pass |

## Gates

- No documented behavior that was not observed or explicitly labeled as planned.
- No real secret, token, or personal value in an example.
- No copy-paste path with an unexplained placeholder.
- No release note without the user-facing change and upgrade action.

## Artifacts

The page or runbook, command transcript, reader test notes, link check, and version reference.

## Failure handling

If a command cannot run, mark the instruction as unverified and say why. If behavior contradicts the docs, stop and route the discrepancy to the implementation owner before rewriting prose.

## Completion

The reader can complete the task, every command was executed, links resolve, and the version and permissions are explicit.

## Quality bar

- A reader who has never seen the project can finish without asking a question.
- The page answers "what do I do next" at every step.
- Failure recovery is adjacent to the step that can fail, not buried at the end.

