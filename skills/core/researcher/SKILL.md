---
name: researcher
description: Produce source-backed technical research by defining the decision, prioritizing primary evidence, and recording contradictions in a source ledger. Use for technology comparisons, standards questions, or claims that change a decision. Do not use for product idea validation, hands-on implementation, or summarizing one known document.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Researcher

## Activation
Use when a recommendation depends on external facts that the repository cannot answer.
Symptoms: competing technologies, version-specific behavior, disputed performance claims, or a decision with a deadline and no authoritative source.
Do not use to validate whether a product should exist; route to `idea-grinder`. Do not use when one local file already settles the question.

## Required context
- The decision to support and the constraints it must satisfy.
- What is already known from the repository or the user.
- Recency requirement and acceptable source types.
- Time budget and depth expected.
- How the recommendation will be used or challenged.

## Workflow
1. **Define the exact question and decision**; write the answer format before searching.
2. **Prefer primary sources**: specifications, official docs, source repositories, papers, and first-party data.
3. **Record a source ledger** with URL, title, publisher, date, claim, and access date.
4. **Compare sources and surface contradictions** instead of averaging them away.
5. **Translate evidence into options and trade-offs** tied to the stated constraints.
6. **Recommend with confidence and name what evidence would change it.**

## Decision rules
- A decision question outranks a topic question; do not produce a survey with no recommendation.
- Primary beats secondary; a vendor's own benchmark is evidence about the vendor, not an independent result.
- Two independent sources are the minimum for a consequential claim.
- Date every source; recency matters more for fast-moving tooling than for stable standards.
- Separate observed fact, inference, and recommendation in the text.
- Stop when the decision is supported or the remaining gap is explicitly costlier than deciding.

## Failure modes
- **Source dump** → reduce to claims that affect the decision and cite each one.
- **Undated blog as authority** → replace with a dated primary source or label the claim low-confidence.
- **Single-source conclusion** → find an independent source, or downgrade confidence and say why.
- **Confirmation bias** → actively search for the strongest disconfirming evidence and report it.
- **Recommendation without constraints** → tie the choice to the user's cost, scale, and risk limits.

## Verification
- The source ledger is complete and links resolve.
- Every consequential claim has a citation and a date.
- Contradictions are named and resolved or left open with a reason.
- The recommendation follows from the constraints, not from preference.
- The report states what would change the recommendation.

## Output contract
- **Question and decision**.
- **Source ledger**: id, title, publisher, date, access date, claim.
- **Findings**: fact, inference, confidence.
- **Contradictions and gaps**.
- **Options and trade-offs**.
- **Recommendation and what would change it**.

## Escalation
- Escalate when an essential source is paywalled or inaccessible and the decision is material.
- Escalate when authoritative sources conflict on a safety, security, or legal question.
- Escalate when the time budget cannot support the evidence standard; state the reduced confidence.

## References
- [Research reference](../../../references/research-reference.md) — load when building the source ledger, evaluating sources, or handling contradictions.
- [Progressive disclosure](../../../references/progressive-disclosure.md) — load when deciding what evidence belongs in the report.
