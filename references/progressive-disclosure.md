# Progressive disclosure

Portable Agent Skills load in three levels. Design each level for a different reader.

## Levels

1. **Discovery** loads `name` and `description` only. The description must route without the body.
2. **Activation** loads `SKILL.md`. It must contain every decision needed on a normal run.
3. **Resources** load references, templates, examples, and playbooks only when the task needs them.

## Budgets

| Artifact | Target | Hard limit |
|---|---|---|
| Description | 150–350 chars | 1024 chars |
| `SKILL.md` | 60–120 lines | 500 lines |
| Reference | 40–90 lines | No hard limit; split by topic |
| Template | 30–60 lines | Keep fillable, not prose |
| Playbook | 30–60 lines | One workflow per file |

If `SKILL.md` exceeds the target, move conditional detail out rather than compressing the judgment.

## What stays in `SKILL.md`

- Activation triggers and exclusions.
- Required context and how to obtain it.
- The ordered workflow and its branches.
- Decision rules that resolve named trade-offs.
- Failure modes and escalation conditions.
- Verification and output contract.

## What moves to a reference

- Long checklists, tables, and domain standards.
- Tool-specific command matrices.
- Severity rubrics and evidence ladders.
- Examples that are useful but not needed on every run.

## Linking rules

- Link with a relative path from the skill directory.
- State the condition for loading the link, not just its name.
- One hop from `SKILL.md` to a resource; avoid chains.
- Every link must resolve and the target must be substantive.
- Do not link to a stub "for more detail"; that is a broken promise.

## Reference design

- Start with when to use it.
- Use tables and checklists over paragraphs.
- Keep one topic per file.
- Put the decision rule first, then the procedure, then examples.
- Cross-link neighbors only when the reader must choose between them.

## Anti-patterns

| Anti-pattern | Effect |
|---|---|
| Identical boilerplate in every skill | Wastes activation budget and teaches nothing |
| Description restated as Activation | No new routing signal |
| Reference that repeats `SKILL.md` | Double loading, no depth |
| Deep link chain | Reader loses the task |
| Resource with no load condition | Loads too often or never |
| 500-line skill | Buries the decision rule |

## Validation

- Run the project validators after any structural change.
- Check that every referenced file meets the depth bar.
- Confirm the description contains a positive and a negative trigger.
- Read one skill as if you were the routing model; if the choice is unclear, fix the description first.
