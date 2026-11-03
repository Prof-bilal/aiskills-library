# Frontend reference

Use with `frontend-engineer` when deriving states, accessibility behavior, or a responsive test plan.

## State matrix

Fill every row that applies before implementation.

| State | Trigger | Rendered behavior | Evidence |
|---|---|---|---|
| Initial | First mount | Stable shell, no flash | Screenshot |
| Loading | Request in flight | Reserved space or skeleton | Screenshot |
| Success | Data present | Content plus actions | Test |
| Empty | Zero results | Explanation and next action | Test |
| Validation | Bad input | Field error tied to input | Test |
| Server error | 5xx | Retry plus support path | Test |
| Offline | Network down | Cached or explicit unavailable | Manual |
| Permission | Denied role | Hidden or disabled with reason | Test |
| Retry | Recovered request | Same state, no duplicate submit | Test |
| Narrow | Small viewport | No overflow, readable order | Manual |
| Zoom 200% | Enlarged text | No clipping or overlap | Manual |

## Accessibility checklist

- [ ] One `h1` per page; heading order does not skip levels.
- [ ] Landmarks: header, nav, main, footer where applicable.
- [ ] Every input has a programmatic label; placeholder is not a label.
- [ ] Errors use text and `aria-describedby`, not color alone.
- [ ] Focus is visible at all times and moves logically after dialogs and route changes.
- [ ] Custom widgets implement the expected keyboard pattern or use a native element.
- [ ] Images have alt text or are marked decorative.
- [ ] Motion respects `prefers-reduced-motion`.
- [ ] Text and UI contrast meet the project's target (WCAG AA unless stated otherwise).
- [ ] Touch targets are large enough for the supported device set.

## Responsive and layout rules

- Test at the declared minimum width, a mid width, and the widest supported width.
- Prefer intrinsic layout (`flex`, `grid`, `minmax`, `clamp`) over breakpoint proliferation.
- Reserve dimensions for images, embeds, and async content to avoid layout shift.
- Keep reading and focus order aligned with visual order.
- Avoid fixed heights around text that can wrap or zoom.

## Client data rules

- One source of truth per server resource; do not mirror a cache into local state.
- Cancel or ignore stale responses when inputs change.
- Roll back optimistic updates on failure and surface a retry.
- Distinguish "not loaded" from "empty"; both need different UI.
- Do not put secrets or sensitive identifiers in URLs, local storage, or client logs.

## Verification commands

Use the project's actual scripts; examples only:

```bash
npm test -- --run
npm run lint
npm run typecheck
npx playwright test --project=chromium
```

Manual pass: tab through the flow, press Enter and Space on every control, open and close any dialog with Escape, zoom to 200%, and check the minimum viewport.

## Common regressions

1. New interactive element has no focus style.
2. Error state exists in code but no copy or recovery action.
3. Loading state collapses the layout on slow networks.
4. A modal leaves focus behind it or does not restore focus on close.
5. List keys change on every render, resetting input state.
6. Responsive fix hides content instead of reflowing it.
