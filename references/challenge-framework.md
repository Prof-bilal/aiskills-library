# Challenge framework

Use with `idea-grinder` to choose lenses, questions, and an evidence threshold.

## Ten lenses

1. **User** — a specific person with a specific job, not a demographic.
2. **Problem** — the painful moment, its frequency, and its current cost.
3. **Workaround** — what they do today, including spreadsheets, manual steps, and nothing.
4. **Evidence** — observed behavior: spend, time lost, interviews, waitlists, churn.
5. **Alternatives** — direct competitors, adjacent tools, internal builds, doing nothing.
6. **Differentiation** — why this wins for the chosen segment, not for everyone.
7. **Distribution** — the reachable channel and the cost to reach the next hundred users.
8. **Feasibility** — technical, operational, legal, and security constraints.
9. **Economics** — acquisition cost, price, margin, and payback.
10. **Retention** — why the behavior repeats after the novelty ends.

## Question bank

Ask at most seven, and only those that change the verdict.

- Who has this problem badly enough to pay or switch this quarter?
- What do they do today, and what does that workaround cost them?
- What is the last thing they tried, and why did it fail?
- How will the first ten users hear about this?
- Which assumption, if false, makes the whole idea pointless?
- What result in the next two weeks would make you stop?
- What can you build in days that tests the riskiest assumption?
- What is the cheapest way to fake the product before building it?
- Which existing behavior would prove willingness to pay?
- What would make a competitor's copy succeed where you would not?

## Evidence ladder

| Level | Evidence | Strength |
|---|---|---|
| 0 | Opinion or analogy | None |
| 1 | Public market claim | Weak |
| 2 | Interview with a target user | Moderate |
| 3 | Observed workaround or time/money spent | Strong |
| 4 | Commitment: pre-order, deposit, signed pilot | Very strong |
| 5 | Repeated paid usage | Conclusive for the tested segment |

A verdict above "needs evidence" requires level 3 or higher for the riskiest assumption.

## Experiment design

- **Hypothesis** — one sentence, falsifiable.
- **Population** — who is sampled and how they are reached.
- **Intervention** — the smallest artifact: landing page, concierge run, prototype, pricing test.
- **Measure** — one primary number, defined before launch.
- **Threshold** — the value that means continue, pivot, or stop.
- **Duration and cost** — bounded.
- **Confounders** — what else could explain the result.

## Threshold examples

- Continue if 5 of 20 target users pre-pay a deposit within 10 days.
- Pivot if usage is high but willingness to pay is zero.
- Stop if fewer than 3 of 30 qualified users report the problem unprompted.
- Extend only if the measured effect is within 20% of the threshold and the sample is incomplete.

Thresholds are set before the experiment; changing them afterward invalidates the result.

## Verdict rubric

| Verdict | Meaning |
|---|---|
| Promising | Evidence clears the threshold for the riskiest assumption; next step is scoped |
| Needs evidence | Problem plausible, decisive evidence missing; run the named experiment |
| Weak problem | Target users do not report the pain or already solve it cheaply |
| Too complex | Feasibility or distribution cost exceeds the plausible return |
| Reject for now | Evidence contradicts the premise, or a safer alternative wins |

Every verdict includes confidence (low, medium, high) and a review date. A challenge is successful when it produces a cheaper decision, not when it kills the idea.
