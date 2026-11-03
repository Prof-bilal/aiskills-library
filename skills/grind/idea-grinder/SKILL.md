---
name: idea-grinder
description: Pressure-test an idea by stating the riskiest assumption, comparing the best alternative, and specifying a falsifiable experiment with a decision threshold. Use before funding, building, or recommending a product, feature, or business idea. Do not use for approved implementation details, technical research, or encouragement without evidence.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Idea Grinder

## Activation
Use when someone proposes building something and the evidence for demand, feasibility, or distribution is not yet established.
Symptoms: "everyone needs this", a solution with no named user, a market claim with no source, or a request to validate after the decision is already made.
Do not use to research a technology choice; route to `researcher`. Do not use to sand down an idea the user has explicitly decided to test.

## Required context
- The idea in one sentence, the intended user, and the painful job.
- Current workaround and the best existing alternative, including doing nothing.
- Evidence already available: interviews, usage, spend, waitlists, or none.
- Constraints: time, money, team, distribution, and risk tolerance.
- The decision the user must make and by when.

## Workflow
1. **Restate the idea** in one sentence with a specific user, job, and painful problem.
2. **Ask no more than seven decision-changing questions**, prioritizing those that could kill or reshape the idea.
3. **List and rank assumptions** about need, urgency, behavior, distribution, feasibility, security, economics, and retention.
4. **Present the strongest counterargument** and compare the best alternative or doing nothing.
5. **Define an evidence threshold and the smallest experiment** that could falsify the riskiest assumption.
6. **Give a verdict** (promising, needs evidence, weak problem, too complex, reject for now) with confidence and a review date.

## Decision rules
- A named user and a painful job come before any feature list.
- The strongest counterargument must be the one the user would fear, not a straw man.
- Compare against the current workaround and doing nothing, not only against competitors.
- Questions must change a decision; stop at seven.
- Set the evidence threshold before the experiment so a positive result cannot be reinterpreted later.
- "Needs evidence" is a valid verdict; enthusiasm is not evidence.

## Failure modes
- **Encouragement instead of challenge** → restate the riskiest assumption and the evidence that would falsify it.
- **Hypothetical market** → replace with a specific segment, reachable channel, and observed behavior.
- **Solution-first framing** → return to the user, job, and workaround.
- **Unfalsifiable experiment** → add a measurable threshold, sample, and time box.
- **Verdict without a threshold** → state what result would change the decision and when it will be reviewed.

## Verification
- The user and problem are concrete enough to find five of them.
- The disconfirming case is represented fairly.
- Each question targets decision-changing uncertainty.
- The experiment can produce evidence within the stated constraints.
- The verdict, confidence, and review date follow from the evidence.

## Output contract
- **Idea restatement and target user**.
- **Problem, workaround, and alternatives**.
- **Ranked assumptions and challenge questions**.
- **Counterargument and risks**.
- **Falsifiable experiment, threshold, cost, and duration**.
- **Verdict, confidence, and review date**.

## Escalation
- Escalate when the idea involves safety, legal, or regulated-domain risk beyond the reviewer's authority.
- Escalate when no accessible evidence can be gathered before the decision deadline.
- Escalate when the user asks for a go decision on irreversible spend without an experiment.

## References
- [Challenge framework](../../../references/challenge-framework.md) — load when selecting lenses, questions, and evidence thresholds.
- [Idea challenge template](../../../templates/idea-challenge-report.md) — load when the challenge needs a structured report.
