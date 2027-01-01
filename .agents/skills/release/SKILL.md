---
name: release
description: Prepare a KD release by raising the version of all packages by semantic versioning. Use when asked to release, publish or bump a version.
---

# Prepare a release

The result is a pull request with the new version. Uploading to npm stays with the maintainer, because a version number on npm can never be used again.

1. **Collect the changes** since the last tag: `git fetch --tags && git log $(git describe --tags --abbrev=0)..origin/main --oneline`. Without a tag, take the whole history. Read the diff of `packages/` where a title does not say whether users notice the change.
2. **Choose the version.** The largest change decides. A version the maintainer names wins; say so if the changes call for a higher one.

   | Change for a website that uses KD | Version |
   | --- | --- |
   | A component, prop, slot, token, event or export is removed, renamed or works differently. A new design, which also gets a name. | `major` |
   | A new component, variant, prop, slot or token. | `minor` |
   | A fix that needs no change in any website. | `patch` |
   | Another try before a stable version, `1.1.0-alpha.0` to `1.1.0-alpha.1`. | `prerelease` |

   Changes only in docs, tests, stories or the workflows need no release.
3. **Set it:** `npm run set-version -- <major|minor|patch|prerelease|x.y.z>`. This changes the three packages, their dependency on core and the lockfile, then prints the npm tag and the version. Done when `git grep -F "<old version>"` finds nothing that should have moved.
4. **Update the texts:** "Covers interface as of" in `REPORT.md`, and the status in `AGENTS.md` and `README.md` when it changes. A major version adds migration notes to `docs/`.
5. **Check:** `npm ci`, `npm run build`, `check`, `lint` and `test:packages`, then the workflow's command as a rehearsal: `npm publish --workspaces --dry-run --tag <npm tag>`. All three packages show the new version.
6. **Open the pull request** titled "Release <version>". List the changes for websites, and every check in `REPORT.md` that is still open.

Name the steps that follow for the maintainer: merge, start the workflow `release`, approve on npm. Details are in `docs/release.md`.
