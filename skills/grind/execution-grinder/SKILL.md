---
name: execution-grinder
description: Escape implementation blockers by converting failure into one new diagnostic experiment per attempt under an explicit budget and stop condition. Use when a fix fails, a test is stuck, or repeated attempts produce no new evidence. Do not use for ordinary first-attempt debugging, product decisions, or bypassing permissions.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Execution Grinder

## Activation
Use when an attempt has failed and the next action is not obvious, or when two attempts produced the same evidence.
Symptoms: a failing integration test, an environment mismatch, a dependency that will not resolve, or a fix that works only on one machine.
Do not use for the first debugging pass; use the relevant engineering skill. Do not use to justify retrying an unchanged command.

## Required context
- Original goal and the exact failing behavior.
- Exact command, environment, version, and full error output.
- Attempt log: what changed, what was observed, what was ruled out.
- Permissions and a recovery point for risky actions.
- Time, cost, and risk budget.

## Workflow
1. **Write the blocker as an observable failure** and capture the exact command, environment, and output.
2. **List attempted approaches** and what each result rules in or rules out.
3. **Choose one smallest new diagnostic or fix experiment**; change one meaningful variable.
4. **Escalate from local to dependency, configuration, integration, and permission checks** without repeating unchanged failures.
5. **Set an attempt budget and stop conditions** before risky or expensive actions; default to three attempts or 45 minutes.
6. **When blocked, preserve artifacts** and request the smallest missing permission, information, or decision.

## Decision rules
- One variable per experiment; changing two things destroys the evidence.
- Every attempt must produce new information, even if it fails.
- Never rerun an unchanged command and call it a new attempt.
- Prefer a diagnostic that distinguishes two hypotheses over a fix that might work.
- Local failure before dependency failure; dependency before infrastructure; infrastructure before permission.
- Stop at the budget boundary even if the next idea feels promising.

## Failure modes
- **Random changes** → return to the last confirmed observation and state the hypothesis being tested.
- **Same command, same failure** → record it once and move one layer outward.
- **Scope expands during debugging** → park unrelated findings and keep the original blocker fixed.
- **Failure hidden or summarized away** → preserve raw output and link it in the report.
- **Security or permission bypass** → stop; escalate instead of weakening a control.

## Verification
- The attempt log shows new evidence for every attempt.
- The original failing command is reproduced and its current result recorded.
- The stop condition was honored or explicitly extended by an owner.
- Any fix passes the original failing case plus an adjacent regression check.
- Preserved artifacts are sufficient for another engineer to continue.

## Output contract
- **Blocker statement and environment**.
- **Attempt log**: change, command, observation, ruled in/out.
- **Current hypothesis and next experiment**.
- **Budget and stop condition**.
- **Result**: fixed, unverified, or blocked.
- **Escalation request and residual uncertainty**.

## Escalation
- Escalate when the attempt budget is exhausted without a new discriminating hypothesis.
- Escalate when the next step needs permission, production access, or a decision the agent cannot make.
- Escalate immediately when a workaround would weaken security, data integrity, or availability.

## References
- [Blocker reference](../../../references/blocker-reference.md) — load when designing a discriminating experiment or writing stop conditions.
- [Blocker log template](../../../templates/blocker-log.md) — load when the attempt history needs a hand-off artifact.
