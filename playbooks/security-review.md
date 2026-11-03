# Security review playbook

## Inputs

- Change or system boundary under review.
- Assets, data classes, and compliance constraints.
- Authorization scope for testing.
- Deployment context and exposure.
- Prior findings and accepted risks.

## Stages

| Stage | Owner | Output | Gate |
|---|---|---|---|
| 1. Scope | security-reviewer | Assets and trust boundaries | Written authorization confirmed |
| 2. Map | security-reviewer | Data flows and privilege transitions | Every external input has a sink |
| 3. Test | security-reviewer | Abuse cases and control evidence | Safe environment, no real secrets |
| 4. Rank | security-reviewer | Findings with severity rubric | Exploitability and impact justified |
| 5. Fix | owning engineer | Remediation and negative test | Original path blocked |
| 6. Verify | security-reviewer | Re-test evidence | Fix confirmed, residual risk named |
| 7. Disclose | owner | Internal report | Detail limited until approval |

## Gates

- No testing outside the authorized scope.
- No production data extraction to prove a finding.
- No high finding closed without a negative test.
- No disclosure before the owner approves.

## Severity

Use exploitability × impact × exposure. A theoretical issue with no path is a note, not a blocker. Active exploitation or exposed credentials escalate immediately.

## Failure handling

If a fix is blocked, require a compensating control with an owner and expiry. If the issue is active, prioritize containment and rotation over root-cause analysis.

## Completion

Findings are ranked and evidenced, fixes are verified, open risk has an owner, and the report contains no secret values.
