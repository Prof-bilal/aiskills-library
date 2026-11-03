# Release playbook

## Inputs

- Version and scope of the release.
- Tested commit and recovery ref.
- Compatibility and migration notes.
- Rollback owner and procedure.
- Communication audience.

## Stages

| Stage | Owner | Output | Gate |
|---|---|---|---|
| 1. Freeze | workflow-coordinator | Scope and commit ref | No unverified change in scope |
| 2. Verify | qa-engineer | Verification report | Acceptance and regression covered |
| 3. Security | security-reviewer | Open-risk statement | No unaccepted high finding |
| 4. Notes | technical-writer | Release notes | Upgrade action and compatibility stated |
| 5. Tag | git-workflow | Annotated tag on tested commit | Tag ref matches tested sha |
| 6. Deploy | release owner | Deployment record | Checks green after deploy |
| 7. Confirm | release owner | Remote and health verification | User-facing behavior observed |

## Gates

- No deploy from an untested commit or a dirty tree.
- No mutable tag; a bad release gets a new patch version.
- No skipped rollback check for a data migration.
- No "released" claim without post-deploy verification.

## Rollback

Define the trigger, the procedure, the data implications, and the decision owner before deployment. A rollback that loses writes is not equivalent to a code revert.

## Failure handling

Stop the rollout, preserve logs and the deployed sha, decide rollback versus forward-fix with the owner, and record the decision. Do not force-push a release branch.

## Completion

Tested sha is tagged and deployed, health checks pass, notes are published, and rollback remains available or is explicitly retired.
