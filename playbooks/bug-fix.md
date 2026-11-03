# Bug-fix playbook

## Inputs

- Reported behavior, expected behavior, and reproduction steps.
- Environment, version, and frequency.
- Blast radius and whether a workaround is live.
- Recovery point before any change.

## Stages

| Stage | Owner | Output | Gate |
|---|---|---|---|
| 1. Reproduce | qa-engineer | Failing check and exact command | Failure is deterministic or characterized |
| 2. Locate | repo-explorer | Path from entry point to defect | Evidence, not a guess |
| 3. Hypothesize | execution-grinder | One discriminating experiment | New evidence possible |
| 4. Fix | owning engineer | Smallest change and test | Original case fails before, passes after |
| 5. Regress | qa-engineer | Adjacent checks | Shared code paths covered |
| 6. Review | code-reviewer | Review report | No blocker |
| 7. Integrate | git-workflow | Focused commit | Ref and checks verified |

## Gates

- No fix without reproduction, unless the failure is production-only and containment is the priority.
- No "fixed" claim without the failing case passing.
- No unrelated cleanup in the fix commit.
- No closure while the root cause is unknown and likely to recur.

## Rollback

Every fix has a revert path. A data-changing fix also has a backup or compensating action before deployment.

## Failure handling

If two attempts produce no new evidence, switch to `execution-grinder` and follow its budget. If the defect is a security issue, stop and route to `security-reviewer` before public discussion.

## Completion

Original reproduction passes, adjacent checks pass, root cause is recorded, and the fix is merged with verification evidence.

## Metrics

- Time from reproduction to failing check.
- Number of attempts that produced new evidence.
- Regression cases added to prevent recurrence.
- Reopen rate for the same defect.

