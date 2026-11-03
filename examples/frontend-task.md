# Worked example: accessible profile page

## Prompt

"Build an accessible responsive profile page in the existing app."

## Route

`skill-router` → `repo-explorer` → `frontend-engineer` → `qa-engineer`

- Router: the deliverable is a UI behavior, so no research or idea skill.
- Explorer: locate the route, design tokens, data client, and test command.
- Frontend: derive the state matrix before editing.
- QA: produce interaction evidence, not just a passing unit test.

## State matrix excerpt

| State | Behavior |
|---|---|
| Loading | Reserved avatar and text skeleton |
| Success | Name, role, bio, actions |
| Empty | "No profile details yet" plus edit action |
| Error | Inline message and retry |
| Permission | Edit hidden, reason in tooltip and text |
| Narrow | Single column, no horizontal scroll |

## Implementation excerpt

```tsx
<section aria-labelledby="profile-heading">
  <h1 id="profile-heading">Profile</h1>
  {status === 'loading' && <ProfileSkeleton />}
  {status === 'error' && <ErrorNotice onRetry={retry} />}
  {status === 'success' && <ProfileDetails profile={profile} />}
</section>
```

## Verification

```bash
npm test -- --run profile
npm run lint
npx playwright test --project=chromium
```

Manual: tab order reaches Edit and Save, focus ring is visible, Escape closes the dialog and restores focus, 320 px viewport has no horizontal scroll, 200% zoom keeps text readable.

## Why this is strong

- State coverage was written before implementation.
- Accessibility evidence is named, not assumed.
- The verification section is reproducible.
- The example does not add a dependency or restyle unrelated pages.

## Anti-pattern

Implementing only the success state, using a clickable `div`, and reporting "looks good on desktop".
