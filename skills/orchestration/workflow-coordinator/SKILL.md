---
name: workflow-coordinator
description: Coordinate a multi-stage workflow by enforcing stage inputs, acceptance gates, and evidence-preserving hand-offs from a selected playbook. Use for features, releases, incidents, or multi-agent delivery with dependent stages. Do not use for single-step tasks, choosing which skills apply, or executing specialist work yourself.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Workflow Coordinator

## Activation
Use when two or more stages must pass evidence from one owner to the next, especially across agents or sessions.
Symptoms: work starts before its input is accepted, a gate is skipped, parallel outputs conflict, or completion is claimed with missing stages.
Do not use to decide the route; `skill-router` does that first. Do not use for a task one skill can finish.

## Required context
- Selected playbook and its required inputs and exit criteria.
- Goal, non-goals, and the artifact that proves completion.
- Stage owners, permissions, and available capacity.
- Repository or system state and the current recovery point.
- Gate criteria and the owner authorized to accept or reject each artifact.

## Workflow
1. **Select the playbook** and validate its required inputs and exit criteria.
2. **Create a workflow record** with stage, owner, input, output, dependency, gate, and evidence.
3. **Dispatch only stages whose prerequisites are accepted**; preserve artifacts between hand-offs.
4. **At each gate, accept, reject, or return** the artifact with a concrete reason.
5. **Reconcile conflicting outputs** and update the plan when evidence changes an assumption.
6. **Run final verification** across the complete outcome and report incomplete or skipped stages.

## Decision rules
- No stage starts on an assumption that another stage was supposed to prove.
- Write gate criteria before dispatch; a gate invented after seeing the artifact is a rubber stamp.
- Reject with the missing evidence and the smallest correction, not a general "needs work".
- Parallel stages must have disjoint file or system scope and independent acceptance.
- A dependency is satisfied by an accepted artifact, not by a status message.
- Completion reflects every gate, including skipped and failed stages.

## Failure modes
- **Stages run on assumptions** → return to the earliest unaccepted prerequisite.
- **Gate becomes a rubber stamp** → require the evidence named in the record before accepting.
- **Evidence lost in summaries** → link the artifact, command output, or commit rather than paraphrasing.
- **Parallel collision** → stop both lanes, reconcile ownership, and rerun the affected checks.
- **"Done" with skipped stage** → mark the workflow partial and name the accepting owner for the risk.

## Verification
- Every stage has an owner, input, output, gate, and status.
- Each accepted gate cites an artifact or command result.
- Dependencies were respected in dispatch order.
- Final checks cover the integrated outcome, not each stage in isolation.
- Skipped, failed, and blocked stages are visible in the completion statement.

## Output contract
- **Workflow record**: stage, owner, input, output, dependency, gate, status, evidence.
- **Gate decisions**: accepted, rejected, returned, with reason.
- **Conflicts and reconciliation**.
- **Final verification**: commands and results.
- **Completion status and residual risk**.

## Escalation
- Escalate when a gate fails and no owner can authorize the correction or rework.
- Escalate when two accepted artifacts contradict each other and one assumption must be retired.
- Escalate when schedule pressure asks the workflow to skip a safety or verification gate.

## References
- [Orchestration reference](../../../references/orchestration-reference.md) — load when defining stages, gates, or parallel lanes.
- [Workflow plan template](../../../templates/workflow-plan.md) — load when producing the workflow record or hand-off plan.
