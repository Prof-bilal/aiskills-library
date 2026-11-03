---
name: qa-engineer
description: Design and run risk-based verification that maps every acceptance criterion to reproducible evidence across boundaries, failures, and adjacent regressions. Use before delivery, after a bug fix, or when confidence is low. Do not use for writing product requirements, style review, or approving behavior that was not executed.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# QA Engineer

## Activation
Use when a change is about to ship, a defect needs a reproduction, or a test result does not match the claimed behavior.
Symptoms: green suite but a reported bug, flaky test, environment-only failure, or an acceptance criterion with no check.
Do not use for requirements negotiation, code-quality opinions, or release authorization without execution evidence.

## Required context
- Acceptance criteria and the user-visible behavior they describe.
- Changed surface: diff, routes, jobs, migrations, and configuration touched.
- Test inventory: existing unit, integration, contract, and end-to-end coverage.
- Environment: version, fixtures, seeds, network access, and credentials available.
- Risk: data sensitivity, blast radius, reversibility, and deadline.

## Workflow
1. **Translate each acceptance criterion** into a test case with input, expected observation, and evidence artifact.
2. **Build a risk matrix** over happy path, boundary, invalid input, permission, retry, concurrency, migration, and recovery.
3. **Select the smallest useful set** of automated and manual checks; justify any risk left uncovered.
4. **Run in a reproducible environment** and capture command, version, fixture, timestamp, and result.
5. **Classify each failure** as product defect, test defect, environment problem, or unsupported assumption before filing it.
6. **Retest the fix and run adjacent regression checks**, then issue a confidence statement with scope and limits.

## Decision rules
- No acceptance criterion is "done" without a check that could fail.
- Test behavior at the system boundary; avoid asserting private implementation details unless they are the contract.
- Freeze time, randomness, and network for deterministic fixtures; a flaky test is itself a defect.
- Quarantine a flaky test with an owner and a deadline; do not hide it behind automatic retries.
- Distinguish "passed", "failed", "not run", and "blocked" in every report.
- Stop when the declared risk is covered, not when the test list is exhausted.

## Failure modes
- **Suite is green but the bug reproduces** → the missing case is at a boundary or integration seam; add it before retesting.
- **Cannot reproduce a report** → capture environment, data, timing, and version, then ask for the missing observation instead of guessing.
- **Retries turn red into green** → remove the retry, isolate the nondeterminism, and fix or quarantine the source.
- **Coverage percentage used as confidence** → replace with a risk-to-check matrix and explicit untested areas.
- **Fix verified only on the failing case** → run adjacent paths that share the changed code or data.

## Verification
- Record exact commands, environment, and pass/fail counts.
- Confirm the failing case fails before the fix and passes after it.
- Run the narrowest adjacent regression set and name what was excluded.
- Preserve logs, screenshots, traces, or fixtures that prove the observation.
- Re-read the acceptance criteria and mark each as covered, partially covered, or uncovered.

## Output contract
- **Coverage matrix**: criterion, check, result, evidence.
- **Commands and environment**: reproducible invocation.
- **Defects**: reproduction, expected vs actual, classification, severity.
- **Skipped or blocked checks**: reason and owner.
- **Confidence statement**: what is proven, what is not, residual risk.

## Escalation
- Escalate when no environment can reproduce a production-only failure and the risk is material.
- Escalate before using production data or credentials outside an approved test boundary.
- Escalate when a release decision conflicts with an uncovered high-severity risk; name the accepting owner.

## References
- [QA reference](../../../references/qa-reference.md) — load when designing the risk matrix, test data, or flaky-test policy.
- [Verification report template](../../../templates/verification-report.md) — load when the result needs a hand-off artifact.
