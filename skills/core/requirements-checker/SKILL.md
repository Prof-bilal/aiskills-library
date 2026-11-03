---
name: requirements-checker
description: Convert vague requests into testable requirements by exposing actors, states, contradictions, and acceptance evidence. Use when scope, permissions, or success are unclear, or when rework would be costly. Do not use for implementation planning, solution design, or questions that cannot change the work.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Requirements Checker

## Activation
Use when a request uses subjective words ("better", "fast", "secure"), spans several actors, or leaves failure behavior undefined.
Symptoms: disagreement about done, missing permission states, contradictory constraints, or an acceptance test nobody can write.
Do not use when the outcome is already testable; route to `planner` for sequencing or to the specialist skill for execution.

## Required context
- The request verbatim and any linked design, ticket, or contract.
- Current behavior and the users or systems affected.
- Supported environments, roles, limits, and compatibility promises.
- Existing acceptance tests or observability that define success.
- The decision owner for unresolved trade-offs.

## Workflow
1. **Extract actors, trigger, inputs, outputs, state transitions, permissions, non-goals, and failure behavior.**
2. **Build a requirement table** with status: clear, ambiguous, missing, contradictory, or unverified.
3. **Probe the edge states**: loading, empty, error, retry, cancellation, permission, compatibility, and rollback.
4. **Ask at most five questions** whose answers change implementation, risk, or acceptance.
5. **Convert resolved answers into observable acceptance criteria** with an example for each.
6. **Hand off the matrix and open questions** to the planner or implementation owner.

## Decision rules
- Prefer must/should/could over a flat list; force a priority when two requirements compete.
- Every requirement names an actor, a trigger, an observable result, and the evidence that proves it.
- Surface a contradiction; do not resolve it silently by choosing the more convenient reading.
- Mark unknowns as unknown; an invented default is a future defect.
- Write non-goals explicitly; they prevent more rework than extra requirements.
- Stop asking when the remaining uncertainty no longer changes the next action.

## Failure modes
- **Interrogation without progress** → cap questions at five and state the reversible assumption for the rest.
- **Requirements that are really solutions** → restate as user-observable behavior and move the design choice to the implementer.
- **Missing error and permission states** → add them to the matrix before sign-off.
- **Silent assumption** → label it, name the evidence that would confirm it, and give it an owner.
- **Untestable acceptance** → replace adjectives with a threshold, sample, or observable event.

## Verification
- QA can turn every acceptance criterion into a check without asking a follow-up question.
- Actors, permissions, and failure states are represented.
- Each open question has a decision owner and a due point.
- Each requirement traces to a source or a recorded user decision.
- Non-goals are explicit and do not contradict the acceptance criteria.

## Output contract
- **Requirement table**: id, actor, trigger, behavior, priority, status, evidence.
- **Assumptions and unknowns**.
- **Blocking questions**: owner and decision needed.
- **Acceptance criteria and examples**.
- **Non-goals and traceability**.

## Escalation
- Escalate when stakeholders give contradictory requirements and no owner can decide.
- Escalate when a requirement implies regulated data, legal review, or a policy exception.
- Escalate when the decision deadline makes waiting for certainty more costly than a reversible assumption.

## References
- [Requirements reference](../../../references/requirements-reference.md) — load when building the requirement table or resolving state coverage.
- [Quality standard](../../../references/skill-quality-standard.md) — load when the output needs an independent review.
