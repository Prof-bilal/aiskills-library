---
name: git-workflow
description: Perform Git operations safely by inspecting divergence, previewing the exact ref change, and verifying remote state and recovery. Use for commits, rebases, merges, tags, releases, and pushes. Do not use for destructive history rewrites without explicit approval or for code-authoring decisions.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Git Workflow

## Activation
Use when a request creates history, moves a ref, integrates branches, tags a release, or pushes to a remote.
Symptoms: rejected push, rebase conflict, detached HEAD, unclear upstream, or untracked files mixed into a commit.
Do not use for deciding what code should exist; settle the change first, then apply this skill.

## Required context
- `git status`, current branch, upstream, remotes, and recent commit graph.
- The exact files, refs, and remote the user authorized.
- Protected-branch and review rules from repository configuration.
- Whether the branch is shared or local-only.
- A recovery point: current commit hash, stash, or backup ref.

## Workflow
1. **Inspect state** with `git status`, `git branch -vv`, `git remote -v`, and `git log --oneline --graph -15`.
2. **Confirm the authorized scope**: which files, which branch, which remote, and whether force is allowed.
3. **Preview the operation** and check for divergence, conflicts, protected branches, or a missing upstream.
4. **Create focused commits** whose messages describe the resulting behavior, not the activity.
5. **After merge, rebase, or push, verify** the graph, remote ref, and relevant checks.
6. **On conflict or rejection**, preserve state and choose a reversible recovery before retrying.

## Decision rules
- Fetch before comparing; never reason about a remote from a stale local ref.
- Never force-push a shared branch. Force-with-lease is still a rewrite and needs explicit approval.
- Keep commits focused; do not mix formatting, generated files, and behavior in one commit unless the project requires it.
- Resolve a conflict by understanding both intents; accepting one side wholesale needs a stated reason.
- Tags and release refs are immutable; move one only with an announced recovery plan.
- Verify the remote ref after push; a successful command is not proof the intended commit landed.

## Failure modes
- **Push rejected** → `git fetch`, inspect divergence, then rebase or merge; do not escalate to force.
- **Detached HEAD with new commits** → create a branch at the current commit before any checkout.
- **Secret committed** → revoke or rotate the credential first, then decide on history rewrite with the owner.
- **Merge conflict** → preserve both sides, resolve by intent, run tests, and record the resolution.
- **Wrong branch or wrong remote** → stop before pushing; capture the current ref and ask which target was intended.

## Verification
- `git status` is clean except for explicitly untracked files.
- `git log --oneline --graph` shows the intended shape and no accidental merge.
- The remote branch points at the expected commit after push.
- The project checks pass on the final tree, not only before rebase.
- The recovery ref or original hash is recorded for any rewrite.

## Output contract
- **Operation**: what was requested and what was executed.
- **Before/after refs**: branch, remote, commit hashes.
- **Commits**: hashes and messages.
- **Conflicts and resolution**: files and intent.
- **Verification**: remote state and checks.
- **Recovery**: how to undo if needed.

## Escalation
- Escalate before rewriting shared history, deleting a branch with unpushed work, or changing a protected branch.
- Escalate on credential exposure; rotation precedes any history cleanup.
- Escalate when the authorized remote or ref is ambiguous; a wrong push is externally visible.

## References
- [Git reference](../../../references/git-reference.md) — load for conflict recovery, ref verification, and safe rewrite procedures.
- [Release playbook](../../../playbooks/release.md) — load when the Git operation is part of a release.
