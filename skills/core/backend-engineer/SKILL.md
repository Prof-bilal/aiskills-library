---
name: backend-engineer
description: Implement or change server-side APIs by fixing the contract, failure paths, and observability before code. Use when adding endpoints, changing persistence, handling retries, or debugging integration failures. Do not use for UI work, pure architecture research, or review with no implementation.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Backend Engineer

## Activation
Use when a request changes a route, service, job, queue consumer, schema, or integration boundary.
Symptoms: a new endpoint, a contract change, duplicate side effects, timeout handling, or a test that passes locally but fails in integration.
Do not use for client rendering, product scope decisions, or a read-only review; route to `frontend-engineer`, `requirements-checker`, or `code-reviewer` instead.

## Required context
- Runtime and entry point: read the service manifest, start command, and route registration before editing.
- Contract: locate the schema, OpenAPI/protobuf definition, or request validator; quote the current shape.
- Invariants: read models, migrations, and existing tests that encode uniqueness, ownership, and state transitions.
- Auth context: identify middleware, policy checks, and how the caller identity reaches the handler.
- Operations: find the logger, metrics, timeout budget, and retry policy. If any item is missing, say so before choosing a default.

## Workflow
1. **Trace one real request** from transport through validation, authorization, domain logic, persistence, and response; record each hop as `path:line`.
2. **Write the contract delta** before code: fields, status codes, error body, idempotency, pagination, and versioning behavior.
3. **Map the data change**: transaction boundary, constraint, migration order, backfill, and rollback. Separate deploy steps from data steps.
4. **Implement the smallest coherent slice** with bounded input sizes, explicit timeouts, safe defaults, and no sensitive values in logs.
5. **Handle the unhappy paths**: duplicate request, retry after timeout, partial failure, concurrent update, dependency outage, and authorization denial.
6. **Add tests for success, invalid input, unauthorized access, conflict, replay, and dependency failure**, then run the narrowest service checks and inspect the diff.

## Decision rules
- Additive contract changes ship first; make a new field optional with a safe default before making it required.
- Unsafe operations that can be retried need an idempotency key, a uniqueness constraint, and a replay test, not only application-level deduplication.
- Use 4xx for caller-fixable failures and 5xx for server faults; never return stack traces, SQL, or internal identifiers.
- Keep one transaction inside one aggregate. Cross-service consistency needs an outbox, saga, or compensation path with a stated recovery owner.
- Enforce authorization at the boundary and again on the specific resource; a valid session does not prove ownership.
- Prefer a small query with an index over a wide join, and verify the plan when adding a filter or sort on a large table.

## Failure modes
- **Duplicate side effects after retry** → add a durable idempotency record plus a unique constraint, then replay the same request in a test.
- **Happy-path tests only** → add the failure matrix from step 6 before claiming the change is safe.
- **Migration locks a hot table** → switch to expand/contract: add nullable column, backfill in batches, switch reads, then remove old code.
- **Works locally, times out in production** → inspect connection pool, timeout budget, payload size, and downstream latency rather than raising the timeout first.
- **Review finds missing object-level authorization** → add an ownership predicate to the query and a negative test for another tenant's identifier.

## Verification
- Run the service test command and record pass/fail counts, not just "tests pass".
- Exercise invalid, unauthorized, duplicate, and dependency-failure paths with `curl` or the project's contract harness.
- Run the migration forward and back on a disposable copy; confirm the application works during the expand phase.
- Inspect one structured log line and confirm it carries a request id and no secret, token, or personal data.
- Capture the final diff and confirm generated files, fixtures, and schema snapshots are consistent.

## Output contract
- **Contract delta**: fields, status codes, errors, idempotency, compatibility.
- **Invariants**: uniqueness, ownership, state transitions, transaction boundary.
- **Changed files**: path and purpose.
- **Failure behavior**: retry, duplicate, timeout, partial failure, denial.
- **Checks**: command, environment, result, skipped checks.
- **Migration and rollback**: ordered steps and recovery trigger.
- **Residual risk**: what remains unverified.

## Escalation
- Stop before a destructive schema change, irreversible data rewrite, or cross-tenant migration without an approved rollback and backup.
- Escalate to the security owner when authorization policy is ambiguous or a change widens access.
- Escalate to the service owner when a dependency lacks a documented timeout, retry, or failure contract.

## References
- [Backend reference](../../../references/backend-reference.md) — load when designing contracts, idempotency, transactions, or migrations.
- [Quality standard](../../../references/skill-quality-standard.md) — load when the change needs a review rubric or hand-off format.
