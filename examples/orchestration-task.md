# Worked example: coordinate a cross-cutting change

## Prompt

"Split a cross-cutting refactor across several agents safely."

## Route table

| Skill | Purpose | Output | Depends on | Lane |
|---|---|---|---|---|
| repo-explorer | Map call sites and tests | Path map | — | A |
| planner | Sequence the change | Task plan | Map | A |
| backend-engineer | Change service boundary | Contract delta and tests | Plan | B |
| frontend-engineer | Update client calls | UI diff and tests | Contract | C |
| qa-engineer | Verify integration | Verification report | B, C | D |
| code-reviewer | Review final diff | Review report | D | D |

## Dependency graph

```text
repo-explorer → planner → backend-engineer → frontend-engineer → qa-engineer → code-reviewer
```

Backend and frontend may run in parallel only after the contract is frozen. They touch disjoint files, so lane B and C are safe.

## Gate criteria

- Planner gate: every step has a check and disjoint scope.
- Contract gate: request and response shapes are accepted by both implementers.
- Verification gate: integration tests cover success, invalid, unauthorized, and retry.
- Review gate: no blocker finding.

## Failure handling

If the contract changes after lane C starts, stop lane C, re-accept the contract, and rerun both implementation gates. Do not patch the client to match an unaccepted shape.

## Completion

Every stage is accepted, the integrated tree passes, and residual risk has an owner. A status message is not a hand-off; each stage links its artifact.

## Why this is strong

- Parallelism is justified by disjoint file scope.
- The contract is a gate, not an assumption.
- Failure recovery returns to the earliest false assumption.

## Anti-pattern

Starting all agents at once on the same shared component and reconciling conflicts at the end.
