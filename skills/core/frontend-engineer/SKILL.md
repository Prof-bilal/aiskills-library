---
name: frontend-engineer
description: Implement browser UI changes by deriving a full state matrix and preserving the existing design system, routing, and accessibility behavior. Use when changing components, forms, layouts, or client state. Do not use for API-only work, brand exploration, or backend contract design.
license: MIT
compatibility: Portable Agent Skills clients with filesystem access.
---

# Frontend Engineer

## Activation
Use when a request changes a rendered component, route, form, client cache, or responsive layout.
Symptoms: missing loading or empty state, keyboard trap, layout shift, stale client data, or a component that only works at desktop width.
Do not use for server endpoints, data-model design, or visual identity exploration; route to `backend-engineer`, `planner`, or `idea-grinder`.

## Required context
- Route and component tree: identify the page entry, layout shell, and nearest shared primitives.
- Design system: read tokens, spacing, typography, and existing variants before introducing a value.
- Data path: locate the client, cache, loading boundary, and error boundary.
- Accessibility baseline: find existing labels, focus styles, landmarks, and test utilities.
- Support matrix: confirm target browsers, minimum viewport, and whether JavaScript is required.

## Workflow
1. **Inspect before editing**: route, component composition, tokens, data client, error handling, and nearby tests.
2. **Write the state matrix**: initial, loading, success, empty, validation error, server error, retry, permission, offline, keyboard, and narrow viewport.
3. **Choose existing primitives**; document any new abstraction and the concrete duplication it removes.
4. **Implement the smallest coherent path**, including semantic structure, labels, focus order, and responsive behavior.
5. **Verify the real interaction**: keyboard traversal, narrow viewport, zoom, reduced motion, and the project's automated checks.
6. **Review the diff** for unseen states, style drift, inaccessible controls, and unnecessary dependencies.

## Decision rules
- Reuse design tokens and existing variants; a raw color, spacing, or breakpoint value needs a reason.
- Separate server state from UI state; do not duplicate a fetch in local state that the cache already owns.
- Every interactive element must be reachable by keyboard with a visible focus indicator; native elements beat ARIA recreations.
- Tie form errors to inputs with `aria-describedby` and text, not color alone.
- Prefer CSS for layout and motion; respect `prefers-reduced-motion`, and do not add a dependency for one interaction.
- Reserve space for async content so loading does not shift layout.

## Failure modes
- **Looks right on desktop, unusable on mobile** → test at the declared minimum viewport and fix overflow, tap targets, and reading order.
- **Clickable `div` instead of a control** → replace with `button` or `a`, restore focus behavior, and delete the custom key handler.
- **Loading flash or layout shift** → add a skeleton with reserved dimensions or a stable container.
- **Optimistic update left stale after failure** → roll back the cache entry and surface a retry action.
- **Accessibility check only at the end** → add labels, focus, and contrast checks to the state matrix before implementation.

## Verification
- Run the project's test, lint, and type-check commands; record exact results.
- Tab through the changed flow and confirm focus order, visible focus, Escape behavior, and no trap.
- Check the minimum viewport and 200% zoom for clipping, overlap, and horizontal scroll.
- Run the available accessibility check (axe, Lighthouse, or project equivalent) and inspect reported violations.
- Confirm no console errors and no unexpected network calls in the changed path.

## Output contract
- **State matrix**: each state and its rendered behavior.
- **Changed files**: component, style, test, and any new dependency.
- **Accessibility evidence**: focus, labels, contrast, keyboard result.
- **Responsive evidence**: viewport and zoom checks.
- **Checks**: commands and results, including skipped browser checks.
- **Residual risk**: untested states or browsers.

## Escalation
- Stop when the design intent or empty/error copy is undecided and the choice changes user-visible behavior.
- Escalate when the API cannot represent a required state, or when a fix needs a contract change.
- Escalate before changing shared tokens, global styles, or routing behavior that other teams own.

## References
- [Frontend reference](../../../references/frontend-reference.md) — load when building the state matrix, accessibility checks, or responsive test plan.
- [Quality standard](../../../references/skill-quality-standard.md) — load when the change needs an independent review rubric.
