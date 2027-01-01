---
name: write-e2e-test
description: Write, update or debug Playwright e2e tests for KD components. Use for new component tests, and failing or flaky tests.
---

# Write an e2e test

Tests open the built Storybooks at `/iframe.html?id=<story-id>&viewMode=story`. Each spec is written once and runs as the Playwright projects `core` (web components), `svelte` and `vue`. Only `web-components.spec.ts` is for one package: it tests what `define()` does.

## Rules

- Find elements by role and accessible name. This also tests the label.
- Test what a person notices: result, focus, announced state. Framework internals stay untested.
- Keep specs free of framework branches. If one package needs an exception, the components differ, and the component is what needs fixing.
- Wait with web-first assertions (`await expect(locator).toBeVisible()`), which retry on their own.
- Rebuild the Storybooks after a component change; the tests read the build.

## Cover

- **Behaviour:** mouse and keyboard for each interaction. For Modal: opens, Escape closes, focus returns to the trigger.
- **Accessibility:** nothing to write here. `npm run test:a11y` runs `addon-a11y` on every story, dark and light, so each state needs a story. Fix the component instead of disabling a rule.
- **Narrow:** patterns and recipes do not scroll sideways at 320px.

## A test fails

1. Run only that test, in all projects, with `--trace on`.
2. Fails in one project: compare the rendered HTML with another; the difference is the cause.
3. Fails in all: suspect `core` or the CSS.
4. Fails sometimes: find the state the test does not wait for. Retries and fixed timeouts hide it.
