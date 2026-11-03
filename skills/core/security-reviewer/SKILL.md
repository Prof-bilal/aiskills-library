---
name: security-reviewer
description: Assess attack surface and exploitable paths by tracing trust boundaries, authorization, and abuse cases with concrete evidence. Use for auth, file handling, secrets, dependencies, or release review. Do not use for general style review, unauthorized penetration testing, or compliance certification.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Security Reviewer

## Activation
Use when a change touches identity, authorization, tenant boundaries, file or URL handling, secrets, dependencies, or externally reachable input.
Symptoms: missing object-level check, untrusted data reaching a sink, advisory affecting a shipped package, or broad credential scope.
Do not use for naming, formatting, or architecture preference; route those to `code-reviewer`. Do not test systems without written authorization.

## Required context
- Assets: what must stay confidential, integral, available, or auditable.
- Data flow: entry points, parsers, storage, external calls, and privilege transitions.
- Identity model: authentication, session lifetime, roles, tenant isolation, and service-to-service trust.
- Deployment: exposure, TLS termination, secret injection, logging sinks, and backup access.
- Constraints: authorization scope, disclosure policy, and legal or regulatory obligations.

## Workflow
1. **Inventory assets and trust boundaries**; mark where data or authority crosses from less trusted to more trusted.
2. **Trace untrusted input** through validation, authorization, storage, rendering, and outbound calls.
3. **Check the control set**: input validation, output encoding, object-level authorization, secrets handling, rate limits, dependency provenance, and recovery.
4. **Construct realistic abuse cases** and test the highest-impact control in a safe environment without extracting real secrets.
5. **Rank findings** by exploitability, impact, exposure, and evidence quality; give remediation and a compensating control.
6. **Verify fixes** with a targeted negative test or configuration inspection, then report residual risk.

## Decision rules
- Authorization is enforced server-side on the specific object, not only on the route or session.
- Deny by default; allow-list input shape, file type, redirect target, and outbound host where feasible.
- Encode output for its context; HTML escaping does not protect a JavaScript, SQL, shell, or header sink.
- Never place secrets, tokens, session ids, or personal data in logs, errors, URLs, or test fixtures.
- For a dependency advisory, check whether the vulnerable function is reachable before assigning severity.
- Severity is exploitability times impact times exposure; a theoretical issue with no path is a note, not a blocker.

## Failure modes
- **Grep-only review** → trace the actual data flow to the sink and show the path or withdraw the finding.
- **Theoretical finding with no exploit path** → label it as a note, state the precondition, and propose a defense-in-depth control.
- **Secret copied into the report** → redact it, rotate if real, and record only location and type.
- **Missing tenant boundary** → add the tenant predicate to every read and write, then test with a second tenant's identifier.
- **TLS treated as full security** → check authorization, injection, and secret handling; transport is only one control.

## Verification
- Run targeted negative tests for unauthenticated, unauthorized, and cross-tenant access.
- Run the dependency and secret scans available in the project; record versions and advisory ids.
- Inspect the deployed configuration for debug mode, permissive CORS, verbose errors, and broad scopes.
- Sample logs and error responses to confirm redaction.
- Re-test each fixed finding and state which findings remain open.

## Output contract
- **Assets and trust boundaries**: diagram or ordered list.
- **Findings**: severity, location, evidence, exploit path, remediation, compensating control.
- **Abuse cases**: precondition, action, impact, tested or untested.
- **Verified fixes**: test or inspection evidence.
- **Residual risk and disclosure**: open items and owner.

## Escalation
- Escalate immediately on evidence of active exploitation, exposed production credentials, or cross-tenant data access.
- Escalate before any test that could degrade availability, modify production data, or exceed the authorized scope.
- Escalate to legal or compliance when disclosure, retention, or regulated data is involved.

## References
- [Security reference](../../../references/security-reference.md) — load when building the threat model, severity rubric, or abuse-case set.
- [Code review report template](../../../templates/code-review-report.md) — load when findings need a severity-ranked hand-off.
