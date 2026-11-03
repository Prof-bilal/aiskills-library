# AI Skills Library

A simple, portable collection of Agent Skills for Codex, Claude Code, Gemini CLI, OpenCode, and other compatible clients. Each skill is a folder containing a `SKILL.md` with YAML metadata and task instructions.

Freebuff is supported as well. Its CLI discovers the same shared `.agents/skills`
and `.claude/skills` locations, so a global link to this library makes the
skills available without a second copy.

## Categories

- **Core:** focused repository, product, implementation, research, review, and Git procedures.
- **Orchestration:** routes skills and coordinates complete workflow playbooks.
- **Grind:** challenges ideas and persists through bounded implementation blockers.

## Examples

```text
Use idea-grinder to challenge this product idea.
Use skill-router to decide which skills are needed for this task.
Use workflow-coordinator to plan a complete feature delivery.
Use execution-grinder when implementation is blocked.
```

Worked examples under `examples/` show the prompt, route, output excerpt, verification, and the anti-pattern each skill prevents.

## Layout

Canonical skills live under `skills/<category>/<skill-name>/SKILL.md`. The generated `.agents/skills` and `.claude/skills` directories provide client-compatible views. References, templates, examples, playbooks, and scripts are loaded only when needed.

## Quality standard

Every skill must define activation and exclusions, required context, a bounded workflow, skill-specific decision rules, failure modes, reproducible verification, an output contract, escalation conditions, and direct reference links. The full rubric is in `references/skill-quality-standard.md`.

`evaluation-cases.json` is a behavioral routing suite: each case names the expected skills, the forbidden nearest neighbors, the required artifact, and the anti-patterns to avoid. `scripts/check-skill-quality.mjs` rejects shared boilerplate, weak descriptions, missing sections, stub references, and placeholder text.

## Validate

```bash
node scripts/build-index.mjs
node scripts/validate-skills.mjs
node scripts/check-skill-quality.mjs
node scripts/check-links.mjs
node scripts/check-evaluation.mjs
node scripts/export-agent-views.mjs
```

All six commands must pass before a skill change is considered complete.

The project uses original instructions and links to public standards. See `sources.json` before adapting public material.

## Freebuff

Install Freebuff, then run it inside a project:

```bash
npm install -g freebuff
cd your-project
freebuff
```

The shared user-level skills are discovered automatically. Start a new Freebuff
session after adding or changing a skill.
