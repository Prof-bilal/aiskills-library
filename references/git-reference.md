# Git reference

Use with `git-workflow` for preflight, conflict recovery, and ref verification.

## Preflight

```bash
git status --short --branch
git branch -vv
git remote -v
git log --oneline --graph -15
git diff --stat
```

Confirm the branch, upstream, and exact files before any write operation. Record the current commit as the recovery point.

## Commit hygiene

- One logical change per commit; generated files only when the project tracks them.
- Message states the resulting behavior, not the activity.
- Do not commit secrets, local config, debug output, or unrelated formatting.
- Stage explicitly; avoid `git add -A` when untracked files are unknown.
- Run the narrowest check before committing and record it in the hand-off.

## Conflict resolution

1. Identify the operation: merge, rebase, or cherry-pick.
2. Read both sides and the base; understand the intent of each.
3. Resolve by intent, not by choosing "ours" or "theirs" wholesale.
4. Remove conflict markers and run the relevant tests.
5. Continue the operation only after the tree builds.
6. If unsure, abort to the recorded recovery point and ask.

## Rebase versus merge

- Rebase local-only branches to keep history linear.
- Merge shared branches to preserve published history.
- Never rewrite a branch others have pulled without explicit approval.
- Use `--force-with-lease` only after approval and after fetching; it is still a rewrite.

## Recovery

| Situation | Recovery |
|---|---|
| Bad commit, not pushed | `git reset --soft HEAD~1`, then recommit |
| Bad commit, pushed to shared branch | `git revert <sha>` |
| Lost branch after reset | `git reflog`, then branch at the old sha |
| Detached HEAD with work | `git switch -c <name>` before anything else |
| Wrong file in last commit | Amend if local; otherwise a follow-up commit |
| Accidental secret commit | Rotate the secret first, then plan history cleanup with the owner |

## Push verification

```bash
git fetch origin
git log --oneline origin/<branch> -3
git status --short --branch
```

A push command exiting zero is not proof; confirm the remote ref contains the intended commit. Check CI on the pushed sha, not on a local predecessor.

## Destructive commands

Treat these as requiring explicit approval and a recovery point: `push --force`, `reset --hard` on shared work, `branch -D` with unpushed commits, `clean -fdx`, history rewrite with `filter-repo`, and deleting a release tag.

## Release refs

- Annotated tags for releases; include version and date.
- Do not move a published tag; publish a new patch version instead.
- Verify the tag points at the tested commit, not at a later merge.
