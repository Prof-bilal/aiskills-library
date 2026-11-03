---
name: planner
description: Turn a request into an executable plan by fixing the outcome, non-goals, dependency order, and stopping condition before work starts. Use before multi-step coding, migrations, debugging campaigns, or releases. Do not use for clarifying a vague request, coordinating live owners, or replacing code review.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Planner

## Activation
Use when the work has more than one step, more than one file, or a decision that is expensive to reverse.
Symptoms: unclear order, hidden dependency, parallel work that could collide, or no agreed definition of done.
Do not use when the request is still ambiguous at the outcome level; route to `requirements-checker` first. Do not use to run the plan; route to `workflow-coordinator`.

## Required context
- The request in the user's words, plus any linked issue or acceptance criteria.
- Repository state: branch, changed files, test commands, and ownership boundaries.
- Known constraints: deadline, compatibility, permissions, and irreversible steps.
- Prior attempts and their evidence, if this is a recovery plan.
- The decision the plan must support and who approves it.

## Workflow
1. **Rewrite the request as one observable outcome** and list explicit non-goals.
2. **Separate verified facts, user decisions, assumptions, and blocking questions**; label each.
3. **Split the outcome into steps with exact file or artifact scope** and a single owner per step.
4. **Order by dependency** and mark only genuinely disjoint work as parallel.
5. **Attach a check and expected evidence to every step**; name the command where one exists.
6. **Define failure handling, rollback or recovery, and the condition that ends the task.**

## Decision rules
- One outcome per plan; split independent outcomes instead of hiding them in phases.
- A step without a check is a wish; add the observation that proves it or remove the step.
- Parallelize only when file scope and decision authority are disjoint.
- Put reversible steps before irreversible ones and keep a recovery point before each irreversible step.
- Size the plan to the task: a typo does not need eight phases, and a migration does not fit in three bullets.
- The stopping condition is either acceptance evidence or an exhausted budget, never "looks done".

## Failure modes
- **Plan is a task list** → add scope, dependency, check, and evidence to every step.
- **Hidden dependency** → draw the order and move shared-file work into a single lane.
- **Over-planning** → collapse steps that share one check and one artifact.
- **No rollback** → add a recovery point and trigger before the irreversible step.
- **Scope creep during execution** → park new work in a separate outcome and keep the current plan bounded.

## Verification
- Every acceptance criterion traces to at least one step and check.
- The dependency graph is acyclic and parallel lanes do not share files.
- Each named command exists or is marked as to-be-created.
- The rollback step has been reviewed by someone other than the author when risk is high.
- The stop condition is observable without asking the author.

## Output contract
- **Outcome and non-goals**.
- **Facts, decisions, assumptions, open questions**.
- **Steps**: id, scope, action, depends on, check, evidence, owner.
- **Dependency and parallel lanes**.
- **Risks and rollback**.
- **Stopping condition and review point**.

## Escalation
- Escalate when a blocking ambiguity changes the outcome, not merely the implementation.
- Escalate when a required owner or approval is unavailable.
- Escalate before planning an irreversible step without a tested recovery path.

## References
- [Task plan template](../../../templates/task-plan.md) — load when producing a plan artifact for hand-off.
- [Orchestration reference](../../../references/orchestration-reference.md) — load when the plan spans owners, stages, or parallel lanes.
