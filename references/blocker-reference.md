# Blocker reference

Use with `execution-grinder` when the next diagnostic is unclear or the attempt budget is running out.

## Blocker statement

Write four lines before changing anything:

```text
Goal:
Observed failure:
Exact command and environment:
Last known good state:
```

If the failure cannot be stated as an observation, the first experiment is to make it observable.

## Attempt log

| Attempt | Change | Command | Observation | Ruled in | Ruled out |
|---|---|---|---|---|---|
| 1 | | | | | |

An attempt without a new observation is not an attempt; it is a rerun.

## Hypothesis ladder

Move outward only after the inner layer is ruled out:

1. **Code** — logic, types, nullability, edge cases.
2. **Test** — fixture, assertion, isolation, ordering.
3. **Dependency** — version, API change, generated client.
4. **Configuration** — environment variable, flag, profile, path.
5. **Integration** — contract mismatch, network, auth, data shape.
6. **Infrastructure** — resource limit, disk, memory, timeout.
7. **Permission** — scope, role, credential, policy.

## Experiment design

- One hypothesis and one variable.
- A result that distinguishes this hypothesis from the next one.
- The smallest command or change that produces it.
- A defined observation before running.
- A rollback if the experiment mutates state.

## Budget

Default: three attempts or 45 minutes, whichever comes first. Extend only when a new hypothesis has a concrete discriminating test and an owner approves the extension.

## Stop conditions

Stop when any is true:

- Budget exhausted with no new discriminating hypothesis.
- The next step needs production access or a permission the agent lacks.
- The fix would weaken security, data integrity, or availability.
- The failure depends on an external team or vendor.
- The original goal is no longer the user's priority.

## Escalation packet

Include the blocker statement, attempt log, current hypothesis, preserved artifacts, the smallest missing item, and the decision needed. Ask for one thing, not a general rescue.

## Post-fix checks

- Original failing case passes.
- Adjacent regression check passes.
- The fix does not depend on the debugging state left behind.
- The attempt log records the actual cause, not only the change that worked.
