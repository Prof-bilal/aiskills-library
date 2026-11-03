# Requirements reference

Use with `requirements-checker` when building the matrix or writing acceptance criteria.

## Requirement table schema

| Field | Meaning |
|---|---|
| id | Stable key for traceability |
| actor | Person or system that triggers the behavior |
| trigger | Event, input, or schedule |
| behavior | Observable result, not implementation |
| priority | Must, should, could |
| status | Clear, ambiguous, missing, contradictory, unverified |
| evidence | Source, decision, or test that proves it |
| owner | Decision owner for unresolved items |

## State coverage

For each requirement, check only the states that apply:

- Initial, loading, success, empty.
- Validation error, server error, timeout, retry.
- Cancellation, partial completion, resume.
- Permission denied, expired session, revoked access.
- Compatibility with an older client or stored data.
- Rollback or compensation.

Missing states are requirements gaps, not implementation details.

## Choosing questions

A question earns its place only if a different answer changes one of:

- The implementation approach.
- The acceptance test.
- The risk or compliance posture.
- The release scope.

Cap at five. For each unasked uncertainty, record a reversible assumption and an owner.

## Acceptance criteria

Use a fixed shape:

```text
Given <precondition>
When <action>
Then <observable result>
```

Good: "Given a member of tenant A, when they request tenant B's invoice id, then the response is 404 and no invoice data is returned."

Weak: "Authorization works correctly."

Add one example per criterion and one negative example where the risk warrants it.

## Priority and conflict

- **Must** — release cannot ship without it.
- **Should** — important, with a named deferral owner.
- **Could** — explicitly out of the current scope.

When two musts conflict, stop and escalate. Do not resolve by quietly dropping one.

## Traceability

Every acceptance test names a requirement id. Every requirement id names a source or a recorded decision. A requirement with neither is an assumption and must be labeled.

## Non-goals

Write at least one non-goal for every ambiguous request. Non-goals prevent more rework than extra requirements because they stop well-intentioned scope expansion.

## Hand-off

Pass the matrix, assumptions, blocking questions, acceptance criteria, examples, and non-goals to the planner. Do not pass a solution design unless the user asked for one.
