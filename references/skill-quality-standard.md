# Skill quality standard

A skill is an executable procedure for a recurring task, not a topic summary. A strong skill changes what an agent does on the next turn: it narrows inspection, forces a decision, or blocks a premature claim.

## Required contract

Every `SKILL.md` must contain these sections in this order:

1. `## Activation` — concrete triggers, at least one exclusion, and observable symptoms.
2. `## Required context` — the minimum evidence needed before acting, plus how to obtain it.
3. `## Workflow` — four to eight ordered actions, each producing an artifact or decision.
4. `## Decision rules` — skill-specific judgment that resolves real ambiguities.
5. `## Failure modes` — symptom → correct response, including the tempting wrong response.
6. `## Verification` — checks an independent reviewer could reproduce.
7. `## Output contract` — named sections the caller can consume without follow-up.
8. `## Escalation` — the exact conditions that stop the skill and who decides next.
9. `## References` — direct links, with the condition that makes each link worth loading.

## Description formula

Discovery loads only `name` and `description`, so the description must do the routing work:

`<strong verb> <outcome> by <distinctive method>. Use when <positive triggers>. Do not use for <nearest competing skills or out-of-scope requests>.`

Rules:

- Lead with the deliverable, not the topic.
- Name at least two positive triggers an agent can match against a request.
- Name the nearest competing skill in the exclusion to prevent collisions.
- Stay under 500 characters; the hard limit is 1024.
- Never say "various", "etc.", or "all tasks".

## What makes a skill strong

- **Discriminating.** A reader can tell it apart from its nearest neighbor in one sentence.
- **Bounded.** It states when to stop, not only how to start.
- **Evidence-linked.** Every claim maps to a command, file, source, or observed artifact.
- **Failure-aware.** It names the likely wrong turn and the recovery.
- **Portable.** No vendor-specific tool is required unless the skill says so.
- **Progressive.** Always-needed judgment stays in `SKILL.md`; long checklists live in references.

## Anti-patterns

| Anti-pattern | Why it fails | Fix |
|---|---|---|
| Shared boilerplate across every skill | Model learns nothing skill-specific | Write decision rules that only this skill could own |
| Restating the description in `## Activation` | Wastes the activation budget | Add symptoms, exclusions, and a trigger example |
| "Run relevant checks" | Unfalsifiable | Name the command, fixture, or observation |
| Six workflow steps with no branch | Cannot handle the hard case | Add a decision point and a stop condition |
| Reference link to a stub | Progressive disclosure returns nothing | Reference must be substantive or be removed |
| Verdict without confidence or evidence | Overstates certainty | State confidence and the evidence that would change it |

## Review rubric

Score each dimension 0–2; a publishable skill scores at least 10/12 with no zero.

| Dimension | 0 | 1 | 2 |
|---|---|---|---|
| Routing | Ambiguous description | Trigger or exclusion missing | Positive and negative triggers are unmistakable |
| Procedure | Topic outline | Ordered but branchless | Ordered, branched, and bounded |
| Judgment | Generic advice | Some domain rules | Rules resolve named trade-offs |
| Failure handling | Absent | Generic warning | Symptom → response pairs |
| Verification | "Test it" | Named checks | Reproducible commands and pass conditions |
| Output | Vague summary | Section list | Consumable artifact with required fields |

## Change protocol

1. Read the skill and its nearest neighbor before editing either.
2. Change the description only when routing evidence justifies it.
3. Keep every existing trigger that still applies; removing one is a routing regression.
4. Add or update at least one verification check for any behavior change.
5. Run `node scripts/check-skill-quality.mjs` and the full validation chain.
6. Record what was intentionally not changed and any residual routing risk.

## Evidence standard

- Observed: directly read in a file, command output, or source.
- Inferred: follows from observed evidence but was not executed.
- Assumed: needed to proceed, reversible, and labeled.
- Decided: chosen by the user or owner and not to be re-litigated.

Do not promote an assumption to an observation in a later summary.

## Sources

- Agent Skills specification: https://github.com/agentskills/agentskills
- Public skill examples (pattern reference only): https://github.com/anthropics/skills
