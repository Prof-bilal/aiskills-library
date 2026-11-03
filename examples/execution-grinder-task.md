# Worked example: blocked integration test

## Prompt

"The implementation is blocked by a failing integration test."

## Route

`execution-grinder` → `repo-explorer` → `qa-engineer`

- Grinder: convert the failure into evidence and a bounded experiment.
- Explorer: locate the fixture, service wiring, and test command.
- QA: classify the failure and verify the fix at the boundary.

## Blocker statement

- Goal: checkout endpoint returns 201 and creates one order.
- Observed: test fails with 409 on the second request.
- Command: `npm run test:integration -- checkout`
- Last known good: previous commit passes the same test.

## Attempt log excerpt

| # | Change | Observation | Ruled in | Ruled out |
|---|---|---|---|---|
| 1 | Re-ran test | Same 409 | Deterministic | Flake |
| 2 | Logged request id | Two ids for one test | Duplicate submission | Server bug |
| 3 | Checked fixture | Fixture retries on timeout | Test defect | Product defect |

## Fix

The fixture retried a request that had already succeeded after a slow response. Add an idempotency key to the fixture request and assert one order row.

## Verification

```bash
npm run test:integration -- checkout
npm run test:integration -- checkout --repeat 5
```

Both pass; database contains one order.

## Why this is strong

- Every attempt produced new evidence.
- The failure was classified before changing product code.
- The fix addresses the cause, not the symptom.
- The stop condition was never reached, so no unnecessary escalation.

## Anti-pattern

Rerunning the same command three times, then raising the timeout and declaring it fixed.
