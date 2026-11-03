# QA reference

Use with `qa-engineer` when designing checks or writing a confidence statement.

## Risk matrix

Score likelihood (1–3) × impact (1–3); test highest first.

| Area | Typical risk | Minimum check |
|---|---|---|
| Core acceptance path | Wrong outcome | End-to-end or contract test |
| Boundaries | Off-by-one, empty, max size | Parameterized cases |
| Invalid input | Crash or silent accept | Negative tests |
| Authorization | Cross-user or cross-tenant access | Two-identity test |
| Retry and duplicate | Double side effect | Replay test |
| Concurrency | Lost update or race | Parallel request test |
| Migration | Data loss or downtime | Forward/back on a copy |
| Recovery | Cannot roll back | Rollback drill |
| Compatibility | Old client breaks | Contract or version test |

## Test case format

```text
id:
criterion:
precondition:
steps:
expected:
evidence:
priority:
```

A test case without an evidence field tends to become an assertion nobody can audit.

## Boundary checklist

- Empty, one, many, and maximum allowed.
- Minimum and maximum numeric values, plus one beyond each.
- Unicode, whitespace, very long strings, and null where optional.
- Duplicate submission and out-of-order arrival.
- Expired session, revoked permission, and wrong tenant.
- Slow dependency, timeout, and partial response.
- Restart during the operation.

## Test data

- Use deterministic fixtures; freeze time and randomness.
- Never copy production personal data into a lower environment.
- Generate the smallest dataset that exercises the risk.
- Reset state between cases; shared mutable fixtures hide ordering bugs.
- Record seed and version so a failure is reproducible.

## Flaky-test policy

1. Capture the failure with logs and the exact seed.
2. Reproduce without retries.
3. Classify: timing, shared state, network, nondeterministic data, or real race.
4. Fix the cause or quarantine with an owner and expiry.
5. Never mark a flaky test as passed because a rerun succeeded.

## Evidence capture

- Command, working directory, environment, and version.
- Pass/fail/skip counts.
- Relevant log lines or trace ids.
- Screenshot or recording for visual behavior.
- Artifact path for generated reports.

## Confidence statement

Use three parts:

1. **Proven** — criteria covered by executed checks.
2. **Not proven** — checks skipped, blocked, or partial.
3. **Residual risk** — what could still fail and who accepts it.

Avoid "looks good" and coverage percentages without a risk mapping.
