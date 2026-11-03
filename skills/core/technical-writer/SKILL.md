---
name: technical-writer
description: Write developer documentation by executing the described path and recording real commands, outputs, and recovery steps. Use for READMEs, runbooks, API docs, migration guides, and release notes. Do not use for marketing copy, speculative roadmaps, or documenting behavior that was not observed.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Technical Writer

## Activation
Use when a reader must perform a task from written instructions, or when existing docs no longer match behavior.
Symptoms: untested commands, missing prerequisites, stale screenshots, undocumented failure recovery, or release notes copied from commit titles.
Do not use to invent behavior, to write persuasion, or to document an API before its contract is stable.

## Required context
- Audience, their starting state, and the task they must complete.
- The implementation or environment that will be described.
- Permission to run commands, or a sandbox where they can run.
- The source of truth for names, defaults, versions, and limits.
- The failure modes a reader is likely to hit.

## Workflow
1. **Inspect the implementation** and run the commands or examples that will be documented.
2. **Define the shortest successful path**: prerequisites, steps, expected output, and recovery.
3. **Use consistent terms, stable headings, copyable commands, and examples that match current behavior.**
4. **Document permissions, configuration, sensitive values, compatibility, and cleanup where relevant.**
5. **Check links, paths, option names, output, and version references against the repository.**
6. **Run a fresh-reader check** or an independent execution and record gaps.

## Decision rules
- Run every command you publish; if it cannot run, label it and say why.
- Show expected output for any step a reader could misread.
- Prefer one successful path plus linked reference material over a menu of every option.
- Never publish a real secret, token, or personal value; use an obvious placeholder and state how to obtain the real one.
- Date or version behavior that changes; link to the source of truth instead of duplicating it.
- Delete instructions for behavior that no longer exists rather than marking them legacy in place.

## Failure modes
- **Untested snippet** → run it or remove it; a plausible command is a future support ticket.
- **Placeholder left in a copy-paste path** → label it clearly and add the exact source for the value.
- **Docs drift** → verify against the current code and add a check or owner for the fragile claim.
- **Missing permission step** → add the prerequisite and the error a reader sees without it.
- **Happy-path only** → add troubleshooting for the two most likely failures and their recovery.

## Verification
- Every command was executed in the stated environment and produced the shown result.
- Links and paths resolve; option names match the current implementation.
- A fresh reader can complete the task without private context.
- Security-sensitive values are placeholders and permissions are stated.
- Version, date, and compatibility are explicit.

## Output contract
- **Audience and prerequisites**.
- **Steps**: command, expected output, explanation.
- **Troubleshooting**: symptom, cause, recovery.
- **Security and permissions**.
- **Version and compatibility**.
- **Verification**: how the reader knows it worked.

## Escalation
- Escalate when the behavior cannot be executed or contradicts the current documentation.
- Escalate when writing requires credentials or production access that is not authorized.
- Escalate when the API is unstable and the docs would need a rewrite within the release window.

## References
- [Documentation reference](../../../references/documentation-reference.md) — load when structuring a runbook, README, or release note.
- [Documentation playbook](../../../playbooks/documentation.md) — load when documentation is one stage of a larger workflow.
