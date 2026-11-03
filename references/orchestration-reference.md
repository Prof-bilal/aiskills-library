# Orchestration reference

Use with `skill-router` to choose a route and with `workflow-coordinator` to run it.

## Route decision table

| Deliverable | Start with | Add only when |
|---|---|---|
| Clarify an ambiguous request | `requirements-checker` | `planner` once criteria are testable |
| Sequence a known multi-step change | `planner` | specialists for each step |
| Choose skills or split work | `skill-router` | `workflow-coordinator` to execute |
| Implement a backend change | `repo-explorer` then `backend-engineer` | `qa-engineer`, `security-reviewer` |
| Implement a UI change | `repo-explorer` then `frontend-engineer` | `qa-engineer` for interaction evidence |
| Review a diff | `code-reviewer` | `security-reviewer` for sensitive surfaces |
| Validate an idea | `idea-grinder` | `researcher` for external evidence |
| Recover a blocker | `execution-grinder` | `repo-explorer`, `qa-engineer` |
| Release | `workflow-coordinator` | `git-workflow`, `qa-engineer`, `technical-writer` |
| Write docs | `technical-writer` | `repo-explorer` to verify behavior |

## Dependency rules

- Inspect before edit.
- Contract before implementation.
- Implementation before verification.
- Migration before code that requires the new shape.
- Release note after the change is verified.
- Never create a cycle; if two stages need each other, split the shared decision into a third stage.

## Hand-off contract

Every stage returns:

1. Artifact path or identifier.
2. What was verified, with commands and results.
3. What was not verified, and why.
4. Assumptions the next stage must not silently change.
5. Residual risk and owner.

A status message is not a hand-off.

## Gate criteria

A gate is pass/fail and written before dispatch:

- Input exists and was accepted by the prior gate.
- Required checks ran and their results are attached.
- Scope matches the stage charter; no unrelated changes.
- No unresolved blocker with a higher severity than the stage's risk.
- Recovery path exists for any irreversible action.

Reject with the missing item and the smallest correction. "Needs work" is not a rejection reason.

## Parallel safety

Two lanes may run in parallel only when all are true:

- File scopes are disjoint.
- Neither lane changes a shared contract the other consumes.
- Both can be verified independently.
- Integration order is known.
- A single owner reconciles conflicts.

Otherwise serialize or split the shared decision into its own stage.

## Failure recovery

1. Stop dispatch of dependent stages.
2. Preserve the failed artifact and raw output.
3. Classify: product defect, stage defect, environment, or unsupported assumption.
4. Return to the earliest stage whose assumption is now false.
5. Re-run only the affected gates plus adjacent integration checks.

## Workflow record schema

```text
stage | owner | input | output | depends_on | gate | status | evidence
```

Status: pending, running, accepted, rejected, blocked, skipped. Completion requires every stage to be accepted or explicitly accepted-with-risk by a named owner.
