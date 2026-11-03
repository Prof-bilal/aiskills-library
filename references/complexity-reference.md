# Complexity reference

Use with `simplify` when classifying abstractions or designing a reversible simplification.

## Classification

| Class | Test | Action |
|---|---|---|
| Required | A current requirement or contract needs it | Keep |
| Useful | Removes real duplication or isolates a volatile boundary | Keep, document |
| Duplicated | Same behavior in several places with no planned divergence | Merge |
| Speculative | Built for a use case that does not exist | Remove |
| Unsafe | Hides a failure, bypasses a control, or obscures ownership | Fix before simplifying |

## Complexity signals

- One implementation with one caller and a pass-through interface.
- Configuration flags that are always on or always off.
- Parallel code paths for the same behavior.
- Layers that only forward arguments.
- A change that requires editing several files for one field.
- Tests that assert wiring instead of behavior.
- Abstractions named after patterns rather than domain concepts.

## Invariants first

Write the behavior that must remain true:

- Inputs accepted and rejected.
- Outputs and error shapes.
- Ordering, idempotency, and retry behavior.
- Authorization and tenant boundaries.
- Persistence format and compatibility.
- Observability signals used by operators.

If an invariant has no test, add a characterization test before deleting code.

## Reversible simplification

1. Pick one layer or one caller path.
2. Add or confirm the behavior test.
3. Make the smallest deletion or inline.
4. Run the tests and the narrowest integration check.
5. Keep the change revertible by one commit or one flag.
6. Record what was deliberately not simplified.

## What not to simplify away

- Error handling that prevents silent data loss.
- Authorization checks, even when they look redundant.
- Logging or metrics used to diagnose failure.
- Input validation at a trust boundary.
- Compatibility shims that protect deployed clients.

## Measuring improvement

Prefer change-cost measures over line count:

- Files and concepts a new contributor must learn.
- Number of call sites for a change.
- Number of states or branches.
- Time to run the relevant tests.
- Incidents caused by the area.

## Review questions

1. What requirement justifies this abstraction today?
2. What happens if we delete it and a caller needs it next month?
3. Is the behavior covered by a test that can fail?
4. Does the simpler version hide a failure or a security control?
5. Can this be reverted in one step?
