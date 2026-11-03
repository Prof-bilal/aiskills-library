---
name: skill-router
description: Route a request to the smallest set of skills by classifying the deliverable, then define dependency order, parallel lanes, and hand-off artifacts. Use when work spans domains or stages, or when several skills could apply. Do not use for executing the work, planning a single-skill task, or coordinating an already-approved workflow.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Skill Router

## Activation
Use when a request could plausibly invoke three or more skills, or when the correct starting skill is unclear.
Symptoms: implementation and review mixed together, research requested as coding, or parallel work proposed on the same files.
Do not use when one skill's description clearly matches; invoke that skill directly. Do not use to run the plan; hand it to `workflow-coordinator`.

## Required context
- The user's goal and primary deliverable, not the requested activity.
- Repository areas and files likely touched.
- Risk level, permissions, and external dependencies.
- Available skills and their exclusions.
- Expected hand-off artifacts and the final verifier.

## Workflow
1. **Classify the request** as idea, research, design, implementation, review, release, or recovery.
2. **Name the primary deliverable** and select only specialist skills that materially affect it.
3. **Mark dependencies**: inspect before edit, contract before implementation, implementation before verification.
4. **Separate safe parallel work** from work that shares files, decisions, or assumptions.
5. **Define the exact artifact** each skill returns and the owner of final reconciliation.
6. **Reject over-routing, missing verification, permission mismatches, and circular dependencies.**

## Decision rules
- The deliverable decides the route; "research" in a coding request may still be `repo-explorer`.
- Prefer the smallest set that covers the risk; a fifth specialist needs a stated gap it fills.
- Exclusions matter: `planner` sequences, `workflow-coordinator` runs stages, `skill-router` chooses between them.
- Inspect-before-edit is mandatory when the repository is unfamiliar.
- Parallel lanes must not share files or unresolved decisions.
- Every route ends with a verifier and a named completion artifact.

## Failure modes
- **Route everything** → remove skills whose output nobody consumes and state why each remaining skill is needed.
- **No verifier** → add `qa-engineer` or `code-reviewer` and name the evidence required.
- **Parallel shared-file edits** → move them into one lane or split by file ownership.
- **Skill exceeds authority** → route the approval or destructive step to its owner.
- **Router starts executing** → stop and hand the routing table to the coordinator.

## Verification
- Every selected skill has a distinct purpose and a consumed output.
- The dependency graph is acyclic and parallel lanes are disjoint.
- Exclusions explain the nearest competing skill.
- Hand-off artifacts and the final verifier are named.
- No selected skill requires authority the request does not grant.

## Output contract
- **Route**: skill, purpose, input, output, depends on, lane.
- **Excluded skills and reason**.
- **Dependency graph and parallel lanes**.
- **Hand-off artifacts and verifier**.
- **Routing risks and assumptions**.

## Escalation
- Escalate when the primary deliverable is ambiguous after one clarifying pass.
- Escalate when no available skill covers a required capability; name the gap.
- Escalate when ownership or permission conflicts make a proposed parallel lane unsafe.

## References
- [Orchestration reference](../../../references/orchestration-reference.md) — load when building the routing table, dependency graph, or hand-off contracts.
- [Progressive disclosure](../../../references/progressive-disclosure.md) — load when deciding which skill and resource to load first.
