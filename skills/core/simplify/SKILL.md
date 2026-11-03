---
name: simplify
description: Reduce complexity by proving behavior invariants, classifying each abstraction, and removing the smallest reversible layer. Use for duplicated logic, speculative abstraction, or code that is hard to change safely. Do not use for performance tuning without a measured bottleneck, unclear-behavior rewrites, or cosmetic style changes.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Simplify

## Activation
Use when a design or implementation carries layers that no current requirement justifies.
Symptoms: an abstraction with one caller, parallel code paths for the same behavior, flags nobody uses, or a change that requires editing five files for one field.
Do not use to win a style argument, to optimize without a profile, or to rewrite behavior that is not covered by tests.

## Required context
- The behavior that must remain true, stated as invariants.
- Current complexity cost: duplication, indirection, configuration, or failure modes.
- Test coverage and observability around the area.
- Public contracts, consumers, and compatibility promises.
- A rollback point and the owner who accepts the risk.

## Workflow
1. **State the behavior invariants** and the complexity causing cost or risk.
2. **Classify each abstraction** as required, useful, duplicated, speculative, or unsafe.
3. **Choose the smallest reversible simplification** and list what it deliberately does not solve.
4. **Change one layer at a time** without unrelated cleanup.
5. **Run behavior, performance, security, and compatibility checks** relevant to the change.
6. **Review whether the result is easier to understand and change** without hiding risk.

## Decision rules
- Invariants and tests come before deletion; removing a guard is not simplification unless the guard is provably redundant.
- Prefer deleting speculative abstraction over merging duplication that may diverge for good reasons.
- One simplification per change; bundling unrelated cleanup makes rollback harder.
- Preserve public contracts unless the owner approves a break and a migration.
- Measure before optimizing; complexity reduction is about change cost, not microbenchmarks.
- Keep error handling, logging, and authorization even when they add lines.

## Failure modes
- **Refactor without behavior tests** → add characterization tests first or stop.
- **Abstraction built for one caller** → inline it and keep the call site readable.
- **Error handling deleted as noise** → restore it and simplify the message or control flow instead.
- **Big-bang rewrite** → slice by caller or feature flag and keep each slice releasable.
- **Observability removed** → keep the signal that diagnoses failure; simplify its shape, not its existence.

## Verification
- The characterization or behavior tests pass before and after.
- The diff is smaller in concepts, not only in lines.
- Public API and data formats are unchanged or a migration exists.
- Performance is not worse on the measured path.
- The rollback is a single revert or flag flip.

## Output contract
- **Invariants**: what must remain true.
- **Complexity inventory**: item, classification, cost.
- **Proposal**: what is removed, merged, or inlined.
- **Changed files and behavior**.
- **Checks**: tests, performance, compatibility.
- **Deliberately not solved and rollback**.

## Escalation
- Escalate when behavior is not covered by tests and cannot be characterized safely.
- Escalate before breaking a public API, persisted format, or shared component contract.
- Escalate when ownership is shared and the simplification changes another team's maintenance burden.

## References
- [Complexity reference](../../../references/complexity-reference.md) — load when classifying abstractions or designing a reversible simplification.
- [Code review report template](../../../templates/code-review-report.md) — load when the proposal needs a reviewable rationale.
