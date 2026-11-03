---
name: code-reviewer
description: Review a diff for correctness and regressions by tracing each changed behavior into callers, data, and tests, then ranking findings by evidence. Use for pull requests, pre-merge checks, or risky refactors. Do not use for security-only audits, product ideation, or rewriting the author's code unasked.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Code Reviewer

## Activation
Use when a diff is proposed for merge, a refactor needs an independent check, or a change claims behavior that the tests do not show.
Symptoms: large diff with no description, deleted error handling, changed public contract, or tests that assert implementation details.
Do not use as a substitute for a security threat model or for style preferences already enforced by a formatter.

## Required context
- Task intent, linked issue, and the behavior the author claims to change.
- Complete diff, including deleted files, generated files, and lockfiles.
- Callers and data boundaries of every changed public symbol.
- Test inventory and the command that runs the relevant suite.
- Project conventions from `AGENTS.md`, contributing docs, and nearby code.

## Workflow
1. **Read the intent and the full diff**; list changed behaviors rather than changed lines.
2. **Trace each behavior** into callers, data boundaries, error paths, and compatibility surfaces.
3. **Check in order**: correctness, security, data integrity, performance, maintainability, then test quality.
4. **Reproduce high-confidence issues** with a focused command or minimal example when safe.
5. **Rank findings** as blocker, high, medium, low, or note; include `path:line`, impact, evidence, and fix direction.
6. **State coverage**: what was checked, what was not, and whether the change is ready, conditionally ready, or blocked.

## Decision rules
- Correctness outranks style; a preference without user impact is a note, not a blocker.
- Every finding needs a location, a consequence, and a reason it is wrong; "this is ugly" is not a finding.
- Check the unhappy paths and the deleted code first; regressions hide in removed guards and renamed callers.
- A test that cannot fail is worse than no test; verify at least one assertion would catch the regression.
- Do not expand scope into unrelated cleanup; record it separately.
- Approve only when the claimed behavior is covered by evidence you inspected.

## Failure modes
- **Style nit flood** → separate blocking findings from notes and cap notes to what affects maintenance.
- **Unreproduced claim** → mark it `unverified`, say what would confirm it, and do not block on speculation.
- **Caller impact missed** → search every usage of the changed symbol and inspect at least one real call path.
- **Rubber-stamp approval** → run the tests and read the diff; approval without execution is not review.
- **Review becomes a rewrite** → describe the smallest fix and let the author apply it unless they ask otherwise.

## Verification
- Run the relevant test command and record the result.
- Reproduce at least one blocker or high finding, or mark it as reasoned-only.
- Confirm no secrets, debug artifacts, or unrelated files entered the diff.
- Check CI status and note any failure that predates the change.
- Re-read the author's claim against the final diff and tests.

## Output contract
- **Verdict**: ready, conditionally ready, or blocked.
- **Findings**: severity, location, impact, evidence, fix direction.
- **Checked**: paths, tests, and commands.
- **Not checked**: gaps with reason.
- **Test gaps and residual risk**.

## Escalation
- Escalate when the diff is too large to review safely; ask for a split with a stated boundary.
- Escalate to the security owner for auth, crypto, file handling, or dependency changes beyond routine review.
- Escalate when CI is red for reasons unrelated to the change and merge policy requires a green run.

## References
- [Code review report template](../../../templates/code-review-report.md) — load when the review needs a structured hand-off.
- [Quality standard](../../../references/skill-quality-standard.md) — load when calibrating severity or review completeness.
