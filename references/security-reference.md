# Security reference

Use with `security-reviewer` when building a threat model, ranking findings, or verifying a fix.

## Trust boundary inventory

Record each boundary and the control at the crossing:

| Boundary | Less trusted | More trusted | Control |
|---|---|---|---|
| Browser to API | User input | Service logic | Validation, authn, authz, rate limit |
| API to database | Query parameters | Stored data | Parameterization, least privilege |
| Service to service | Caller service | Callee service | mTLS or signed token, scoped identity |
| Tenant to tenant | Tenant A data | Tenant B data | Row-level tenant predicate |
| Upload to storage | File bytes | Served content | Type sniffing, size limit, scanning, disposition |
| Log to sink | Request data | Operator access | Redaction, retention, access control |

## Threat lenses (STRIDE)

- **Spoofing** — can identity be asserted without proof?
- **Tampering** — can data or code be modified in transit or at rest?
- **Repudiation** — is a consequential action attributable?
- **Information disclosure** — can one principal read another's data?
- **Denial of service** — is any expensive path unbounded?
- **Elevation of privilege** — can a role reach an action outside its grant?

## Authorization checklist

- [ ] Deny by default; every protected route has an explicit policy.
- [ ] Object-level check uses the authenticated subject, not a client-supplied owner id.
- [ ] Tenant predicate appears on every read and write, including admin tooling.
- [ ] Role checks are centralized; no scattered string comparisons.
- [ ] Service identities are scoped to the operations they need.
- [ ] Negative tests cover unauthenticated, wrong role, and wrong tenant.

## Sink-specific encoding

| Sink | Required control |
|---|---|
| HTML text | Context-aware HTML escape |
| HTML attribute | Attribute encoding plus quoting |
| URL | Scheme allow-list, then URL encoding |
| JavaScript | Serialize as data, never string-concatenate |
| SQL | Parameterized query or ORM binding |
| Shell | Argument array, no shell interpolation |
| HTTP header | Reject CR/LF, allow-list values |
| File path | Canonicalize, then enforce base directory |

## Secret handling

- Load from a secret manager or environment, never from the repository.
- Redact in logs, errors, traces, and crash reports.
- Rotate on suspected exposure before cleaning history.
- Scope tokens narrowly and set expiry; do not reuse a service token for humans.
- Test fixtures use obvious fake values, not real credentials.

## Dependency triage

1. Identify the package, version, and advisory id.
2. Check whether the vulnerable function is reachable from shipped code.
3. Check exposure: network path, privilege, and required configuration.
4. Prefer upgrade; if blocked, apply a compensating control and record the expiry.
5. Re-scan after the change and state residual risk.

## Severity rubric

| Level | Criteria |
|---|---|
| Critical | Remote unauthenticated compromise or broad data exposure, actively exploitable |
| High | Authenticated privilege escalation, cross-tenant access, or secret exposure |
| Medium | Exploitable with a precondition or limited scope; defense-in-depth gap |
| Low | Hard to reach, low impact, or requires unlikely configuration |
| Note | Theoretical, no path, or hardening suggestion |

## Abuse-case format

`As <principal> with <access>, I can <action> against <asset>, causing <impact>, because <missing control>.`

Include the precondition, the tested or untested status, and the evidence location.

## Disclosure and reporting

- Keep exploit detail out of public tickets until the owner approves disclosure.
- Report the location and type of a secret, never the value.
- Record the fix verification and the residual risk owner.
