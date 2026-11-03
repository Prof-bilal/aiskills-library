# Feature delivery playbook

## Inputs

- Goal, non-goals, and success measure.
- Repository state and recovery point.
- Constraints: compatibility, deadline, permissions.
- Decision owner for scope changes.

## Stages

| Stage | Owner | Output | Gate |
|---|---|---|---|
| 1. Clarify | requirements-checker | Requirement matrix and acceptance criteria | Every must is testable |
| 2. Plan | planner | Task plan with checks and rollback | Dependencies acyclic, scope disjoint |
| 3. Inspect | repo-explorer | Entry points, conventions, test command | Next edit decision supported |
| 4. Contract | backend-engineer | API or data contract delta | Failure and compatibility paths defined |
| 5. Implement | backend/frontend-engineer | Changed files and focused tests | Narrow checks pass |
| 6. Security | security-reviewer | Findings and verified fixes | No open high finding |
| 7. Verify | qa-engineer | Verification report | Acceptance covered, residual risk named |
| 8. Review | code-reviewer | Review report | No blocker finding |
| 9. Integrate | git-workflow | Focused commits, verified ref | Remote and checks confirmed |

## Gates

- Do not implement before acceptance criteria exist.
- Do not verify before the contract and implementation agree.
- Do not merge with an unverified authorization or migration path.
- Do not close with a skipped verification stage unless an owner accepts the risk.

## Parallel lanes

Safe: backend and frontend against an agreed contract, documentation against verified behavior.
Unsafe: two agents editing the same contract or shared component, or QA before the build is stable.

## Artifacts

Requirement matrix, task plan, contract delta, diff, test results, verification report, review report, commit refs.

## Failure handling

Preserve the failing output, return to the earliest stage whose assumption is false, and re-run the affected gate plus adjacent integration checks.

## Completion

All required stages accepted, checks pass on the integrated tree, review has no blocker, and residual risk has an owner.
