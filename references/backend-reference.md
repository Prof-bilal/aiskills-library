# Backend reference

Use with `backend-engineer` when the change involves a contract, persistence, or a failure path.

## Contract checklist

- [ ] Every field has a type, required/optional status, default, and validation rule.
- [ ] Error responses use one envelope: code, message, retryable flag, request id.
- [ ] Status codes are consistent: 400 invalid, 401 unauthenticated, 403 unauthorized, 404 absent, 409 conflict, 422 semantic, 429 limited, 5xx server.
- [ ] Pagination is stable under inserts; cursor beats offset for large or changing sets.
- [ ] Versioning or additive-only evolution is stated, with a removal date for deprecated fields.
- [ ] Limits exist for page size, payload size, upload size, and execution time.

## Idempotency pattern

1. Caller sends a unique key scoped to the operation and caller.
2. Server stores key, request hash, status, and response in the same transaction as the side effect.
3. A replay with the same key and same hash returns the stored response.
4. A replay with the same key and a different hash returns 409.
5. Expire keys after a window longer than the maximum retry horizon.

Do not deduplicate only in memory or only in the client; both fail across restarts and multiple instances.

## Transaction boundaries

- Keep one transaction inside one aggregate or service-owned set of rows.
- Do not hold a transaction open across a network call to another service.
- Use an outbox row written in the same transaction, then publish asynchronously.
- Use compensation for multi-step workflows; record the compensation owner.
- Set lock and statement timeouts; a stalled transaction is an availability incident.

## Migration sequence

| Phase | Action | Rollback |
|---|---|---|
| Expand | Add nullable column or new table; dual-write | Drop new object |
| Backfill | Batch update with throttle and progress metric | Stop backfill |
| Switch | Read from new path behind a flag | Flip flag |
| Contract | Stop writing old path; remove after soak | Restore from backup |

Never combine a destructive schema change and the code that stops using the old shape in one deploy.

## Observability fields

- request id, trace id, route, method, status, latency, caller identity class
- domain identifiers needed to diagnose, never secrets or full personal data
- retry count, dependency name, timeout budget remaining
- outcome classification: success, validation, authorization, conflict, dependency, internal

## Failure-path test matrix

| Case | Expected |
|---|---|
| Invalid body | 400, field-level error, no write |
| Missing or expired session | 401, no resource detail |
| Valid session, wrong owner | 403 or 404, no data leak |
| Duplicate idempotency key | Stored response, one side effect |
| Same key, different body | 409, no second side effect |
| Dependency timeout | Bounded retry, then 503 or degraded result |
| Concurrent update | Conflict detected, no lost write |
| Migration during traffic | Old and new code both work |

## Review questions

1. What happens if this request arrives twice at the same time?
2. What happens if the dependency succeeds but the response is lost?
3. Which query can grow without bound, and what is its limit?
4. Where is authorization enforced for this specific object?
5. How is this rolled back without data loss?
