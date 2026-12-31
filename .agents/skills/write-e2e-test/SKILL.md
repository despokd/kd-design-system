---
name: write-e2e-test
description: Write, update or debug Playwright e2e tests for KD components. Use for new component tests, failing or flaky tests, and changed reference screenshots.
---

# Write an e2e test

Tests open the built Storybooks at `/iframe.html?id=<story-id>&viewMode=story`. Each spec is written once and runs as the Playwright projects `svelte`, `vue` and `elements`.

## Rules

- Find elements by role and accessible name. This also tests the label.
- Test what a person notices: result, focus, announced state. Framework internals stay untested.
- Keep specs free of framework branches. If one framework needs an exception, the components differ, and the component is what needs fixing.
- Wait with web-first assertions (`await expect(locator).toBeVisible()`), which retry on their own.
- Rebuild the Storybooks after a component change; the tests read the build.

## Cover

- **Behaviour:** mouse and keyboard for each interaction. For Modal: opens, Escape closes, focus returns to the trigger.
- **Accessibility:** axe without violations on `#storybook-root`, dark and light, with `label-content-name-mismatch` enabled. Fix the component instead of disabling a rule.
- **Appearance:** one screenshot per story. All projects compare against the same image, so `snapshotPathTemplate` contains no project name. Keep these tests in their own files: a new major version replaces the images, while behaviour and accessibility tests must keep passing unchanged.
- **Narrow:** patterns and recipes do not scroll sideways at 320px.

## A test fails

1. Run only that test, in all projects, with `--trace on`.
2. Fails in one project: compare its rendered HTML with another project, ignoring the `kd-` host tags; the difference is the cause.
3. Fails in all: suspect `core` or the CSS.
4. Fails sometimes: find the state the test does not wait for. Retries and fixed timeouts hide it.

## Reference screenshots

Create them only in the Playwright container used by CI, because fonts render differently elsewhere. Look at every changed image, and explain in the pull request why the new look is intended.
