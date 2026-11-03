# Documentation reference

Use with `technical-writer` when structuring a README, runbook, API page, or release note.

## Before writing

- Name the audience and their starting state.
- Name the task they must complete and how they know it worked.
- Confirm permission to run the commands in the target environment.
- Identify the source of truth for names, defaults, and limits.

## Structure by type

| Type | Lead with | Must include |
|---|---|---|
| README | What it does and who it is for | Install, first success, next steps |
| Runbook | The trigger and the goal | Prerequisites, steps, expected output, rollback |
| API reference | The contract | Auth, request, response, errors, limits, example |
| Migration guide | The breaking change | Before/after, ordered steps, verification, rollback |
| Release notes | What changed for the reader | Version, upgrade action, compatibility, known issues |

## Command blocks

- One command per block when order matters.
- Show the working directory or say it explicitly.
- Show expected output for any step a reader could misread.
- Avoid pseudocode unless it is labeled.
- Do not mix setup and verification in one block.

## Troubleshooting

Use symptom → cause → recovery:

```text
Symptom: command exits with "permission denied"
Cause: the token lacks the write scope
Recovery: request the write scope, then re-run step 3
```

Cover the two most likely failures. Link to deeper reference instead of enumerating every error.

## Security and permissions

- State the minimum role or scope.
- Use obvious placeholders such as `<API_TOKEN>`; never a real value.
- Warn before destructive or billable commands.
- State what to do if a secret is exposed.
- Avoid screenshots that reveal account identifiers.

## Accuracy checks

- Every command was executed in the stated environment.
- Option names and defaults match the current code.
- Links and paths resolve.
- Examples use the current version.
- A fresh reader can complete the task without private context.

## Release-note rules

- Write for the consumer, not the commit log.
- Group by breaking change, feature, fix, and security.
- Name the upgrade action and the minimum compatible version.
- Do not include internal tickets without a user-facing explanation.
- Mark unverified claims as unverified or remove them.

## Maintenance

- Date or version behavior that changes.
- Link to the source of truth for generated values.
- Delete instructions for removed behavior instead of marking them legacy in place.
- Assign an owner for fragile claims that can drift.
