# Releasing to npm

The workflow `release` uploads the three packages to npm's review queue. Nobody can install a version until a maintainer approves it on npm with two-factor authentication. A version number can be used only once.

## Each release

1. In a pull request, set the new version with `npm run set-version -- <major|minor|patch|x.y.z>`. The skill `release` in `.agents/skills` guides an agent through this and the choice of the version.
2. Bring `REPORT.md` up to date, including the tests only a person can do.
3. After the merge, start the workflow `release` on `main`. It starts as a dry run that only lists the files.
4. Start it again with "Only show what would be uploaded" switched off.
5. The workflow uploads the packages, then creates the git tag `v<version>` and a GitHub release with generated notes, at the commit the packages were built from.
6. Approve all three packages on npmjs.com under "Staged Packages". They can be approved together.

Every uploaded version therefore has one tag and one GitHub release with the same number. They exist before the approval: if you reject a version on npm, delete its release and tag. A dry run or a failed upload creates neither.

Versions like `1.0.0-alpha.1` get the npm tag `alpha` and a GitHub release marked as pre-release, others `latest`.

## Once, before the first release

1. Own the account or organisation `despokd` on npm. If the scope has to be another one, replace `@despokd/` in all files that `git grep -l "@despokd/"` lists, then run `npm install`.
2. Create a granular access token on npm that may only stage packages, with a short lifetime. Save it in this repository as the Actions secret `NPM_TOKEN`.
3. Release as above. For a new package, npm publishes an empty placeholder `0.0.0-stage` at once, so the names become public in this step.
4. In the settings of each package on npm, add a trusted publisher: this repository, workflow `release.yml`, staging only. npm drops it if it is not used within two days, so do this right before the second release.
5. After a release through the trusted publisher, delete the secret and the token.
